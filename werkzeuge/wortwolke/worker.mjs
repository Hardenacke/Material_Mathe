// Wortwolke: ausschließlich der Server entscheidet über die Berechtigungen.
import '../../tools/assets/wortwolke/logik.js'
const {createRoom,update,clean,clearRound}=globalThis.WortwolkeModel
const ALPHABET='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const CODE=/^[A-HJ-NP-Z2-9]{8}$/
const TOKEN=/^[a-f0-9]{64}$/
const TTL=8*60*60*1000
const MAX_PARTICIPANTS=80, MAX_SUBMISSIONS=1200
const clone=x=>JSON.parse(JSON.stringify(x))
const randomToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('')
const randomCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>ALPHABET[x&31]).join('')
const tokenOf=req=>(req.headers.get('authorization')||'').replace(/^Bearer /,'')
const normalizeCode=value=>String(value??'').toUpperCase().replace(/[-\s]/g,'')
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})
const error=(message,status=400)=>json({error:message},status)
async function body(req){
 if(req.method!=='POST')return {}
 const stream=req.body?.getReader(),decoder=new TextDecoder()
 let raw='',size=0
 if(stream){for(;;){const {done,value}=await stream.read();if(done)break
  size+=value.byteLength
  if(size>64000){await stream.cancel();throw Error('Die Eingabe ist zu groß.')}
  raw+=decoder.decode(value,{stream:true})
 }raw+=decoder.decode()}
 if(raw.length>16000)throw Error('Die Eingabe ist zu groß.')
 const data=JSON.parse(raw||'{}')
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Ungültige Eingabe.')
 return data
}
async function digest(value){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),x=>x.toString(16).padStart(2,'0')).join('')}
function same(a,b){
 if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false
 let diff=0
 for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i)
 return diff===0
}
function studentView(record,id){
 const s=record.room
 // Auch die vollständige Sammlung, die Tafel und fremde Beiträge fehlen bewusst.
 return {question:s.question,state:s.state,limit:s.limit,rev:s.rev,
  mine:s.subs.filter(x=>x.who===id).map(({w,status})=>({w,status}))}
}
function ownerView(record){
 return {room:record.room,participants:record.members.length,expires:record.expires,
  canUndo:!!record.undo.length,canRedo:!!record.redo.length}
}
const ownerActions=new Set('add edit moderate pause end yes no all view newcat rename delcat move remove merge draw batch selectNodes tidy place pin size edge dropEdge reverse correct kind duration clock reveal point resetGame undo redo'.split(' '))
function actionFrom(input){
 const {a,id='',v,n}=input
 if(!ownerActions.has(a)||typeof id!=='string'||id.length>120)throw Error('Diese Aktion ist nicht möglich.')
 if(['add','edit','newcat','rename','correct','batch','edge'].includes(a)&&typeof v!=='string')throw Error('Text fehlt.')
 if(['all','selectNodes'].includes(a)&&(!Array.isArray(v)||v.length>MAX_SUBMISSIONS||v.some(x=>typeof x!=='string'||x.length>48)))throw Error('Ungültige Auswahl.')
 if(a==='place'&&(!v||typeof v!=='object'))throw Error('Ungültige Position.')
 return {a,id,v,n}
}
export class WortwolkeRoom{
 constructor(ctx){this.storage=ctx.storage;this.queue=Promise.resolve()}
 serial(fn){const work=this.queue.then(fn);this.queue=work.catch(()=>{});return work}
 async fetch(req){
  let data
  try{data=await body(req)}catch(e){return error(e.message)}
  const operation=new URL(req.url).pathname.slice(1)
  const supplied=tokenOf(req)
  const key=TOKEN.test(supplied)?await digest(supplied):''
  // Je Code ein Objekt. Alle Lese-/Schreiboperationen einer Sitzung werden serialisiert.
  return this.serial(async()=>{
   let r=await this.storage.get('room')
   if(r&&r.expires<=Date.now()){await this.storage.deleteAll();await this.storage.deleteAlarm();r=null}
   if(operation==='create'){
    if(r)return error('Code belegt.',409)
    let room
    try{
     if(!Number.isInteger(data.limit)||data.limit<1||data.limit>20||typeof data.mod!=='boolean')throw Error('Ungültige Einstellungen.')
     room=createRoom(data.q,false,data.limit,data.mod)
     if(data.words!==undefined){
      if(!Array.isArray(data.words)||data.words.length>100)throw Error('Ungültige Vorlage.')
      const words=data.words.map(w=>clean(w));if(words.length)update(room,'owner',{a:'batch',v:words.join('\n')})
     }
    }catch(e){return error(e.message)}
    const token=randomToken()
    r={room,owner:await digest(token),members:[],expires:Date.now()+TTL,undo:[],redo:[]}
    await Promise.all([this.storage.put('room',r),this.storage.setAlarm(r.expires)])
    return json({...ownerView(r),token},201)
   }
   if(!r)return error('Diese Sitzung ist nicht verfügbar. Prüfe den Code.',404)
   if(operation==='join'){
    if(r.room.state==='end')return error('Diese Sitzung wurde beendet.',410)
    if(r.members.length>=MAX_PARTICIPANTS)return error('Die Sitzung ist voll.',409)
    const token=randomToken(),id=globalThis.WortwolkeModel.uid()
    r.members.push({id,key:await digest(token)})
    await this.storage.put('room',r)
    return json({token,...studentView(r,id)},201)
   }
   const owner=key&&same(key,r.owner)
   const member=key&&r.members.find(m=>same(key,m.key))
   if(operation==='student'||operation==='send'){
    if(!member)return error('Bitte tritt der Sitzung mit dem Code bei.',403)
    if(operation==='send'){
     if(r.room.subs.length>=MAX_SUBMISSIONS)return error('Die Sammlung ist voll.',409)
     try{update(r.room,member.id,{a:'send',v:data.word});r.undo=[];r.redo=[]}
     catch(e){return error(e.message,409)}
     await this.storage.put('room',r)
    }
    return json(studentView(r,member.id))
   }
   // Auch wenn ein Client Pfade oder Rollen manipuliert: Nur der Lehrkraft-Schlüssel gilt.
   if(!owner)return error('Dieser Bereich ist nur für die Lehrkraft.',403)
   if(operation==='owner')return json(ownerView(r))
   if(operation==='delete'){
    await this.storage.deleteAll();await this.storage.deleteAlarm();return json({deleted:true})
   }
   if(operation!=='action')return error('Unbekannter Zugriff.',404)
   try{
    const command=actionFrom(data),{a}=command
    if(r.room.state==='end')throw Error('Diese Sitzung ist beendet.')
    if(a==='undo'||a==='redo'){
     const src=a==='undo'?r.undo:r.redo,dst=a==='undo'?r.redo:r.undo
     if(!src.length)throw Error('Keine Änderung verfügbar.')
     dst.push(r.room);const old=src.pop();old.rev=r.room.rev+1;old.view=r.room.view;r.room=old
    }else{
     const before=clone(r.room)
     const resetOdd=r.room.game.kind==='odd'&&['move','delcat','remove','merge'].includes(a)
     update(r.room,'owner',command)
     if(resetOdd)clearRound(r.room)
     if(r.room.subs.length>MAX_SUBMISSIONS)throw Error('Die Sammlung ist voll.')
     if(a!=='view')r.redo=[]
     if(a==='end')r.undo=[]
     else if(a!=='view'){r.undo.push(before);if(r.undo.length>3)r.undo.shift()}
    }
    if(new TextEncoder().encode(JSON.stringify(r)).length>1500000){
     r.undo=[];r.redo=[]
     if(new TextEncoder().encode(JSON.stringify(r)).length>1500000)throw Error('Die Sammlung ist zu groß.')
    }
    await this.storage.put('room',r)
    return json(ownerView(r))
   }catch(e){return error(e.message,409)}
  })
 }
 async alarm(){
  await this.serial(async()=>{
   const r=await this.storage.get('room')
   if(!r||r.expires<=Date.now()){await this.storage.deleteAll();await this.storage.deleteAlarm()}
   else await this.storage.setAlarm(r.expires)
  })
 }
}
export default {
 async fetch(req,env){
  const origin=req.headers.get('Origin')
  const allowed=String(env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean)
  const cors=origin&&allowed.includes(origin)?{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Vary':'Origin'}:{}
  const finish=res=>{const h=new Headers(res.headers);for(const [k,v] of Object.entries(cors))h.set(k,v);return new Response(res.body,{status:res.status,headers:h})}
  if(origin&&!allowed.includes(origin))return error('Dieser Ursprung ist nicht zugelassen.',403)
  if(req.method==='OPTIONS')return finish(new Response(null,{status:204}))
  try{
   const url=new URL(req.url),path=url.pathname
   if(path==='/api/sessions/status'&&req.method==='GET'){
    const ready=typeof env.TEACHER_SECRET==='string'&&env.TEACHER_SECRET.length>=20&&!!env.ROOMS
    return finish(ready?json({ready:true,service:'wortwolke'}):error('Der Sitzungserver ist noch nicht eingerichtet.',503))
   }
   if(path==='/api/sessions'&&req.method==='POST'){
    if(typeof env.TEACHER_SECRET!=='string'||env.TEACHER_SECRET.length<20)return finish(error('Der Sitzungserver ist noch nicht eingerichtet.',503))
    if(!same(await digest(tokenOf(req)),await digest(env.TEACHER_SECRET)))return finish(error('Das Lehrkraft-Passwort stimmt nicht.',403))
    const data=await body(req)
    for(let i=0;i<8;i++){
     const code=randomCode(),stub=env.ROOMS.get(env.ROOMS.idFromName(code))
     const result=await stub.fetch('https://room/create',{method:'POST',body:JSON.stringify(data)})
     if(result.status===409)continue
     const value=await result.json()
     return finish(json(result.ok?{...value,code}:value,result.status))
    }
    return finish(error('Es konnte kein freier Code erstellt werden. Versuche es erneut.',503))
   }
   const match=path.match(/^\/api\/sessions\/([^/]+)\/(join|student|send|owner|action|delete)$/)
   if(!match)return finish(error('Unbekannte Adresse.',404))
   const code=normalizeCode(match[1]),op=match[2]
   if(!CODE.test(code))return finish(error('Gib den achtstelligen Sitzungscode ein.'))
   if((['student','owner'].includes(op)?'GET':'POST')!==req.method)return finish(error('Ungültige Anfrage.',405))
   const data=await body(req)
   const headers={Authorization:req.headers.get('Authorization')||''}
   const init={method:req.method,headers}
   if(req.method==='POST')init.body=JSON.stringify(data)
   return finish(await env.ROOMS.get(env.ROOMS.idFromName(code)).fetch('https://room/'+op,init))
  }catch{return finish(error('Die Anfrage konnte nicht verarbeitet werden.',400))}
 }
}

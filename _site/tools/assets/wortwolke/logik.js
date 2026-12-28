const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),n=>n.toString(16).padStart(2,'0')).join('')
const clean=(s,n=40)=>{if(typeof s!=='string')throw Error('Text fehlt.');s=s.normalize('NFC').replace(/\s+/gu,' ').trim();if(!s||s.length>n)throw Error('Bitte gib 1 bis '+n+' Zeichen ein.');return s}
const norm=s=>s.toLocaleLowerCase('de')
const check=(x,msg='Diese Aktion ist nicht möglich.')=>{if(!x)throw Error(msg)}
const freshGame=()=>({kind:'sentence',duration:0,until:0,left:0,scores:[0,0],round:0,answer:'',revealed:false})
const games={sentence:'Ein Satz',duel:'Begriffsduell',taboo:'Tabu',odd:'Was passt nicht?'}
const maxNodes=24
const stageH=n=>Math.max(520,Math.ceil(n/3)*205+75)
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
function oddGroups(s){
 const used=s.cats.map(c=>s.terms.filter(t=>t.cat===c.id)).filter(ts=>ts.length)
 return used.length>1?used.filter(ts=>ts.length>=3):[]
}
function initTools(s){
 s.game??=freshGame();s.nodes??=[];s.edges??=[]
 return s
}
function validateTools(s){
 initTools(s)
 const g=s.game
 check(Object.hasOwn(games,g.kind)&&[0,15,30,45,60,90,120].includes(g.duration)&&Number.isSafeInteger(g.until)&&g.until>=0&&Number.isFinite(g.left)&&g.left>=0&&g.left<=120000)
 check(Array.isArray(g.scores)&&g.scores.length===2&&g.scores.every(n=>Number.isSafeInteger(n)&&n>=0)&&Number.isSafeInteger(g.round)&&g.round>=0&&typeof g.revealed==='boolean'&&(!g.answer||s.draw.includes(g.answer)))
 check(Array.isArray(s.nodes)&&s.nodes.length<=maxNodes&&Array.isArray(s.edges)&&s.edges.length<=100)
 const ids=new Set(s.nodes.map(n=>n.id))
 check(ids.size===s.nodes.length&&s.nodes.every(n=>s.terms.some(t=>t.id===n.id)&&Number.isFinite(n.x)&&n.x>=0&&n.x<=840&&Number.isFinite(n.y)&&n.y>=0&&n.y<=stageH(maxNodes)&&[15,18,22].includes(n.size)&&typeof n.pin==='boolean'))
 check(s.edges.every(e=>typeof e.id==='string'&&/^[a-f0-9]{24}$/.test(e.id)&&ids.has(e.from)&&ids.has(e.to)&&e.from!==e.to&&clean(e.text,48)))
 return s
}
function tidy(s){
 const pinned=s.nodes.filter(n=>n.pin)
 const spots=Array.from({length:Math.max(s.nodes.length+3,6)},(_,i)=>({x:140+280*(i%3),y:Math.round((Math.floor(i/3)+.5)*stageH(s.nodes.length)/Math.max(2,Math.ceil(s.nodes.length/3)))}))
 const free=spots.slice(0,Math.max(6,Math.ceil(s.nodes.length/3)*3))
 for(const p of pinned){
  free.sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))
  free.shift()
 }
 free.sort((a,b)=>a.y-b.y||a.x-b.x)
 for(const node of s.nodes)if(!node.pin)Object.assign(node,free.shift())
}
function chooseNodes(s,ids){
 check(ids.length<=maxNodes,'Wähle höchstens 24 Begriffe für ein Netz.')
 const old=s.nodes
 const nodes=ids.map(id=>{check(s.terms.some(t=>t.id===id));return old.find(n=>n.id===id)||{id,size:18,pin:false}})
 s.nodes=nodes;s.netChosen=true
 if(!old.length)tidy(s)
 else{
  const slots={nodes:nodes.map(n=>({...n,pin:n.x!==undefined}))}
  tidy(slots)
  for(const [i,n] of nodes.entries())if(n.x===undefined)Object.assign(n,slots.nodes[i])
 }
 s.edges=s.edges.filter(e=>ids.includes(e.from)&&ids.includes(e.to))
}
function removeLinks(s,id,target){
 if(target&&!s.nodes.some(n=>n.id===target)){
  const node=s.nodes.find(n=>n.id===id);if(node)node.id=target
 }
 s.nodes=s.nodes.filter(n=>n.id!==id)
 const keys=new Set()
 s.edges=s.edges.filter(e=>{
  if(e.from===id)e.from=target
  if(e.to===id)e.to=target
  const key=[e.from,e.to,e.text].join('/')
  if(!e.from||!e.to||e.from===e.to||keys.has(key))return false
  keys.add(key);return true
 })
}
function clearRound(s){
 s.draw=[];Object.assign(s.game,{answer:'',revealed:false,until:0,left:0})
}
function play(s,n){
 const g=s.game
 const pick=pool=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]
 const prior=s.draw
 if(g.kind==='odd'){
  const groups=oddGroups(s)
  check(groups.length,'Du brauchst drei Begriffe einer Gruppe und einen einer anderen.')
  const pool=pick(groups),outsiders=s.terms.filter(t=>t.cat&&t.cat!==pool[0].cat)
  g.answer=pick(outsiders).id
  s.draw=[pick(pool).id,pick(pool).id,pick(pool).id]
  s.draw.splice(Math.floor(Math.random()*4),0,g.answer)
 }else{
  n=g.kind==='duel'?1:g.kind==='taboo'?3:n
  check(Number.isInteger(n)&&n>=(g.kind==='duel'?1:2)&&n<=5&&s.terms.length>=n,'Es sind zu wenige Begriffe freigegeben.')
  if(g.kind==='sentence')s.amount=n
  const pool=[...s.terms]
  const ids=Array.from({length:n},()=>pick(pool).id)
  if(pool.length&&n===prior.length&&ids.every(x=>prior.includes(x)))ids[Math.floor(Math.random()*n)]=pick(pool).id
  if(g.kind==='taboo'&&prior[0]===ids[0])[ids[1],ids[0]]=[ids[0],ids[1]]
  s.draw=ids
 }
 g.round++;g.revealed=false;g.left=0;g.until=g.duration?Date.now()+g.duration*1000:0
}
function toolsAction(s,a,id,v){
 const node=s.nodes.find(n=>n.id===id),g=s.game
 switch(a){
 case 'batch':{
  check(s.state==='open','Die Sammlung ist geschlossen.')
  const names=v.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map(x=>clean(x))
  check(names.length>0&&names.length<=100,'Gib 1 bis 100 Begriffe ein, jeweils in einer Zeile.')
  const seen=new Set(s.terms.flatMap(t=>t.keys))
  const fresh=names.filter(name=>{const k=norm(name);if(seen.has(k))return false;seen.add(k);return true})
  check(fresh.length,'Alle Begriffe sind bereits vorhanden.')
  for(const name of fresh)submit(s,'owner',name,true)
  break}
 case 'selectNodes':chooseNodes(s,[...new Set(v)]);break
 case 'tidy':tidy(s);break
 case 'place':
  check(node&&!node.pin&&Number.isFinite(v.x)&&Number.isFinite(v.y))
  node.x=clamp(v.x,0,840);node.y=clamp(v.y,0,stageH(maxNodes));break
 case 'pin':check(node);node.pin=!node.pin;break
 case 'size':check(node&&[15,18,22].includes(v));node.size=v;break
 case 'edge':{
  const [from,to]=id.split('|')
  check(from!==to&&[from,to].every(k=>s.nodes.some(n=>n.id===k)))
  const text=clean(v,48)
  const old=s.edges.find(e=>e.from===from&&e.to===to)
  if(old)old.text=text
  else{check(s.edges.length<100,'Dein Netz hat schon 100 Pfeile. Lösche einen Pfeil, bevor du einen neuen zeichnest.');s.edges.push({id:uid(),from,to,text})}
  break}
 case 'dropEdge':s.edges=s.edges.filter(e=>e.id!==id);break
 case 'reverse':{
  const e=s.edges.find(e=>e.id===id);check(e&&!s.edges.some(x=>x.from===e.to&&x.to===e.from),'In dieser Richtung gibt es schon einen Pfeil.')
  ;[e.from,e.to]=[e.to,e.from];break}
 case 'correct':{
  const t=s.terms.find(t=>t.id===id),name=clean(v)
  check(t&&!s.terms.some(x=>x!==t&&x.keys.includes(norm(name))),'Diesen Begriff gibt es schon. Nutze „Mit einem anderen Begriff zusammenführen“.')
  t.name=name;if(!t.keys.includes(norm(name)))t.keys.push(norm(name));break}
 case 'kind':check(Object.hasOwn(games,id));g.kind=id;g.round=0;clearRound(s);break
 case 'duration':check([0,15,30,45,60,90,120].includes(+id));g.duration=+id;g.left=g.duration*1000;g.until=0;break
 case 'clock':
  if(g.until>Date.now()){g.left=Math.min(g.duration*1000,g.until-Date.now());g.until=0}
  else{g.until=Date.now()+(g.left||g.duration*1000);g.left=0}
  break
 case 'reveal':g.revealed=true;g.left=0;g.until=0;break
 case 'point':check(['0','1'].includes(id));g.scores[+id]++;break
 case 'resetGame':g.scores=[0,0];g.round=0;clearRound(s);break
 default:throw Error('Unbekannte Aktion.')
 }
}

function createRoom(question, demo=false, limit=5, moderate=true){
 check(Number.isInteger(limit)&&limit>0&&limit<=20)
 const s={id:uid(),question:clean(question,160),demo,limit,moderate:!!moderate,state:'open',view:'cloud',rev:1,terms:[],subs:[],cats:[],draw:[],amount:3,created:Date.now()}
 s.person=uid()
 return initTools(s)
}
function approve(s,sub){
 let term=s.terms.find(t=>t.keys.includes(norm(sub.w)))
 if(!term){term={id:uid(),name:sub.w,keys:[norm(sub.w)],cat:'',count:0};s.terms.push(term)}
 if(sub.who!=='owner'&&s.subs.some(x=>x.who===sub.who&&x.term===term.id)){sub.status='combined';return}
 sub.term=term.id;sub.status='yes';term.count++
}
function submit(s,who,w,own=false){
 check(s.state==='open','Die Sammlung ist geschlossen.')
 w=clean(w)
 if(!own){
 let prev=s.subs.filter(x=>x.who===who)
 check(prev.length<s.limit,'Du hast schon alle deine Begriffe gesendet.')
 check(!prev.some(x=>norm(x.w)===norm(w)),'Diesen Begriff hast du schon gesendet. Probiere einen anderen.')
 }
 const item={id:uid(),who,w,status:'wait'}
 s.subs.push(item)
 if(own||!s.moderate)approve(s,item)
}
function update(s,who,{a,id,v,n}){
 check(s.state!=='end','Diese Sitzung ist beendet.')
 const t=s.terms.find(t=>t.id===id),cat=s.cats.find(c=>c.id===id)
 if(a==='next'){s.person=uid();s.rev++;return}
 if(a==='send')submit(s,who,v)
 else{
 check(who==='owner','Nur für die Lehrkraft.')
 switch(a){
 case 'add':submit(s,who,v,true);break
 case 'edit':s.question=clean(v,160);break
 case 'moderate':s.moderate=!s.moderate;break
 case 'pause':s.state=s.state==='open'?'pause':'open';break
 case 'end':s.state='end';break
 case 'yes':case 'no':case 'all':{
 const items=s.subs.filter(x=>(a==='all'?(Array.isArray(v)&&v.includes(x.id)):x.id===id)&&x.status==='wait')
 check(items.length,'Bereits geprüft.')
 for(const x of items)if(a==='no')x.status='no';else approve(s,x)
 break}
 case 'view':check(['cloud','cats','net','draw'].includes(v));s.view=v;if(v==='net'&&!s.nodes.length&&!s.netChosen&&s.terms.length)chooseNodes(s,s.terms.slice(0,6).map(t=>t.id));break
 case 'newcat':case 'rename':{
 const name=clean(v,32);check(norm(name)!=='nicht zugeordnet','Wähle einen anderen Gruppennamen.');check(!s.cats.some(x=>norm(x.name)===norm(name)&&x.id!==id),'Diesen Gruppennamen gibt es schon. Wähle einen anderen.')
 if(a==='newcat')s.cats.push({id:uid(),name});else{check(cat);cat.name=name}break}
 case 'delcat':check(cat);s.cats=s.cats.filter(x=>x!==cat);for(const x of s.terms)if(x.cat===id)x.cat='';break
 case 'move':check(t&&(v===''||s.cats.some(c=>c.id===v)));t.cat=v;break
 case 'remove':case 'merge':{
 check(t);const target=s.terms.find(x=>x.id===v&&x!==t)
 if(a==='merge'){check(target);target.keys.push(...t.keys);target.count+=t.count-s.subs.filter(x=>x.term===id).length}
 for(const sub of s.subs.filter(x=>x.term===id)){
 delete sub.term
 if(a==='merge'){
 if(sub.who!=='owner'&&s.subs.some(x=>x.who===sub.who&&x.term===target.id))sub.status='combined'
 else{target.count++;sub.term=target.id}
 }else sub.status='no'
 }
 removeLinks(s,id,target?.id);s.terms=s.terms.filter(x=>x!==t);if(s.draw.includes(id))clearRound(s);break}

 case 'draw':play(s,n);break
 default:toolsAction(s,a,id,v)
 }}
 s.rev++
}
function snapshot(s,who){
 if(!s)return null
 const {id,question,limit,state,view,rev,draw,amount,created,demo}=s
 const base={id,question,limit,state,view,rev,created,demo}
 if(state==='end'&&who!=='owner')return {id,state,rev}
 if(who!=='owner'&&who!=='board')return {...base,mine:s.subs.filter(x=>x.who===who).map(({w,status})=>({w,status}))}
 const data={...base,nodes:s.nodes,edges:s.edges,game:s.game,cats:s.cats,terms:s.terms.map(({id,name,cat,count})=>({id,name,cat,count})),draw,amount}
 if(who==='board'&&s.game.kind==='taboo'&&!s.game.revealed&&s.draw.length){data.draw=[];data.privateRound=true}
 if(who==='owner')return {...data,moderate:s.moderate,waiting:s.subs.filter(x=>x.status==='wait').map(({id,w})=>({id,w}))}
 return data
}
if(typeof module!=='undefined')module.exports={uid,createRoom,snapshot,update}

// Dieselbe Fachlogik für die lokale Sitzung und den Sitzungserver.
globalThis.WortwolkeModel={uid,createRoom,snapshot,update,clean,clearRound}

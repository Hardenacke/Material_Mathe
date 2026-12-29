// Kleine gemeinsame Werkzeuge für die Einrichtung und den Abnahmetest.
import {createInterface} from 'node:readline'
import {Writable} from 'node:stream'

export const workerName='material-mathe-wortwolke'
export const pagesSite='https://hardenacke.github.io/Material_Mathe/'
export const pagesOrigin=new URL(pagesSite).origin

// Nur die öffentliche Adresse genau dieses Workers akzeptieren; keine Pfade, Schlüssel oder fremde Hosts.
export function workerAddress(value){
 const url=new URL(String(value).trim())
 if(url.protocol!=='https:'||url.port||url.username||url.password||url.pathname!=='/'||url.search||url.hash||
    !new RegExp('^'+workerName+'\\.[a-z0-9-]+\\.workers\\.dev$').test(url.hostname)){
  throw Error('Erwartet wird die HTTPS-Adresse des Wortwolke-Workers (…workers.dev), ohne weiteren Pfad.')
 }
 return url.origin
}
export function deploymentAddress(output){
 // Wrangler ND-JSON: deploy.worker_name und deploy.targets (siehe Cloudflare-Dokumentation).
 let targets=[]
 for(const line of String(output).split(/\r?\n/)){
  if(!line.trim())continue
  let row
  try{row=JSON.parse(line)}catch{continue}
  if(row?.type==='deploy'&&row.worker_name===workerName&&Array.isArray(row.targets)){
   targets=row.targets.flatMap(x=>{try{return [workerAddress(x)]}catch{return []}})
  }
 }
 const unique=[...new Set(targets)]
 return unique.length===1?unique[0]:''
}

export function validSecret(value){
 return typeof value==='string'&&/^[\x21-\x7e]{20,128}$/.test(value)
}
export async function askLine(message,{hidden=false}={}){
 if(!process.stdin.isTTY||!process.stdout.isTTY)throw Error('Bitte starte das Skript in einem interaktiven Terminal, z. B. in VS Code.')
 const mute=new Writable({write(_chunk,_encoding,done){done()}})
 const input=createInterface({input:process.stdin,output:hidden?mute:process.stdout,terminal:true,historySize:0})
 try{
  if(hidden)process.stdout.write(message)
  return await new Promise((resolve,reject)=>{
   input.once('SIGINT',()=>reject(Error('Einrichtung abgebrochen.')))
   input.once('close',()=>reject(Error('Eingabe abgebrochen.')))
   input.question(hidden?'':message,resolve)
  })
 }finally{input.close();if(hidden)process.stdout.write('\n');mute.end()}
}
export async function readTeacherSecret({fresh=false}={}){
 const secret=await askLine(fresh?'Neues Lehrkraftpasswort (verdeckt): ':'Lehrkraftpasswort (verdeckt): ',{hidden:true})
 if(!validSecret(secret))throw Error('Das Passwort muss 20 bis 128 sichtbare ASCII-Zeichen ohne Leerzeichen enthalten.')
 if(fresh){
  const confirm=await askLine('Passwort wiederholen (verdeckt): ',{hidden:true})
  if(confirm!==secret)throw Error('Die Passwörter stimmen nicht überein. Das Secret wurde nicht geändert.')
 }
 return secret
}

// Die HTTP-Prüfungen folgen keinen Weiterleitungen, damit Zugangsschlüssel niemals an andere Hosts gelangen.
export function sessionApi(base,origin,fetcher=fetch){
 const root=base+'/api/sessions'
 async function request(path,{method='GET',token,data}={}){
  const response=await fetcher(root+path,{method,headers:{Origin:origin,Accept:'application/json',...(token?{Authorization:'Bearer '+token}:{}),...(method==='POST'?{'Content-Type':'application/json'}:{})},body:method==='POST'?JSON.stringify(data||{}):undefined,signal:AbortSignal.timeout(15000),redirect:'error'})
  if(response.headers.get('access-control-allow-origin')!==origin)throw Error('Der Worker erlaubt die Material_Mathe-Adresse nicht (CORS). Prüfe ALLOWED_ORIGINS.')
  let result
  try{result=await response.json()}catch{throw Error('Der Worker antwortet nicht mit der erwarteten API. Prüfe die Worker-Adresse und ob Cloudflare Access den Zugang blockiert.')}
  return {status:response.status,data:result}
 }
 const post=(path,token,data)=>request(path,{method:'POST',token,data})
 async function status(){
  const response=await request('/status')
  if(response.status===503)return false
  if(response.status!==200||response.data?.ready!==true||response.data?.service!=='wortwolke')throw Error('Die Wortwolke-API ist nicht erreichbar oder hat die falsche Version.')
  return true
 }
 async function preflight(){
  const r=await fetcher(root,{method:'OPTIONS',headers:{Origin:origin,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'authorization,content-type'},signal:AbortSignal.timeout(15000),redirect:'error'})
  const headers=(r.headers.get('access-control-allow-headers')||'').toLowerCase().split(',').map(x=>x.trim())
  const methods=(r.headers.get('access-control-allow-methods')||'').toUpperCase().split(',').map(x=>x.trim())
  if(r.status!==204||r.headers.get('access-control-allow-origin')!==origin||!headers.includes('authorization')||!headers.includes('content-type')||!methods.includes('POST'))throw Error('Die Browser-Verbindungsprüfung ist fehlgeschlagen (CORS).')
 }
 return {request,post,status,preflight}
}
const ensure=(condition,message)=>{if(!condition)throw Error(message)}
export async function verifySession(api,password,log=console.log){
 ensure(validSecret(password),'Das Lehrkraftpasswort fehlt oder hat ein ungültiges Format.')
 ensure(await api.status(),'Der Sitzungserver ist noch nicht eingerichtet.')
 await api.preflight()
 log('OK: Sitzungsserver und Browser-Verbindung.')
 let code,owner
 try{
  const created=await api.post('',password,{q:'Technische Test-Sitzung',limit:2,mod:true})
  ensure(created.status===201,created.status===403?'Das Lehrkraftpasswort stimmt nicht.':'Testsitzung konnte nicht erstellt werden (HTTP '+created.status+').')
  code=created.data?.code;owner=created.data?.token
  ensure(/^[A-HJ-NP-Z2-9]{8}$/.test(code)&&/^[a-f0-9]{64}$/.test(owner),'Der Server hat ungültige Sitzungsdaten geliefert.')
  const [a,b]=await Promise.all([api.post('/'+code+'/join'),api.post('/'+code+'/join')])
  ensure(a.status===201&&b.status===201&&/^[a-f0-9]{64}$/.test(a.data.token)&&/^[a-f0-9]{64}$/.test(b.data.token)&&a.data.token!==b.data.token,'Getrennte Lernendenzugänge konnten nicht erstellt werden.')
  const student=a.data.token
  for(const op of ['owner','board']){
   const denied=await api.request('/'+code+'/'+op,{token:student})
   ensure(denied.status===(op==='owner'?403:404),'Unzulässiger Lernendenzugriff wurde nicht blockiert.')
  }
  ensure((await api.post('/'+code+'/action',student,{a:'end'})).status===403,'Ein Lernendenzugang darf die Sitzung nicht verwalten.')
  ensure((await api.post('/'+code+'/send',student,{word:'Testbegriff'})).status===200,'Testbegriff konnte nicht gesendet werden.')
  const view=await api.request('/'+code+'/owner',{token:owner})
  const entry=view.data?.room?.subs?.find(x=>x.w==='Testbegriff')
  ensure(view.status===200&&entry?.status==='wait'&&view.data.participants===2,'Der Testbeitrag ist nicht in der Moderation angekommen.')
  ensure((await api.post('/'+code+'/action',owner,{a:'yes',id:entry.id})).status===200,'Freigabe fehlgeschlagen.')
  const first=await api.request('/'+code+'/student',{token:student}),other=await api.request('/'+code+'/student',{token:b.data.token})
  ensure(first.status===200&&first.data.mine?.[0]?.status==='yes'&&other.status===200&&Array.isArray(other.data.mine)&&other.data.mine.length===0,'Freigabe oder Trennung der Beiträge fehlgeschlagen.')
  log('OK: Zwei getrennte Lernendenzugänge, Beiträge, Freigabe und Zugriffsschutz.')
 }finally{
  if(/^[A-HJ-NP-Z2-9]{8}$/.test(code)&&/^[a-f0-9]{64}$/.test(owner)){
   const deleted=await api.post('/'+code+'/delete',owner)
   ensure(deleted.status===200,'Testsitzung konnte nicht gelöscht werden; sie läuft automatisch ab.')
   ensure((await api.request('/'+code+'/owner',{token:owner})).status===404,'Gelöschte Testsitzung ist weiterhin erreichbar.')
   log('OK: Testsitzung gelöscht.')
  }
 }
}

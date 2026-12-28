// Lokaler Test mit identischer API und kurzlebigem Arbeitsspeicher.
// Kein Ersatz für das produktive Cloudflare-Backend.
import {createServer} from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import path from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import worker,{WortwolkeRoom} from './worker.mjs'
class MemoryObject {
 constructor(){
  const data=new Map();let alarm=null
  const storage={
   get:async k=>structuredClone(data.get(k)),
   put:async(k,v)=>{data.set(k,structuredClone(v))},
   deleteAll:async()=>data.clear(),
   setAlarm:async time=>{clearTimeout(alarm);alarm=setTimeout(()=>this.instance.alarm(),Math.max(1,time-Date.now()));alarm.unref()},
   deleteAlarm:async()=>{clearTimeout(alarm);alarm=null}
  }
  this.instance=new WortwolkeRoom({storage})
 }
 fetch(url,init){return this.instance.fetch(new Request(url,init))}
}
export function localEnv(secret,origins='http://127.0.0.1:8787,http://localhost:8787'){
 const rooms=new Map()
 return {TEACHER_SECRET:secret,ALLOWED_ORIGINS:origins,ROOMS:{
  idFromName:code=>code,get(code){if(!rooms.has(code))rooms.set(code,new MemoryObject());return rooms.get(code)}
 }}
}
const here=path.dirname(fileURLToPath(import.meta.url))
const root=path.resolve(here,'../..')
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.woff2':'font/woff2','.ttf':'font/ttf','.svg':'image/svg+xml'}
export function serve({port=8787,host='127.0.0.1',secret,rootDir=root,extraOrigins=''}={}){
 if(typeof secret!=='string'||secret.length<20)throw Error('Setze TEACHER_SECRET auf mindestens 20 zufällige ASCII-Zeichen.')
 const origins=['http://127.0.0.1:'+port,'http://localhost:'+port,extraOrigins].filter(Boolean).join(',')
 const env=localEnv(secret,origins)
 return createServer(async(req,res)=>{
  try{
   const url=new URL(req.url,'http://127.0.0.1:'+port)
   if(url.pathname.startsWith('/api/')){
    const parts=[];let size=0
    for await(const part of req){size+=part.length;if(size>64000){res.writeHead(413);res.end();return}parts.push(part)}
    const request=new Request(url,{method:req.method,headers:req.headers,body:['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(parts)})
    const response=await worker.fetch(request,env)
    res.writeHead(response.status,Object.fromEntries(response.headers))
    res.end(Buffer.from(await response.arrayBuffer()));return
   }
   if(url.pathname==='/'||url.pathname==='/Material_Mathe/'){res.writeHead(302,{Location:'/Material_Mathe/tools/Wortwolke.html'});res.end();return}
   // Serve only the tool directory. Never expose backend/configuration secrets.
   const relative=decodeURIComponent(url.pathname).replace(/^\/Material_Mathe\//,'').replace(/^\//,'')
   const file=path.resolve(rootDir,relative),tools=path.resolve(rootDir,'tools')
   if(!file.startsWith(tools+path.sep)||!(await stat(file)).isFile()){res.writeHead(404);res.end();return}
   const type=mime[path.extname(file)]||'application/octet-stream'
   res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'})
   if(relative==='tools/assets/wortwolke/config.js'){
    res.end('globalThis.WortwolkeConfig={apiBase:location.origin}');return
   }
   res.end(await readFile(file))
  }catch{res.writeHead(404);res.end()}
 }).listen(port,host)
}
if(process.argv[1]&&pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url){
 const port=Number(process.env.PORT||8787),secret=process.env.TEACHER_SECRET
 serve({port,secret,host:process.env.HOST||'127.0.0.1'})
 console.log('Lokaler Test: http://127.0.0.1:'+port+'/Material_Mathe/tools/Wortwolke.html')
}

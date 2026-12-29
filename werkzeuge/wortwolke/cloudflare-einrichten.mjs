// Einmalige, interaktive Einrichtung im eigenen Cloudflare-Konto. Kein automatischer Git-Push.
import {spawnSync} from 'node:child_process'
import {readFile,mkdtemp,rm,rmdir,writeFile,rename,access} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,dirname,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {randomUUID} from 'node:crypto'
import {setTimeout as delay} from 'node:timers/promises'
import {workerName,pagesOrigin,workerAddress,deploymentAddress,askLine,readTeacherSecret,sessionApi,verifySession,validSecret} from './cloudflare-tools.mjs'

const here=dirname(fileURLToPath(import.meta.url))
const root=resolve(here,'../..')
const configPath=join(root,'tools/assets/wortwolke/config.js')
function run(command,args,options={}){
 const result=spawnSync(command,args,{cwd:here,stdio:'inherit',...options})
 if(result.error||result.status!==0)throw Error('Befehl fehlgeschlagen: '+command+' '+args.join(' ')+'. Die Website-Konfiguration wurde nicht geändert.')
}
function wrangler(args,{env:extra={},input}={}){
 const env={...process.env,...extra}
 // Keine versehentliche Geheimnisweitergabe über die Umgebung; Wrangler erhält ein neues Secret nur über stdin.
 delete env.TEACHER_SECRET
 run(process.platform==='win32'?'npx.cmd':'npx',
  ['--yes','wrangler@4',...args],{env,shell:process.platform==='win32',...(input===undefined?{}:{stdio:['pipe','inherit','inherit'],input:input+'\n'})})
}
export function configAddress(source){
 const match=String(source).match(/globalThis\.WortwolkeConfig\s*=\s*\{\s*apiBase\s*:\s*(['"])([^'"]*)\1\s*\}\s*;?/)
 if(!match)throw Error('config.js hat ein unerwartetes Format. Bitte prüfe die Datei manuell.')
 return match[2]
}
export function configText(base){
 return "// Öffentliche HTTPS-Adresse des eigenen Workers. Keine Passwörter oder Zugriffsschlüssel.\n"+
        "globalThis.WortwolkeConfig={apiBase:"+JSON.stringify(workerAddress(base))+"}\n"
}
async function saveConfig(base){
 // Erst nach dem vollständigen Server-Test wird die Datei atomar ersetzt.
 const tmp=configPath+'.'+randomUUID()+'.tmp'
 try{await writeFile(tmp,configText(base),{flag:'wx'});await rename(tmp,configPath)}
 finally{await rm(tmp,{force:true})}
}
async function waitStatus(api,{requireReady=false}={}){
 let last
 for(let i=0;i<4;i++){
  try{
   const ready=await api.status()
   if(ready||!requireReady)return ready
   last=Error('Der Sitzungserver ist noch nicht bereit.')
  }catch(e){last=e}
  if(i<3)await delay(2000)
 }
 throw last
}
// Der Ablauf ist separat testbar, ohne eine Cloudflare-Installation oder Cloudflare-Konto.
export async function activateWorker({base,api=sessionApi(base,pagesOrigin),readSecret=readTeacherSecret,storeSecret,save=saveConfig,statusCheck=waitStatus,log=console.log}){
 base=workerAddress(base)
 const ready=await statusCheck(api)
 log(ready?'Ein Lehrkraftpasswort ist bereits gesetzt und bleibt unverändert.':'Lege ein neues, langes Passwort fest und speichere es in deinem Passwortmanager.')
 const password=await readSecret({fresh:!ready})
 if(!validSecret(password))throw Error('Das Passwort ist zu kurz oder enthält ungültige Zeichen.')
 if(!ready){
  await storeSecret(password)
  await statusCheck(api,{requireReady:true})
 }
 await verifySession(api,password,log)
 await save(base)
}
async function localChecks(){
 if(Number(process.versions.node.split('.')[0])<24)throw Error('Installiere Node.js ab Version 24 (LTS): https://nodejs.org/')
 const config=await readFile(join(here,'wrangler.toml'),'utf8')
 if(!config.includes('name = "'+workerName+'"')||!config.includes('ALLOWED_ORIGINS = "'+pagesOrigin+'"')||!config.includes('new_sqlite_classes = ["WortwolkeRoom"]')){
  throw Error('wrangler.toml ist nicht für das Material_Mathe-Wortwolke konfiguriert.')
 }
 const current=configAddress(await readFile(configPath,'utf8'))
 for(const file of ['worker.mjs','api.test.mjs','cloudflare-setup.test.mjs','../../tools/Wortwolke.html','../../tools/Wortwolke_Mitmachen.html'])await access(resolve(here,file))
 run(process.execPath,['--test','api.test.mjs','cloudflare-setup.test.mjs'])
 console.log('OK: Dateien und lokale Funktionstests.')
 return current
}
async function main(){
 if(process.argv.slice(2).some(x=>x!=='--check'))throw Error('Aufruf: node werkzeuge/wortwolke/cloudflare-einrichten.mjs [--check]')
 console.log('Wortwolke · Cloudflare-Einrichtung')
 const current=await localChecks()
 if(process.argv.includes('--check')){
  console.log('Lokaler Check erfolgreich. Es wurde nichts veröffentlicht oder verändert.');return
 }
 if(!process.stdin.isTTY||!process.stdout.isTTY)throw Error('Starte die Einrichtung im Terminal von VS Code.')
 console.log('Voraussetzung: eigenes Cloudflare-Konto, Workers & Pages aktiviert und schulisch freigegebene Nutzung.')
 console.log('Das Skript meldet dich an, veröffentlicht nur den Worker '+workerName+' und prüft diesen. Es verändert keine Tarife und führt keinen Git-Push aus.')
 if(await askLine('Mit Cloudflare verbinden? Tippe JA: ')!=='JA'){console.log('Abgebrochen.');return}
 wrangler(['login'])
 wrangler(['whoami'])
 if(await askLine('Prüfe das angezeigte Cloudflare-Konto. Worker in diesem Konto bereitstellen/aktualisieren? Tippe JA: ')!=='JA'){console.log('Abgebrochen. Kein Worker veröffentlicht.');return}
 const dir=await mkdtemp(join(tmpdir(),'wortwolke-deploy-'))
 const path=join(dir,'deploy.ndjson')
 let base
 try{
  wrangler(['deploy','--strict'],{env:{WRANGLER_OUTPUT_FILE_PATH:path}})
  let output=''
  try{output=await readFile(path,'utf8')}catch{/* Fallback: die vom CLI angezeigte öffentliche Worker-Adresse. */}
  base=deploymentAddress(output)
 }finally{await rm(path,{force:true});await rmdir(dir)}
 if(!base)base=workerAddress(await askLine('Kopiere die angezeigte öffentliche Worker-HTTPS-Adresse hierher: '))
 console.log('Worker: '+base)
 if(current&&current.replace(/\/+$/,'')!==base){
  console.log('Bisher war eine andere Serveradresse in config.js eingetragen.')
  if(await askLine('Die bisherige Adresse nach erfolgreichem Test ersetzen? Tippe JA: ')!=='JA'){console.log('Abgebrochen. Die Website-Konfiguration bleibt unverändert.');return}
 }
 await activateWorker({base,storeSecret:password=>wrangler(['secret','put','TEACHER_SECRET'],{input:password})})
 console.log('\nCloudflare ist vorbereitet und der Sitzungsserver erfolgreich getestet.')
 console.log('Die öffentliche Adresse wurde in tools/assets/wortwolke/config.js gespeichert. Keine Geheimnisse wurden in Projektdateien geschrieben.')
 console.log('Jetzt den GitHub-Pages-Build prüfen, committen und selbst veröffentlichen (siehe README).')
 console.log('Nach dem Pages-Deploy: node werkzeuge/wortwolke/check-live.mjs')
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 main().catch(e=>{console.error('\nEinrichtung gestoppt: '+e.message);console.error('Bei Problemen siehe werkzeuge/wortwolke/README.md. Ein bereits veröffentlichter Worker bleibt bestehen.');process.exitCode=1})
}

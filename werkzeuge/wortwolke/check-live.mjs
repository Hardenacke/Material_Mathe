// Nach Veröffentlichung aus Material_Mathe ausführen. Erstellt und löscht eine isolierte Testsitzung.
import assert from 'node:assert/strict'
import '../../tools/assets/wortwolke/config.js'
import {pagesSite,readTeacherSecret,sessionApi,verifySession,validSecret} from './cloudflare-tools.mjs'
import {configAddress} from './cloudflare-einrichten.mjs'
const local=process.argv.includes('--local')
const site=local?'http://127.0.0.1:8787/Material_Mathe/':pagesSite
const origin=new URL(site).origin
const base=local?origin:String(globalThis.WortwolkeConfig?.apiBase||'').replace(/\/+$/,'')
async function verifyPage(name){
 const r=await fetch(site+'tools/'+name,{cache:'no-store',signal:AbortSignal.timeout(15000)})
 assert.equal(r.status,200,name+' nicht erreichbar.')
 return r.text()
}
try{
 if(!local){
  const url=URL.canParse(base)?new URL(base):null
  assert.ok(url?.protocol==='https:'&&url.origin===base,'Trage zuerst die öffentliche HTTPS-Worker-Adresse in config.js ein.')
 }
 const teacher=await verifyPage('Wortwolke.html'),studentPage=await verifyPage('Wortwolke_Mitmachen.html')
 assert.match(teacher,/labor\.js/);assert.match(studentPage,/beitreten\.js/);assert.doesNotMatch(studentPage,/src="[^"]*\/labor\.js"/)
 const config=await verifyPage('assets/wortwolke/config.js')
 assert.ok(local?config.includes('location.origin'):configAddress(config).replace(/\/+$/,'')===base,'Veröffentlichte config.js stimmt nicht mit dem Zielserver überein.')
 console.log('OK: Lehrkraftseite, Schülerseite und Konfiguration sind erreichbar.')
 console.log('Zielserver: '+base)
 const password=process.env.TEACHER_SECRET??await readTeacherSecret()
 if(!validSecret(password))throw Error('Das Lehrkraftpasswort fehlt oder hat ein ungültiges Format.')
 await verifySession(sessionApi(base,origin),password)
 console.log('Alle Prüfungen bestanden. Prüfe abschließend mit zwei realen Geräten und der iPad-Kamera.')
}catch(e){console.error('Prüfung fehlgeschlagen: '+e.message);process.exitCode=1}

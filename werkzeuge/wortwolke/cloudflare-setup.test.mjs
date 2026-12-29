import test from 'node:test'
import assert from 'node:assert/strict'
import worker from './worker.mjs'
import {localEnv} from './local-server.mjs'
import {workerAddress,deploymentAddress,pagesOrigin,workerName,sessionApi,verifySession,validSecret} from './cloudflare-tools.mjs'
import {activateWorker,configText,configAddress} from './cloudflare-einrichten.mjs'

const base='https://'+workerName+'.testkonto.workers.dev'
const QA='Technischer-QA-Test-12345-kein-echtes-Passwort'
const quiet=()=>{}
function fake(secret=''){
 const env=localEnv(secret,pagesOrigin),calls=[]
 const api=sessionApi(base,pagesOrigin,async(url,init)=>{
  assert.equal(new URL(url).origin,base)
  assert.equal(init.redirect,'error')
  calls.push({path:new URL(url).pathname,method:init.method})
  return worker.fetch(new Request(url,init),env)
 })
 return {api,env,calls}
}
test('Nur die richtige öffentliche Worker-Adresse wird akzeptiert',()=>{
 assert.equal(workerAddress(base+'/'),base)
 for(const x of ['http://'+workerName+'.testkonto.workers.dev',base+'/api',base+'?token=abc',base+'#test',base+'.evil.invalid','https://user:pw@'+new URL(base).hostname,'https://andere-app.testkonto.workers.dev','https://'+workerName+'-testkonto-workers-dev.evil.invalid']){
  assert.throws(()=>workerAddress(x))
 }
})
test('Strukturierter Wrangler-Output: eindeutiger Deployment-Target, keine Preview- oder fremden URLs',()=>{
 const line=x=>JSON.stringify(x)
 const info=line({type:'wrangler-session',version:1})
 const deployed=line({type:'deploy',version:1,worker_name:workerName,targets:[base,'https://anderer-worker.testkonto.workers.dev']})
 assert.equal(deploymentAddress(info+'\n'+deployed+'\n'),base)
 assert.equal(deploymentAddress(info+'\n'+line({type:'deploy',worker_name:'anderer-worker',targets:[base]})),'')
 assert.equal(deploymentAddress(info+'\n'+line({type:'deploy',worker_name:workerName,targets:[base,'https://'+workerName+'.andereskonto.workers.dev']})),'')
 assert.equal(deploymentAddress('kein JSON'), '')
})
test('Konfiguration enthält ausschließlich die öffentliche URL; Passwortprüfung',()=>{
 const text=configText(base)
 assert.equal(configAddress(text),base)
 assert.ok(!text.includes(QA))
 assert.throws(()=>configText(base+'?secret='+QA))
 assert.throws(()=>configAddress('unbekanntes Format'))
 assert.ok(validSecret(QA))
 for(const s of ['kurz','a'.repeat(19),'a'.repeat(20)+'\n','a'.repeat(20)+'ü','a'.repeat(20)+' '])assert.equal(validSecret(s),false)
})
test('Neue Einrichtung prüft beide Rollen und speichert erst nach Löschen der Testsitzung',async()=>{
 const {api,env,calls}=fake()
 let stored=0,saved=''
 await activateWorker({base,api,log:quiet,readSecret:async({fresh})=>{assert.equal(fresh,true);return QA},storeSecret:async(p)=>{stored++;env.TEACHER_SECRET=p},save:async(v)=>{
  assert.ok(calls.some(c=>c.path.endsWith('/delete')))
  saved=v
 }})
 assert.equal(stored,1)
 assert.equal(saved,base)
 assert.equal(calls.filter(c=>c.path.endsWith('/join')).length,2)
})
test('Vorhandenes Passwort wird nicht geändert',async()=>{
 const {api}=fake(QA)
 let saved=false
 await activateWorker({base,api,log:quiet,readSecret:async({fresh})=>{assert.equal(fresh,false);return QA},storeSecret:()=>assert.fail('kein Zurücksetzen'),save:()=>{saved=true}})
 assert.ok(saved)
})
test('Falsches Passwort: weder bestehendes Secret noch config.js wird geändert',async()=>{
 const {api}=fake(QA)
 await assert.rejects(activateWorker({base,api,log:quiet,readSecret:async()=>QA+'falsch',storeSecret:()=>assert.fail('kein Zurücksetzen'),save:()=>assert.fail('kein Speichern')}),/passwort stimmt nicht/i)
})
test('Falsches CORS: kein Passwort abfragen und keine Konfiguration speichern',async()=>{
 const {api,env}=fake()
 env.ALLOWED_ORIGINS='https://falsch.invalid'
 await assert.rejects(activateWorker({base,api,log:quiet,statusCheck:a=>a.status(),readSecret:()=>assert.fail('kein Passwort'),storeSecret:()=>assert.fail('kein Secret'),save:()=>assert.fail('kein Speichern')}),/CORS/)
})
test('Fehler im Sitzungstest: Testdaten werden gelöscht, config bleibt unverändert',async()=>{
 const {api,calls}=fake(QA)
 const post=api.post
 api.post=(path,...args)=>path.endsWith('/send')?Promise.resolve({status:500,data:{}}):post(path,...args)
 await assert.rejects(activateWorker({base,api,log:quiet,readSecret:async()=>QA,storeSecret:()=>assert.fail('kein Zurücksetzen'),save:()=>assert.fail('kein Speichern')}),/Testbegriff/)
 assert.ok(calls.some(c=>c.path.endsWith('/delete')))
})
test('Fehlendes oder zu kurzes Passwort wird vor dem Upload abgefangen',async()=>{
 const {api}=fake()
 await assert.rejects(activateWorker({base,api,log:quiet,readSecret:async()=> 'kurz',storeSecret:()=>assert.fail('kein Upload'),save:()=>assert.fail('kein Speichern')}),/Passwort/)
})
test('Redirect wird mit Authentifizierung nicht verfolgt',async()=>{
 const seen=[]
 const api=sessionApi(base,pagesOrigin,async(url,init)=>{
  seen.push({url,redirect:init.redirect})
  throw Error('redirect rejected')
 })
 await assert.rejects(verifySession(api,QA,quiet),/redirect rejected/)
 assert.deepEqual(seen,[{url:base+'/api/sessions/status',redirect:'error'}])
})

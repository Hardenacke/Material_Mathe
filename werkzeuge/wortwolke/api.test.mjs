import test from 'node:test'
import assert from 'node:assert/strict'
import worker from './worker.mjs'
import {localEnv} from './local-server.mjs'
const password='QA-only-not-a-real-password-12345'
const env=localEnv(password)
const request=async(path,{method='GET',token,data,origin}={})=>{
 const r=await worker.fetch(new Request('https://example.test/api/sessions'+path,{method,headers:{...(token?{Authorization:'Bearer '+token}:{}),...(origin?{Origin:origin}:{})},body:method==='POST'?JSON.stringify(data||{}):undefined}),env)
 return {status:r.status,data:await r.json()}
}
const post=(path,token,data)=>request(path,{method:'POST',token,data})
const create=(question='Welche Eigenschaften hat eine Parabel?')=>post('',password,{q:question,limit:2,mod:true,words:['Scheitelpunkt']})
test('Beitritt und Rechte getrennt, zwei unabhängige Lernende, Moderation, Synchronisierung und Löschung',async()=>{
 assert.equal((await post('', 'falsch',{q:'Test',limit:2,mod:true})).status,403)
 assert.equal((await request('',{method:'POST',token:password,data:{q:'Test',limit:2,mod:true},origin:'https://falsch.invalid'})).status,403)
 const r=await create(),{code,token:owner}=r.data
 assert.equal(r.status,201);assert.match(code,/^[A-HJ-NP-Z2-9]{8}$/);assert.match(owner,/^[a-f0-9]{64}$/)
 assert.equal((await post('/INVALID!/join')).status,400)
 const a=await post('/'+code+'/join'),b=await post('/'+code+'/join')
 assert.equal(a.status,201);assert.equal(b.status,201);assert.notEqual(a.data.token,b.data.token)
 const student=a.data.token,other=b.data.token
 const read=(op,token)=>request('/'+code+'/'+op,{token})
 const change=(token,data)=>post('/'+code+'/action',token,data)
 const send=(token,word)=>post('/'+code+'/send',token,{word})
 for(const wrong of [undefined,code,student,other,'0'.repeat(64)]){
  assert.equal((await read('owner',wrong)).status,403)
  assert.equal((await change(wrong,{a:'end'})).status,403)
  assert.equal((await post('/'+code+'/delete',wrong)).status,403)
 }
 assert.equal((await read('student',owner)).status,403)
 assert.equal((await read('student',code)).status,403)
 assert.equal((await post('/'+code+'/board',student)).status,404)
 const first=await send(student,'Symmetrieachse');assert.equal(first.status,200)
 assert.deepEqual(Object.keys(first.data).sort(),['limit','mine','question','rev','state'])
 assert.deepEqual(first.data.mine,[{w:'Symmetrieachse',status:'wait'}])
 assert.deepEqual((await read('student',other)).data.mine,[])
 assert.equal((await send(student,' symmetrieachse ')).status,409)
 const results=await Promise.all([send(student,'Öffnung'),send(student,'Streckung')])
 assert.deepEqual(results.map(x=>x.status).sort(),[200,409])
 assert.equal((await send(other,'Scheitelpunkt')).status,200)
 let view=(await read('owner',owner)).data
 assert.equal(view.participants,2);assert.equal(view.room.subs.length,4)
 let id=view.room.subs.find(x=>x.w==='Symmetrieachse').id
 assert.equal((await change(owner,{a:'yes',id})).status,200)
 assert.equal((await read('student',student)).data.mine[0].status,'yes')
 view=(await read('owner',owner)).data;assert.ok(view.room.terms.some(x=>x.name==='Symmetrieachse'))
 assert.equal((await change(owner,{a:'pause'})).status,200);assert.equal((await send(other,'Kürzen')).status,409)
 assert.equal((await change(owner,{a:'undo'})).status,200);assert.equal((await read('student',other)).data.state,'open')
 assert.equal((await change(owner,{a:'redo'})).status,200);assert.equal((await read('student',other)).data.state,'pause')
 assert.equal((await change(owner,{a:'pause'})).status,200)
 assert.equal((await change(owner,{a:'newcat',v:'Form'})).status,200)
 assert.equal((await change(owner,{a:'view',v:'net'})).status,200)
 assert.equal((await change(owner,{a:'view',v:'draw'})).status,200)
 assert.equal((await change(owner,{a:'draw',n:2})).status,200)
 assert.equal((await read('student',student)).data.terms,undefined)
 const second=await create('Was ist ein Bruch?'),different=second.data
 assert.notEqual(different.code,code)
 assert.equal((await request('/'+different.code+'/owner',{token:owner})).status,403)
 assert.equal((await request('/'+different.code+'/student',{token:student})).status,403)
 assert.equal((await change(owner,{a:'end'})).status,200)
 assert.equal((await post('/'+code+'/join')).status,410)
 assert.equal((await send(other,'Verschiebung')).status,409)
 assert.equal((await read('student',student)).data.state,'end')
 assert.equal((await post('/'+code+'/delete',owner)).status,200)
 assert.equal((await read('owner',owner)).status,404)
 assert.equal((await read('student',student)).status,404)
})
test('Ablaufzeit erzwingt Löschung, ungültige Daten ändern die Sitzung nicht',async()=>{
 const r=await create(),{code,token}=r.data
 const old=Date.now
 try{
  Date.now=()=>old()+9*60*60*1000
  assert.equal((await request('/'+code+'/owner',{token})).status,404)
  assert.equal((await post('/'+code+'/join')).status,404)
 }finally{Date.now=old}
 const invalid=await post('',password,{q:'Test',limit:21,mod:true})
 assert.equal(invalid.status,400)
})
test('Öffentliche Verbindungsprüfung bestätigt nur den eingerichteten Sitzungserver',async()=>{
 const checkStatus=(e,origin='http://127.0.0.1:8787')=>worker.fetch(new Request('https://example.test/api/sessions/status',{headers:{Origin:origin}}),e)
 const ready=await checkStatus(env)
 assert.equal(ready.status,200)
 assert.equal(ready.headers.get('access-control-allow-origin'),'http://127.0.0.1:8787')
 assert.deepEqual(await ready.json(),{ready:true,service:'wortwolke'})
 assert.equal((await checkStatus(localEnv(''))).status,503)
 assert.equal((await checkStatus({...env,ROOMS:null})).status,503)
 assert.equal((await checkStatus(env,'https://falsch.invalid')).status,403)
})
test('32 Lernende können gleichzeitig beitreten und getrennte Beiträge senden',async()=>{
 const active=await create(),{code,token:owner}=active.data
 const students=await Promise.all(Array.from({length:32},()=>post('/'+code+'/join')))
 assert.ok(students.every(r=>r.status===201))
 assert.equal(new Set(students.map(r=>r.data.token)).size,32)
 const sent=await Promise.all(students.map((r,i)=>post('/'+code+'/send',r.data.token,{word:'Begriff '+(i+1)})))
 assert.ok(sent.every(r=>r.status===200))
 const view=(await request('/'+code+'/owner',{token:owner})).data
 assert.equal(view.participants,32)
 assert.equal(view.room.subs.filter(x=>x.status==='wait').length,32)
 for(const [i,student] of students.entries()){
  const data=(await request('/'+code+'/student',{token:student.data.token})).data
  assert.deepEqual(data.mine,[{w:'Begriff '+(i+1),status:'wait'}])
 }
 assert.equal((await post('/'+code+'/delete',owner)).status,200)
})

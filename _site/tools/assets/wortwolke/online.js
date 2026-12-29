const LiveLabor=(()=>{
 const base=String(globalThis.WortwolkeConfig?.apiBase||'').replace(/\/+$/,'')
 const configured=base.startsWith('https://')||(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base)&&location.protocol==='http:')
 const normalize=value=>String(value??'').toUpperCase().replace(/[-\s]/g,'')
 const display=value=>value.slice(0,4)+' '+value.slice(4)
 const valid=value=>/^[A-HJ-NP-Z2-9]{8}$/.test(value)
 const sessionKey=(role)=>'material-mathe-wortwolke-online-'+role
 function read(role){try{const x=JSON.parse(sessionStorage.getItem(sessionKey(role)));return x&&valid(x.code)&&/^[a-f0-9]{64}$/.test(x.token)?x:null}catch{return null}}
 function write(role,value){try{if(value)sessionStorage.setItem(sessionKey(role),JSON.stringify(value));else sessionStorage.removeItem(sessionKey(role))}catch{}}
 async function request(path,{method='GET',token,data}={}){
  if(!configured)throw Error('Gemeinsame Sitzungen sind noch nicht eingerichtet. Frage deine Lehrkraft.')
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),9000)
  try{
   const headers={'Accept':'application/json'}
   if(token)headers.Authorization='Bearer '+token
   if(method==='POST')headers['Content-Type']='application/json'
   const response=await fetch(base+'/api/sessions'+path,{method,headers,body:method==='POST'?JSON.stringify(data||{}):undefined,cache:'no-store',credentials:'omit',signal:controller.signal})
   const result=await response.json()
   if(!response.ok){const e=Error(result.error||'Die Anfrage ist fehlgeschlagen.');e.status=response.status;throw e}
   return result
  }catch(e){if(e.status)throw e;throw Error('Keine Verbindung zur Sitzung. Versuche es erneut.')}
  finally{clearTimeout(timeout)}
 }
 const at=(s,op,options)=>request('/'+s.code+'/'+op,{token:s.token,...options})
 return {configured,normalize,display,valid,read,write,
  status:async()=>{const result=await request('/status');if(result.ready!==true||result.service!=='wortwolke')throw Error('Der Sitzungserver ist noch nicht bereit.');return result},
  create:(settings,password)=>request('',{method:'POST',token:password,data:settings}),
  join:code=>request('/'+code+'/join',{method:'POST'}),
  owner:s=>at(s,'owner'),student:s=>at(s,'student'),
  action:(s,data)=>at(s,'action',{method:'POST',data}),
  send:(s,word)=>at(s,'send',{method:'POST',data:{word}}),
  delete:s=>at(s,'delete',{method:'POST'})}
})()

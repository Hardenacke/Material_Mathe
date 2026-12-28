(()=>{
 const root=document.querySelector('#joinApp')
 const L=LiveLabor
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
 let session=L.read('student'),state=null,busy=false,polling=false,feedback='',error='',interval
 const inputCode=L.normalize(new URL(location.href).searchParams.get('code'))
 if(session&&inputCode&&session.code!==inputCode){session=null}
 function joined(){
  const s=state
  if(s.state==='end')return '<section class="panel join-card"><span class="badge paused">Beendet</span><h1>Danke fürs Mitmachen!</h1><p>Die Sitzung ist beendet. Du kannst keine weiteren Begriffe senden.</p><button class="secondary" data-leave>Zu einer neuen Sitzung</button></section>'
  const sent=s.mine.length,left=Math.max(0,s.limit-sent),allow=s.state==='open'&&left>0
  const label={yes:'In der Sammlung',no:'Nicht in der Sammlung',wait:'Wird noch geprüft',combined:'Zählt nur einmal'}
  return '<section class="panel join-card"><div class="row spread"><span class="badge '+(allow?'':'paused')+'">'+(s.state==='pause'?'Pause':left?'Du bist dran':'Geschafft!')+'</span><span class="muted join-id">'+L.display(session.code)+'</span></div><h1>'+esc(s.question)+'</h1>'+
   '<p>'+(!left?'Danke für deine Ideen!':s.state==='pause'?'Warte, bis deine Lehrkraft die Sammlung wieder öffnet.':'Welcher Begriff passt zur Frage?')+'</p>'+
   '<form id="sendForm" class="stack"><label for="studentWord">Dein Begriff</label><input id="studentWord" name="word" maxlength="40" autocomplete="off" placeholder="Begriff eingeben" required '+(allow?'':'disabled')+'><small>Nenne keine Namen oder persönlichen Daten.</small><button class="primary" '+(allow?'':'disabled')+'>'+(left?'Begriff senden':'Fertig')+'</button></form>'+
   '<div class="meter"><div class="track" aria-hidden="true"><i style="width:'+100*sent/s.limit+'%"></i></div><small>'+sent+' von '+s.limit+' Begriffen gesendet</small></div>'+
   (sent?'<div class="own-terms"><h2>Deine Begriffe</h2>'+s.mine.map(x=>'<div class="row receipt"><b class="grow">'+esc(x.w)+'</b><small class="result '+esc(x.status)+'">'+esc(label[x.status])+'</small></div>').join('')+'</div>':'')+
   '<p class="muted">Die Beiträge der Klasse zeigt deine Lehrkraft an der Tafel.</p><button class="secondary" data-leave>Sitzung verlassen</button></section>'
 }
 function render(){
  const prior=document.querySelector('#studentWord')?.value,focus=document.activeElement?.id
  root.innerHTML=(state&&session?joined():
   '<section class="panel join-card"><h1>Mach mit!</h1><p>Gib den Sitzungscode deiner Lehrkraft ein.</p><form id="joinForm" class="stack"><label for="joinCode">Sitzungscode</label><input id="joinCode" name="code" maxlength="10" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD 2345" value="'+esc(inputCode?L.display(inputCode):'')+'" required><button class="primary" '+(!L.configured?'disabled':'')+'>Sitzung beitreten</button></form></section>')+
   '<p id="joinError" role="alert" class="join-error">'+esc(error||(!L.configured?'Gemeinsame Sitzungen sind noch nicht eingerichtet. Frage deine Lehrkraft.':''))+'</p><p id="joinFeedback" role="status" class="join-feedback">'+esc(feedback)+'</p>'
  const word=document.querySelector('#studentWord')
  if(word&&prior!==undefined){word.value=prior;if(focus==='studentWord'&&!word.disabled)word.focus()}
 }
 function showMessage(msg,ok=false){error=ok?'':msg;feedback=ok?msg:'';const e=document.querySelector('#joinError'),f=document.querySelector('#joinFeedback');if(e)e.textContent=error;if(f)f.textContent=feedback}
 function setSession(s){session=s;L.write('student',s)}
 async function refresh(){
  if(!session||busy||polling)return
  polling=true;const current=session
  try{
   const next=await L.student(current)
   if(session!==current||busy||state&&next.rev<state.rev)return
   if(!state||JSON.stringify(state)!==JSON.stringify(next)||error){state=next;error='';render()}
  }catch(e){if(session!==current)return;if([403,404,410].includes(e.status)){setSession(null);state=null;error=e.message;render()}else showMessage(e.message)}
  finally{polling=false}
 }
 function lock(form,isLocked){for(const el of form.elements)el.disabled=isLocked;form.setAttribute('aria-busy',String(isLocked))}
 root.addEventListener('submit',async e=>{
  e.preventDefault();if(busy)return
  const form=e.target,data=new FormData(form);busy=true;lock(form,true);showMessage('')
  try{
   if(form.id==='joinForm'){
    const code=L.normalize(data.get('code'))
    if(!L.valid(code))throw Error('Prüfe den Code. Er besteht aus acht Buchstaben oder Ziffern.')
    const saved=L.read('student')
    if(saved?.code===code){
     try{state=await L.student(saved);setSession(saved)}
     catch(e){if(![403,404,410].includes(e.status))throw e;L.write('student',null);throw e}
    }else{
     const result=await L.join(code)
     const {token,...view}=result;setSession({code,token});state=view
    }
    // Der Beitrittscode enthält keine Zugangsdaten. Das Teilnehmertoken bleibt in diesem Tab.
    const url=new URL(location.href);url.searchParams.set('code',code);history.replaceState(null,'',url)
    showMessage('Du bist dabei!',true);render();document.querySelector('#studentWord')?.focus()
   }else if(form.id==='sendForm'&&session){
    const word=String(data.get('word')||'').trim();if(!word)throw Error('Schreibe zuerst einen Begriff ins Feld.')
    state=await L.send(session,word)
    document.querySelector('#studentWord').value='';feedback='Begriff gesendet.';error='';render();document.querySelector('#studentWord')?.focus()
   }
  }catch(e){showMessage(e.message)}
  finally{busy=false;if(form.isConnected)lock(form,false)}
 })
 root.addEventListener('click',e=>{
  if(!e.target.closest('[data-leave]')||busy)return
  if(state?.state!=='end'&&!confirm('Sitzung verlassen? Deine Beiträge bleiben erhalten.'))return
  // Das Token bleibt gespeichert, damit ein erneuter Beitritt im selben Tab das Limit nicht zurücksetzt.
  location.href=location.pathname
 })
 // Ein Aufruf ohne Code nach "Verlassen" zeigt das Eingabefeld; erneuter Code kann die alte Teilnahme fortsetzen.
 if(!inputCode&&session){session=null}
 // Bei Eingabe desselben Codes nach Verlassen oder Aktualisieren die bestehende Teilnahme fortsetzen.
 root.addEventListener('input',e=>{if(e.target.id==='joinCode')e.target.value=e.target.value.toUpperCase()})
 render();refresh()
 interval=setInterval(refresh,2000)
 window.addEventListener('pagehide',()=>clearInterval(interval))
 window.addEventListener('pageshow',e=>{if(e.persisted){clearInterval(interval);refresh();interval=setInterval(refresh,2000)}})
})()

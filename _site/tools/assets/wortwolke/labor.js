
const $=q=>document.querySelector(q),app=$('#app'),dlg=$('#dialog')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const I=i=>i?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[i]+'</svg>':''
const B=(a,i,label='',cls='',id='',hint='',extra='')=>`<button type="button" class="${cls}" data-a="${a}" data-id="${esc(id)}" ${hint?'title="'+esc(hint)+'" aria-label="'+esc(hint)+'"':''} ${extra}>${I(i)}${label}</button>`
const icon=(a,i,h,id)=>B(a,i,'','icon',id,h)
const mark='<span class="mark" aria-hidden="true"><i></i><b></b></span>'
const logo='<a class="brand" href="../index.html#/werkzeuge" title="Zu den Werkzeugen" aria-label="Wortwolke – zu den Werkzeugen">'+mark+'<span>Wort<span>wolke</span></span></a>'
const colors=['#5233c6','#057463','#ad411d','#3057ad','#a12c65']
const views=[['cloud','Cloud','Wolke'],['cats','LayoutGrid','Gruppen'],['net','Waypoints','Netz'],['draw','Gamepad2','Spiele']]
// Nur lokale Mathematikvorlagen. Ohne Katalog sind eigene Fragen weiter möglich.
let topics=[]
const topicIcons=['ChartPie','Percent','TrendingUp','ChartSpline','Triangle','Dices','ChartNoAxesCombined','MoveUpRight']
async function loadTopics(){
 if(location.protocol==='file:'||params.get('role')==='board')return
 try{
  const response=await fetch('./assets/wortwolke/themen.json',{cache:'no-cache'})
  if(!response.ok)throw Error()
  const data=await response.json()
  const seen=new Set()
  for(const entry of data){
   if(typeof entry.id!=='string'||!/^[a-z0-9-]+$/.test(entry.id)||seen.has(entry.id))continue
   try{
    const words=entry.begriffe.map(w=>clean(w))
    if(words.length<1||words.length>100)continue
    topics.push({id:entry.id,titel:clean(entry.titel,24),frage:clean(entry.frage,160),begriffe:words})
    seen.add(entry.id)
   }catch{/* Eine fehlerhafte Vorlage sperrt die anderen nicht. */}
  }
 }catch{/* Ohne Netzwerk kann eine eigene Frage eingegeben werden. */}
}
function applyTopic(form,i){
 const topic=topics[i]
 if(!topic||!form)return
 form.elements.v.value=topic.frage
 form.elements.seed.checked=false
 syncTopics(form)
}
function handleTopicLink(){
 if(me!=='owner')return
 const url=new URL(location.href),slug=url.searchParams.get('thema')
 if(!slug)return
 const i=topics.findIndex(t=>t.id===slug)
 if(i<0){notify('Vorlage nicht gefunden. Wähle eine andere Frage.');return}
 if(room)openNew()
 applyTopic((room?dlg:app).querySelector('.setup'),i)
 // Nach dem ersten Laden öffnet Aktualisieren wieder die eigene Sitzung.
 url.searchParams.delete('thema')
 history.replaceState(null,'',url)
}
function startRoom(v){
 const s=createRoom(v.q,false,v.limit,v.mod)
 if(v.words)update(s,'owner',{a:'batch',v:v.words.join('\n')})
 return s
}
// Der bestehende Speicherschl?ssel h?lt lokale Sitzungen beim Update verf?gbar.
const key='material-mathe-begriffslabor-v1',params=new URLSearchParams(location.hash.slice(1))
let room,me='owner',role='owner',state,list=false,zoom=false,busy=false,drag=null,timer,choice=3,hasStorage=true
function notify(msg){clearTimeout(timer);$('.toast').textContent=msg;timer=setTimeout(()=>$('.toast').textContent='',2900)}
function fail(e){if(dlg.open&&$('#error'))$('#error').textContent=e.message;else if($('#startError'))$('#startError').textContent=e.message;else if(role==='student'&&$('#draftError'))studentError(e.message);else notify(e.message)}
function modal(title,html){dlg.innerHTML='<div class="row spread"><h2 id="modalTitle">'+esc(title)+'</h2>'+icon('close','X','Schließen')+'</div><div id="error" role="alert"></div><div class="stack">'+html+'</div>';if(!dlg.open)dlg.showModal();dlg.querySelector('textarea, input:not([type=checkbox])')?.focus()}
let undo=[],redo=[],replacement=null,boardWindow=null,boardMode='results',boardInvitation=null
let live=null,liveParticipants=0,liveExpires=0,liveUndo=false,liveRedo=false,liveReading=false,livePoll
function livePage(code=''){
 const url=new URL('Wortwolke_Mitmachen.html',location.href)
 if(code)url.searchParams.set('code',code)
 return url.href
}
function acceptLive(result){
 room=valid(result.room);liveParticipants=result.participants;liveExpires=result.expires
 if(room.state==='end'){boardMode='results';if(role==='invite')role='owner'}
 liveUndo=result.canUndo;liveRedo=result.canRedo
 reportStorage('');show(null,true)
}
function stopLive(){
 clearInterval(livePoll);live=null;LiveLabor.write('owner',null);room=null;undo=[];redo=[];role='owner';boardMode='results';sendBoard();boardWindow=null
}
function syncLive(){
 clearInterval(livePoll)
 livePoll=setInterval(refreshLive,2000)
}
async function refreshLive(){
 if(!live||busy||liveReading)return
 const active=live;liveReading=true
 try{
  const result=await LiveLabor.owner(active)
  if(live!==active||busy)return
  if(!room||result.room.rev>room.rev||result.room.rev===room.rev&&result.participants>liveParticipants){
   // Keine geöffneten Dialoge oder laufende Ziehbewegung durch Hintergrundaktualisierung stören.
   if(dlg.open||drag||pointer)return
   acceptLive(result)
  }else if($('#offline').textContent)reportStorage('')
 }catch(e){
  if(live!==active)return
  if([403,404,410].includes(e.status)){stopLive();dlg.close();show(null,true);reportStorage(e.message)}
  else reportStorage(e.message)
 }finally{liveReading=false}
}
async function createLive(v){
 const {password,...settings}=v
 const result=await LiveLabor.create(settings,password)
 live={code:result.code,token:result.token}
 LiveLabor.write('owner',live)
 undo=[];redo=[];role='owner';replacement=null;dlg.close()
 acceptLive(result);syncLive();invite()
}
function inviteQr(){
 // Die Adresse enthält bewusst weder den Sitzungscode noch einen Zugangsschlüssel.
 try{
  return '<img class="invite-qr" width="360" height="360" alt="QR-Code zum Lernendenzugang" src="'+WortwolkeQR.image(livePage())+'">'
 }catch{
  return '<span class="qr-unavailable">QR-Code nicht verfügbar. Verwende den Einladungslink.</span>'
 }
}
function inviteData(){
 return live&&room&&room.state!=='end'?{code:live.code,participants:liveParticipants}:null
}
function projectedInvite(data){
 const teacher=me==='owner'
 const controls=teacher?'<div class="projection-controls">'+B('role','GraduationCap','Zur Lehrkraftansicht','secondary','owner')+B('copyInvite','ExternalLink','Link kopieren','secondary')+B('boardTab','Monitor','Tafelfenster öffnen','secondary')+B('role','Cloud','Ergebnisse zeigen','primary','board')+'</div>':''
 return '<main class="projection" aria-label="Einladung zur Sitzung"><div class="projection-heading">'+mark+'<h1>Mach mit!</h1></div><div class="projection-grid"><section class="projection-step"><h2>1. QR-Code scannen</h2>'+inviteQr()+'</section><section class="projection-step projection-code"><h2>2. Beitrittscode eingeben</h2><strong class="invite-code">'+LiveLabor.display(data.code)+'</strong><p>Öffne die Kamera deines iPads.</p><p class="projection-count" id="inviteCount" role="status">'+data.participants+' beigetreten</p></section></div><p class="projection-link"><a id="inviteUrl" href="'+esc(livePage())+'" target="_blank" rel="noopener noreferrer">Direkter Link zum Mitmachen</a></p>'+controls+'</main>'
}
function invite(){
 if(!inviteData()||me!=='owner')return
 dlg.close();role='invite';boardMode='invite';zoom=false;show(null,true);window.scrollTo(0,0)
}
function inviteStrip(){
 if(!live||state.state==='end')return ''
 return '<section class="invite-strip" aria-label="Einladung"><div class="invite-pair"><button type="button" class="invite-qr-button" data-a="invite" aria-label="QR-Code und Beitrittscode vergrößern" title="Einladung groß anzeigen">'+inviteQr()+'</button><div class="invite-info"><small class="muted">Beitrittscode</small><div class="invite-code">'+LiveLabor.display(live.code)+'</div><p class="muted">QR-Code scannen und Code eingeben.</p></div></div><span class="muted invite-participants">'+liveParticipants+' beigetreten</span><div class="tools">'+B('invite','Users','Einladen','primary')+'</div></section>'
}

const serial=x=>JSON.stringify(x)
function reportStorage(message){$('#offline').textContent=message}
function save(){
 if(live)return
 try{
  localStorage.setItem(key,serial(room))
  hasStorage=true;reportStorage('')
 }catch{
  hasStorage=false;reportStorage('Speichern nicht möglich. Exportiere die Ergebnisse vor dem Schließen.')
 }
}
function valid(s){
 const id=x=>typeof x==='string'&&/^[a-f0-9]{24}$/.test(x)
 const str=(v,n)=>typeof v==='string'&&v.trim()&&v.length<=n
 check(id(s.id)&&str(s.question,160)&&Array.isArray(s.cats)&&Array.isArray(s.subs)&&Array.isArray(s.draw)&&Array.isArray(s.terms))
 check(['open','pause','end'].includes(s.state)&&views.some(([v])=>v===s.view)&&Number.isInteger(s.limit)&&s.limit>0&&s.limit<=20&&Number.isInteger(s.rev)&&typeof s.moderate==='boolean')
 check(s.cats.every(c=>id(c.id)&&str(c.name,32)))
 check(s.terms.every(t=>id(t.id)&&str(t.name,40)&&Number.isInteger(t.count)&&t.count>0&&Array.isArray(t.keys)&&t.keys.every(k=>str(k,100))&&(t.cat===''||s.cats.some(c=>c.id===t.cat))))
 check(s.subs.every(x=>id(x.id)&&str(x.w,40)&&typeof x.who==='string'&&['yes','no','wait','combined'].includes(x.status)))
 check(s.draw.every(k=>s.terms.some(t=>t.id===k))&&Number.isInteger(s.amount)&&s.amount>=2&&s.amount<=5)
 check(new Set(s.terms.map(t=>t.id)).size===s.terms.length&&new Set(s.cats.map(c=>c.id)).size===s.cats.length)
 if(!id(s.person))s.person=uid()
 return validateTools(s)
}
function localLoad(){
 let raw
 try{raw=localStorage.getItem(key)}
 catch{hasStorage=false;reportStorage('Der Browser blockiert die Speicherung. Sichere die Ergebnisse vor dem Schließen.');return}
 try{const data=JSON.parse(raw);room=data===null?null:valid(data)}
 catch{room=null;reportStorage('Der Speicherstand ist beschädigt. Du kannst einen JSON-Export öffnen oder eine neue Sitzung starten.')}
}
function localView(){return snapshot(room,role==='student'?room?.person:role==='invite'?'board':role)}
function importButton(){return B('import','FolderOpen','Ergebnisse öffnen','secondary')}
function imported(data){
 const s=createRoom(data.frage)
 const invalid='Unvollständige oder ungültige Ergebnisdatei.'
 check(Array.isArray(data.kategorien)&&Array.isArray(data.begriffe)&&Array.isArray(data.ziehung),invalid)
 const cats=new Map(),terms=new Map()
 for(const name of data.kategorien){
  const c={id:uid(),name:clean(name,32)}
  check(!cats.has(norm(c.name)),invalid);cats.set(norm(c.name),c);s.cats.push(c)
 }
 let total=0
 for(const x of data.begriffe){
  const name=clean(x.begriff),n=x.nennungen
  check(!terms.has(norm(name))&&Number.isSafeInteger(n)&&n>=1,invalid)
  total+=n;check(total<=50000,'Mehr als 50.000 Nennungen. Bitte verwende eine kleinere Datei.')
  const cat=x.kategorie===null?'':cats.get(norm(clean(x.kategorie,32)))?.id
  check(cat!==undefined,invalid)
  const t={id:uid(),name,count:n,keys:[norm(name)],cat}
  terms.set(norm(name),t);s.terms.push(t)
 }
 s.draw=data.ziehung.map(x=>terms.get(norm(clean(x)))?.id)
 check(s.draw.every(Boolean)&&new Set(s.draw).size===s.draw.length&&s.draw.length<=5,invalid)
 if(s.draw.length>=2)s.amount=s.draw.length
 return importTools(s,data,terms)
}
async function openImport(file){
 if(!file)return
 try{
  check(file.size<=2000000,'Die Datei darf höchstens 2 MB groß sein.')
  const proposed=imported(JSON.parse(await file.text()))
  replacement=proposed;confirmReplace(true)
 }catch(e){modal('Datei konnte nicht geöffnet werden','<p>Wähle einen gültigen JSON-Export der Wortwolke. Deine bisherige Sammlung bleibt erhalten.</p>'+importButton())}
}
function confirmReplace(loaded=false){
 const r=replacement
 modal(loaded?'Ergebnisse öffnen?':'Neue Sitzung starten?', '<p><b>'+esc(r.question)+'</b></p>'+(loaded?'<p>'+r.terms.length+' Begriffe und '+r.cats.length+' Gruppen. Du prüfst neue Beiträge, bevor sie auf der Tafel erscheinen.</p>':'')+(room?'<p>Die aktuelle Sitzung wird ersetzt. Exportiere sie zuerst, wenn du sie behalten möchtest.</p>'+B('json','Download','Aktuelle Ergebnisse sichern','secondary'):'')+B('replace','',room?'Sitzung ersetzen':'Öffnen','primary')+B('close','','Abbrechen','secondary'))
}
function show(data,force=false){
 const next=localView()
 if(me==='owner'&&boardWindow&&!boardWindow.closed)sendBoard()
 if(next?.terms?.length>=2&&choice>next.terms.length)choice=next.terms.length
 if(state?.terms?.length===2&&next?.terms?.length===3&&!next.draw.length)choice=3
 if(!force&&state?.id===next?.id&&(state?.rev??-1)>=(next?.rev??-1))return
 if(state?.id!==next?.id){linking=false;source='';scalePref=0;netScroll=[0,0];wordHistory.clear();$('#print').replaceChildren();if($('#draft'))$('#draft').value='';choice=next?.terms?.length===2?2:next?.amount||3;list=false;dlg.close();zoom=false}
 state=next
 if(!state||state.state==='end'&&role!=='owner'){dlg.close();zoom=false;document.body.classList.remove('zoom')}
 render()
}
async function act(a,id='',v,n){
 if(busy||me!=='owner')return false
 busy=true
 try{
  if(live){
   if(['delete','end'].includes(a)&&role!=='owner')return false
   if(a==='delete'){
    await LiveLabor.delete(live);stopLive();dlg.close();show(null,true);return true
   }
   if(a==='new'||a==='replace')throw Error('Beende und lösche zuerst die gemeinsame Sitzung oder exportiere deine Ergebnisse.')
   if(role!=='owner')return false
   const result=await LiveLabor.action(live,{a,id,v,n})
   dlg.close();acceptLive(result)
   if(a==='undo')notify('Änderung zurückgenommen.')
   if(a==='batch')notify('✓ Begriffsliste übernommen')
   return true
  }

  if(['new','delete','replace'].includes(a)){
   const next=a==='new'?startRoom(v):a==='replace'?replacement:null
   undo=[];redo=[];role='owner';room=next;replacement=null
  }else if(a==='undo'||a==='redo'){
   const src=a==='undo'?undo:redo,dst=a==='undo'?redo:undo
   check(src.length,'Keine Änderung zum Zurücknehmen.')
   dst.push(serial(room));const next=JSON.parse(src.pop())
   next.rev=room.rev+1;next.view=room.view;next.person=room.person;room=next
  }else{
   const before=serial(room)
   const resetOdd=room.game.kind==='odd'&&['move','delcat','remove','merge'].includes(a)
   update(room,a==='send'?room.person:'owner',{a,id,v,n})
   if(resetOdd)clearRound(room)
   if(!['view','next'].includes(a))redo=[]
   if(['send','end'].includes(a))undo=[]
   else if(!['view','next'].includes(a)){
    undo.push(before);if(undo.length>15)undo.shift()
   }
  }
  dlg.close();save();show(null,true)
  if(a==='undo')notify('Änderung zurückgenommen.')
  if(a==='batch')notify('✓ Begriffsliste übernommen')
  return true
 }catch(e){fail(e);return false}finally{busy=false}
}
function header(){
 const tabs=live?[['owner','GraduationCap','Lehrkraft'],['board','Monitor','Tafel']]:[['owner','GraduationCap','Lehrkraft'],['student','Tablet','Lernende'],['board','Monitor','Tafel']]
 return '<header><div class="wrap bar">'+(me==='board'?'<span class="brand">'+mark+'<span>Wort<span>wolke</span></span></span>':logo)+(me==='owner'&&state?'<nav class="roles" aria-label="Ansicht">'+tabs.map(([r,i,t])=>B('role',i,t,role===r?'active':'',r,'','aria-pressed="'+(role===r)+'"')).join('')+'</nav>':'')+
 '<div class="tools">'+(me==='owner'&&role==='board'&&inviteData()?B('invite','Users','Einladen','primary'):'')+icon('help','CircleHelp','Hilfe')+(me==='owner'?(role==='owner'||!state?B('new','Plus','Neue Sitzung','primary'):''):'')+'</div></div></header>'
}
const status=()=>'<div class="status"><span class="badge '+(state.state==='open'?'':'paused')+'">'+({open:role==='student'?(state.mine.length<state.limit?'Du bist dran':'Geschafft!'):'Sammlung offen',pause:'Pause',end:'Beendet'}[state.state])+'</span>'+(role==='owner'&&state.state!=='end'?(state.moderate?'Mit Prüfung':'Direkte Anzeige'):'')+'</div>'
function render(){
 clearInterval(tickId);mapObserver.disconnect()
 const oldArea=$('.scrollMap')
 if(oldArea&&state?.view==='net')netScroll=[oldArea.scrollLeft,oldArea.scrollTop]
 if(state?.view!=='net'||role!=='owner'){linking=false;source=''}
 if(source&&!state?.nodes?.some(n=>n.id===source))source=''
 resize.disconnect()
 const focus=document.activeElement, focusAction=focus?.dataset.a,focusId=focus?.dataset.id
 const draft=$('#draft')?.form?.dataset.form===(role==='student'?'send':'add')?$('#draft').value:undefined,focused=document.activeElement?.id
 document.body.classList.toggle('zoom',zoom)
 const projection=me==='board'&&boardMode==='invite'?boardInvitation:role==='invite'?inviteData():null
 document.body.classList.toggle('inviting',!!projection)
 if(projection&&state&&state.state!=='end'){
  if($('.projection')?.dataset.code===projection.code){$('#inviteCount').textContent=projection.participants+' beigetreten';return}
  app.innerHTML=projectedInvite(projection);$('.projection').dataset.code=projection.code
  return
 }
 if(!state&&me==='owner'&&live){
  app.innerHTML='<header><div class="wrap bar">'+logo+'</div></header><main class="start"><section class="panel studio"><h1>Verbindung zur Sitzung</h1><p>Die Verbindung wird erneut aufgebaut. Lade die Seite bei Bedarf neu.</p></section></main>'
  return
 }
 if(!state&&me==='owner'){
 app.innerHTML='<header class="welcome"><div class="wrap bar">'+logo+'<div class="tools">'+importButton()+icon('help','CircleHelp','Hilfe')+'</div></div></header><main class="start"><h1>Neue <span>Sitzung<i aria-hidden="true"></i></span></h1><section class="panel studio">'+sessionForm()+'</section><a class="join-link" href="'+esc(livePage())+'">Du möchtest mitmachen? Hier beitreten.</a><small class="saveInfo">'+I('Laptop')+(LiveLabor.configured?'Gemeinsam online oder lokal arbeiten':hasStorage?'Nur in diesem Browser gespeichert':'Speicherung nicht verfügbar')+'</small><a class="backToMath" href="../index.html#/werkzeuge">← Zu den Werkzeugen</a></main>'
 return
 }
 if(!state||state.state==='end'&&role!=='owner'){
 app.innerHTML=header()+'<main class="panel student"><h1>'+(state?'Sitzung beendet':'Noch keine Sitzung')+'</h1><p>'+(role==='owner'?'Starte eine neue Sitzung.':role==='student'?'Gib das Gerät deiner Lehrkraft zurück.':state?'Die Sammlung ist abgeschlossen.':'Warte, bis die Lehrkraft die Sitzung startet.')+'</p></main>';return
 }
 const s=state,locked=s.state==='end'
 const intro='<section class="intro"><div class="grow">'+status()+'<div class="title"><h1>'+esc(s.question)+'</h1>'+(!locked?icon('edit','Pencil','Frage bearbeiten'):'')+'</div></div><div class="tools">'+(!locked?B('pause',s.state==='open'?'Pause':'Play',s.state==='open'?'Pausieren':'Fortsetzen','secondary'):'')+B('export','Download','Exportieren','secondary')+icon('options','Ellipsis','Sitzungsoptionen')+'</div></section>'
 const note=live?'Gemeinsame Sitzung · endet spätestens '+new Date(liveExpires).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}):hasStorage?'Lokal gespeichert':'Temporär · Speicherung nicht verfügbar'
 app.innerHTML=header()+'<main class="wrap '+(role==='board'?'present readonly':'')+'">'+(role==='student'?student():role==='board'?'<h1 class="bigboard">'+esc(s.question)+'</h1>'+board(false):intro+inviteStrip()+'<div class="grid">'+board(!locked)+inbox(locked)+'</div><div class="bottom"><span class="muted">'+I('Laptop')+note+'</span><div class="row">'+B('boardTab','ExternalLink','Tafel öffnen')+'</div></div>')+'</main>'
 if($('#draft')&&draft!==undefined){$('#draft').value=draft;if(focused==='draft')$('#draft').focus()}
 if($('.cloud')){resize.observe($('.cloud'));layout();effect()}
 if($('.scrollMap')){mapObserver.observe($('.scrollMap'));paintMap()}
 if($('#time')){tick();tickId=setInterval(tick,250)}
 if($('.tile')&&state.game.round!==lastRound){lastRound=state.game.round;$('.tiles').classList.add('dealt')}
 if(focusAction&&focusAction!=='role'&&!dlg.open){
  const btn=[...app.querySelectorAll('[data-a]')].find(x=>x.dataset.a===focusAction&&x.dataset.id===focusId)
  ;(btn||(['yes','no'].includes(focusAction)?app.querySelector('[data-a='+focusAction+']'):null))?.focus({preventScroll:true})
 }
}
function inbox(locked){
 if(locked)return '<aside><div class="panel add stack"><h2>Sammlung beendet</h2><p>Du kannst die Ergebnisse exportieren oder eine neue Sitzung starten.</p>'+B('new','Plus','Neue Sitzung','primary')+'</div></aside>'
 const w=state.waiting
 return '<aside><div class="panel inbox"><div class="row head"><h2>Moderation</h2><span class="num">'+w.length+'</span><span class="grow"></span>'+icon('settings','SlidersHorizontal','Prüfung einstellen')+'</div>'+
 (w.length?'<div class="waiting">'+w.map(x=>'<div class="row pending"><span class="grow">'+esc(x.w)+'</span>'+B('no','X','','no',x.id,'Ablehnen – '+x.w)+B('yes','Check','','yes',x.id,'Freigeben – '+x.w)+'</div>').join('')+'</div><div class="grow"></div>'+B('all','CheckCheck','Alle freigeben','all'):
 '<div class="empty grow">'+I('CircleCheck')+'<h3>'+(state.moderate?'Keine offenen Beiträge':'Direkte Anzeige')+'</h3><small>'+(state.moderate?'Neue Beiträge von Lernenden erscheinen hier.':'Beiträge erscheinen direkt auf der Tafel.')+'</small></div>')+'</div><div class="panel add"><div class="spread"><h3>Begriff hinzufügen</h3>'+(state.state==='open'?B('batch','','Mehrere'):'')+'</div><form data-form="add"><input name="v" id="draft" required maxlength="40" aria-label="Eigener Begriff" placeholder="Begriff eingeben …" '+(state.state==='open'?'':'disabled')+'><button type="submit" class="primary" aria-label="Begriff hinzufügen" '+(state.state==='open'?'':'disabled')+'>'+I('Plus')+'</button></form></div></aside>'
}
function student(){
 const s=state, sent=s.mine.length, left=Math.max(0,s.limit-sent)
 const paused=s.state!=='open',allow=!paused&&left>0
 const instruction=!left?'Danke für deine Ideen!':paused?'Die Sammlung macht gerade Pause. Warte, bis deine Lehrkraft sie wieder öffnet.':sent?'Welcher Begriff fällt dir noch ein?':'Welcher Begriff passt zur Frage?'
 const count=paused&&left?sent+' von '+s.limit+' gesendet':left===0?(sent===1?'1 Begriff gesendet':sent+' Begriffe gesendet'):left===1?(sent?'Du kannst noch einen Begriff senden.':'Du kannst einen Begriff senden.'):'Du kannst '+(sent?'noch ':'')+left+' Begriffe senden.'
 const messages={yes:'In der Sammlung',no:'Nicht in der Sammlung',wait:'Wird noch geprüft',combined:'Zählt nur einmal'}
 const formText='<form data-form="send" novalidate><label for="draft" class="promptText">'+instruction+'</label>'+
 '<input name="v" id="draft" maxlength="40" required autocomplete="off" aria-label="Dein Begriff" aria-describedby="studentNote draftError" placeholder="Dein Begriff" '+(allow?'':'disabled')+'>'+
 '<small id="studentNote">'+(allow?'Schreibe einen Begriff ins Feld. Nenne keine Namen oder persönlichen Daten.':'')+'</small>'+
 '<div id="draftError" role="alert"></div>'+
 '<button class="primary" '+(allow?'':'disabled')+'>'+I(!left?'Check':paused?'Pause':'Send')+(!left?'Fertig':paused?'Pause':'Begriff senden')+'</button></form>'
 const receipt=s.mine.map(x=>'<div class="row receipt"><b class="grow">'+esc(x.w)+'</b><small class="result '+x.status+'">'+messages[x.status]+'</small></div>').join('')
 const handoff=sent?'<p class="passOn">'+(left?'Bist du fertig? ':'')+'Tippe auf „Nächste Person“ und gib das Gerät weiter. Deine gesendeten Begriffe bleiben erhalten.</p>'+B('next','Users','Nächste Person','secondary'):''
 return '<section class="student panel participate">'+status()+'<h1>'+esc(s.question)+'</h1>'+formText+
 '<div class="meter"><div class="track" aria-hidden="true"><i style="width:'+100*sent/s.limit+'%"></i></div><small>'+esc(count)+'</small></div>'+receipt+handoff+'</section>'
}
function studentError(message){
 const el=$('#draft'),feedback=$('#draftError')
 if(!el||!feedback)return
 feedback.textContent=message
 if(message){el.setAttribute('aria-invalid','true');el.focus();el.select()}
 else el.removeAttribute('aria-invalid')
}
function board(can){
 const s=state,terms=s.terms,read=role==='board'
 let mode='<div class="mode">'+(zoom?'<h2>'+esc(s.question)+'</h2>':read?'<h3>'+views.find(x=>x[0]===s.view)[2]+'</h3>':'<div class="tabs">'+views.map(([a,i,l])=>B('mode',i,l,s.view===a?'active':'',a,'','aria-pressed="'+(a===s.view)+'"')).join('')+'</div>')+((can&&(live?liveUndo:undo.length))?icon('undo','Undo2','Rückgängig'):'')+((can&&(live?liveRedo:redo.length))?icon('redo','Redo2','Wiederholen'):'')+icon('zoom',zoom?'Minimize2':'Maximize2',zoom?'Verkleinern':'Vergrößern')+'</div>'
 const items=terms.slice().sort((a,b)=>b.count-a.count)
 const rows='<div class="list">'+items.map(t=>'<div class="row">'+(can?B('term','',esc(t.name),'grow',t.id):'<span class="grow">'+esc(t.name)+'</span>')+'<b>'+t.count+'×</b></div>').join('')+'</div>'
 const empty='<div class="empty firstWord">'+mark+'<h2>'+(can?'Welcher Begriff fällt dir ein?':'Welche Begriffe passen zur Frage?')+'</h2>'+(can&&s.state==='open'?B('begin','MessageCirclePlus','Ersten Begriff eingeben','soft'):'<p class="muted">'+(s.state==='pause'?'Die Sammlung macht gerade Pause.':s.state==='end'?'Die Sitzung wurde beendet.':'Hier seht ihr gleich eure Begriffe.')+'</p>')+'</div>'
 const content=s.view==='cats'?categories(can):s.view==='draw'?draw(can):s.view==='net'?mapView(can):!terms.length?empty:list?rows:'<div class="cloudWrap"><div class="cloud" aria-label="Wortwolke"></div>'+legend()+'</div>'
 return '<section class="panel board">'+mode+'<div class="surface">'+content+'</div><div class="foot"><div class="row">'+I('MessagesSquare')+'<strong>'+terms.reduce((a,t)=>a+t.count,0)+'</strong> '+(terms.reduce((a,t)=>a+t.count,0)===1?'Nennung':'Nennungen')+' <span class="sep"></span>'+I('Tags')+'<strong>'+terms.length+'</strong> '+(terms.length===1?'Begriff':'Begriffe')+'</div>'+(s.view==='cloud'&&terms.length?B('list',list?'Cloud':'List','<span>'+(list?'Wortwolke':'Als Liste')+'</span>','', '',list?'Wortwolke':'Als Liste'):s.view==='cats'&&can&&s.cats.length?B('newcat','Plus','Gruppe','link'):'')+'</div></section>'
}
function categories(can){
 return '<div class="groupArea"><p class="readHint">'+(can?(state.cats.length?'Tippe auf einen Begriff und wähle eine Gruppe. Du kannst ihn auch an den Punkten links in die Gruppe ziehen.':'Welche Begriffe passen zusammen? Erstelle eine Gruppe und gib ihr einen Namen.'):'Was haben die Begriffe einer Gruppe gemeinsam?')+'</p><div class="cats">'+[{id:'',name:'Nicht zugeordnet'},...state.cats].map(c=>'<div class="cat" style="'+colorStyle(c.id)+'" data-cat="'+c.id+'"><div class="row catTitle"><h3 class="grow">'+esc(c.name)+'</h3><small>'+state.terms.filter(t=>t.cat===c.id).length+'</small>'+(can&&c.id?icon('rename','Ellipsis','Gruppe bearbeiten',c.id):'')+'</div>'+state.terms.filter(t=>t.cat===c.id).map(t=>B(can?'term':'',null,(can?'<span class="grip">'+I('GripVertical')+'</span>':'')+'<span class="grow">'+esc(t.name)+'</span><small>'+t.count+'×</small>','chip',t.id,'',can?'':'tabindex="-1"')).join('')+'</div>').join('')+(can&&!state.cats.length?B('newcat','Plus','Erste Gruppe erstellen','addGroup'):'')+'</div></div>'
}
let linking=false,source='',pointer=null,scale=1,scalePref=0,netScroll=[0,0],skipClick=0
const nameOf=id=>state.terms.find(t=>t.id===id)?.name||''
const catIndex=id=>state.cats.findIndex(c=>c.id===id)
const categoryColor=id=>id?colors[catIndex(id)%colors.length]:'#4d42b4'
const colorStyle=id=>'--tone:'+categoryColor(id)
let mapFrame
function requestMap(){
 cancelAnimationFrame(mapFrame)
 mapFrame=requestAnimationFrame(()=>{if(!pointer)paintMap()})
}
const mapObserver=new ResizeObserver(requestMap)
window.addEventListener('resize',requestMap)
function mapView(can){
 const nodes=state.nodes
 const controls=can?B('pickNodes','Plus','Auswahl','soft')+(nodes.length>1?B('linking','Waypoints',linking?'Fertig':'Verbinden',linking?'primary':'secondary','','','aria-pressed="'+linking+'"'):'')+(nodes.length?icon('tidy','Grid2X2','Neu anordnen'):''):''
 const msg=linking?(source?'Der Pfeil beginnt bei „'+esc(nameOf(source))+'“. Tippe jetzt auf den zweiten Begriff.':'Tippe zuerst auf den Begriff, bei dem der Pfeil beginnen soll.'):(nodes.length===1?'Tippe auf „Auswahl“, um weitere Begriffe ins Netz zu holen.':'Ziehe die Begriffe an die passende Stelle. Tippe auf „Verbinden“, um einen Pfeil zu zeichnen.')
 const bar='<div class="netbar">'+controls+(nodes.length?icon('fit','Scan','Ganzes Netz anzeigen oder vergrößern'):'')+(state.edges.length?B('edges','List',String(state.edges.length),'secondary','','Verbindungen lesen'):'')+'</div>'
 if(!nodes.length)return '<div class="empty firstWord">'+I('Waypoints')+'<h2>Welche Begriffe hängen zusammen?</h2>'+(can?state.terms.length?bar:'<p>Sammle zuerst Begriffe in der Wortwolke.</p>':'<p>Die Lehrkraft wählt die Begriffe aus.</p>')+'</div>'
 const items=nodes.map(n=>{
  const t=state.terms.find(t=>t.id===n.id)
  return B(can?'node':'',n.pin?'Pin':'',esc(t.name),'node'+(source===n.id&&linking?' chosen':''),n.id,'','style="font-size:'+n.size+'px;'+colorStyle(t.cat)+'" '+(can?'':'tabindex="-1"'))
 }).join('')
 return '<div class="net">'+bar+(can?'<small class="netHint" aria-live="polite">'+msg+'</small>':state.edges.length?'<p class="readHint">Folgt den Pfeilen und lest die Verbindungen vor.</p>':'<p class="readHint">Welche Begriffe hängen zusammen?</p>')+'<div class="scrollMap"><div class="extent"><div class="stage"><svg class="lines" aria-hidden="true"></svg><div class="captions"></div>'+items+'</div></div></div></div>'
}
function mapSize(){return Math.max(stageH(state.nodes.length),...state.nodes.map(n=>n.y+97))}
function paintMap(){
 const area=$('.scrollMap');if(!area||!area.clientWidth||!area.clientHeight)return
 const h=mapSize(),stage=$('.stage'),ext=$('.extent')
 const fit=Math.min((area.clientWidth-2)/840,(area.clientHeight-2)/h)
 area.classList.toggle('fitted',scalePref===1)
 scale=scalePref===1?fit:scalePref===2?1.12:Math.max(role==='board'?.55:.78,Math.min(1.45,fit))
 if(role==='board'&&!scalePref&&h<=750)scale=fit
 stage.style.height=h+'px';stage.style.transform='scale('+scale+')'
 ext.style.width=840*scale+'px';ext.style.height=h*scale+'px'
 const nodes=[...stage.querySelectorAll('.node')]
 for(const [i,el] of nodes.entries())position(el,state.nodes[i])
 arrows()
 if(area.dataset.ready!=='yes'){
  area.scrollLeft=netScroll[0];area.scrollTop=netScroll[1];area.dataset.ready='yes'
 }
}
function position(el,n){
 const x=clamp(n.x,el.offsetWidth/2+6,834-el.offsetWidth/2)
 const y=clamp(n.y,el.offsetHeight/2+6,mapSize()-el.offsetHeight/2-6)
 el.style.left=x+'px';el.style.top=y+'px'
 return {x,y}
}
function arrows(extra=''){
 const svg=$('.lines');if(!svg)return
 const boxes=new Map([...document.querySelectorAll('.node')].map(el=>[el.dataset.id,{x:parseFloat(el.style.left),y:parseFloat(el.style.top),w:el.offsetWidth/2,h:el.offsetHeight/2}]))
 const used=[...boxes.values()]
 let paths='<defs><marker id="tip" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#7566b3"/></marker></defs>',labels=''
 function end(p,q){
  const dx=q.x-p.x,dy=q.y-p.y,k=Math.min((p.w+4)/Math.max(.001,Math.abs(dx)),(p.h+4)/Math.max(.001,Math.abs(dy)))
  return [p.x+dx*k,p.y+dy*k]
 }
 for(const e of state.edges){
  const p=boxes.get(e.from),q=boxes.get(e.to)
  if(!p||!q)continue
  const dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy)||1
  const mid={x:(p.x+q.x)/2,y:(p.y+q.y)/2}
  const w=Math.min(88,Math.max(32,e.text.length*3.85+13)),h=e.text.length>20?32:17
  let best=Infinity,c
  for(const off of [0,42,-42,80,-80,124,-124,165,-165]){
   const x=clamp(mid.x-dy/len*off,w+5,835-w),y=clamp(mid.y+dx/len*off,h+5,mapSize()-h-5)
   const cost=used.filter(b=>Math.abs(b.x-x)<b.w+w+5&&Math.abs(b.y-y)<b.h+h+6).length*1000+Math.abs(off)
   if(cost<best){best=cost;c={x,y,w,h}}
  }
  used.push(c)
  const ctrl={x:2*c.x-mid.x,y:2*c.y-mid.y}
  paths+='<path d="M'+end(p,ctrl)+' Q'+[ctrl.x,ctrl.y]+' '+end(q,ctrl)+'" marker-end="url(#tip)"/>'
  labels+=B(role==='owner'&&state.state!=='end'?'changeEdge':'edges','',esc(e.text),'edgeLabel',e.id,nameOf(e.from)+' → '+e.text+' → '+nameOf(e.to),'style="left:'+c.x+'px;top:'+c.y+'px"')
 }
 svg.innerHTML=paths+extra;$('.captions').innerHTML=labels
}
function picker(){
 const ids=state.nodes.map(n=>n.id)
 modal('Begriffe auswählen','<form data-form="selectNodes" class="stack"><small>Wähle bis zu 24 Begriffe aus. Entfernst du ein Häkchen, verschwinden der Begriff und seine Pfeile aus dem Netz. Der Begriff bleibt in der Sammlung.</small><div class="picks">'+state.terms.map(t=>'<label><input type="checkbox" name="terms" value="'+t.id+'" '+(ids.includes(t.id)?'checked':'')+'>'+esc(t.name)+'</label>').join('')+'</div><button class="primary">Auswahl übernehmen</button></form>')
}
function nodeOptions(id){
 const n=state.nodes.find(n=>n.id===id)
 modal(nameOf(id),(state.nodes.length>1?B('connect','Waypoints','Hier den Pfeil beginnen','soft',id):'')+
  '<div class="sizes">'+[15,18,22].map((s,i)=>B('size','',['Klein','Mittel','Groß'][i],s===n.size?'active':'secondary',id+'|'+s)).join('')+'</div>'+
  B('pin','Pin',n.pin?'Wieder verschieben':'An dieser Stelle festhalten','secondary',id)+B('term','Pencil','Begriff bearbeiten','secondary',id)+
  '<small>'+(n.pin?'Dieser Begriff bleibt an seiner Stelle. Tippe auf „Wieder verschieben“, um ihn zu lösen.':'Ziehe den Begriff mit dem Finger oder nutze die Pfeiltasten auf der Tastatur.')+'</small>')
}
function edgeDialog(a,b){
 const e=state.edges.find(x=>x.from===a&&x.to===b)
 linking=false;source=''
 $('.chosen')?.classList.remove('chosen')
 modal(e?'Pfeil bearbeiten':'Begriffe verbinden',form('edge','<div class="phrase"><b>'+esc(nameOf(a))+'</b><label>Was soll auf dem Pfeil stehen?<input name="v" maxlength="48" placeholder="z. B. gehört zu" required value="'+esc(e?.text||'')+'"></label><b>→ '+esc(nameOf(b))+'</b></div>','Pfeil speichern',a+'|'+b)+(e?B('reverse','ArrowLeftRight','Richtung umkehren','secondary',e.id)+B('dropEdge','Trash2','Pfeil entfernen','danger',e.id):''))
}
function linesList(){
 const can=role==='owner'&&state.state!=='end'
 modal('Verbindungen',state.edges.map(e=>B(can?'changeEdge':'','',esc(nameOf(e.from))+' → '+esc(e.text)+' → '+esc(nameOf(e.to)),'secondary',e.id)).join(''))
}
function nodeClick(id){
 if(!linking)return nodeOptions(id)
 if(!source||source===id){source=source?'':id;render();return}
 edgeDialog(source,id)
}
document.addEventListener('pointerdown',e=>{
 const el=e.target.closest?.('[data-a=node]')
 if(!el||!e.isPrimary||e.button!==0)return
 const id=el.dataset.id,n=state.nodes.find(x=>x.id===id)
 if(n.pin&&!linking)return
 pointer={id,n,el,pid:e.pointerId,x:e.clientX,y:e.clientY,ox:parseFloat(el.style.left),oy:parseFloat(el.style.top),sx:$('.scrollMap').scrollLeft,sy:$('.scrollMap').scrollTop}
 if(e.isTrusted)el.setPointerCapture(e.pointerId)
})
document.addEventListener('pointermove',e=>{
 const p=pointer;if(!p||p.pid!==e.pointerId||!p.el.isConnected)return
 const dx=e.clientX-p.x,dy=e.clientY-p.y
 if(!p.moved&&Math.hypot(dx,dy)<5)return
 p.moved=true
 const area=$('.scrollMap'),bounds=area.getBoundingClientRect()
 area.scrollLeft+=e.clientX>bounds.right-20?10:e.clientX<bounds.left+20?-10:0
 area.scrollTop+=e.clientY>bounds.bottom-20?10:e.clientY<bounds.top+20?-10:0
 const x=p.ox+(dx+area.scrollLeft-p.sx)/scale,y=p.oy+(dy+area.scrollTop-p.sy)/scale
 p.el.classList.add('lifting')
 if(linking){
  const r=$('.stage').getBoundingClientRect()
  arrows('<path stroke-dasharray="6 4" d="M'+[p.ox,p.oy]+' L'+[(e.clientX-r.left)/scale,(e.clientY-r.top)/scale]+'"/>')
 }else{p.pos=position(p.el,{x,y});arrows()}
})
function releaseNode(e){
 const p=pointer;if(!p||p.pid!==e.pointerId)return
 pointer=null
 if(!p.moved||!p.el.isConnected)return
 skipClick=Date.now()+320;p.el.classList.remove('lifting')
 if(e.type==='pointercancel'){paintMap();return}
 if(linking){
  const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('.node')
  arrows()
  if(dest&&dest!==p.el)edgeDialog(p.id,dest.dataset.id)
  else{source=p.id;render()}
 }else if(p.pos)act('place',p.id,p.pos)
}
document.addEventListener('pointerup',releaseNode)
document.addEventListener('pointercancel',releaseNode)
document.addEventListener('keydown',e=>{
 const el=e.target.closest?.('[data-a=node]')
 if(!el||!e.key.startsWith('Arrow'))return
 e.preventDefault()
 const delta=e.shiftKey?30:8
 const id=el.dataset.id
 if(state.nodes.find(n=>n.id===id).pin)return notify('Tippe auf den Begriff und wähle „Wieder verschieben“.')
 act('place',id,{x:parseFloat(el.style.left)+delta*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),y:parseFloat(el.style.top)+delta*((e.key==='ArrowDown')-(e.key==='ArrowUp'))})
})
function draw(can){
 const g=state.game,k=g.kind,items=state.draw.map(nameOf),live=items.length>0||!!state.privateRound
 const need=k==='duel'?1:k==='taboo'?3:k==='odd'?4:choice
 const blocked=k==='odd'?!oddGroups(state).length:state.terms.length<need
 const opts=(arr,sel)=>arr.map(([id,text])=>'<option value="'+id+'" '+(String(sel)===String(id)?'selected':'')+'>'+text+'</option>').join('')
 const team=k==='duel'
 const task={sentence:'Bilde mit allen Begriffen einen fachlich richtigen Satz.',taboo:'Beschreibe den gesuchten Begriff, ohne ihn zu nennen. Auch die beiden verbotenen Wörter darfst du nicht sagen.',duel:'Erklärt den Begriff mit eigenen Worten. Nennt ein passendes Beispiel.',odd:'Welcher Begriff gehört zu einer anderen Gruppe als die übrigen drei? Begründe deine Wahl.'}[k]
 const bar=can?'<div class="gamebar"><select id="kind" aria-label="Spiel">'+opts(Object.entries(games),k)+'</select>'+
 (k==='sentence'?'<select id="amount" aria-label="Anzahl der Begriffe">'+opts([2,3,4,5].map(x=>[x,x+' Begriffe']),choice)+'</select>':'')+
 '<select id="duration" aria-label="Zeit pro Runde">'+opts([0,15,30,45,60,90,120].map(x=>[x,x?x+' s':'Ohne Timer']),g.duration)+'</select></div>':''
 const score=team?'<div class="score">'+g.scores.map((n,i)=>'<div class="team '+(live&&(g.round-1)%2===i?'turn':'')+'">Team '+(i?'B':'A')+' <b>'+n+'</b>'+(can?B('point','Plus','','icon',String(i),'Punkt für Team '+(i?'B':'A')):'')+'</div>').join('')+(can?icon('resetAsk','RotateCcw','Spielstand zurücksetzen'):'')+'</div>':''
 const intro='<div class="round">'+games[k]+(live?' · Runde '+g.round:'')+(live&&team?' · Team '+(g.round%2?'A':'B'):'')+'</div>'
 const clock=live&&g.duration&&!g.revealed?'<div class="clock"><span id="time" role="timer"></span>'+(can?B('clock','','Pause','secondary'):'')+'</div>':''
 const masked=k==='taboo'&&live&&role==='board'&&!g.revealed
 const tiles=masked?'<div class="masked">'+I('LockKeyhole')+'<b>Welcher Begriff ist gemeint?</b></div>':live?'<div class="tiles '+k+'">'+items.map((name,i)=>'<div class="tile '+(g.revealed&&state.draw[i]===g.answer?'answer':'')+'" style="color:'+colors[i]+'">'+(k==='taboo'?'<small>'+(i?'Verboten':'Gesucht')+'</small>':'')+esc(name)+'</div>').join('')+'</div>':'<div class="dice">'+I('Dices')+'</div>'
 const explain=g.revealed&&g.answer?'<p class="solution">'+esc(nameOf(g.answer))+' gehört zu „'+esc(state.cats.find(c=>c.id===state.terms.find(t=>t.id===g.answer)?.cat)?.name)+'“.</p>':''
 const hint=k==='taboo'&&live&&!g.revealed?'Im Tafelfenster bleiben die Karten bis zur Auflösung verdeckt.':blocked?(k==='odd'?'Öffne „Gruppen“. Lege drei Begriffe in eine Gruppe und einen weiteren in eine andere.':(need===1?'Sammle zuerst einen Begriff in der Wolke.':'Für diese Runde brauchst du mindestens '+need+' Begriffe in der Wolke.')):''
 return '<div class="play">'+bar+'<div class="center">'+intro+'<h2>'+(masked?'Hört zu und ratet mit.':task)+'</h2>'+tiles+explain+clock+score+
 (can?'<div class="row">'+((k==='odd'||k==='taboo')&&live&&!g.revealed?B('reveal','Lightbulb','Auflösen','secondary'):'')+B('draw','Shuffle',live?'Nächste Runde':'Runde starten','primary','','',blocked?'disabled':'')+'</div>'+(hint?'<small>'+hint+'</small>':''):live?'':'<p>Die Runde beginnt, sobald die Lehrkraft sie startet.</p>')+'</div></div>'
}
function tick(){
 const el=$('#time');if(!el)return
 const g=state.game,active=g.until>Date.now()
 const secs=Math.max(0,Math.ceil((g.until?g.until-Date.now():g.left)/1000))
 const text=secs?Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'):'Zeit abgelaufen'
 if(el.textContent!==text)el.textContent=text
 el.classList.toggle('urgent',secs<=5)
 const b=$('[data-a=clock]');if(b)b.textContent=active?'Pause':secs?'Weiter':'Zeit neu starten'
}
let tickId
function exportTools(s){
 return {netz:{auswahl:Boolean(room?.netChosen),begriffe:s.nodes.map(({id,...n})=>({...n,begriff:nameOf(id)})),pfeile:s.edges.map(e=>({von:nameOf(e.from),nach:nameOf(e.to),text:e.text}))},spiel:{...s.game,until:0,left:s.game.until?clamp(s.game.until-Date.now(),0,s.game.duration*1000):s.game.left,answer:nameOf(s.game.answer)}}
}
function importTools(s,data,terms){
 const lookup=name=>{const t=terms.get(norm(clean(name)));check(t);return t.id}
 if(data.netz){
  s.netChosen=Boolean(data.netz.auswahl)
  s.nodes=data.netz.begriffe.map(({begriff,x,y,size,pin})=>({id:lookup(begriff),x,y,size,pin}))
  s.edges=data.netz.pfeile.map(e=>({id:uid(),from:lookup(e.von),to:lookup(e.nach),text:clean(e.text,48)}))
 }
 if(data.spiel){
  const {kind,duration,left,scores,round,revealed,answer}=data.spiel
  s.game={kind,duration,left,scores,round,revealed,until:0,answer:answer?lookup(answer):''}
  if(s.draw.length)check(kind==='sentence'?s.draw.length>=2:kind==='duel'?s.draw.length===1:kind==='taboo'?s.draw.length===3:s.draw.length===4&&s.game.answer)
 }else check(s.draw.length!==1)
 return validateTools(s)
}
function printNet(s){
 if(!s.nodes.length)return ''
 return '<h2>Begriffsnetz</h2><p>'+s.nodes.map(n=>esc(nameOf(n.id))).join(' · ')+'</p>'+s.edges.map(e=>'<p><b>'+esc(nameOf(e.from))+'</b> → '+esc(e.text)+' → <b>'+esc(nameOf(e.to))+'</b></p>').join('')
}
let wordHistory=new Map()
function effect(){
 const now=new Map(state.terms.map(t=>[t.id,t.count]))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(const el of document.querySelectorAll('.word')){
   const id=el.dataset.id
   if(wordHistory.get(id)!==now.get(id))el.animate([{opacity:.3,transform:'scale(.83)'},{opacity:1,transform:'scale(1.055)',offset:.7},{transform:'scale(1)'}],{duration:350,easing:'ease-out'})
  }
 }
 wordHistory=now
}
function legend(){
 return state.cats.length?'<div class="legend">'+state.cats.filter(c=>state.terms.some(t=>t.cat===c.id)).map(c=>'<small style="'+colorStyle(c.id)+'">'+esc(c.name)+'</small>').join('')+'</div>':''
}
let lastRound=-1,lastBox=''
const resize=new ResizeObserver(()=>requestAnimationFrame(()=>{const el=$('.cloud');if(el&&lastBox!==[el.clientWidth,el.clientHeight].join())layout()}))
document.fonts.ready.then(layout)
function layout(){
 const box=$('.cloud')
 if(!box||!box.clientWidth||!box.clientHeight)return
 lastBox=[box.clientWidth,box.clientHeight].join()
 const active=document.activeElement,wasFocused=box.contains(active)?active.dataset.id:null
 const items=state.terms.slice().sort((x,y)=>y.count-x.count).slice(0,40)
 const middle=[]
 for(const [i,t] of items.entries())if(i%2)middle.unshift(t);else middle.push(t)
 const can=role==='owner'&&state.state!=='end'
 const max=items[0].count,min=items[items.length-1].count
 const oldTop=box.firstElementChild?.scrollTop||0
 box.innerHTML='<div class="wordArea"><div class="wordPack">'+middle.map(t=>{
  const label=t.name+' · '+t.count+'×'
  const hash=Array.from(t.name).reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,0)
  const color=state.cats.length?(t.cat?categoryColor(t.cat):'#535675'):['#5146d9','#7345c8','#c04b23','#00796c','#b42c70','#2b60c2','#8644ab','#08764a'][hash%8]
  return B(can?'term':'','',esc(t.name),'word',t.id,label,'style="color:'+color+'" '+(can?'':'tabindex="-1"'))
 }).join('')+'</div></div>'+(state.terms.length>40?'<small class="cloudNote">40 von '+state.terms.length+' Begriffen · Alle in der Liste</small>':'')
 const area=box.firstElementChild,pack=area.firstElementChild
 const floor=role==='board'?22:17
 // Begrenze die Größe für jedes Wort einzeln. Überlange Wörter dürfen umbrechen.
 pack.classList.add('measuring')
 const width=area.clientWidth-14
 const caps=Array.from(pack.children,x=>Math.max(floor,40*width/Math.max(1,x.offsetWidth-8)))
 pack.classList.remove('measuring')
 let lo=floor,hi=Math.min(role==='board'?128:90,Math.max(32,area.clientWidth*.17))
 function fit(peak){
  for(const [i,t] of middle.entries()){
   const weight=max===min?1:Math.sqrt((t.count-min)/(max-min))
   pack.children[i].style.fontSize=Math.min(caps[i],floor+(peak-floor)*(.22+.78*weight))+'px'
  }
  return pack.scrollHeight<=area.clientHeight-4
 }
 for(let step=0;step<7;step++){const mid=(lo+hi)/2;if(fit(mid))lo=mid;else hi=mid}
 fit(lo);area.scrollTop=oldTop
 if(wasFocused)pack.querySelector('[data-id="'+wasFocused+'"]')?.focus({preventScroll:true})
}
function form(a,body,title,id=''){return '<form class="stack" data-form="'+a+'" data-id="'+id+'">'+body+'<button class="primary">'+title+'</button></form>'}
function field(name,v='',max=40){return '<label>'+name+'<input required name="v" maxlength="'+max+'" value="'+esc(v)+'"></label>'}
function options(xs){return xs.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+'</option>').join('')}
function sessionForm(){
 const choices=topics.map((topic,j)=>B('topic',topicIcons[j%topicIcons.length],esc(topic.titel),'topic',String(j),'','title="'+esc(topic.frage)+'" aria-pressed="false"')).join('')
 const available=LiveLabor.configured
 return '<form class="setup stack" data-form="new">'+
 '<div class="session-type" role="group" aria-label="Sitzungsart"><label><input type="radio" name="sessionType" value="online" '+(available?'checked':'disabled')+'><span><b>Gemeinsame Sitzung</b><small>'+ (available?'Alle nutzen ihr eigenes Gerät.':'Noch nicht eingerichtet.')+'</small></span></label><label><input type="radio" name="sessionType" value="local" '+(!available?'checked':'')+'><span><b>Ein Gerät</b><small>Nur auf diesem Gerät.</small></span></label></div>'+
 '<label id="teacherAccess" '+(!available?'hidden':'')+'>Lehrkraft-Passwort<input type="password" name="teacherPassword" autocomplete="off" maxlength="160" '+(available?'required':'disabled')+'><small>Nur die Lehrkraft kennt dieses Passwort.</small></label>'+
 (available?'<div class="server-check">'+B('checkServer','', 'Verbindung prüfen','secondary')+'<span id="serverStatus" role="status" class="muted"></span></div>':'<p class="setup-notice">Gemeinsame Sitzungen sind erst nach Einrichtung des Sitzungsservers möglich. Im Modus „Ein Gerät“ können andere iPads nicht beitreten.</p>')+

 '<div class="question"><label for="prompt">Deine Frage</label><textarea rows="2" name="v" id="prompt" required maxlength="160" placeholder="Was möchtest du die Klasse fragen?"></textarea></div>'+
 (choices?'<div class="examples"><span>Mathe-Vorlagen</span><div class="topics">'+choices+'</div><label class="seedChoice" hidden><input type="checkbox" name="seed"><span></span></label></div>':'')+
 '<div class="prefs"><div class="setting"><label for="limit">'+I('UsersRound')+'Begriffe pro Person</label><div class="counter">'+B('less','Minus','','','', 'Einen Begriff weniger')+'<input id="limit" type="number" inputmode="numeric" name="limit" value="5" min="1" max="20" required>'+B('more','Plus','','','','Einen Begriff mehr')+'</div></div>'+
 '<label class="setting">'+I('ShieldCheck')+'<span>Beiträge vor der Anzeige prüfen</span><input type="checkbox" role="switch" name="mod" checked></label></div>'+
 '<p id="startError" role="alert" class="join-error"></p><button class="primary startButton" type="submit">'+I('Play')+'Sitzung starten</button></form>'
}
function updateLimit(f){
 const n=Number(f.elements.limit.value)
 f.querySelector('[data-a=less]').disabled=n<=1
 f.querySelector('[data-a=more]').disabled=n>=20
}
function syncTopics(f){
 const selected=topics.findIndex(t=>t.frage===f.elements.v.value.trim())
 for(const el of f.querySelectorAll('.topic'))el.setAttribute('aria-pressed',String(+el.dataset.id===selected))
 const label=f.querySelector('.seedChoice')
 if(!label)return
 label.hidden=selected<0
 if(selected<0)f.elements.seed.checked=false
 else label.querySelector('span').textContent='Mit '+topics[selected].begriffe.length+' vorgegebenen Begriffen starten'
}
function openNew(){
 if(live){modal('Neue Sitzung','<p>Exportiere bei Bedarf die aktuelle Sammlung. Lösche die Sitzung anschließend, bevor du eine neue startest.</p>'+B('export','Download','Ergebnisse sichern','secondary')+B('delete','Trash2','Sitzung löschen','danger'));return}
 modal('Neue Sitzung',sessionForm()+importButton())
}
function controls(){
 modal('Sitzungsoptionen',(state.state==='end'?'':B('settings','SlidersHorizontal','Prüfung einstellen','secondary')+B('end','Square','Sitzung beenden','secondary'))+B('export','Download','Ergebnisse sichern','secondary')+(!live?importButton():'')+B('delete','Trash2','Sitzung löschen','danger'))
}
function help(){
 const steps=(title,lines,tip='')=>modal(title,'<ol class="guide">'+lines.map(x=>'<li>'+x+'</li>').join('')+'</ol>'+(tip?'<p class="tip">'+tip+'</p>':''))
 if(!state)return steps('So startest du',['Gib eine Frage ein oder wähle eine Mathe-Vorlage. Setze das Häkchen unter der Vorlage nur, wenn du mit vorgegebenen Begriffen starten möchtest.','Lege fest, wie viele Begriffe jede Person senden darf.','Wähle, ob du die Beiträge zuerst prüfen möchtest.','Tippe auf „Sitzung starten“.'], 'Bei einer gemeinsamen Sitzung treten die Lernenden mit dem Beitrittscode auf ihren eigenen Geräten bei. Im Einzelplatzmodus arbeitet ihr an einem Gerät. Gib das Lehrkraftgerät nicht ungeschützt weiter.')
 if(state.state==='end')return modal('Die Sitzung ist beendet','<p>'+(role==='owner'?'Du kannst die Ergebnisse noch speichern. Tippe dazu auf „Exportieren“.':'Du kannst jetzt keine Begriffe mehr senden. Gib das Gerät deiner Lehrkraft zurück.')+'</p>')
 if(role==='student')return steps('So machst du mit',[
  'Lies die Frage. Überlege dir einen passenden Begriff.',
  'Schreibe den Begriff ins Feld. Tippe auf „Begriff senden“.',
  'Hast du eine weitere Idee? Sende jeden Begriff einzeln. Unter dem Feld siehst du, wie viele du noch senden kannst.',
  'Wenn du fertig bist, tippe auf „Nächste Person“. Gib dann das Gerät weiter.'
 ],'Bei „Wird noch geprüft“ entscheidet deine Lehrkraft, ob der Begriff in die Sammlung kommt. Du musst ihn nicht noch einmal senden.')
 const read=role==='board'
 if(state.view==='draw'){
  const game=state.game.kind
  const rules={
   sentence:['Lies alle Begriffe.','Überlege, wie sie zusammenhängen.','Bilde einen fachlich richtigen Satz, in dem alle Begriffe vorkommen.'],
   duel:['Schaut nach, welches Team an der Reihe ist.','Erklärt den Begriff mit eigenen Worten.','Nennt ein passendes Beispiel. Danach ist das andere Team dran.'],
   taboo:read?['Hört der Person zu, die den Begriff erklärt.','Ratet, welcher Begriff gemeint ist.','Vergleicht eure Antwort mit der Lösung.']:['Nur die Person, die erklärt, schaut auf die Karten.','Beschreibe den gesuchten Begriff, ohne ihn zu nennen. Auch die beiden Wörter unter „Verboten“ darfst du nicht sagen.','Die anderen raten. Tippe danach auf „Auflösen“.'],
   odd:['Lies die vier Begriffe.','Finde die drei Begriffe, die in eurer Sammlung zur selben Gruppe gehören.','Nenne den Begriff, der übrig bleibt. Begründe deine Wahl.']
  }
  return steps(games[game],rules[game],read?'':game==='duel'?'Tippe auf das Plus beim passenden Team, um einen Punkt zu vergeben.':game==='taboo'?'Im eigenen Tafelfenster bleiben die Karten zunächst verdeckt. Wenn du deinen ganzen Bildschirm zeigst, sehen alle die Karten.':'Mit „Runde starten“ ziehst du die Begriffe. Wenn du eine Zeit gewählt hast, läuft sie ab diesem Moment.')
 }
 if(state.view==='net')return read?steps('So liest du das Netz',['Beginne bei einem Begriff.','Folge einem Pfeil. Lies die Wörter am Pfeil und dann den nächsten Begriff.','Erkläre mit eigenen Worten, wie beide Begriffe zusammenhängen.']):
 steps('So verbindest du Begriffe',['Tippe auf „Auswahl“. Wähle die Begriffe für dein Netz aus.','Ziehe die Begriffe an die gewünschten Stellen.','Tippe auf „Verbinden“. Tippe erst auf den Begriff, bei dem der Pfeil beginnt, dann auf den Begriff, zu dem er zeigt.','Schreibe auf den Pfeil, wie die Begriffe zusammenhängen. Tippe auf „Pfeil speichern“.'],'Tippe auf den Text am Pfeil, um ihn zu ändern. Mit „Richtung umkehren“ drehst du den Pfeil um.')
 if(state.view==='cats')return read?steps('Was gehört zusammen?',['Vergleiche die Begriffe in jeder Gruppe.','Erkläre, was die Begriffe einer Gruppe gemeinsam haben.']):steps('So bildest du Gruppen',['Überlege, welche Begriffe zusammenpassen.','Erstelle eine Gruppe und gib ihr einen passenden Namen.','Ziehe den Begriff an den Punkten links in die Gruppe. Du kannst auch auf den Begriff tippen und die Gruppe auswählen.'],'Die Zahl neben einem Begriff zeigt, wie oft er genannt wurde.')
 if(read)return steps('So liest du die Wortwolke',['Lies die Frage und die Begriffe.','Suche Begriffe, die zusammenpassen. Erkläre, was sie verbindet.'],'In der Liste siehst du, wie oft jeder Begriff genannt wurde. Die Zahl 3× bedeutet zum Beispiel, dass der Begriff dreimal genannt wurde.')
 if(live&&role==='owner')return steps('So sammelt ihr Begriffe',['Tippe auf „Einladen“, um QR-Code und Beitrittscode groß anzuzeigen.','Lernende senden ihre Begriffe vom eigenen Gerät.','Gib Beiträge mit dem Haken frei oder lehne sie mit dem Kreuz ab.','Tippe auf „Tafel“, um die freigegebenen Ergebnisse zu zeigen. Sortiere Begriffe oder starte ein Spiel.'],'Nur du hast Zugriff auf die Lehrkraftansicht und Tafel. Teile niemals dein Lehrkraft-Passwort.')
 return steps('So sammelt ihr Begriffe',['Wähle „Lernende“ und gib das Gerät weiter. Jede Person sendet ihre Begriffe einzeln.','Wechsle zu „Lehrkraft“. Wenn du die Beiträge zuerst prüfst, gib sie mit dem Haken frei. Mit dem Kreuz lehnst du einen Beitrag ab.','Tippe in der Wolke auf einen Begriff, um ihn zu bearbeiten. Unter „Gruppen“ kannst du die Begriffe sortieren.','Wähle „Netz“, um Zusammenhänge zu zeigen, oder „Spiele“, um die Begriffe zu üben.'],'Alle Ansichten sind am selben Gerät frei zugänglich. „Tafel öffnen“ zeigt die Ergebnisse in einem zweiten Fenster. Über „Exportieren“ sicherst du sie als Datei.')
}
function termMenu(id){
 const t=state.terms.find(x=>x.id===id);if(!t)return
 const rest=state.terms.filter(x=>x!==t)
 modal(t.name,'<small>'+t.count+(t.count===1?' Nennung':' Nennungen')+'</small>'+form('move','<label>Gruppe<select name="v">'+options([{id:'',name:'Nicht zugeordnet'},...state.cats])+'</select></label>','Gruppe speichern',id)+(rest.length?'<details><summary>Mit einem anderen Begriff zusammenführen</summary><br>'+form('merge','<label>Welcher Begriff soll bleiben?<select name="v">'+options(rest)+'</select></label><small>In der Sammlung bleibt nur der ausgewählte Begriff stehen. Die bisherigen Nennungen zählen für ihn mit.</small>','Zusammenführen',id)+'</details>':'')+'<details><summary>Schreibweise ändern</summary><br>'+form('correct',field('Begriff',t.name),'Speichern',id)+'</details>'+B('remove','Trash2','Begriff entfernen','danger',id))
 dlg.querySelector('select').value=t.cat
}
function exportMenu(){
 modal('Ergebnisse exportieren','<p>Der Ausdruck zeigt die Frage, die Gruppen und die Verbindungen. Er zeigt auch, wie oft jeder Begriff genannt wurde. Speichere die JSON-Datei, wenn du später mit dem Netz und dem Spielstand weiterarbeiten möchtest.</p>'+B('print','Printer','Drucken / Als PDF sichern','primary')+B('json','FileJson','Als JSON-Datei speichern','secondary'))
}
function output(a){
 const s=state
 const data={...exportTools(s),frage:s.question,begriffe:s.terms.map(t=>({begriff:t.name,nennungen:t.count,kategorie:s.cats.find(c=>c.id===t.cat)?.name??null})),kategorien:s.cats.map(c=>c.name),ziehung:s.draw.map(id=>s.terms.find(t=>t.id===id)?.name)}
 if(!dlg.querySelector('[data-a=replace]'))dlg.close()
 if(a==='json'){
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));link.download='Wortwolke_'+new Date().toISOString().slice(0,10)+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000)
 }else{
 $('#print').innerHTML='<h1>'+esc(s.question)+'</h1>'+[...data.kategorien,null].map(c=>{const ts=data.begriffe.filter(t=>t.kategorie===c);return ts.length?'<h2>'+esc(c||'Weitere Begriffe')+'</h2>'+ts.map(t=>'<p>'+esc(t.begriff)+' ('+t.nennungen+'×)</p>').join(''):''}).join('')+(s.draw.length?'<h2>Zufallsauswahl</h2>'+esc(data.ziehung.join(' · ')):'')
 $('#print').insertAdjacentHTML('beforeend',printNet(s))
 window.print()
 }
}
async function click(a,id){
 if(me==='board'&&!['close','help','zoom','list'].includes(a))return
 if(live&&role!=='owner'&&!['role','close','help','zoom','list','invite','copyInvite','boardTab'].includes(a))return
 switch(a){
 case 'invite':invite();break
 case 'copyInvite':
  if(me!=='owner'||!inviteData())break
  try{await navigator.clipboard.writeText(livePage());notify('Einladungslink kopiert.')}
  catch{window.prompt('Kopiere den Link zum Mitmachen:',livePage())}
  break
 case 'checkServer':{
  const el=$('#serverStatus');if(!el)break
  el.textContent='Verbindung wird geprüft …'
  try{await LiveLabor.status();el.textContent='Sitzungsserver antwortet.'}
  catch(e){el.textContent=e.message}
  break}


 case 'close':dlg.close();break
 case 'help':help();break
 case 'new':openNew();break
 case 'begin':if(zoom){zoom=false;render()}$('#draft')?.focus();$('#draft')?.scrollIntoView({block:'center'});break
 case 'topic':{
  const f=(dlg.open?dlg:app).querySelector('.setup')
  applyTopic(f,+id);break}
 case 'less':case 'more':{
  const f=(dlg.open?dlg:app).querySelector('.setup')
  const field=f.elements.limit
  field.value=Math.min(20,Math.max(1,(Number(field.value)||0)+(a==='less'?-1:1)))
  updateLimit(f);break}
 case 'role':{
  const target=id
  if(!['owner','student','board'].includes(target)||live&&target==='student')return
  role=target;if(target==='board')boardMode='results';list=false;zoom=false;show(null,true);window.scrollTo(0,0);document.querySelector('[data-a=role][data-id='+target+']')?.focus({preventScroll:true});break}
 case 'undo':case 'redo':case 'replace':case 'tidy':case 'pin':case 'reverse':case 'dropEdge':case 'clock':case 'reveal':case 'point':case 'resetGame':await act(a,id);break
 case 'resetAsk':modal('Punkte zurücksetzen?','<p>Beide Teams beginnen wieder bei null Punkten.</p>'+B('resetGame','RotateCcw','Zurücksetzen','primary'));break
 case 'node':nodeClick(id);break
 case 'pickNodes':picker();break
 case 'size':{const [key,size]=id.split('|');await act('size',key,+size);break}
 case 'linking':source='';linking=!linking;render();break
 case 'connect':dlg.close();linking=true;source=id;render();break
 case 'fit':scalePref=scalePref===1?2:1;paintMap();break
 case 'edges':linesList();break
 case 'changeEdge':{const edge=state.edges.find(e=>e.id===id);if(edge)edgeDialog(edge.from,edge.to);break}

 case 'batch':modal('Mehrere Begriffe einfügen',form('batch','<label>Schreibe jeden Begriff in eine eigene Zeile.<textarea name="v" rows="7" required maxlength="5000" placeholder="Energie&#10;Masse&#10;Geschwindigkeit"></textarea></label><small>Du kannst bis zu 100 Begriffe mit je höchstens 40 Zeichen einfügen. Doppelte Begriffe zählen nur einmal.</small>','Zur Sammlung hinzufügen'));break

 case 'next':
  if($('#draft'))$('#draft').value=''
  await act(a);$('#draft')?.focus();break
 case 'import':if(!live)$('#importFile').click();break
 case 'boardTab':
  boardMode=role==='invite'?'invite':'results'
  boardWindow=window.open(location.pathname+'#role=board','MaterialMatheWortwolkeTafel')
  if(boardWindow)sendBoard()
  else notify('Erlaube neue Fenster oder wähle „Tafel“.');break
 case 'options':controls();break
 case 'edit':modal('Frage bearbeiten',form(a,field('Fragestellung',state.question,160),'Speichern'));break
 case 'settings':modal('Moderation','<p>'+(state.moderate?'Du prüfst neue Beiträge, bevor sie auf der Tafel erscheinen.':'Neue Beiträge erscheinen sofort auf der Tafel.')+'</p><small>Beiträge, die schon auf deine Prüfung warten, musst du weiterhin einzeln oder gemeinsam freigeben.</small>'+B('moderate','ShieldCheck',state.moderate?'Sofort anzeigen':'Zuerst prüfen','primary'));break
 case 'all':modal('Alle Beiträge freigeben?', '<p>Alle '+state.waiting.length+' offenen Beiträge werden auf der Tafel sichtbar.</p>'+B('approveAll','CheckCheck','Alle freigeben','primary'));break
 case 'approveAll':await act('all','',state.waiting.map(x=>x.id));break
 case 'yes':case 'no':case 'pause':case 'moderate':await act(a,id);break
 case 'mode':list=false;source='';linking=false;if(state.state==='end'){state.view=id;render()}else await act('view','',id);break
 case 'list':list=!list;render();break
 case 'zoom':zoom=!zoom;render();window.scrollTo(0,0);break
 case 'draw':await act(a,'',null,choice);break
 case 'newcat':modal('Gruppe erstellen',form(a,field('Name der Gruppe','',32),'Gruppe erstellen'));break
 case 'rename':modal('Gruppe bearbeiten',form(a,field('Name der Gruppe',state.cats.find(c=>c.id===id).name,32),'Speichern',id)+B('delcat','Trash2','Gruppe löschen','danger',id));break
 case 'term':termMenu(id);break
 case 'delcat':case 'remove':case 'end':case 'delete':{
 const [name,info]={delcat:['Gruppe löschen','Die Begriffe bleiben in der Sammlung.'],remove:['Begriff entfernen','Alle Nennungen dieses Begriffs werden aus der Sammlung entfernt.'],end:['Sitzung beenden','Danach sind keine Eingaben und Änderungen mehr möglich. Die Ergebnisse kannst du noch exportieren.'],delete:['Sitzung löschen','Alle Beiträge und Gruppen werden gelöscht.']}[a]
 modal(name+'?','<p>'+info+'</p>'+B('confirm','',name,'danger',a+'|'+id));break}
 case 'confirm':await act(...id.split('|'));break
 case 'export':exportMenu();break
 case 'print':case 'json':output(a);break
 
 }}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!b.dataset.a||drag||((b.dataset.a==='node'||b.dataset.a==='changeEdge')&&Date.now()<skipClick))return;click(b.dataset.a,b.dataset.id).catch(fail)})
document.addEventListener('input',e=>{
 if(e.target.id==='draft'&&$('#draftError'))studentError('')
 if(e.target.id==='prompt')syncTopics(e.target.form)
 if(e.target.id==='limit')updateLimit(e.target.form)
})
document.addEventListener('change',e=>{
 if(e.target.name==='sessionType'){
  const f=e.target.form,field=f.elements.teacherPassword,box=f.querySelector('#teacherAccess')
  const online=f.elements.sessionType.value==='online'
  box.hidden=!online;field.required=online;field.disabled=!online
  return
 }
 if(e.target.id==='importFile'){if(!live&&me==='owner')openImport(e.target.files[0]);e.target.value='';return}
 if(['kind','duration'].includes(e.target.id)){act(e.target.id,e.target.value);return}
 if(e.target.id==='amount'){choice=+e.target.value;render();$('#amount').focus()}
})
document.addEventListener('submit',async e=>{
 e.preventDefault();let f=e.target,d=new FormData(f),a=f.dataset.form,v=d.get('v')
 try{
 if(me!=='owner'||live&&role!=='owner')return
 if(a==='send'&&!v.trim()){studentError('Schreibe zuerst einen Begriff ins Feld.');return}
 if(a==='selectNodes')v=d.getAll('terms')
 if(a==='new'){
 v={q:clean(v,160),limit:+d.get('limit'),mod:d.has('mod'),demo:false}
 if(d.has('seed'))v.words=topics.find(t=>t.frage===v.q)?.begriffe
 if(d.get('sessionType')==='online'){
  if(!LiveLabor.configured)throw Error('Gemeinsame Sitzungen sind noch nicht eingerichtet.')
  if(busy)return
  if(live)throw Error('Beende zunächst die aktuelle gemeinsame Sitzung.')
  if(room&&!confirm('Die bisherige lokale Sammlung bleibt auf diesem Gerät gespeichert. Gemeinsame Sitzung starten?'))return
  busy=true
  const start=f.querySelector('.startButton');start.disabled=true;start.textContent='Sitzung wird gestartet …';if($('#startError'))$('#startError').textContent=''
  try{await createLive({...v,password:String(d.get('teacherPassword')||'')})}finally{busy=false;if(start.isConnected){start.disabled=false;start.innerHTML=I('Play')+'Sitzung starten'}}
  return
 }
 if(room){replacement=startRoom(v);confirmReplace();return}
 role='owner'
 }
 if(await act(a,f.dataset.id,v)&&['add','send'].includes(a)){
 if($('#draft')){$('#draft').value='';$('#draft').focus()}
 notify(a==='add'?'✓ Begriff hinzugefügt':'✓ Begriff gesendet')
 }
 }catch(err){fail(err)}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&role==='invite'&&me==='owner'){click('role','owner');return}if(e.key==='Escape'&&linking&&!dlg.open){source='';linking=false;render();return}if(e.key==='Escape'&&zoom&&!dlg.open){zoom=false;render()}})
document.addEventListener('pointerdown',e=>{
 const grip=e.target.closest('.grip');if(!grip)return
 const chip=grip.closest('.chip');e.preventDefault();grip.setPointerCapture(e.pointerId)
 drag={id:chip.dataset.id,x:e.clientX,y:e.clientY,node:chip}
})
document.addEventListener('pointermove',e=>{
 if(!drag)return
 if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
 if(!drag.ghost){drag.ghost=document.createElement('div');drag.ghost.className='ghost';drag.ghost.textContent=drag.node.querySelector('.grow').textContent;document.body.append(drag.ghost)}
 Object.assign(drag.ghost.style,{left:e.clientX+'px',top:e.clientY+'px'})
 $('.over')?.classList.remove('over');drag.to=document.elementFromPoint(e.clientX,e.clientY)?.closest('.cat');drag.to?.classList.add('over')
 const area=document.querySelector('.cats');if(area){const bounds=area.getBoundingClientRect();if(e.clientY>bounds.bottom-24)area.scrollTop+=14;if(e.clientY<bounds.top+24)area.scrollTop-=14}
 if(e.clientY<45||e.clientY>innerHeight-45)window.scrollBy(0,e.clientY<45?-15:15)
})
function stopDrag(e){if(!drag)return;const d=drag;d.ghost?.remove();$('.over')?.classList.remove('over');if(d.ghost&&d.to&&e.type==='pointerup')act('move',d.id,d.to.dataset.cat);setTimeout(()=>drag=null,0)}
document.addEventListener('pointerup',stopDrag);document.addEventListener('pointercancel',stopDrag)
// Die Tafel erhält freigegebene Ergebnisse und im Einladungsmodus den öffentlichen Beitrittscode. Keine Berechtigungsschlüssel.
function sendBoard(){
 if(!boardWindow||boardWindow.closed)return
 const dest=location.protocol==='file:'?'*':location.origin
 boardWindow.postMessage({type:'labor-board',snapshot:snapshot(room,'board'),invitation:boardMode==='invite'?inviteData():null},dest)
}
async function init(){
 window.addEventListener('message',e=>{
  if(location.protocol!=='file:'&&e.origin!==location.origin)return
  if(e.source&&e.source===boardWindow&&e.data?.type==='labor-ready')sendBoard()
  if(me==='board'&&e.source&&e.source===window.opener&&e.data?.type==='labor-board'){
   try{
    const incoming=e.data.snapshot
    if(incoming&&incoming.state!=='end')valid({...incoming,terms:incoming.terms.map(t=>({...t,keys:[norm(t.name)]})),subs:[],moderate:true})
    if(incoming?.id!==state?.id){list=false;zoom=false}
    reportStorage('')
    state=incoming
    const invitation=e.data.invitation
    boardInvitation=incoming&&incoming.state!=='end'&&invitation&&LiveLabor.valid(invitation.code)&&Number.isInteger(invitation.participants)&&invitation.participants>=0?{code:invitation.code,participants:invitation.participants}:null
    boardMode=boardInvitation?'invite':'results'
    if(!state||state.state==='end'||boardInvitation)zoom=false
    render()
   }catch{reportStorage('Tafel konnte nicht aktualisiert werden. Öffne sie erneut.')}
  }
 })
 if(params.get('role')==='board')me=role='board'
 if(me==='board'){
  // Ein neues Fenster kann den sessionStorage des Öffners erben. Die Tafel braucht keinen Lehrkraft-Schlüssel.
  if(window.top===window&&window.opener)LiveLabor.write('owner',null)
  room=null;show(null,true)
  if(window.opener)window.opener.postMessage({type:'labor-ready'},location.protocol==='file:'?'*':location.origin)
  else reportStorage('Öffne die Tafel aus der Lehrkraftansicht.')
  return
 }
 if(new URL(location.href).searchParams.has('code')){
  location.replace(livePage(LiveLabor.normalize(new URL(location.href).searchParams.get('code'))));return
 }
 const saved=LiveLabor.read('owner')
 if(saved&&LiveLabor.configured){
  live=saved;busy=true
  try{acceptLive(await LiveLabor.owner(live));syncLive();return}
  catch(e){
   if([403,404,410].includes(e.status)){stopLive();localLoad();show(null,true)}
   else {room=null;syncLive();show(null,true)}
   reportStorage(e.message);return
  }finally{busy=false}
 }
 localLoad()
 show(null,true)
 window.addEventListener('storage',e=>{
  if(live||e.key!==key&&e.key!==null)return
  undo=[];redo=[];dlg.close();localLoad();show(null,true)
 })
}
dlg.addEventListener('close',()=>{if($('.net')&&!dlg.open)render()})
loadTopics().then(async()=>{await init();if(!live)handleTopicLink()})

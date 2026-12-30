let selectedAvatar = 'Fuchs',
  currentKey = '',
  currentStep = 0,
  currentTab = 'open',
  repeatRun = null,
  entryQuest = 'close';
function collectionLink() {
  const route = args.get('sammlung');
  if (!route?.startsWith('#/')) return '';
  const url = new URL('../../../index.html', location.href);
  url.hash = route;
  return `<a class="collectionLink" data-sammlung-navigation href="${esc(url.href)}">Zurück zur Materialauswahl</a>`;
}

function title() {
  muteTheme();
  dismiss();
  $('stage').hidden = true;
  $('home').hidden = false;
  $('home').innerHTML =
    `<div class="intro"><div class="deco">${icon('star')}</div><h1>Parabelchroniken</h1><h2>${esc(unitTitle())}</h2><nav class="startnav">${btn(save.started ? 'Weiterspielen' : lesson ? 'Unterricht starten' : 'Reise beginnen', save.started ? 'resume' : 'choose', '', 'play')}${btn('Freies Üben', 'practice', '', 'chart') + btn('Spielstand laden', 'load', '', 'book')}</nav><div class="quiet">${btn('Spielanleitung', 'guide', '', 'tip')}${btn('Menü', 'settings', '', 'settings')}</div>${collectionLink()}</div><div class="tinyTitle">Quadratische Funktionen · Klasse ${math('9')}</div>`;
}
function choose(edit = false) {
  modal(
    'Kurvenwerkstatt',
    edit ? 'Figur wechseln' : 'Wer reist nach Lumerin?',
    `<div class="avatarList">${avatars.map((a) => btn(portrait(a) + a, (edit ? 'change:' : 'pick:') + a, a === selectedAvatar ? 'btn activeChoice' : 'btn')).join('')}</div><p>${edit ? 'Dein Spielstand bleibt erhalten.' : lesson ? 'Du startest direkt mit „' + esc(unitTitle()) + '“. Die App speichert diese Unterrichtseinheit getrennt von deiner Reise.' : 'Sechs Lichter fehlen noch für das Fest. Hilf den Bewohnern, ihre Baupläne zu vollenden. Du kannst dein Aussehen später ändern.'}</p>`,
    btn('Zurück', 'close', 'plain') +
      btn(
        edit ? 'Übernehmen' : lesson ? 'Los geht’s' : 'Nach Sternenwacht',
        edit ? 'apply' : 'begin',
        'primary',
        'next',
      ),
  );
}
function start() {
  save.avatar = selectedAvatar;
  save.started = true;
  save.intro = !!lesson;
  if (lesson) {
    save.r = lessonRegion;
    save.y = readySpot(save.r);
    persist();
    resume();
    goal();
    return;
  }
  persist();
  resume();
  talk('Venn');
}
function resume() {
  if (grown().music) enableTheme();
  else muteTheme();
  $('home').hidden = true;
  $('stage').hidden = false;
  dismiss();
  makeScene();
  sfx('travel');
}
function guide() {
  modal(
    'Reisehandbuch',
    'Wie spielst du?',
    `<div class="vstack"><h3>Finde einen Auftrag</h3><p>Halte eine Richtung auf dem Steuerkreuz gedrückt. Zum Abbiegen kannst du den Daumen auf dem Kreuz verschieben. Die runde Taste zeigt, wen du ansprechen kannst. Sonst öffnet sie die Personenliste. Unter „Menü → Steuerung“ kannst du die Seiten tauschen oder zum Joystick wechseln.</p><p>Du kannst auch den Boden oder einen Namen antippen. Auf der Tastatur steuerst du mit Pfeiltasten oder WASD und sprichst Personen mit E an. Auch der Arbeitsplatz bringt dich zur richtigen Person. Im Tagebuch zeigt „Wer macht was?“ die Tätigkeiten am aktuellen Ort. Das gelbe Ausrufezeichen markiert einen Hauptauftrag, die Feder eine Nebenquest.</p><h3>Ein Fest für die Kleinsten</h3><p>Unter der Bank entsteht ein Schattentheater. Über „Entdecken“ findest du die Werkstätten, das Haus, Freunde und die Feldversuche. Die alte Zeichnung zeigt eine siebte Laterne. Finde heraus, wem sie gehörte. Folge dem Spatz zu Fenn oder öffne den Theaterkoffer im Tagebuch und im Atelier. An jedem Ort kannst du mit zwei Bewohnern etwas für die Bühne bauen oder proben. Alle Spiele sind freiwillig. Auch ohne Ton siehst du die Melodie.</p><h3>Hol dir Rat</h3><p>Sprich mit den beiden Figuren mit Fragezeichen. Du erreichst sie auch über „Tipp“ an der Werkbank. Beim Verlassen bleibt der Entwurf erhalten.</p><h3>Entzünde die Lichter</h3><p>Vor dem ersten Auftrag pro Region kannst du dein Vorwissen testen. Gib Zahlen mit Komma oder als Bruch ein. Setze Punkte im Graphen und begründe deine Entscheidungen. Prüfe jede Etappe und gib den Bauplan ab. Nach den Hauptaufträgen einer Region folgt eine neue Lichtprobe.</p><h3>Reisen und sichern</h3><p>M öffnet die Karte, J das Tagebuch. Das Zielfeld unten bringt dich zur nächsten Aufgabe. Dein Fortschritt bleibt in diesem Browser. Für ein anderes Gerät sicherst du ihn im Menü als Datei.</p></div>`,
    btn('Verstanden', 'close', 'primary', 'yes'),
  );
}
function settings() {
  const playing = !$('stage').hidden;
  modal(
    'Parabelchroniken',
    'Spielmenü',
    `<div class="vstack">${btn('Steuerung', 'controls', 'btn', 'settings') + btn('Wetter und Musik', 'vAir', 'btn', 'sun')}${playing ? btn('Wer macht was?', 'locals', 'btn', 'pin') + btn('Lernbilanz', 'stats', 'btn', 'chart') + btn('Freies Üben', 'practice', 'btn', 'play') + btn('Spielanleitung', 'guide', 'btn', 'tip') : ''}
 ${btn('Unterrichtslinks', 'lessonLinks', 'btn', 'book') + btn('Klänge ' + (save.sound ? 'ausschalten' : 'einschalten'), 'sound', 'lite') + btn(save.still ? 'Bewegung erlauben' : 'Bewegung reduzieren', 'still', 'lite') + btn(save.large ? 'Normale Schrift' : 'Größere Schrift', 'large', 'lite')}
 ${document.fullscreenEnabled ? btn(document.fullscreenElement ? 'Vollbild verlassen' : 'Vollbild', 'full', 'lite') : ''}
 ${save.started ? btn('Spielstand sichern', 'export', 'btn', 'save') : ''}${btn('Spielstand laden', 'load', 'btn', 'book')}
 ${playing ? btn('Figur wechseln', 'edit', 'lite') + btn('Zum Titelbild', 'title', 'lite') : ''}
 ${save.started ? btn('Reise neu starten', 'reset', 'plain') : ''}${collectionLink()}
 <p class="small">${memory ? 'Automatische Speicherung in diesem Browser.' : 'Lokale Speicherung ist blockiert. Nutze „Spielstand sichern“.'} Die Sicherungsdatei enthält auch deine Notizen.</p></div>`,
    btn('Schließen', 'close', 'primary'),
  );
}
function mapView() {
  if (lesson) {
    journal();
    return;
  }
  modal(
    'Reisekarte',
    'Wohin möchtest du?',
    `<div class="tiles">${regions
      .map((r, i) => {
        let unlocked = i === 0 || (save.intro && i <= save.lights.length + 1),
          done = save.lights.includes(i),
          count = mandatory(i).filter((q) => save.done[q.id]).length;
        return `<button class="tile" data-go="travel:${i}" ${unlocked ? '' : 'disabled'}><canvas width="336" height="224" data-region="${artIndex(i)}"></canvas><div><h3>${unlocked ? (done ? icon('yes') : i === save.r ? icon('pin') : '') : icon('lock')} ${i === 0 && fest() ? 'Lichterfest' : r}</h3><small>${i === 0 ? 'Atelier und Kurvenherz' : !unlocked ? 'Nach der Lichtprobe in ' + regions[i - 1] : math(count + '/' + mandatory(i).length) + ' Hauptaufträge' + (done ? ' · Licht an' : needsCheck(i) ? ' · Lichtprobe bereit' : '')}</small></div></button>`;
      })
      .join('')}</div>`,
    btn('Zurück', 'close', 'btn'),
    'close',
    true,
  );
}
function travel(r, go = false) {
  if (lesson && r !== lessonRegion) return;
  if (r < 0 || r > 6 || !Number.isInteger(r) || (r && (!save.intro || r > save.lights.length + 1))) return;
  let first = r > 0 && mandatory(r).every((q) => !save.progress[q.id]);
  enter(r);
  if (first && !go) {
    let [actor, txt] = mainStory[r];
    modal(
      regions[r],
      chapters[r],
      speech(actor, txt),
      btn('Erkunden', 'close', 'btn') + btn('Zum ersten Auftrag', 'goal', 'primary', 'next'),
    );
  }
}
function lightsReady(r) {
  return needsCheck(r) && (r === course || r === save.lights.length + 1);
}
function goal() {
  let [r, n] = nextStop();
  if (!n) {
    stats();
    return;
  }
  if (r !== save.r) {
    travel(r);
    if (!$('veil').hidden) return;
  }
  walkTo(n);
}
function entry(q, source = 'detail') {
  let done = save.done[q.id],
    open = ready(q),
    p = save.progress[q.id];
  return btn(
    portrait(q.npc) +
      '<div><b>' +
      esc(q.name) +
      '</b><small>' +
      q.npc +
      ' · ' +
      regions[q.r] +
      ' · ' +
      (done
        ? 'Abgegeben'
        : open
          ? p
            ? 'In Arbeit'
            : q.side
              ? 'Nebenquest'
              : 'Hauptauftrag'
          : 'Noch gesperrt') +
      '</small></div>' +
      icon(!open ? 'lock' : done ? 'yes' : 'next'),
    source + ':' + q.id,
    'entry',
  );
}
function journal(tab = currentTab) {
  currentTab = tab;
  let filters = single
    ? { open: 'Offen', done: 'Fertig' }
    : { open: 'Offen', main: 'Hauptaufträge', side: 'Nebenquests', done: 'Fertig' };
  let list = unitList().filter((q) =>
    tab === 'open'
      ? ready(q) && !save.done[q.id]
      : tab === 'done'
        ? save.done[q.id]
        : tab === 'side'
          ? q.side
          : !q.side,
  );
  modal(
    'Reisetagebuch',
    'Deine Aufträge',
    `<nav class="booknav">${save.intro ? btn('Entdecken', 'vRoads', 'btn', 'star') : ''}${save.intro ? btn('Theaterkoffer', 'theater', 'btn', 'star') : ''}<button class="lite" data-go="locals">Wer macht was?</button>${Object.entries(
      filters,
    )
      .map(([k, v]) => `<button class="lite" aria-pressed="${k === tab}" data-go="tab:${k}">${v}</button>`)
      .join('')}</nav>
 ${!save.intro ? btn('Venn begrüßen', 'goal', 'primary') : ''}${regions.map((_, r) => (r && lightsReady(r) ? btn('Lichtprobe · ' + regions[r], 'light:' + r, 'primary', 'spark') : '')).join('')}
 <div>${list.map((q) => entry(q)).join('') || '<p class="info">Hier liegen gerade keine Aufträge.</p>'}</div>`,
    (lesson ? '' : btn('Begegnungen', 'episodes', 'lite')) +
      btn('Lernbilanz', 'stats', 'btn', 'chart') +
      btn('Zur Welt', 'close', 'primary'),
  );
}
function detail(k) {
  let q = story(k);
  if (!q) return;
  if (!ready(q)) {
    let need = q.deps.filter((id) => included(story(id)) && !save.done[id]).map((id) => story(id).name);
    modal(
      regions[q.r],
      q.name,
      '<p>Freigabe nach ' + (need.length ? need.join(' und ') : 'der Reise nach ' + regions[q.r]) + '.</p>',
      btn('Zum Tagebuch', 'book', 'primary'),
      'book',
    );
    return;
  }
  if (save.done[k]) return review(k);
  modal(
    q.npc + ' · ' + regions[q.r],
    q.name,
    brief(q, save.progress[k]) +
      '<p class="small">' +
      math(String(tasks[k].length)) +
      ' Etappen · ' +
      (q.side ? 'Freiwillige Vertiefung' : 'Hauptauftrag') +
      '</p>',
    btn('Zum Tagebuch', 'book', 'lite') + btn('Zu ' + q.npc, 'visit:' + k, 'primary', 'pin'),
    'book',
  );
}
const canBegin = (r) =>
  !single && !save.samples['B' + r] && stories.filter((q) => q.r === r).every((q) => !save.progress[q.id]);
function firstTry(k) {
  const a = save.samples[k];
  if (!a) return '–';
  return grade(dataFor(k)[0], a).reason ? 'noch nicht gelöst' : 'gelöst';
}
function comparison(r) {
  if (single) return '';
  return (
    'Erster vollständiger Versuch · Einstieg ' + firstTry('B' + r) + ' · Lichtprobe ' + firstTry('L' + r)
  );
}
function offer(q) {
  if (!q || !ready(q)) return;
  if (save.done[q.id]) return review(q.id);
  const p = save.progress[q.id];
  modal(
    (q.side ? 'Nebenquest' : 'Hauptauftrag') + ' · ' + q.npc + ' · ' + activityFor(q.npc),
    q.name,
    brief(q, p) +
      fieldLink(q.id) +
      hostOffer(q.npc) +
      theaterInvite(q.npc, q.r) +
      '<div class="guidepost small">' +
      icon('tip') +
      '<span><strong>Rat bekommst du bei ' +
      q.hints.map((h) => h[0]).join(' und ') +
      '.</strong> Dein Entwurf bleibt beim Erkunden erhalten.</span></div>',
    btn('Später', 'close', 'plain') +
      (canBegin(q.r) ? btn('Lichtprobe üben', 'before:' + q.id, 'btn', 'chart') : '') +
      btn(
        p ? (p.cleared === q.cues.length ? 'Ergebnis ansehen' : 'Weitermachen') : q.action,
        'accept:' + q.id,
        'primary',
        'next',
      ),
  );
}
function talk(name) {
  greet(name);
  const resident = stageActors.find((a) => a.name === name);
  if (name === 'Lichtprobe') {
    openCheck(save.r);
    return;
  }
  if (!save.intro && name === 'Venn') {
    modal(
      'Sternenwacht · Professor Venn',
      'Willkommen in Lumerin',
      exchange(
        [name, mainStory[0][1]],
        ['Du', 'Wie finden die Gäste dann im Dunkeln zum Fest?'],
        [
          'Venn',
          'Genau das macht mir Sorgen. Begleitest du Neri zum Bach? Sie zeichnet die Karte. Wenn ihr anderen unterwegs helft, schicken sie uns ihr Licht.',
        ],
      ) +
        '<p class="playContext">Ein Spatz zupft an der roten Schleife der Festbank. Venn geht in die Hocke. „Sechs Lichter und sieben Haken? Seltsam. Die Schnecke sieht von hier unten nur Stiefel. Der Spatz will ihr vorspielen, wie er heimgefunden hat. Fenn im Wald hat Holz für eine kleine Bühne.“</p>' +
        `<p class="info small">${touchPrefs.mode === 'tap' ? 'Tippe auf den Boden, um zu laufen.' : (touchPrefs.mode === 'stick' ? 'Zieh den Joystick in die Richtung, in die du laufen möchtest.' : 'Halte einen Pfeil auf dem Steuerkreuz gedrückt, um zu laufen.') + ' Mit der runden Taste sprichst du die Person in deiner Nähe an.'} Du kannst auch direkt auf eine Figur tippen. Das Zielfeld unten führt dich zum nächsten Auftrag.</p>`,
      btn('Hier umsehen', 'close', 'plain') +
        btn('Dem Spatz folgen', 'littleGuest', 'btn', 'star') +
        btn('Mit Neri zum Bach', 'intro', 'primary', 'next'),
    );
    return;
  }
  if (!save.intro) {
    modal(
      'Sternenwacht',
      name,
      speech(name, 'Ich hole noch mein Feldbuch. Venn wartet am Kurvenherz. Wir treffen uns gleich dort!'),
      btn('Zu Venn', 'goal', 'primary'),
    );
    return;
  }
  if (name === 'Venn' && !save.r && fest()) return finale();
  const welcome = villageGreeting(name);
  if (welcome)
    return modal(
      fest() ? 'Lichterfest' : regions[save.r],
      name,
      speech(name, welcome),
      btn('Weitergehen', 'close', 'lite') +
        btn(fest() ? 'Meine Kurven' : 'Zum Ziel', fest() ? 'gallery' : 'goal', 'primary'),
    );
  if (!save.r && name === 'Neri') {
    modal(
      'Sternenwacht',
      name,
      speech(
        name,
        save.done.Q01
          ? 'Vorhin hat ein kleiner Hase seinen Eltern mit unserer Karte den Weg gezeigt. Ganz allein!'
          : mainStory[1][1],
      ),
      btn('Karte', 'map', 'btn') + btn('Weiter', 'goal', 'primary'),
    );
    return;
  }
  let list = visiting(name),
    tip = tipFor(name);
  if (!tip && list.length === 1) return offer(list[0]);
  if (tip && !list.length)
    return showTip(
      tip.id,
      tip.hints.findIndex((h) => h[0] === name),
      'world',
    );
  let last = Object.keys(save.done)
    .reverse()
    .map(story)
    .find((q) => q?.r === save.r && q.npc === name && save.done[q.id]);
  const invite = stories.find(
    (q) => q.r === save.r && q.hints.some((h) => h[0] === name) && ready(q) && !save.done[q.id],
  );
  let body = speech(
    name,
    tip
      ? 'Du kommst wegen „' + tip.name + '“? Ich habe da eine Idee. Was möchtest du zuerst besprechen?'
      : list.length
        ? name === 'Venn'
          ? 'Ich habe hier Orvens Zettel und die leeren Bilderrahmen. Womit fangen wir an?'
          : name === 'Ilda'
            ? 'Mein Blütenbuch liegt offen. Welche Seite schauen wir uns an?'
            : name === 'Mira'
              ? 'Du kannst die Wette entscheiden oder mir beim Aufhängen der Sternbilder helfen. Worauf hast du Lust?'
              : 'Hier liegen noch ein paar Skizzen. Welche interessiert dich?'
        : invite
          ? 'Wenn du ' +
            invite.npc +
            ' bei „' +
            invite.name +
            '“ hilfst, komm ruhig wieder vorbei. Ich kann dir etwas dazu zeigen.'
          : last
            ? last.finish
            : workChat(resident) || 'Schön, dass du vorbeischaust!',
  );
  if (tip)
    body += btn(
      'Tipp zu „' + tip.name + '“',
      'tipworld:' + tip.id + ':' + tip.hints.findIndex((h) => h[0] === name),
      'primary',
      'tip',
    );
  body += '<div>' + list.map((q) => entry(q, 'offer')).join('') + '</div>';
  modal(
    regions[save.r] + ' · ' + activityFor(name),
    name,
    body +
      hostOffer(name) +
      theaterInvite(name) +
      smallStageTalk(name) +
      Object.keys(fieldScenes)
        .filter((k) => story(k).npc === name && story(k).r === save.r)
        .map((k) => fieldLink(k, 'world'))
        .join(''),
    btn('Tagebuch', 'book', 'lite') + btn('Weitergehen', 'close', 'primary'),
  );
}
function showTip(k, i, from) {
  const q = story(k),
    [who, topic, words, question] = q.hints[i],
    p = prog(k);
  if (!save.done[k] && !p.help.includes(i)) p.help.push(i);
  persist();
  modal(
    'Rat zu „' + q.name + '“ · ' + activityFor(who),
    who + ' · ' + topic,
    exchange(['Du', question], [who, words]) +
      (from === 'world' ? hostOffer(who) + theaterInvite(who, q.r) : ''),
    btn('Umsehen', 'close', 'plain') +
      btn('Weitermachen', from === 'repeat' ? 'redoReturn' : 'work:' + q.id, 'primary', 'next'),
  );
}
function tipMenu() {
  const q = story(currentKey);
  const ids = q.hints
    .map(([n, topic], i) => {
      const visited = save.progress[q.id]?.help.includes(i);
      const visit = !repeatRun ? btn('Hingehen', 'seek:' + q.id + ':' + i, 'btn', 'pin') : '';
      return (
        '<div class="entry which">' +
        portrait(n) +
        '<div class="tipName"><b>' +
        n +
        '</b><small>' +
        topic +
        (visited ? ' · gehört' : '') +
        '</small></div><div class="tipButtons">' +
        visit +
        btn(visited ? 'Nachlesen' : 'Fragen', 'tip:' + q.id + ':' + i, 'primary', 'tip') +
        '</div></div>'
      );
    })
    .join('');
  modal(
    'Auftrag · ' + q.name,
    'Wen möchtest du fragen?',
    '<div>' +
      ids +
      '</div><p class="small">Wähle die Frage, die dir gerade hilft. Du kannst hier fragen oder zur Person gehen. Dein Entwurf bleibt erhalten.</p>',
    btn('In die Welt', 'close', 'lite') + btn('Zurück', 'workReturn', 'primary'),
    'workReturn',
  );
}
function openCheck(r) {
  if (!lightsReady(r)) return;
  modal(
    regions[r],
    'Die Lichtprobe',
    lanternOpening(r),
    btn('Später', 'close', 'lite') + btn('Selbst versuchen', 'work:L' + r, 'primary', 'spark'),
  );
}
function progressOf() {
  return repeatRun || prog(currentKey);
}
function startWork(k, again = false) {
  let q = story(k);
  if (
    !(again && /^[PB][1-6]$/.test(k)) &&
    (q ? !ready(q) : !/^L[1-6]$/.test(k) || (!lightsReady(+k[1]) && !save.done[k]))
  )
    return;
  if (save.done[k] && !again) return review(k);
  currentKey = k;
  repeatRun = again ? createProgress() : null;
  if (q && !again) save.active = k;
  let p = progressOf();
  currentStep = Math.min(p.cleared, dataFor(k).length - 1);
  p.i = currentStep;
  refreshHud();
  persist();
  renderWork();
}
const inputValue = (v) => String(v ?? '');
function shuffled(a, seed) {
  a = a.slice();
  for (let j = a.length - 1; j > 0; j--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    let k = seed % (j + 1);
    [a[j], a[k]] = [a[k], a[j]];
  }
  return a;
}
function answerFields(t, a, passed) {
  const groups = t.fields.map((f, i) => {
    const v = inputValue(a[i]),
      locked = passed ? ' disabled' : '';
    if (f.options) {
      let choices = shuffled(
        f.options,
        (currentKey.startsWith('P') ? practiceSeed : save.seed) * 83 +
          currentStep * 77 +
          i * 3 +
          currentKey.charCodeAt(currentKey.length - 1),
      );
      return (
        '<fieldset id="f' +
        i +
        '" class="choices"><legend>' +
        prose(f.label) +
        '</legend>' +
        choices
          .map(
            (o) =>
              '<button type="button" class="choice" data-go="select:' +
              i +
              ':' +
              f.options.indexOf(o) +
              '" aria-pressed="' +
              (v === o) +
              '"' +
              locked +
              '><span>' +
              prose(o) +
              '</span></button>',
          )
          .join('') +
        '</fieldset>'
      );
    }
    return `<label ${t.zeros && i > 0 ? 'data-root="' + i + '"' : ''}><span>${prose(f.label)}</span><input id="f${i}" data-idx="${i}" type="text" inputmode="decimal" enterkeyhint="${t.fields[i + 1] && !t.fields[i + 1].options ? 'next' : 'done'}" autocomplete="off" spellcheck="false" maxlength="30" value="${esc(v)}"${locked}></label>`;
  });
  return (
    '<div class="fields ' +
    (t.form ? 'three' : t.table || t.plot?.xs ? 'table' : '') +
    '">' +
    groups.join('') +
    '</div>'
  );
}
function formula(values, kind) {
  if (values.length !== 3 || !values.every(Number.isFinite)) return '';
  let [a, b, c] = values,
    co = (n) => (eq(n, 1) ? '' : eq(n, -1) ? '-' : fmt(n)),
    plus = (n) => (eq(n, 0) ? '' : n > 0 ? '+' + fmt(n) : fmt(n));
  return (
    co(a) +
    (kind === 'n'
      ? 'x^2' + (eq(b, 0) ? '' : (b > 0 ? '+' : '') + co(b) + 'x')
      : eq(b, 0)
        ? 'x^2'
        : '(x' + plus(-b) + ')^2') +
    plus(c)
  );
}
function preview() {
  let p = progressOf(),
    t = dataFor(currentKey)[currentStep],
    a = p.drafts[currentStep],
    v = t.fields.map((f, i) => readNum(a[i]));
  if (t.zeros)
    document.querySelectorAll('[data-root]').forEach((n) => (n.hidden = !(v[0] >= +n.dataset.root)));
  if (!t.form || t.form === 'rect') return;
  let parts = [];
  for (let i = 0; i < (t.form === 'multi' ? v.length : 3); i += 3) {
    let f = formula(v.slice(i, i + 3), t.form);
    if (f) parts.push(math((t.form === 'multi' ? 'ABC'[i / 3] : 'f') + '(x)=' + f));
  }
  $('preview').innerHTML = parts.join('<br>');
}
function renderWork() {
  const k = currentKey,
    q = story(k),
    p = progressOf(),
    ts = dataFor(k),
    idx = currentStep,
    t = ts[idx],
    passed = idx < p.cleared,
    answers = (p.drafts[idx] ??= []),
    last = idx === ts.length - 1,
    checked = grade(t, answers);
  let plot = passed ? t.dynamic?.(checked.vals) || t.after || t.plot : t.plot;
  if (passed && t.plot?.xs && t.after)
    plot = { ...plot, points: t.plot.xs.map((x, i) => [x, checked.vals[i]]) };
  let intro = k.startsWith('B')
    ? '<p class="info small">Probier aus, wie du das Licht für diesen Ort vorbereiten würdest. Dein erster vollständiger Versuch wird für den Vergleich mit der späteren Lichtprobe gespeichert. Du kannst den Probelauf überspringen.</p>'
    : '';
  let content = `${intro}<div class="progress">${ts.map((_, j) => '<i class="' + (j < p.cleared ? 'done' : j === idx ? 'current' : '') + '"></i>').join('')}</div>
 ${workLine(q, k, idx)}<div class="work ${plot ? 'withPlot' : ''}"><div><p>${prose(t.text)}</p>${answerFields(t, answers, passed)}<div class="preview" id="preview"></div></div>${plot ? plotFrame(plot) : ''}</div>
 <div tabindex="-1" id="response" class="${passed ? 'explain' : ''}" role="status" ${passed ? '' : 'hidden'}>${passed ? '<b>✓ Richtig gelöst.</b> ' + prose(t.why) : ''}</div>
 ${!passed && t.fields.some((f) => !f.options) ? '<div class="row tools"><button class="lite" data-go="minus" aria-label="Vorzeichen wechseln">− / +</button><button class="lite" data-go="slash" aria-label="Bruchstrich">/</button><small>Komma, Punkt oder Bruch</small></div>' : ''}
 ${q ? '<div class="vWrap">' + btn('Skizzenbuch', 'vSketch', 'lite', 'book') + fieldLink(k, 'work') + '</div>' : ''}
 <details ${k.startsWith('B') ? 'hidden' : ''}><summary>Mein Rechenweg · freiwillig</summary><textarea id="notes" maxlength="2000" placeholder="Notiere deinen Ansatz für das Lerngespräch.">${esc(p.note)}</textarea></details>`;
  let foot =
    (k.startsWith('B') ? btn('Überspringen', 'offer:' + entryQuest, 'lite') : '') +
    (q ? btn('Tipp', 'tips', 'lite start', 'tip') : '') +
    (idx > 0 ? btn('Zurück', 'prev', 'lite', 'back') : '') +
    (passed
      ? btn(
          last ? (repeatRun ? 'Übung beenden' : q ? q.npc + ' zeigen' : 'Licht entzünden') : 'Weiter',
          last ? 'submit' : 'next',
          'primary',
          last ? 'yes' : 'next',
        )
      : btn('Prüfen', 'grade', 'primary', 'yes'));
  modal(
    (k.startsWith('B')
      ? 'Probelauf'
      : repeatRun
        ? 'Übung'
        : q
          ? q.npc + ' · ' + (q.side ? 'Nebenquest' : 'Auftrag')
          : lampScenes[+k[1]][0] + ' · Lichtprobe') +
      ' · ' +
      math(idx + 1 + '/' + ts.length),
    q
      ? q.name
      : (k.startsWith('B') ? 'Vorwissen · ' : k.startsWith('P') ? 'Übung · ' : 'Lichtprobe · ') +
          regions[+k[1]],
    content,
    foot,
    k.startsWith('P') ? 'practice' : 'close',
    !!plot || t.fields.length >= 7,
  );
  if (k === 'Q01' && idx === 1) {
    let table = document.createElement('div');
    table.className = 'stoneTable';
    table.innerHTML =
      '<table><tbody><tr><th>' +
      math('x') +
      '</th>' +
      [-3, -2, -1, 0, 1, 2, 3].map((x) => '<td>' + math(String(x)) + '</td>').join('') +
      '</tr><tr><th>' +
      math('f(x)') +
      '</th>' +
      p.drafts[0].map((x) => '<td>' + math(fmt(readNum(x))) + '</td>').join('') +
      '</tr></tbody></table>';
    document.querySelector('.fields').before(table);
  }
  if (plot) {
    let tools = $('pane').querySelector('.tools');
    if (tools) $('preview').after(tools);
    mountPlot(plot);
  }
  preview();
  lastFocus = null;
}
function check() {
  let p = progressOf(),
    idx = currentStep;
  if (idx < p.cleared) return;
  const t = dataFor(currentKey)[idx],
    a = p.drafts[idx],
    g = grade(t, a);
  if (g.reason && !g.missing && currentKey === 'Q01' && idx === 0) {
    if (g.vals.slice(0, 3).some((x) => x < 0))
      g.reason =
        'Bei negativen Zahlen brauchst du Klammern. Multipliziere zum Beispiel $(-5)\\cdot(-5)$. Welches Vorzeichen hat das Ergebnis?';
    else if (g.vals.some((x, i) => x > 0 && eq(x, (i - 3) ** 2 * 4)))
      g.reason = 'Steht die Zwei innerhalb des Quadrats? Vergleiche $2x^2$ und $(2x)^2$.';
  }
  if (
    g.reason &&
    !g.missing &&
    t.form === 'v' &&
    g.bad[1] &&
    g.vals[1] !== 0 &&
    eq(g.vals[1], -t.fields[1].ans)
  )
    g.reason = 'Überprüfe das Vorzeichen von $d$. ' + signRule;

  if (!g.missing && !g.invalid) {
    if (!repeatRun && story(currentKey) && !p.tries[idx]) {
      (grown().first[currentKey] ??= [])[idx] = !g.reason;
    }
    p.tries[idx] = (p.tries[idx] || 0) + 1;
    if (!repeatRun && currentKey.startsWith('L') && !save.samples[currentKey])
      save.samples[currentKey] = [...a];
    if (currentKey.startsWith('B')) {
      save.samples[currentKey] = [...a];
      persist();
      repeatRun = null;
      modal(
        'Vorwissen · ' + regions[+currentKey[1]],
        g.reason ? 'Dein erster Versuch' : 'Das sitzt schon!',
        speech(
          mainStory[+currentKey[1]][0],
          g.reason
            ? 'Lass uns das gleich zusammen ausprobieren. ' + g.reason
            : 'Du hast den Dreh schon raus! Bei der Lichtprobe wartet später ein neuer Entwurf auf dich.',
        ) +
          '<p class="small">Deine Lernbilanz merkt sich diesen Versuch. Die Einstiegsprobe hat keinen Einfluss auf deine Freischaltungen.</p>',
        btn('Zurück zu ' + story(entryQuest).npc, 'offer:' + entryQuest, 'primary', 'next'),
        'offer:' + entryQuest,
      );
      return;
    }
  }
  if (!g.reason) {
    p.cleared = idx + 1;
    persist();
    sfx('ok');
    renderWork();
    $('response').scrollIntoView({ block: 'nearest' });
    return;
  }
  persist();
  const groupError = !g.bad.some(Boolean);
  const extraHint = errorCoach(currentKey, t, g, p.tries[idx] || 0);
  g.bad.forEach((bad, i) => {
    if (groupError) bad = true;
    let el = $('f' + i);
    el.classList.toggle('bad', bad);
    el.classList.toggle('good', !bad);
    el.setAttribute('aria-invalid', bad ? 'true' : 'false');
  });
  let out = $('response');
  out.hidden = false;
  out.className = 'feedback';
  out.innerHTML =
    '<b>Schau noch einmal hin.</b> ' +
    prose(g.reason) +
    (extraHint ? '<p>' + prose(extraHint) + '</p>' : '') +
    (g.bad.some(Boolean) && !g.missing
      ? '<br>Prüfe ' +
        t.fields
          .filter((_, i) => g.bad[i])
          .map((f) => prose(f.label))
          .join(' · ') +
        '.'
      : '') +
    (p.tries[idx] >= 2 && story(currentKey) ? ' ' + btn('Rat holen', 'tips', 'lite', 'tip') : '');
  out.focus();
  out.scrollIntoView({ block: 'nearest' });
}
function submit() {
  let k = currentKey,
    q = story(k),
    p = progressOf(),
    ts = dataFor(k);
  if (p.cleared !== ts.length || !ts.every((t, i) => !grade(t, p.drafts[i]).reason)) return;
  if (repeatRun) {
    repeatRun = null;
    if (k.startsWith('P')) {
      practice(+k[1]);
      return;
    }
    toast('Übung erfolgreich abgeschlossen.');
    review(k);
    return;
  }
  if (save.done[k]) return;
  save.done[k] = true;
  if (q) {
    save.active = '';
    greet(q.npc);
    save.keeps = [...save.keeps, k].slice(-4);
    persist();
    makeScene();
    sfx('win');
    const handoff = afterQuest();
    modal(
      'Auftrag erfüllt · ' + regions[q.r],
      q.name,
      answerLine(q) +
        '<div class="explain">' +
        icon('yes') +
        ' Im Atelier · <b>' +
        esc(q.loot) +
        '</b></div>' +
        theaterInvite(q.npc, q.r) +
        (q.r === save.r ? hostOffer(q.npc) + smallStageTalk(q.npc) : '') +
        '<div class="guidepost small">' +
        icon('pin') +
        '<span>' +
        prose(handoff.message) +
        '</span></div>',
      (newEpisode(k) ? btn('Begegnung', 'episode:' + newEpisode(k).id, 'lite', 'book') : '') +
        btn('Umsehen', 'close', 'lite') +
        btn(handoff.label, 'goal', 'primary', 'next'),
    );
  } else {
    let r = +k[1];
    save.lights.push(r);
    save.active = '';
    persist();
    makeScene();
    sfx('win');
    if (lesson) {
      modal(
        'Lichtprobe bestanden',
        unitTitle(),
        speech(lampScenes[r][0], lampScenes[r][5]) +
          '<p class="small">In der Lernbilanz findest du deine Ergebnisse. Das Tagebuch zeigt dir, welche Aufträge noch offen sind.</p>',
        btn('Tagebuch', 'book', 'lite') + btn('Lernbilanz', 'stats', 'primary'),
      );
      return;
    }
    if (fest()) {
      enter(0);
      finale();
      return;
    }
    modal(
      'Lichtprobe bestanden',
      regions[r] + ' leuchtet',
      speech(lampScenes[r][0], lampScenes[r][5]) +
        '<p class="guidepost small">' +
        icon('pin') +
        '<span>' +
        prose(onward[r]) +
        '</span></p>',
      btn('Hierbleiben', 'close', 'lite') +
        btn('Theaterkoffer', 'theater', 'btn', 'star') +
        btn(
          [
            '',
            'Nach Spiegelstadt',
            'Zu den Kristallgärten',
            'Zum Archiv',
            'Ins Flusstal',
            'Zum Observatorium',
          ][r],
          'travel:' + (r + 1),
          'primary',
          'next',
        ),
    );
  }
}

function review(k) {
  if (!save.done[k]) return;
  let p = prog(k),
    q = story(k);
  modal(
    'Reisebuch · erledigt',
    q ? q.name : 'Lichtprobe · ' + regions[+k[1]],
    (q ? answerLine(q) : '') +
      '<div class="vstack">' +
      dataFor(k)
        .map(
          (t, j) =>
            '<div class="entry" style="display:block"><p>' +
            prose(t.text) +
            '</p><p class="small">' +
            t.fields
              .map(
                (f, i) =>
                  prose(f.label) +
                  ' → ' +
                  (f.options ? prose(p.drafts[j][i]) : math(fmt(readNum(p.drafts[j][i])))),
              )
              .join(' · ') +
            '</p></div>',
        )
        .join('') +
      '</div>' +
      (p.note ? '<p>' + esc(p.note) + '</p>' : ''),
    btn('Zurück', 'book', 'lite') + btn('Erneut üben', 'redo:' + k, 'primary'),
    'book',
  );
}
function tally(p) {
  return p.tries.reduce((a, b) => a + (b || 0), 0);
}
const completed = (side) => unitList().filter((q) => q.side === side && save.done[q.id]).length;
function unitResult() {
  let result = unitList().filter((q) => save.done[q.id]).length + '/' + unitList().length + ' Aufträge';
  return (
    'Unterricht · ' +
    unitTitle() +
    ' · ' +
    result +
    (course ? ' · Lichtprobe ' + (save.lights.length ? 'bestanden' : 'offen') : '')
  );
}
function report() {
  let lines = [
    'Lichter für Lumerin – Lernbericht',
    lesson
      ? unitResult()
      : 'Hauptaufträge ' +
        completed(false) +
        '/22 · Nebenquests ' +
        completed(true) +
        '/18 · Lichtproben ' +
        save.lights.length +
        '/6',
    'Versuche zählen vollständige Prüfungen pro Teilaufgabe. Unvollständige Angaben zählen nicht.',
    'Notizen sind eigene, ungeprüfte Überlegungen.',
    '',
  ];
  for (let r = 1; r < 7; r++) {
    if (lesson && r !== lessonRegion) continue;
    lines.push(regions[r]);
    if (!single) {
      lines.push(comparison(r));
      for (let key of ['B' + r, 'L' + r]) {
        const a = save.samples[key];
        if (a) {
          let task = dataFor(key)[0];
          lines.push(
            '  ' + (key[0] === 'B' ? 'Einstieg' : 'Lichtprobe') + ' · ' + task.text,
            '  ' + task.fields.map((f, i) => f.label + ' = ' + a[i]).join(' / '),
          );
        }
      }
    }
    for (let k of [...stories.filter((q) => q.r === r).map((q) => q.id), 'L' + r]) {
      const q = story(k),
        p = save.progress[k];
      if (!p) continue;
      lines.push(
        (q ? q.name : 'Lichtprobe') +
          ' · ' +
          (save.done[k] ? 'abgeschlossen' : 'offen') +
          ' · Schritte ' +
          p.cleared +
          '/' +
          dataFor(k).length +
          ' · Prüfungen je Schritt ' +
          p.tries.map((x) => x || 0).join(', ') +
          ' · Hilfe ' +
          (p.help.map((i) => q.hints[i][0]).join(', ') || 'keine'),
      );
      dataFor(k).forEach((t, j) => {
        if (!p.drafts[j]) return;
        lines.push(
          '  ' + t.text,
          '  ' + t.fields.map((f, i) => f.label + ' = ' + (p.drafts[j][i] || '—')).join(' / '),
        );
      });
      if (p.note) lines.push('  Rechenweg: ' + p.note);
    }
    lines.push('');
  }
  return lines.join('\n');
}
function stats() {
  if (lesson) {
    let rows = unitList()
      .map((q) => {
        let p = save.progress[q.id];
        return (
          '<div><b>' +
          esc(q.name) +
          '</b><p class="small">' +
          (p
            ? math(p.cleared + '/' + tasks[q.id].length) +
              ' Etappen · ' +
              math(String(tally(p))) +
              ' Prüfungen · ' +
              math(String(p.help.length)) +
              ' Hilfen'
            : 'Offen') +
          '</p>' +
          (save.done[q.id] ? btn('Ansehen', 'review:' + q.id, 'lite') : '') +
          '</div>'
        );
      })
      .join('');
    modal(
      'Lernbilanz',
      unitTitle(),
      '<p class="info">' +
        esc(unitResult()) +
        '</p><p class="small">' +
        esc(comparison(lessonRegion)) +
        '</p><div class="stats">' +
        rows +
        '</div>' +
        (course && save.lights.length ? btn('Lichtprobe ansehen', 'review:L' + course, 'btn') : '') +
        '<p class="small">Deine Antworten und eigenen Notizen stehen im Bericht. Die Notizen sind ungeprüft.</p>',
      btn('Zur Welt', 'close', 'lite') +
        btn('Lernweg / PDF', 'vProfile', 'btn', 'chart') +
        btn('Bericht sichern', 'report', 'primary', 'save'),
    );
    return;
  }

  modal(
    'Reisetagebuch',
    'Lernbilanz',
    '<p class="info">' +
      math(completed(false) + '/22') +
      ' Hauptaufträge · ' +
      math(completed(true) + '/18') +
      ' Nebenquests · ' +
      math(save.lights.length + '/6') +
      ' Lichter</p><div class="stats">' +
      regions
        .slice(1)
        .map((s, i) => {
          let list = mandatory(i + 1),
            v = list.map((q) => save.progress[q.id]).filter(Boolean),
            h = v.reduce((n, p) => n + p.help.length, 0),
            k = 'L' + (i + 1),
            light = save.progress[k];
          return (
            '<div><b>' +
            s +
            '</b><p class="small">' +
            prose(topics[i]) +
            '<br>' +
            math(list.filter((q) => save.done[q.id]).length + '/' + list.length) +
            ' Aufträge · ' +
            math(String(h)) +
            ' Tippkontakte</p><p class="small">' +
            esc(comparison(i + 1)) +
            '</p><p class="small">Lichtprobe ' +
            (save.done[k]
              ? 'bestanden in ' + math(String(tally(light))) + ' Versuch(en)'
              : light
                ? 'begonnen'
                : 'offen') +
            '</p>' +
            (save.done[k] ? btn('Probe ansehen', 'review:' + k, 'lite') : '') +
            '</div>'
          );
        })
        .join('') +
      '</div><p class="small">Der Strich steht für einen ausstehenden oder ausgelassenen Versuch. Ein Tippkontakt zählt jede befragte Person einmal pro Auftrag. Der Bericht enthält deine Antworten und ungeprüften Rechenwege. Die Angaben dienen dem Lerngespräch.</p>',
    btn('Tagebuch', 'book', 'lite') +
      btn('Lernweg / PDF', 'vProfile', 'btn', 'chart') +
      btn('Bericht sichern', 'report', 'primary', 'save'),
  );
}
function atelier() {
  let list = stories.filter((q) => save.done[q.id]);
  modal(
    'Sternenwacht',
    'Dein Atelier',
    (save.intro
      ? btn('Mein Haus und Garten', 'vRoom:0', 'btn', 'atelier') +
        btn('Theaterkoffer · Das Fest unter der Bank', 'theater', 'btn', 'star')
      : '') +
      `<canvas id="shelf" width="510" height="128" style="width:100%;image-rendering:pixelated;border-radius:12px"></canvas>
 <div class="row">${['Honig', 'Salbei', 'Beere'].map((c) => btn(c, 'color:' + c, c === save.color ? 'activeChoice btn' : 'lite')).join('')}</div>
 ${list.length ? '<p>Wähle bis zu vier Andenken für dein Regal. Bei einem weiteren Andenken wird das älteste umgestellt.</p><div>' + list.map((q) => btn(icon(save.keeps.includes(q.id) ? 'yes' : 'spark') + '<div>' + esc(q.loot) + '<small>' + esc(q.name) + '</small></div>', 'keep:' + q.id, 'entry')).join('') + '</div>' : '<p>Am Bach wartet Neri. Für deinen ersten fertigen Plan schenkt sie dir einen Miniaturpfad.</p>'}
 ${save.done['Q15-C'] ? btn('Meine Kurven zeigen', 'gallery', 'primary') : ''}`,
    (save.intro ? btn(fest() ? 'Vorhang auf' : 'Stück proben', 'curtain:0', 'btn', 'play') : '') +
      btn('Zur Welt', 'close', 'primary'),
  );
  const c = $('shelf'),
    g = c.getContext('2d');
  box2(g, 0, 0, 510, 128, { Honig: '#e7b866', Salbei: '#8eb197', Beere: '#965a6c' }[save.color]);
  for (let x = 0; x < 510; x += 40) box2(g, x, 0, 2, 128, '#48271c26');
  for (let i = 0; i < 4; i++) {
    let x = 74 + i * 122;
    box2(g, x - 51, 90, 100, 12, '#703f2e');
    box2(g, x - 51, 90, 100, 5, '#ffdea2');
    box2(g, x - 32, 102, 6, 12, '#7a452e');
    box2(g, x + 27, 102, 6, 12, '#7a452e');
    if (save.keeps[i]) showKeepsake(g, x, 89, save.keeps[i], 3);
  }
}
function finale() {
  save.celebrated = true;
  persist();
  sfx('win');
  modal(
    'Sternenwacht · Das Lichterfest',
    'Sechs Lichter für Lumerin',
    exchange(
      [
        'Neri',
        'Siehst du die kleine Schlange am Bach? Alle haben den Weg gefunden. Sogar mit meiner fleckigen Karte!',
      ],
      ['Du', 'Und das da oben im Kurvenherz … sind das meine Linien?'],
      [
        'Venn',
        'Ja. Aus jedem Ort ist ein Licht gekommen. Schau auf den siebten Haken. Dort ist Platz für deine eigene Laterne. Komm, jetzt feiern wir!',
      ],
    ) +
      '<p class="info">Unter der Bank raschelt Papier. „Psst“, flüstert Venn. „Die Schnecke sitzt schon in der ersten Reihe. Du gibst das Zeichen.“</p>',
    btn('Siebte Laterne', 'vLantern', 'btn', 'sun') +
      btn('Vorhang auf', 'curtain:0', 'btn', 'star') +
      btn('Meine Kurven', 'gallery', 'lite') +
      btn('Fest erkunden', 'close', 'primary', 'spark'),
  );
}

function gallery(num = 0) {
  if (!save.done['Q15-C']) return;
  const rows = prog('Q15-C').drafts,
    labels = ['Scheitel', 'Ohne Nullstellen', 'Maximum', 'Durch P'];
  const lines = [0, 3, 6].map((i) => V(...rows[num].slice(i, i + 3).map(readNum)));
  modal(
    'Kurvenherz',
    'Deine Lichtlinien',
    '<div class="row">' +
      labels.map((label, j) => btn(label, 'gallery:' + j, num === j ? 'primary' : 'lite')).join('') +
      '</div>' +
      plotFrame({ curves: [] }) +
      btn('Baupläne ansehen', 'review:Q15-C', 'lite'),
    btn('Zurück', 'close', 'primary'),
  );
  mountPlot({ curves: lines, labels: ['A', 'B', 'C'] });
}
const topics = [
  'Tabellen und Symmetrie',
  'Transformationen',
  'Punktproben und Parameter',
  'Termformen und Nullstellen',
  'Modellieren',
  'Begründen und Konstruieren',
];
function practice(last = 0) {
  let list = topics
    .map((topic, i) =>
      btn(
        portrait(mainStory[i + 1][0]) +
          '<div><b>' +
          topic +
          '</b><small>' +
          regions[i + 1] +
          '</small></div>' +
          icon('next'),
        'train:' + (i + 1),
        'entry',
      ),
    )
    .join('');
  modal(
    'Kurvenwerkstatt',
    'Freies Üben',
    (last
      ? '<div class="explain">Gut gelöst! ' + btn('Neue Werte', 'train:' + last, 'primary') + '</div>'
      : '') +
      '<p>Wähle eine Übung. Du erhältst neue Zahlen und direkt eine Rückmeldung. Deine Reise und deine Lernbilanz bleiben unverändert.</p><div>' +
      list +
      '</div>',
    btn('Parabellabor', 'lab', 'btn', 'chart') + btn('Zurück', 'close', 'primary'),
  );
}
const episodes = [
  {
    id: 1,
    title: 'Ein Bauplan für den Weg',
    keys: ['Q02', 'Q06'],
    words: [
      ['Neri', 'Mara, schau mal. Wenn ich die beiden Ufer vertausche, passt meine Wegkarte immer noch.'],
      ['Mara', 'Bei meinem Lichtbogen klappt das erst, wenn ich die Karte an der richtigen Stelle falte.'],
      ['Neri', 'Stimmt. Bei $(x-2)^2+1$ gehört die Falte auf $x=2$. Nicht jeder Spiegel steht am Ursprung!'],
    ],
    graph: { curves: [V(1, 0, 0), V(1, 2, 1)], range: [-4, 6, -1, 9] },
  },
  {
    id: 2,
    title: 'Gedruckt und gezeichnet',
    keys: ['Q09', 'Q12'],
    words: [
      [
        'Taro',
        'Meine Bahn hat an den Stellen $0$ und $4$ dieselbe Höhe. Das Blatt aus dem Archiv zeigt dort auch zweimal $5$.',
      ],
      ['Elin', 'Und schau auf die Mitte. Da steht $-3$. Genau da ist dein Wagen im Modell am tiefsten.'],
      [
        'Taro',
        'Dann kann ich $2(x-2)^2-3$ auf die Rückseite der Tabelle schreiben. Die Zeichnung hänge ich über die Werkbank.',
      ],
    ],
    graph: {
      curves: [V(2, 2, -3)],
      points: [
        [0, 5],
        [2, -3],
        [4, 5],
      ],
      range: [-1, 5, -4, 8],
    },
  },
  {
    id: 3,
    title: 'Ideen für die Festwiese',
    keys: ['Q14-C', 'Q14-E'],
    words: [
      ['Brin', 'Deine Skizze sieht aus wie meine Brücke. Aber was bedeuten die $72$ da oben?'],
      ['Sela', 'Quadratmeter! Meine Kurve zeigt, wie viel Platz die Tiere auf dem Hof bekommen.'],
      ['Brin', 'Und ich habe mich schon gefragt, wofür Klee einen so hohen Zaun braucht!'],
    ],
  },
];
const available = (e) => e.keys.every((k) => save.done[k]),
  newEpisode = (k) => episodes.find((e) => e.keys.includes(k) && available(e));
function encounters() {
  modal(
    'Reisetagebuch',
    'Begegnungen',
    '<p>Wenn zwei Projekte zusammenpassen, treffen sich ihre Erfinder. Diese Geschichten sind freiwillig.</p>' +
      episodes
        .map((e) =>
          btn(
            '<div><b>' +
              e.title +
              '</b><small>' +
              e.keys.map((k) => story(k).name).join(' · ') +
              '</small></div>',
            available(e) ? 'episode:' + e.id : 'episodeLocked:' + e.id,
            'entry',
            available(e) ? 'book' : 'lock',
          ),
        )
        .join(''),
    btn('Zurück', 'book', 'primary'),
    'book',
  );
}
function episode(id) {
  let e = episodes[id - 1];
  if (!available(e)) return;
  modal(
    'Begegnung',
    e.title,
    exchange(...e.words) + (e.graph ? plotFrame(e.graph) : ''),
    btn('Alle Begegnungen', 'episodes', 'lite') + btn('Zur Welt', 'close', 'primary'),
  );
  if (e.graph) mountPlot(e.graph);
}
function route(code) {
  let [op, z, y] = code.split(':'),
    k = currentKey;
  if (/^v[A-Z]/.test(op)) return villageAction(op, z, y);
  if (
    [
      'theater',
      'act',
      'meetPlay',
      'curtain',
      'playMove',
      'playHint',
      'retryPlay',
      'rewind',
      'record',
      'listen',
      'tune',
      'discard',
    ].includes(op)
  )
    return handleTheater(op, z);
  switch (op) {
    case 'littleGuest':
      save.intro = true;
      grant('met', 'Venn');
      travel(1, true);
      walkTo('Fenn');
      break;
    case 'close':
      dismiss();
      refreshHud();
      persist();
      break;
    case 'choose':
      selectedAvatar = 'Fuchs';
      choose();
      break;
    case 'edit':
      selectedAvatar = save.avatar;
      choose(true);
      break;
    case 'change':
    case 'pick':
      selectedAvatar = z;
      choose(op === 'change');
      break;
    case 'apply':
      save.avatar = selectedAvatar;
      persist();
      dismiss();
      worldDirty = true;
      break;
    case 'begin':
      start();
      break;
    case 'resume':
      resume();
      break;
    case 'title':
      title();
      break;
    case 'controls':
      controlMenu();
      break;
    case 'control':
      changeControls(z, touchPrefs.mirror);
      break;
    case 'hand':
      changeControls(touchPrefs.mode, z === '1');
      break;
    case 'settings':
      settings();
      break;
    case 'lessonLinks':
      lessonLinks();
      break;
    case 'copyUnit':
      copyUnit();
      break;
    case 'openUnit':
      location.assign($('unitURL').value);
      break;
    case 'guide':
      guide();
      break;
    case 'reset':
      modal(
        'Neustart',
        'Neu beginnen?',
        '<p>Deine bisherige Reise wird auf diesem Gerät gelöscht. Du kannst vorher eine Sicherung im Menü anlegen.</p>',
        btn('Abbrechen', 'settings', 'btn') + btn('Spielstand löschen', 'erase', 'primary'),
        'settings',
      );
      break;
    case 'erase':
      muteTheme();
      save = fresh();
      applyOptions();
      persist();
      title();
      break;
    case 'still':
    case 'large':
    case 'sound':
      save[op] = !save[op];
      applyOptions();
      if (op === 'still') {
        advanceVillage(0);
        worldDirty = true;
      }
      persist();
      if (op === 'sound') sfx('ok');
      settings();
      break;
    case 'full':
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())
        .then(settings)
        .catch(() => toast('Vollbild ist hier gesperrt.'));
      break;
    case 'load':
      $('importer').click();
      break;
    case 'export':
      download(
        'Lumerin-Spielstand' + (lesson ? '-' + lesson : '') + '.json',
        JSON.stringify(save),
        'application/json',
      );
      break;
    case 'report':
      download(
        'Lumerin-Lernbericht' + (lesson ? '-' + lesson : '') + '.txt',
        report(),
        'text/plain;charset=utf-8',
      );
      break;
    case 'locals':
      residents();
      break;
    case 'walk':
      walkTo(z);
      break;
    case 'map':
      mapView();
      break;
    case 'travel':
      travel(+z);
      break;
    case 'goal':
      goal();
      break;
    case 'book':
      journal();
      break;
    case 'tab':
      journal(z);
      break;
    case 'stats':
      stats();
      break;
    case 'intro':
      save.intro = true;
      grant('met', 'Venn');
      travel(1, true);
      walkTo('Neri');
      break;
    case 'detail':
      detail(z);
      break;
    case 'visit': {
      let q = story(z);
      if (save.r !== q.r) travel(q.r, true);
      walkTo(q.npc);
      break;
    }
    case 'offer':
      offer(story(z));
      break;
    case 'accept':
    case 'work':
      startWork(z);
      break;
    case 'before': {
      let q = story(z);
      if (canBegin(q.r)) {
        entryQuest = z;
        startWork('B' + q.r, true);
      }
      break;
    }
    case 'tips':
      tipMenu();
      break;
    case 'seek': {
      let q = story(z);
      if (save.r !== q.r) travel(q.r, true);
      walkTo(q.hints[+y][0]);
      break;
    }
    case 'newLab':
      labRound++;
      lab();
      break;
    case 'tip':
    case 'tipworld':
      showTip(z, +y, op === 'tip' && repeatRun ? 'repeat' : 'world');
      break;
    case 'select': {
      let p = progressOf(),
        t = dataFor(k)[currentStep];
      if (p.cleared > currentStep) break;
      let a = p.drafts[currentStep];
      a[+z] = t.fields[+z].options[+y];
      let group = $('f' + z);
      group.classList.remove('bad', 'good');
      group.removeAttribute('aria-invalid');
      group
        .querySelectorAll('button')
        .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.go === code)));
      persist();
      break;
    }
    case 'minus':
    case 'slash': {
      let i = lastFocus?.isConnected ? lastFocus : document.querySelector('input[data-idx]:not(:disabled)');
      if (!i) break;
      i.value = op === 'minus' ? (i.value.startsWith('-') ? i.value.slice(1) : '-' + i.value) : i.value + '/';
      i.focus();
      i.dispatchEvent(new Event('input', { bubbles: true }));
      break;
    }
    case 'workReturn':
    case 'redoReturn':
      renderWork();
      break;
    case 'light':
      openCheck(+z);
      break;
    case 'grade':
      check();
      break;
    case 'next':
    case 'prev':
      currentStep = Math.max(
        0,
        Math.min(currentStep + (op === 'next' ? 1 : -1), progressOf().cleared, dataFor(k).length - 1),
      );
      progressOf().i = currentStep;
      renderWork();
      break;
    case 'submit':
      submit();
      break;
    case 'review':
      review(z);
      break;
    case 'redo':
      startWork(z, true);
      break;
    case 'atelier':
      atelier();
      break;
    case 'gallery':
      gallery(+z || 0);
      break;
    case 'episodes':
      encounters();
      break;
    case 'episode':
      episode(+z);
      break;
    case 'episodeLocked':
      toast('Schließe zuerst die beiden genannten Projekte ab.');
      break;
    case 'practice':
      practice();
      break;
    case 'lab':
      lab();
      break;
    case 'train':
      do {
        practiceSeed = (practiceSeed + 1) % 60;
      } while (practiceSeed % 5 === save.seed % 5);
      startWork('P' + z, true);
      break;
    case 'color':
      save.color = z;
      persist();
      atelier();
      break;
    case 'keep':
      save.keeps = save.keeps.includes(z) ? save.keeps.filter((k) => k !== z) : [...save.keeps, z].slice(-4);
      persist();
      atelier();
      break;
  }
}
document.addEventListener('click', (ev) => {
  let b = ev.target.closest('button[data-go]');
  if (!b || b.disabled) return;
  route(b.dataset.go);
});
document.addEventListener('focusin', (ev) => {
  if (ev.target.hasAttribute('data-idx')) lastFocus = ev.target;
});
document.addEventListener('input', (ev) => {
  let el = ev.target;
  if (el.id === 'notes') {
    progressOf().note = el.value;
    persist();
    return;
  }
  if (!el.hasAttribute('data-idx') || el.disabled) return;
  progressOf().drafts[currentStep][+el.dataset.idx] = el.value;
  el.classList.remove('good', 'bad');
  el.removeAttribute('aria-invalid');
  $('plot')?.refresh?.();
  preview();
  persist();
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter' && ev.target.hasAttribute('data-idx')) {
    ev.preventDefault();
    let next = $('f' + (+ev.target.dataset.idx + 1));
    if (next?.matches('input') && next.getBoundingClientRect().width) next.focus();
    else check();
  }
});
$('importer').onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  if (file.size > 4500000) return toast('Diese Sicherungsdatei ist zu groß.');
  try {
    let raw = await file.text();
    if (save.started && !confirm('Lokalen Stand mit der ausgewählten Reise ersetzen?')) return;
    restore(raw);
    applyOptions();
    persist();
    if (save.started) resume();
    else title();
    toast('Spielstand geladen.');
  } catch {
    toast('Datei ungültig oder für einen anderen Unterrichtslink bestimmt.');
  }
};
function applyOptions() {
  document.body.classList.toggle('large', save.large);
  document.body.classList.toggle('still', save.still);
}
try {
  let raw = localStorage.getItem(storage);
  if (raw) restore(raw);
} catch {
  toast('Speicher nicht verfügbar oder ungültiger Spielstand.');
}
applyOptions();
title();
requestAnimationFrame(loop);
window.addEventListener('pagehide', persist);
for (let id of ['atlas1', 'atlas2'])
  $(id).onload = () => {
    worldDirty = true;
    paintExtras();
  };

// Kleine Beobachtungsaufträge mit einer unabhängig veränderbaren Vergleichskurve.
let labRound = 0;
function lab() {
  const targets = [
    [0.5, 2, 1],
    [-1, -3, 3],
    [2, 1, -2],
    [-0.5, 0, 4],
    [-2, 3, 2],
    [1.5, -1, -1],
  ];
  const target = targets[labRound % targets.length];
  const params = [
    ['a', 'Öffnung und Breite', -3, 3, 0.5, 1],
    ['d', 'Nach links oder rechts', -5, 5, 1, 0],
    ['e', 'Nach oben oder unten', -5, 5, 1, 0],
  ];
  const sliders = params
    .map(
      ([key, label, min, max, step, v]) =>
        `<label class="slide"><span>${math(key)} · ${label} <output id="out${key}"></output></span><input id="slide${key}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`,
    )
    .join('');
  modal(
    'Freies Üben',
    'Parabellabor',
    `<p>Lege deine grüne Kurve auf den gestrichelten Lichtbogen. Finde zuerst den Scheitel und passe dann die Öffnung an.</p><div class="work withPlot"><div><div class="info" id="labTerm"></div>${sliders}<p id="labInfo" aria-live="polite"></p></div>${plotFrame({})}</div>`,
    btn('Übung wählen', 'practice', 'lite') + btn('Neuer Bogen', 'newLab', 'primary', 'next'),
    'practice',
    true,
  );
  const obj = {
    curves: [[1, 0, 0], V(...target)],
    range: [-7, 7, -6, 8],
    labels: ['Deine Kurve', 'Ziel'],
    points: [[0, 0]],
  };
  mountPlot(obj);
  let solved = false;
  const update = () => {
    let [a, d, e] = params.map(([key]) => {
      let v = Number($('slide' + key).value);
      $('out' + key).innerHTML = math(fmt(v));
      return v;
    });
    obj.curves[0] = V(a, d, e);
    obj.points = a === 0 ? [] : [[d, e]];
    $('plot').refresh();
    $('labTerm').innerHTML =
      math('f(x)=' + (a === 0 ? fmt(e) : formula([a, d, e], 'v'))) +
      (a ? '<br>' + math('S(' + fmt(d) + '\\mid ' + fmt(e) + ')') : '');
    let now = a === target[0] && d === target[1] && e === target[2];
    if (now && !solved) sfx('win');
    solved = now;
    $('labInfo').className = now ? 'explain' : 'small';
    $('labInfo').innerHTML = prose(
      now
        ? 'Geschafft! Die Scheitel, die Öffnung und die Breite stimmen überein.'
        : a === 0
          ? 'Bei $a=0$ bleibt nur eine waagerechte Gerade übrig. Wähle einen anderen Wert für $a$.'
          : d !== target[1]
            ? 'Verschiebe den Scheitel waagerecht.'
            : e !== target[2]
              ? 'Vergleiche die Scheitelhöhen.'
              : a * target[0] < 0
                ? 'Öffnen sich die Kurven in dieselbe Richtung?'
                : 'Gehe vom Scheitel eine Einheit nach rechts. Wie groß ist die Höhenänderung beim Zielbogen?',
    );
  };
  params.forEach(([key]) => ($('slide' + key).oninput = update));
  update();
}

function lessonLinks() {
  let regionsList = regions
    .slice(1)
    .map((text, j) => '<option value="region=' + (j + 1) + '">' + esc(text) + '</option>')
    .join('');
  let options = stories
    .map((q) => '<option value="quest=' + q.id + '">' + q.id + ' · ' + esc(q.name) + '</option>')
    .join('');
  modal(
    'Unterricht',
    'Links für die Klasse',
    '<div class="vstack"><p>Wähle die ganze Reise, eine Region oder eine einzelne Quest. Jeder Link hat einen eigenen lokalen Spielstand.</p><label>Auswahl<select id="unitPick"><option value="">Ganze Reise</option><optgroup label="Regionen">' +
      regionsList +
      '</optgroup><optgroup label="Einzelaufträge">' +
      options +
      '</optgroup></select></label><label>Adresse<input type="text" readonly id="unitURL"></label><p class="small">' +
      (location.protocol === 'file:'
        ? 'Dies ist eine lokale Datei. Erstelle den Link zum Teilen erst auf der veröffentlichten Spielseite.'
        : 'Teile nur die Adresse des Spiels. Deine Antworten und Notizen bleiben auf dem Gerät.') +
      '</p></div>',
    btn('Zurück', 'settings', 'lite') +
      btn('Öffnen', 'openUnit', 'btn') +
      btn('Kopieren', 'copyUnit', 'primary'),
    'settings',
  );
  let sel = $('unitPick');
  sel.onchange = () => {
    let u = new URL(location.href);
    u.search = sel.value;
    u.hash = '';
    $('unitURL').value = u.href;
  };
  sel.value = single ? 'quest=' + single.id : course ? 'region=' + course : '';
  sel.onchange();
}
async function copyUnit() {
  const addr = $('unitURL');
  addr.focus();
  addr.select();
  try {
    await navigator.clipboard.writeText(addr.value);
    toast('Adresse kopiert.');
  } catch {
    toast('Die Adresse ist markiert. Wähle zum Teilen „Kopieren“.');
  }
}

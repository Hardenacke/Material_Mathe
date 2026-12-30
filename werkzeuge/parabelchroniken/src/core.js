const $ = (id) => document.getElementById(id);
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x],
  );
const math = (t) =>
  katex.renderToString(t.replaceAll('|', '\\mid '), {
    output: 'htmlAndMathml',
    trust: false,
    throwOnError: true,
    strict: 'ignore',
  });
const prose = (s) =>
  String(s)
    .split('$')
    .map((part, i) => (i % 2 ? math(part) : esc(part)))
    .join('');
const fmt = (n) => String(Math.round(n * 1e8) / 1e8).replace('.', '{,}');
const story = (k) => stories.find((q) => q.id === k),
  mandatory = (r) => stories.filter((q) => q.r === r && !q.side);
const fest = () => save.lights.length === 6;
// Ein Unterrichtslink grenzt den Lernweg ein. Er markiert keine andere Mission als erledigt.
const args = new URLSearchParams(location.search);
const single = story((args.get('quest') || '').toUpperCase());
const course = single ? 0 : /^[1-6]$/.test(args.get('region')) ? Number(args.get('region')) : 0;
const lesson = single?.id || (course ? 'R' + course : '');
const lessonRegion = single?.r || course;
const included = (q) => (single ? q === single : !course || q.r === course);
const unitTitle = () => (single ? single.name : course ? regions[course] : 'Lichter für Lumerin');
const unitList = () => stories.filter(included);
function ready(q) {
  if (!save.intro || !included(q)) return false;
  if (!lesson && save.lights.length < q.r - 1) return false;
  return q.deps.every((id) => !included(story(id)) || save.done[id]);
}
const needsCheck = (r) =>
  !single &&
  (!course || course === r) &&
  !save.lights.includes(r) &&
  mandatory(r).every((q) => save.done[q.id]);
const storage = 'lumerin-v1' + (lesson ? '-' + lesson : '');
function fresh() {
  return {
    version: 1,
    lesson,
    avatar: 'Fuchs',
    started: false,
    intro: false,
    r: 0,
    x: 382,
    y: 375,
    active: '',
    lights: [],
    done: {},
    progress: {},
    samples: {},
    seed: Math.floor(Math.random() * 67),
    still: matchMedia('(prefers-reduced-motion: reduce)').matches,
    large: false,
    sound: false,
    keeps: [],
    color: 'Honig',
    celebrated: false,
    theater: emptyTheater(),
    plus: newVillage(),
  };
}
let save = fresh(),
  memory = true,
  lastFocus,
  origFocus,
  noticeTimeout,
  audio;
function toast(s) {
  $('notice').textContent = s;
  $('notice').hidden = false;
  clearTimeout(noticeTimeout);
  noticeTimeout = setTimeout(() => ($('notice').hidden = true), 3200);
}
function persist() {
  try {
    localStorage.setItem(storage, JSON.stringify(save));
  } catch {
    if (memory) toast('Lokale Speicherung blockiert. Sichere deinen Spielstand im Menü.');
    memory = false;
  }
}
let practiceSeed = 5;
const dataFor = (k) =>
  k.startsWith('B')
    ? [transfer(+k[1], save.seed + 1)]
    : k.startsWith('P')
      ? [transfer(+k[1], practiceSeed)]
      : k.startsWith('L')
        ? [transfer(+k.slice(1), save.seed)]
        : tasks[k];
function createProgress() {
  return { i: 0, drafts: [], tries: [], help: [], note: '', cleared: 0 };
}
const prog = (k) => (save.progress[k] ??= createProgress());
function restore(raw) {
  const s = JSON.parse(raw);
  if (
    !s ||
    s.version !== 1 ||
    (s.lesson || '') !== lesson ||
    !avatars.includes(s.avatar) ||
    !Number.isInteger(s.seed) ||
    s.seed < 0 ||
    s.seed >= 100000 ||
    !s.progress
  )
    throw Error('format');
  const prev = save;
  try {
    save = fresh();
    for (const f of ['started', 'intro', 'large', 'sound', 'still', 'celebrated']) save[f] = s[f] === true;
    save.avatar = s.avatar;
    save.seed = s.seed;
    for (let r = 1; r <= 6; r++) {
      for (const k of ['B' + r, 'L' + r]) {
        const t = dataFor(k)[0],
          a = s.samples?.[k];
        if (
          Array.isArray(a) &&
          a.length === t.fields.length &&
          a.every(
            (v, i) =>
              typeof v === 'string' &&
              v.length <= 200 &&
              (t.fields[i].options ? t.fields[i].options.includes(v) : Number.isFinite(readNum(v))),
          )
        )
          save.samples[k] = a;
      }
      for (let q of [...mandatory(r), { id: 'L' + r }]) loadStep(q.id, r);
    }
    for (let q of stories.filter((q) => q.side)) loadStep(q.id, q.r);
    function loadStep(k, r) {
      let v = s.progress[k];
      if (!v || !(story(k) ? ready(story(k)) : needsCheck(r))) return;
      let p = prog(k),
        ts = dataFor(k);
      p.note = String(v.note || '').slice(0, 2000);
      p.help = [0, 1].filter((i) => Array.isArray(v.help) && v.help.includes(i) && story(k));
      for (let j = 0; j < ts.length; j++) {
        let t = ts[j],
          a = t.fields.map((_, i) => String(v.drafts?.[j]?.[i] ?? '').slice(0, 200));
        p.drafts[j] = a;
        p.tries[j] = Math.min(9999, Math.max(0, parseInt(v.tries?.[j]) || 0));
        if (!Number.isInteger(v.cleared) || j >= v.cleared || grade(t, a).reason) break;
        p.cleared++;
      }
      p.i = Math.min(p.cleared, ts.length - 1, Math.max(0, parseInt(v.i) || 0));
      if (p.cleared === ts.length && s.done?.[k]) {
        save.done[k] = true;
        if (!story(k)) save.lights.push(r);
      }
    }
    if (story(s.active) && ready(story(s.active)) && !save.done[s.active]) save.active = s.active;
    if (lesson) save.r = lessonRegion;
    else if (Number.isInteger(s.r) && s.r >= 0 && s.r <= 6 && s.r <= save.lights.length + 1 && save.intro)
      save.r = s.r;
    if (Number.isFinite(s.x) && Number.isFinite(s.y) && validPos(s.x, s.y)) {
      save.x = s.x;
      save.y = s.y;
    }
    save.theater = readTheater(s.theater);
    save.plus = loadVillage(s.plus);
    save.keeps = [
      ...new Set((Array.isArray(s.keeps) ? s.keeps : []).filter((k) => story(k) && save.done[k])),
    ].slice(-4);
    if (['Honig', 'Salbei', 'Beere'].includes(s.color)) save.color = s.color;
  } catch (e) {
    save = prev;
    throw e;
  }
}
const paths = {
  map: 'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17 M15 5v17',
  book: 'M12 6Q7 2 2 5v15q5-3 10 1 5-4 10-1V5q-5-3-10 1v15',
  settings: 'M4 6h16M4 12h16M4 18h16',
  pin: 'M12 22S4 14 4 9a8 8 0 1116 0c0 5-8 13-8 13Z M12 6a3 3 0 100 6 3 3 0 000-6',
  spark: 'M12 2C11 9 9 11 2 12c7 1 9 3 10 10 1-7 3-9 10-10C15 11 13 9 12 2Z',
  next: 'M9 5l7 7-7 7',
  back: 'M15 5l-7 7 7 7',
  x: 'M5 5l14 14M19 5L5 19',
  yes: 'M4 12l5 5 11-11',
  quest: 'M12 3v11m0 4v2 M12 3H10l1 11h2l1-11z',
  side: 'M5 15C6 3 13 2 22 2c0 10-4 16-14 16m-6 4L17 7m-6 6h8',
  tip: 'M20 11a9 9 0 01-12 9l-6 2 2-6A9 9 0 1120 11M9 8a3 3 0 116 1c0 2-3 2-3 4m0 3v.2',
  atelier: 'M2 11L12 3l10 8M5 9v12h14V9M10 21v-7h4v7',
  play: 'M6 4l14 8-14 8z',
  save: 'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',
  chart: 'M3 3v18h18M8 16v-4m5 4V6m5 10V9',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 018 0v3',
  sun: 'M12 6a6 6 0 100 12 6 6 0 000-12M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  star: 'M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z M12 1a11 11 0 1 0 .01 0',
};
function icon(k) {
  return k ? '<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="' + paths[k] + '"/></svg>' : '';
}
function btn(s, go, cls = 'btn', ic = '') {
  return '<button type="button" class="' + cls + '" data-go="' + esc(go) + '">' + icon(ic) + s + '</button>';
}
function lights() {
  if (lesson) return '<small>Unterricht · ' + esc(lesson) + '</small>';
  return (
    '<div class="gems" aria-label="' +
    save.lights.length +
    ' von sechs Lichtern">' +
    Array.from(
      { length: 6 },
      (_, i) => '<i class="' + (save.lights.includes(i + 1) ? 'on' : '') + '"></i>',
    ).join('') +
    '</div>'
  );
}
const portrait = (name) =>
  '<canvas class="portrait" data-npc="' +
  esc(name) +
  '" width="96" height="108" role="img" aria-label="' +
  esc(name) +
  '"></canvas>';
const speech = (name, text) => '<div class="speech">' + portrait(name) + '<p>' + prose(text) + '</p></div>';
function paintExtras() {
  for (let c of document.querySelectorAll('canvas[data-npc]'))
    blit(c.getContext('2d'), c.dataset.npc, 48, 114, 124);
  for (let c of document.querySelectorAll('canvas[data-region]'))
    backdrop(c.getContext('2d'), +c.dataset.region, 0, 0, c.width, c.height);
}
function modal(kicker, title, body, foot = '', back = 'close', wide = false) {
  cancelWalk();
  watching?.disconnect();
  watching = null;
  if ($('veil').hidden) origFocus = document.activeElement;
  const p = $('pane');
  p.className = wide ? 'wide' : '';
  p.dataset.back = back;
  p.setAttribute('aria-label', title);
  $('stage').inert = true;
  $('home').inert = true;
  $('veil').hidden = false;
  p.innerHTML = `<header class="bar"><div><div class="eyebrow">${kicker}</div><h2>${esc(title)}</h2></div><button class="close" aria-label="Schließen" data-go="${esc(back)}">${icon('x')}</button></header><div class="content">${body}</div>${foot ? '<footer class="barfoot">' + foot + '</footer>' : ''}`;
  paintExtras();
  p.focus({ preventScroll: true });
}
function dismiss() {
  focusName = '';
  hoverName = '';
  watching?.disconnect();
  watching = null;
  $('veil').hidden = true;
  $('pane').innerHTML = '';
  $('stage').inert = false;
  $('home').inert = false;
  worldDirty = true;
  if (origFocus?.isConnected) origFocus.focus({ preventScroll: true });
  origFocus = null;
}
function download(name, data, type) {
  let a = document.createElement('a'),
    url = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.href = url;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 20000);
}
function sfx(kind, tune) {
  if (!save.sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    let notes = tune
      ? tune
      : kind === 'win'
        ? [392, 493.88, 587.33, 783.99]
        : kind === 'travel'
          ? [329.63, 493.88]
          : [523.25, 659.25];
    notes.forEach((f, i) => {
      let o = audio.createOscillator(),
        gain = audio.createGain(),
        t = audio.currentTime + i * (tune ? 0.32 : 0.1);
      o.type = 'sine';
      o.frequency.value = f;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.065, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
      o.connect(gain);
      gain.connect(audio.destination);
      o.start(t);
      o.stop(t + 0.5);
    });
  } catch {
    save.sound = false;
  }
}

// Geräteeinstellungen bleiben von Reise, Unterrichtslinks und Spielstandimport getrennt.
const inputStore = 'lumerin-touch-v1';
const touchPrefs = { mode: 'pad', mirror: false };
try {
  const prefs = JSON.parse(localStorage.getItem(inputStore) || '{}');
  if (['pad', 'stick', 'tap'].includes(prefs.mode)) touchPrefs.mode = prefs.mode;
  touchPrefs.mirror = prefs.mirror === true;
} catch {}
const pad = $('directions'),
  stick = $('stick'),
  hand = $('hand'),
  action = $('contextAction');
const directionKeys = [
  ['up', 'Oben', 0, -1],
  ['left', 'Links', -1, 0],
  ['right', 'Rechts', 1, 0],
  ['down', 'Unten', 0, 1],
];
const arrowShape =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16.4 11 6.3a1.3 1.3 0 0 1 2 0l8 10.1a1.2 1.2 0 0 1-1.5 1.8L12 15l-7.5 3.2A1.2 1.2 0 0 1 3 16.4Z" fill="currentColor"/></svg>';
pad.innerHTML =
  directionKeys
    .map(
      ([id, label]) =>
        `<button type="button" class="dirKey ${id}" aria-label="Nach ${label.toLowerCase()} gehen" data-dir="${id}">${arrowShape}</button>`,
    )
    .join('') + '<i class="padHub" aria-hidden="true"></i>';
const arrows = Array.from(pad.querySelectorAll('button'));
const crowdIcon =
  '<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="13" cy="10" r="5"/><path d="M3 27v-3a8 7 0 0 1 8-7h4a8 7 0 0 1 8 7v3z M22 6a5 5 0 0 1 0 9m3 3q5 1 5 7v1"/></svg>';
const chatIcon =
  '<svg aria-hidden="true" viewBox="0 0 32 32"><path d="M29 14c0 6-5 11-13 11h-3l-7 4 1-7c-3-2-4-5-4-8C3 8 8 4 16 4s13 4 13 10Z"/><path d="M10 15h.2M16 15h.2M22 15h.2" stroke-width="3.3"/></svg>';
let movement = null,
  press = null,
  nearby = '',
  padHeight = 0,
  layoutFrame = 0;
function controlLayout() {
  const stage = $('stage');
  stage.dataset.input = touchPrefs.mode;
  stage.classList.toggle('mirror', touchPrefs.mirror);
  pad.hidden = touchPrefs.mode !== 'pad';
  stick.hidden = touchPrefs.mode !== 'stick';
  hand.hidden = action.hidden = touchPrefs.mode === 'tap';
  measureControls();
  updateAction(true);
}
function measureControls() {
  if ($('stage').hidden) return;
  padHeight = hand.hidden
    ? 0
    : Math.ceil($('stage').getBoundingClientRect().bottom - hand.getBoundingClientRect().top);
  worldDirty = true;
}
function controlMenu() {
  const choices = [
    [
      'pad',
      'Steuerkreuz',
      'Halte einen Pfeil gedrückt. Für schräge Wege ziehst du den Daumen zwischen zwei Pfeile.',
    ],
    ['stick', 'Joystick', 'Den Knopf ziehen. Kleine Bewegungen lassen dich langsamer laufen.'],
    [
      'tap',
      'Nur tippen',
      'Auf Boden, Namen oder Arbeitsplatz tippen. Die Steuerelemente werden ausgeblendet.',
    ],
  ];
  const options = choices
    .map(
      ([mode, label, help]) =>
        `<button type="button" class="entry inputChoice" aria-pressed="${touchPrefs.mode === mode}" data-go="control:${mode}"><div><b>${label}</b><small>${help}</small></div>${icon(touchPrefs.mode === mode ? 'yes' : '')}</button>`,
    )
    .join('');
  modal(
    'Spielmenü',
    'Steuerung',
    `<div>${options}</div>${
      touchPrefs.mode !== 'tap'
        ? `<h3>Mit welchem Daumen steuerst du?</h3><div class="handed">${['Links', 'Rechts'].map((label, i) => `<button type="button" class="btn inputChoice" aria-pressed="${touchPrefs.mirror === !!i}" data-go="hand:${i}">${label}</button>`).join('')}</div>
 <p class="small">Die runde Taste zeigt, wen du ansprechen kannst. Ist niemand in der Nähe, öffnet sie die Personenliste. Das Zielfeld führt zum nächsten Auftrag.</p>`
        : ''
    }<p class="small">Du kannst jederzeit auf den Boden tippen oder eine Tastatur benutzen.</p>`,
    btn('Menü', 'settings', 'lite') + btn('Fertig', 'close', 'primary', 'yes'),
    'settings',
  );
}
function changeControls(mode, mirror) {
  cancelWalk();
  touchPrefs.mode = mode;
  touchPrefs.mirror = mirror;
  try {
    localStorage.setItem(inputStore, JSON.stringify(touchPrefs));
  } catch {
    toast('Die Steuerung gilt für diese Sitzung.');
  }
  controlLayout();
  controlMenu();
}
function closestResident() {
  let best = null,
    smallest = 77;
  for (const a of stageActors) {
    const dist = Math.hypot(save.x - a.x, save.y - a.y);
    if (dist < smallest) {
      best = a;
      smallest = dist;
    }
  }
  return best;
}
function updateAction(force = false) {
  if (press && !force) return;
  const candidate = closestResident();
  const name = candidate?.name || '';
  if (!force && nearby === name) return;
  nearby = name;
  const text = name === 'Lichtprobe' ? 'Prüfen' : name || 'Personen';
  const label =
    name === 'Lichtprobe'
      ? 'Lichtprobe beginnen'
      : name
        ? 'Mit ' + name + ' sprechen'
        : 'Personen in der Nähe finden';
  action.innerHTML = (name ? chatIcon : crowdIcon) + '<span>' + esc(text) + '</span>';
  action.setAttribute('aria-label', label);
  action.title = label;
  action.classList.toggle('ready', !!name);
  stageActors.forEach((a, i) =>
    $('mark' + i)?.classList.toggle('reachable', !action.hidden && name === a.name),
  );
}
function runAction(name) {
  if (!$('veil').hidden || $('stage').hidden) return;
  const a = stageActors.find((z) => z.name === name);
  cancelWalk();
  if (a && Math.hypot(save.x - a.x, save.y - a.y) < 88) {
    turnToPlayer(name);
    talk(name);
  } else residents();
}
function releasePointer(record) {
  if (!record) return;
  try {
    if (record.el.hasPointerCapture(record.id)) record.el.releasePointerCapture(record.id);
  } catch {}
}
function stopMovement() {
  const old = movement;
  movement = null;
  joy = [0, 0];
  arrows.forEach((k) => k.classList.remove('lit'));
  stick.firstElementChild.style.transform = '';
  hand.classList.remove('engaged');
  releasePointer(old);
}
function releaseAction() {
  const old = press;
  press = null;
  action.classList.remove('pressed');
  releasePointer(old);
}
function resetTouch() {
  stopMovement();
  releaseAction();
}
function setVector(e) {
  const m = movement;
  if (!m || m.id !== e.pointerId) return;
  const { left, top, width, height } = m.rect;
  const x = ((e.clientX - left) / width) * 2 - 1,
    y = ((e.clientY - top) / height) * 2 - 1;
  const r = Math.hypot(x, y);
  let dx = 0,
    dy = 0;
  if (m.el === pad) {
    if (r > 0.23) {
      const angle = (Math.round(Math.atan2(y, x) / (Math.PI / 4)) * Math.PI) / 4;
      dx = Math.round(Math.cos(angle));
      dy = Math.round(Math.sin(angle));
    }
    arrows.forEach((b, j) =>
      b.classList.toggle('lit', directionKeys[j][2] * dx + directionKeys[j][3] * dy > 0),
    );
  } else {
    const power = lifeClamp((r - 0.1) / 0.54);
    if (power > 0) {
      dx = (x / r) * power;
      dy = (y / r) * power;
    }
    stick.firstElementChild.style.transform =
      'translate(' + dx * width * 0.25 + 'px,' + dy * height * 0.25 + 'px)';
  }
  joy = [dx, dy];
  hand.classList.toggle('engaged', !!(dx || dy));
}
function stepOnce(dx, dy, amount = 10) {
  const d = Math.hypot(dx, dy);
  if (!d) return;
  const x = save.x + (dx / d) * amount,
    y = save.y + (dy / d) * amount;
  if (validPos(x, save.y)) save.x = x;
  if (validPos(save.x, y)) save.y = y;
  facing = abs(dx) > abs(dy) ? (dx > 0 ? 3 : 2) : dy > 0 ? 0 : 1;
  walked = worldDirty = true;
  motion = 0;
  updateAction();
  persist();
}
for (const el of [pad, stick]) {
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || movement || press || !$('veil').hidden) return;
    e.preventDefault();
    cancelWalk();
    movement = {
      id: e.pointerId,
      el,
      rect: el.getBoundingClientRect(),
      x: save.x,
      y: save.y,
      at: performance.now(),
    };
    try {
      el.setPointerCapture(e.pointerId);
    } catch {}
    setVector(e);
  });
  el.addEventListener('pointermove', setVector);
  el.addEventListener('lostpointercapture', (e) => {
    if (movement?.id === e.pointerId) {
      stopMovement();
      persist();
    }
  });
}
pad.addEventListener('click', (e) => {
  // Einzelne Schritte mit Tastatur oder Screenreader.
  if (e.detail !== 0 || movement) return;
  const key = directionKeys.find(([name]) => name === e.target.closest('[data-dir]')?.dataset.dir);
  if (key) {
    cancelWalk();
    stepOnce(key[2], key[3], 16);
  }
});
action.addEventListener('pointerdown', (e) => {
  if (press || e.button !== 0 || !$('veil').hidden) return;
  e.preventDefault();
  updateAction();
  const name = nearby;
  cancelWalk();
  press = { id: e.pointerId, el: action, name };
  if (name) {
    aim = name;
    advanceVillage(0);
  }
  try {
    action.setPointerCapture(e.pointerId);
  } catch {}
  action.classList.add('pressed');
  worldDirty = true;
});
action.addEventListener('click', (e) => {
  if (!press && e.detail === 0) runAction(nearby);
});
action.addEventListener('lostpointercapture', (e) => {
  if (press?.id === e.pointerId) {
    releaseAction();
    aim = null;
    worldDirty = true;
  }
});
function endPointer(e) {
  if (movement?.id === e.pointerId) {
    const last = movement,
      dx = joy[0],
      dy = joy[1];
    stopMovement();
    const distance = Math.hypot(save.x - last.x, save.y - last.y);
    if (e.type === 'pointerup' && distance < 9 && performance.now() - last.at < 160)
      stepOnce(dx, dy, 9 - distance);
    worldDirty = true;
    motion = 0;
    persist();
  }
  if (press?.id === e.pointerId) {
    const rect = action.getBoundingClientRect(),
      name = press.name;
    releaseAction();
    aim = null;
    worldDirty = true;
    if (
      e.type === 'pointerup' &&
      e.clientX >= rect.left - 8 &&
      e.clientX <= rect.right + 8 &&
      e.clientY >= rect.top - 8 &&
      e.clientY <= rect.bottom + 8
    )
      runAction(name);
  }
}
for (const ev of ['pointerup', 'pointercancel']) window.addEventListener(ev, endPointer, true);
for (const el of [hand, action]) el.addEventListener('contextmenu', (e) => e.preventDefault());
function discardInputs() {
  cancelWalk();
  hoverName = '';
  worldDirty = true;
  persist();
}
window.addEventListener('pagehide', discardInputs);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) discardInputs();
});
window.addEventListener('orientationchange', discardInputs);
window.addEventListener('resize', () => {
  if (movement || press) discardInputs();
  measureControls();
});
new ResizeObserver(measureControls).observe(hand);

// Eingabefeld und Aktionsleiste über der Bildschirmtastatur halten.
function keyboardLayout() {
  const v = window.visualViewport;
  if (!v || v.scale > 1.02) return;
  const pane = $('veil');
  const editing = !pane.hidden && /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
  if (editing || v.height < innerHeight - 100) {
    pane.style.top = v.offsetTop + 'px';
    pane.style.height = v.height + 'px';
    pane.style.bottom = 'auto';
  } else {
    pane.style.removeProperty('height');
    pane.style.removeProperty('top');
    pane.style.removeProperty('bottom');
  }
  if (editing) {
    const el = document.activeElement,
      body = el.closest('.content');
    if (!body) return;
    const b = body.getBoundingClientRect(),
      field = el.getBoundingClientRect();
    const delta =
      field.bottom > b.bottom - 10
        ? field.bottom - b.bottom + 12
        : field.top < b.top + 10
          ? field.top - b.top - 12
          : 0;
    if (delta) body.scrollTop += delta;
  }
}
function queueKeyboard() {
  cancelAnimationFrame(layoutFrame);
  layoutFrame = requestAnimationFrame(keyboardLayout);
}
window.visualViewport?.addEventListener('resize', queueKeyboard);
window.visualViewport?.addEventListener('scroll', queueKeyboard);
document.addEventListener('focusin', queueKeyboard);
document.addEventListener('focusout', queueKeyboard);
controlLayout();

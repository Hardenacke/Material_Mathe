const regions = [
  'Sternenwacht',
  'Kieselwald',
  'Spiegelstadt',
  'Kristallgärten',
  'Archiv der Formen',
  'Flusstal',
  'Observatorium',
];
const chapters = [
  'Das Kurvenherz',
  'Eine Karte für den Anfang',
  'Licht für den Kanal',
  'Die kleine Gartenbahn',
  'Ein Archiv für alle',
  'Platz für alle',
  'Die guten Fragen',
];
const groups = [
  'Venn Neri',
  'Neri Miko Lio Fenn Ilda Piko',
  'Mara Suri Taro Juna Neri Lumi Nox',
  'Taro Runa Ivo Neri Enna Kobi',
  'Elin Ada Samir Vela Neri Tilda Fio',
  'Mava Jori Brin Yara Sela Bente Pavo Taro Neri Elin',
  'Elin Venn Orven Neri Vela Taro Suri Mira Aurel',
  'Neri Mara Taro Elin Sela Orven Venn',
].map((g) => g.split(' '));
const world = $('world'),
  pen = world.getContext('2d', { alpha: false }),
  held = new Set();
let moveTo = null,
  aim = null,
  joy = [0, 0],
  stageActors = [],
  cam = { x: 0, y: 0, s: 1 },
  facing = 0,
  motion = 0,
  steps = 0,
  previous = 0,
  worldFrame = 0,
  worldDirty = true,
  walked = false;
function artIndex(r) {
  return r === 0 && fest() ? 7 : r;
}
function backdrop(ctx, n, x, y, w, h) {
  let img = $(n < 4 ? 'atlas1' : 'atlas2');
  if (img.naturalWidth)
    ctx.drawImage(img, (n % 2) * 768 + 3, Math.floor((n % 4) / 2) * 512 + 3, 762, 506, x, y, w, h);
}
function validPos(x, y) {
  return (
    y >= 201 && y <= 453 && x >= 103 + Math.max(0, 242 - y) * 1.6 && x <= 665 - Math.max(0, 242 - y) * 1.6
  );
}
function visiting(n) {
  return stories.filter((q) => q.r === save.r && q.npc === n && ready(q) && !save.done[q.id]);
}
function tipFor(n) {
  return stories.find((q) => q.id === save.active && !save.done[q.id] && q.hints.some((h) => h[0] === n));
}
function nextQuest() {
  return story(save.active) && !save.done[save.active]
    ? story(save.active)
    : stories.find((q) => !q.side && !save.done[q.id] && ready(q));
}
function nextStop() {
  const n = nextQuest();
  if (lesson) {
    const q = single && !save.done[single.id] ? single : n;
    if (q) return [q.r, q.npc, q.name];
    if (needsCheck(lessonRegion)) return [lessonRegion, 'Lichtprobe', 'Lichtprobe öffnen'];
    return [lessonRegion, '', 'Zur Lernbilanz'];
  }
  if (!save.intro) return [0, 'Venn', 'Sprich mit Venn'];
  if (save.active && n) return [n.r, n.npc, n.name];
  for (let r = 1; r < 7; r++) if (needsCheck(r)) return [r, 'Lichtprobe', 'Lichtprobe öffnen'];
  if (n) return [n.r, n.npc, n.name];
  return [0, 'Venn', save.celebrated ? 'Zum Festplatz' : 'Das Lichterfest'];
}
function makeScene() {
  const i = artIndex(save.r),
    actorsHere = groups[i];
  const old = stageActors;
  stageActors = actorsHere.map((name, j) => {
    return {
      name,
      size: ['Lio', 'Lumi', 'Yara', 'Piko'].includes(name)
        ? 64
        : ['Ivo', 'Venn', 'Orven'].includes(name)
          ? 86
          : 76,
    };
  });
  if (save.r && !stageActors.some((n) => n.name === 'Lichtprobe') && needsCheck(save.r))
    stageActors.push({
      name: 'Lichtprobe',
      x: save.r >= 5 ? 473 : 407,
      y: save.r >= 5 ? 193 : 184,
      size: 44,
    });
  prepareVillage(i, old);
  measureControls();
  refreshHud();
  worldDirty = true;
}
function refreshHud() {
  const [r, n, what] = nextStop(),
    i = artIndex(save.r);
  $('hud').innerHTML =
    `<button class="plaque place" data-go="map">${icon('pin')}<div><strong>${i === 7 ? 'Lichterfest' : regions[i]}</strong>${lights()}</div></button><div class="hudnav">${save.intro ? '<button class="plaque tripKey" data-go="vRoads" aria-label="Entdecken">' + icon('star') + '<span>Entdecken</span></button>' : ''}${(lesson ? ['stats', 'book', 'atelier', 'settings'] : ['map', 'book', 'atelier', 'settings']).map((k, j) => `<button class="plaque" data-go="${k}" aria-label="${[lesson ? 'Lernbilanz' : 'Reisekarte', 'Tagebuch', 'Atelier', 'Menü'][j]}">${icon(k === 'stats' ? 'chart' : k)}<span>${[lesson ? 'Bilanz' : 'Karte', 'Tagebuch', 'Atelier', 'Menü'][j]}</span></button>`).join('')}</div>`;
  $('foot').innerHTML =
    `<button class="plaque goal" data-go="goal">${icon('spark')}<div><small>${save.active ? 'Aktiver Auftrag' : r !== save.r ? 'Reisen · ' + regions[r] : !n ? 'Geschafft' : 'Nächstes Ziel'}${n && n !== 'Lichtprobe' && what !== 'Sprich mit Venn' ? ' · ' + n : ''}</small><b>${what}</b></div>${icon('next')}</button>`;
  $('marks').innerHTML =
    stageActors
      .map((a, j) => {
        const qs = visiting(a.name),
          tip = tipFor(a.name),
          important = a.name === n && r === save.r,
          kind = tip
            ? 'tip'
            : qs.length
              ? qs.some((q) => !q.side)
                ? 'quest'
                : 'side'
              : important
                ? 'quest'
                : playHere(a.name) > 0 && !minePlay(playHere(a.name))
                  ? 'star'
                  : '';
        return `<button id="mark${j}" data-go="walk:${a.name}" class="tag ${kind}" aria-label="Zu ${a.name} gehen"><span>${kind ? icon(kind) : ''}${a.name}</span></button>`;
      })
      .join('') + '<div class="tag you" id="you"><span>Du</span></div>';
  updateAction(true);
}
function enter(r) {
  save.r = r;
  save.x = 382;
  save.y = readySpot(r);
  facing = 3;
  walked = false;
  cancelWalk();
  makeScene();
  persist();
  dismiss();
  sfx('travel');
}
function readySpot(r) {
  return r === 0 && fest() ? 445 : r >= 5 ? 435 : 382;
}
function cancelWalk() {
  moveTo = null;
  aim = null;
  joy = [0, 0];
  held.clear();
  resetTouch();
  worldDirty = true;
  motion = 0;
}
function walkTo(name) {
  let a = stageActors.find((z) => z.name === name);
  if (!a) {
    toast('Du erreichst diese Figur über das Tagebuch.');
    return;
  }
  dismiss();
  cancelWalk();
  walked = true;
  aim = name;
  advanceVillage(0);
  const left = save.x < a.x;
  let y = Math.min(445, a.y + 14),
    min = 104 + Math.max(0, 242 - y) * 1.6;
  moveTo = { x: Math.min(768 - min, Math.max(min, a.x + (left ? -51 : 51))), y };
  worldDirty = true;
}
function interact() {
  const close = closestResident();
  if (close) runAction(close.name);
  else toast('Geh näher an eine Figur oder tippe auf ihren Namen.');
}
function tickPlayer(dt) {
  const key = (k) => (held.has(k) ? 1 : 0);
  let dx = key('d') + key('arrowright') - key('a') - key('arrowleft') + joy[0],
    dy = key('s') + key('arrowdown') - key('w') - key('arrowup') + joy[1];
  if (dx || dy) {
    aim = null;
    moveTo = null;
  }
  if (moveTo) {
    dx = moveTo.x - save.x;
    dy = moveTo.y - save.y;
  }
  let d = Math.hypot(dx, dy),
    delta = dt * 144 * (movement && !moveTo ? Math.min(1, d) : 1);
  if (moveTo && d <= delta + 1) {
    save.x = moveTo.x;
    save.y = moveTo.y;
    let who = aim;
    moveTo = aim = null;
    motion = 0;
    worldDirty = true;
    persist();
    if (who) {
      const a = stageActors.find((z) => z.name === who);
      facing = a && a.x > save.x ? 3 : 2;
      turnToPlayer(who);
      talk(who);
    }
    return;
  }
  if (d > 0.05) {
    walked = true;
    let tx = save.x + (dx / d) * delta,
      ty = save.y + (dy / d) * delta;
    if (validPos(tx, save.y)) save.x = tx;
    if (validPos(save.x, ty)) save.y = ty;
    facing = abs(dx) > abs(dy) ? (dx > 0 ? 3 : 2) : dy > 0 ? 0 : 1;
    steps += delta;
    motion = Math.floor(steps / 14) % 6;
    worldDirty = true;
  } else if (motion) {
    motion = 0;
    persist();
    worldDirty = true;
  }
}
function fit() {
  let w = world.clientWidth,
    h = world.clientHeight,
    s = Math.max(w / 768, h / 512);
  // Ein schmaler Streifen am Fuß der Kulisse bleibt für die Daumen frei.
  // Die Perspektive des begehbaren Teils und die Weltkoordinaten bleiben unverändert.
  if (!w || !h) return;
  const clear = padHeight ? padHeight + 9 : 0;
  let playable = h;
  if (clear > 0) {
    s = Math.max(w / 768, (h - clear) / 453);
    if (w / h > 2.05) s = h / 375;
    playable = Math.min(h, h - clear + 59 * s);
  } else if (w / h > 2.05) s = h / 375;
  let clip = (v, min, max) => Math.min(max, Math.max(min, v));
  cam = {
    s,
    x: w / s > 768 ? (w / s - 768) / 2 : -clip(save.x - w / s / 2, 0, 768 - w / s),
    y: -clip(save.y - (playable / s) * 0.62, 0, Math.max(0, 512 - playable / s)),
    floor: h / s - 512,
  };
  let dpi = Math.min(1.7, devicePixelRatio || 1, 1550 / w);
  if (world.width !== Math.round(w * dpi) || world.height !== Math.round(h * dpi)) {
    world.width = Math.round(w * dpi);
    world.height = Math.round(h * dpi);
  }
  pen.setTransform(dpi * s, 0, 0, dpi * s, Math.round(cam.x * dpi * s), Math.round(cam.y * dpi * s));
}
function oval2(g, x, y, w, h, color) {
  g.beginPath();
  g.ellipse(x, y, w, h, 0, 0, 2 * Math.PI);
  g.fillStyle = color;
  g.fill();
}
function box2(g, x, y, w, h, c) {
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
}
function stroke2(g, x, y, X, Y, col, w = 2) {
  g.strokeStyle = col;
  g.lineWidth = w;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(X, Y);
  g.stroke();
}
function lightArt(g, x, y, size, t) {
  g.save();
  g.translate(x, y);
  g.scale(size, size);
  oval2(g, 0, 4, 50, 10, '#4e302357');
  box2(g, -33, -8, 66, 14, '#75432c');
  box2(g, -29, -12, 58, 14, '#a57745');
  box2(g, -27, -10, 54, 4, '#ffcc6d');
  for (let i = 0; i < 2; i++) {
    g.beginPath();
    g.arc(0, -56, 46, 0, 7);
    g.strokeStyle = i ? '#efb555' : '#593620';
    g.lineWidth = i ? 5 : 10;
    g.stroke();
  }
  for (let j = 0; j < 6; j++) {
    let a = (j * Math.PI) / 3 - Math.PI / 2,
      x = 46 * Math.cos(a),
      y = -56 + 46 * Math.sin(a),
      lit = save.lights.includes(j + 1);
    stroke2(g, x, y, 0, -56, lit ? '#fff1a0' : '#8c622d', 4);
    oval2(g, x, y, 10, 10, '#502f23');
    oval2(g, x, y, 8, 8, '#daa54b');
    if (lit) {
      g.shadowColor = '#ffe881';
      g.shadowBlur = 18;
    }
    oval2(
      g,
      x,
      y,
      6,
      6,
      lit ? ['#eeff8d', '#ffac65', '#88fff3', '#b2b5ff', '#ffa1b4', '#fff9bd'][j] : '#614638',
    );
    g.shadowBlur = 0;
  }
  oval2(g, 0, -56, 11, 11, '#3f2a22');
  oval2(g, 0, -56, 8, 8, fest() ? '#fff8a0' : '#d19141');
  g.restore();
}
function gift(g, x, y, j, s = 1) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  let c = ['#d16b3a', '#48a49e', '#9261bc', '#54895c', '#4282ba', '#d78a37'][j % 6],
    dark = '#513323',
    gold = '#ffd77d';
  const R = (x, y, w, h, c) => box2(g, x, y, w, h, c),
    E = (x, y, w, h, c) => oval2(g, x, y, w, h, c);
  if (j % 8 === 0) {
    R(-11, -15, 22, 17, dark);
    R(-9, -13, 18, 13, c);
    R(-1, -14, 3, 14, gold);
    R(-11, -10, 22, 3, gold);
    E(0, -16, 5, 4, gold);
  }
  if (j % 8 === 1) {
    E(0, -3, 10, 5, dark);
    E(0, -6, 12, 5, '#ba6e3c');
    E(0, -7, 11, 3, '#9bede0');
    R(-4, -7, 7, 1, 'white');
  }
  if (j % 8 === 2) {
    E(0, -11, 11, 11, dark);
    E(0, -11, 9, 9, gold);
    E(0, -11, 7, 7, '#fff1c7');
    R(-1, -17, 2, 7, dark);
    R(0, -11, 5, 2, dark);
  }
  if (j % 8 === 3) {
    for (let i = -9; i <= 9; i++) {
      let h = Math.round(17 - 0.19 * i * i);
      R(i, -h, 2, 4, dark);
      R(i, -h, 1, 2, gold);
    }
    R(-10, -5, 3, 6, dark);
    R(9, -5, 3, 6, dark);
  }
  if (j % 8 === 4) {
    R(-10, -15, 21, 16, dark);
    R(-8, -14, 17, 13, '#fff2c4');
    R(-8, -14, 4, 13, c);
    R(-2, -11, 9, 2, c);
    R(-2, -7, 6, 1, c);
  }
  if (j % 8 === 5) {
    R(-8, -4, 16, 5, dark);
    R(-7, -17, 14, 14, c);
    R(-9, -16, 18, 2, gold);
    R(-5, -14, 10, 9, '#ffec92');
    R(-3, -20, 6, 3, dark);
  }
  if (j % 8 === 6) {
    for (let i = 0; i < 20; i++) {
      let w = Math.round(8 - abs(i - 10) * 0.75);
      R(-w, i - 20, 2 * w, 2, '#633b73');
      R(-w + 1, i - 20, 2 * w - 2, 1, '#b388f7');
      R(-w + 1, i - 20, w, 1, '#dacfff');
    }
  }
  if (j % 8 === 7) {
    R(-13, -12, 26, 10, dark);
    R(-12, -11, 24, 7, c);
    E(-8, -1, 4, 4, dark);
    E(8, -1, 4, 4, dark);
    R(-9, -14, 7, 4, gold);
    R(2, -14, 7, 4, gold);
  }
  g.restore();
}
function buildObjects(n, t) {
  const g = pen,
    done = (k) => !!save.done[k];
  if (n === 0 || n === 7) {
    lightArt(g, 387, 239, 0.86, t);
    festivalBench(t);
  }
  if (n === 1 && done('Q01')) {
    for (let k = -3; k <= 3; k++) {
      let x = 380 + 25 * k,
        y = 191 + 2 * k * k;
      oval2(g, x, y, 12, 5, '#705a43');
      oval2(g, x, y - 2, 11, 4, '#d7c7a6');
    }
    if (done('Q02')) for (let i = 0; i < 4; i++) gift(g, 168 + i * 23, 184, 1, 0.95);
  }
  if (n === 2 && done('Q03')) {
    for (let j = 0; j < (done('Q04') ? 6 : 1); j++) gift(g, 217 + j * 63, 211, 3, 2.1);
  }
  if (n === 3) {
    if (done('Q07')) for (let j = -2; j <= 2; j++) gift(g, 394 + j * 33, 196 + j * j * 2, 6, 1);
    if (done('Q09')) {
      let u = Math.sin(t * 0.8);
      gift(g, 365 + 125 * u, 158 + u * u * 22, 7, 1.5);
    }
  }
  if (n === 4) {
    if (done('Q13')) for (let k = 0; k < 5; k++) oval2(g, 272 + k * 56, 210, 7, 4, '#ffeaaa');
    if (done('Q10')) gift(g, 118, 210, 4, 2);
  }
  if (n === 5) {
    if (done('Q14-C')) gift(g, 408, 140, 3, 4);
    if (done('Q14-D'))
      for (let i = 0; i < 36; i++) {
        let x = (i / 36 + t * 0.35) % 1;
        oval2(g, 270 + x * 130, 170 - 152 * x * (1 - x), 3, 3, '#9dffff');
      }
    if (done('Q14-E')) {
      for (let x = 495; x <= 611; x += 19) box2(g, x, 136, 5, 26, '#bd7940');
      box2(g, 495, 140, 119, 5, '#f3bf78');
    }
  }
  const local = stories.filter((q) => done(q.id) && (n === 7 ? q.side : q.r === n));
  local.forEach((q, j) => {
    let x = 192 + j * 36,
      y = 452;
    if (n === 7) {
      x = 130 + Math.floor(j / 2) * 58;
      y = 167 + (j % 2) * 30;
    }
    if (n === 0) return;
    box2(g, x - 16, y - 2, 32, 8, '#865938');
    box2(g, x - 16, y - 3, 32, 4, '#efb55d');
    showKeepsake(g, x, y - 4, q.id, 1.1);
  });
}
function actorLabel(node, x, y) {
  node.style.left = Math.round((x + cam.x) * cam.s) + 'px';
  node.style.top = Math.round((y + cam.y) * cam.s) + 'px';
}
function paintWorld(t) {
  fit();
  const g = pen,
    n = artIndex(save.r);
  g.imageSmoothingEnabled = true;
  g.fillStyle = '#192e2a';
  g.fillRect(-768, 0, 2304, 512 + Math.max(0, cam.floor - cam.y));
  backdrop(g, n, 0, 0, 768, 512);
  // Verlängere nur den unteren Rand außerhalb der begehbaren Fläche unter die Bedienelemente.
  const extra = cam.floor - cam.y;
  if (extra > 0) {
    const sheet = $(n < 4 ? 'atlas1' : 'atlas2');
    if (sheet.naturalWidth)
      g.drawImage(
        sheet,
        (n % 2) * 768 + 3,
        Math.floor((n % 4) / 2) * 512 + 459,
        762,
        50,
        0,
        462,
        768,
        51 + extra,
      );
  }
  buildObjects(n, t);
  if (moveTo) {
    g.strokeStyle = '#ffecb2';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(moveTo.x, moveTo.y, 12, 6, 0, 0, 7);
    g.stroke();
  }
  const drawList = stageActors.map((a, i) => ({ ...a, i }));
  for (const resident of stageActors)
    if (resident.job) drawList.push({ y: resident.ay - 1, bench: resident });
  drawList.push({ name: save.avatar, x: save.x, y: save.y, size: 82, i: -1 });
  for (const a of drawList.sort((a, b) => a.y - b.y)) {
    if (a.bench) {
      drawBench(a.bench);
      continue;
    }
    let { x, y, name, size, i } = a,
      hero = i < 0;
    if (name === 'Lichtprobe') {
      gift(g, x, y, 5, 1.9);
      actorLabel($('mark' + i), x, y - size + 4);
      continue;
    }

    oval2(g, x, y, 20, 6, '#33201c59');
    if (hero) {
      g.strokeStyle = '#fff7ac';
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(x, y, 21, 7, 0, 0, 7);
      g.stroke();
    }
    if (hero) blit(g, name, x, y, size, facing, motion);
    else paintResident(a);
    if (!hero) {
      const label = $('mark' + i),
        state = activity(a);
      actorLabel(label, x, y - size * 0.82);
      if (label.dataset.action !== state) {
        label.dataset.action = state;
        label.setAttribute('aria-label', 'Zu ' + name + ' gehen. ' + state);
        label.title = name + ' · ' + state;
      }
    } else {
      $('you').hidden = walked;
      actorLabel($('you'), x, y - size * 0.85);
    }
  }
  drawMeeting();
  atmosphere(g, t);
  overheard();
  updateAction();
  if (!save.still)
    for (let k = 0; k < (n === 7 ? 85 : 24); k++) {
      let x = (k * 181 + Math.sin(k * 57 + t) * 7 + 15) % 768,
        y = (k * 73 + Math.cos(k + t * 0.56) * 8 + 20) % 485;
      g.globalAlpha = (Math.sin(t * 1.2 + k) + 1) * 0.34;
      oval2(g, x, y, 1.8, 1.8, '#fffdb3');
      g.globalAlpha = 1;
    }
}
function loop(ms) {
  requestAnimationFrame(loop);
  let dt = Math.min(0.05, (ms - previous) / 1000);
  previous = ms;
  if ($('stage').hidden) return;
  const paused = !$('veil').hidden;
  villageClock(dt, ms, paused);
  if (!paused) {
    tickPlayer(dt);
    if ($('veil').hidden) advanceVillage(dt);
  }
  if (worldDirty || (!paused && !save.still && ms - worldFrame > 48)) {
    paintWorld(save.still ? 0 : villageTime);
    worldFrame = ms;
    worldDirty = false;
  }
}
world.addEventListener('pointerdown', (e) => {
  if (press || movement || !$('veil').hidden || e.button !== 0) return;
  const x = e.clientX / cam.s - cam.x,
    y = e.clientY / cam.s - cam.y;
  const hit = stageActors
    .filter((a) => abs(a.x - x) < 29 && y < a.y + 9 && y > a.y - a.size * 0.82)
    .sort((a, b) => b.y - a.y);
  const a =
    hit[0] ||
    stageActors.find((z) => z.job && abs(x - z.ax - z.side * 33) <= 21 && y <= z.ay + 8 && y >= z.ay - 34);
  if (a) {
    walkTo(a.name);
    return;
  }
  if (!save.r) {
    const [bx, by] = benchLocation();
    if (abs(x - bx) <= 53 && y > by - 55 && y <= by + 6) return benchScene();
  }
  if (save.r === 0 && Math.hypot(x - 386, y - 190) < 56) {
    route('map');
    return;
  }
  if (y > 445 && abs(x - 385) < 55) {
    route('map');
    return;
  }
  cancelWalk();
  walked = true;
  let ty = Math.min(452, Math.max(202, y)),
    mx = 104 + Math.max(0, 242 - ty) * 1.6;
  moveTo = { x: Math.min(768 - mx, Math.max(mx, x)), y: ty };
});
// Beim Antippen eines bewegten Namens bleibt das Ziel auch bei längerer Berührung stehen.
$('marks').addEventListener('pointerdown', (e) => {
  const button = e.target.closest('button.tag');
  if (!button) return;
  hoverName = button.dataset.go.split(':')[1];
});
for (const event of ['pointerup', 'pointercancel'])
  window.addEventListener(event, () => {
    hoverName = '';
  });
window.addEventListener('keydown', (e) => {
  let k = e.key.toLowerCase();
  if (k === 'escape' && !$('veil').hidden) {
    e.preventDefault();
    route($('pane').dataset.back || 'close');
    return;
  }
  if (!$('veil').hidden || $('stage').hidden || e.metaKey || e.ctrlKey || e.altKey) return;
  if (['w', 'a', 's', 'd', 'arrowright', 'arrowleft', 'arrowup', 'arrowdown'].includes(k)) {
    e.preventDefault();
    held.add(k);
  }
  if (!e.repeat) {
    if (k === 'e' || (k === ' ' && e.target === document.body)) interact();
    if (k === 'm') route('map');
    if (k === 'j') route('book');
  }
});
window.addEventListener('keyup', (e) => {
  held.delete(e.key.toLowerCase());
  if (!held.size && !$('stage').hidden) persist();
});
window.addEventListener('blur', () => {
  cancelWalk();
  persist();
});
window.addEventListener('resize', () => {
  worldDirty = true;
});

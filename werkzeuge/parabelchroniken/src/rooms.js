// Räume in Weltkoordinaten, 640 × 360. Laufziele werden auf den Boden begrenzt.
const roomTones = ['#507a68', '#956443', '#50868a', '#9d5845', '#724763', '#426e79', '#555381'];
const petNames = ['Waldmaus', 'Kaninchen', 'Spatz'];
const roomSpots = [
  [107, 207],
  [316, 177],
  [541, 171],
];
const roomSlots = [
  [100, 182],
  [316, 172],
  [537, 184],
  [103, 307],
  [245, 306],
  [532, 307],
];
let roomRun = null,
  chosenFurniture = -1;
function roomCanvas() {
  return '<div class="roomStage"><canvas id="indoors" width="640" height="360" tabindex="0" aria-label="Tippe auf den Boden zum Laufen. Du kannst auch die Pfeiltasten verwenden."></canvas></div>';
}
function roomFurniture(g, k, x, y, t) {
  if (k < 0) return;
  const gold = '#e9ae51',
    design = grown().gardenModels[k];
  const R = (a, b, w, h, c) => box2(g, x + a, y + b, w, h, c),
    E = (a, b, w, h, c) => oval2(g, x + a, y + b, w, h, c),
    L = (a, b, c, d, e, w = 3) => stroke2(g, x + a, y + b, x + c, y + d, e, w);
  const dark = '#482733',
    teak = '#995136',
    bright = '#f3bc75',
    leafy = '#52804c';
  E(0, 0, 45, 9, '#321c3155');
  const plank = (a, b, w, h) => {
    R(a - 2, b - 2, w + 4, h + 4, dark);
    R(a, b, w, h, teak);
    R(a, b, w, 3, bright);
    R(a + 2, b + 4, w - 4, 2, '#ca7643');
  };
  if (k === 0 || k === 9) {
    for (let q of [-1, 1]) plank(q * 35 - 4, -28, 8, 28);
    if (k === 0) {
      plank(-42, -43, 84, 15);
      R(-30, -36, 60, 8, gold);
    }
    plank(-48, -24, 96, 11);
    if (k === 9) {
      showKeepsake(g, x - 18, y - 25, 'SQ08', 1.45);
      showKeepsake(g, x + 21, y - 25, 'SQ04', 1.7);
    }
  } else if (k === 1) {
    plank(-15, -6, 30, 6);
    R(-3, -48, 6, 42, teak);
    E(0, -54, 45, 46, '#ffb73e32');
    E(0, -52, 21, 24, teak);
    E(0, -52, 18, 22, '#ffec96');
    for (let j of [-63, -53, -43]) R(-18, j, 36, 3, '#eb864a');
    R(-9, -78, 18, 6, dark);
    R(-10, -32, 20, 6, dark);
  } else if (k === 2) {
    for (let j = 0; j < 12; j++) R(-52 + 9 * j, -12, 4, 14, teak);
    R(-55, -9, 109, 3, dark);
    R(-55, -2, 109, 3, dark);
    showKeepsake(g, x + Math.sin(t * 1.7) * 31, y - 9, 'Q09', 1.54);
  } else if (k === 3) {
    plank(-39, -84, 78, 83);
    R(-34, -78, 68, 72, dark);
    for (let b = 0; b < 3; b++) {
      for (let a = 0; a < 8; a++) {
        let ht = 11 + ((3 * a + b * 7) % 10);
        R(
          -31 + a * 8,
          -57 + b * 24 - ht,
          6,
          ht,
          [gold, '#4ca59a', '#c75a4c', '#ead6a6', '#769bc0'][(a + b) % 5],
        );
        R(-31 + a * 8, -53 + b * 24 - ht, 6, 1, bright);
      }
      plank(-35, -57 + b * 24, 70, 4);
    }
  } else if (k === 4 || k === 7) {
    R(-15, -24, 30, 24, teak);
    plank(-20, -26, 40, 9);
    for (let j = 0; j < 7; j++) {
      let a = Math.sin(j * 25) * 23,
        b = -40 - Math.cos(13 * j) * 17;
      L(0, -26, a, b, leafy);
      E(a, b, 11, 7, j % 2 ? '#91b963' : '#39725d');
      if (k === 4 && j % 2) E(a, b - 4, 5, 4, '#ffc4c0');
    }
  } else if (k === 5) {
    L(0, -39, -18, 0, teak, 6);
    L(0, -39, 18, 0, teak, 6);
    L(-24, -31, 30, -66, dark, 19);
    L(-24, -31, 30, -66, '#486478', 13);
    L(15, -55, 31, -66, bright, 19);
    E(33, -67, 6, 9, '#a4e7e6');
  } else if (k === 6) {
    E(0, -7, 34, 13, dark);
    E(0, -11, 33, 12, '#ba534c');
    E(0, -15, 29, 8, '#e38962');
    R(-5, -17, 9, 4, gold);
  } else if (k === 8) {
    plank(-30, -40, 60, 40);
    R(-31, -22, 62, 4, dark);
    R(-5, -27, 10, 15, gold);
    R(-1, -22, 3, 6, dark);
  } else if (k === 10) {
    E(0, -7, 47, 19, dark);
    E(0, -11, 43, 15, '#5ac5c7');
    R(-5, -39, 10, 28, '#b1b8bf');
    for (let m of [-1, 1])
      for (let n = 0; n < 28; n++) {
        let f = (n / 28 + t * 0.48) % 1;
        E(
          m * f * (design ? 26 + design[1] * 3 : 38),
          -39 - (design ? design[2] * 16 : 88) * f * (1 - f) + 27 * f,
          2.4,
          2.6,
          '#aefafa',
        );
      }
  } else if (k === 11) {
    g.save();
    g.translate(x, y - 4);
    g.scale(design ? design[0] / 15 : 1, design ? design[1] / 4 : 1);
    showKeepsake(g, 0, 0, 'Q14-C', 3.1);
    g.restore();
  } else if (k === 12) {
    if (design) {
      R(-60, -8, 120, 18, '#92c367');
      for (let j of [-1, 1]) R(10 * j * (10 - design[0]), -21, 4, 30, teak);
    }
    plank(-41, -38, 80, 40);
    R(-15, -29, 30, 30, dark);
    showKeepsake(g, x, y, 'Q14-E', 1.25);
    plank(-47, -49, 92, 11);
  }
}
function tinyPet(g, x, y, n, t) {
  x += Math.sin(t * 0.8) * 24;
  y += Math.sin(t * 1.6) * 6;
  oval2(g, x, y, 15, 4, '#3c253448');
  let a = n === 0 ? '#ab9b97' : n === 1 ? '#fff5da' : '#c3844c';
  y -= Math.max(0, Math.sin(t * 3)) * 4;
  if (n === 0) stroke2(g, x - 4, y - 4, x - 21, y - 12, '#e7b0a7', 3);
  oval2(g, x, y - 9, 13, 9, '#573a36');
  oval2(g, x, y - 10, 11, 8, a);
  oval2(g, x + 7, y - 14, 8, 7, a);
  if (n < 2) {
    for (let j of [1, 9]) {
      oval2(g, x + j, y - 20, n ? 3 : 6, n ? 10 : 6, a);
      oval2(g, x + j, y - 21, n ? 1.5 : 3, n ? 6 : 3, '#e7b398');
    }
  } else {
    box2(g, x + 14, y - 14, 6, 3, '#faca65');
    oval2(g, x - 6, y - 11, 7, 5, '#7c5235');
  }
  box2(g, x + 9, y - 16, 3, 3, '#2d242b');
}
function cottage(g, r, outside, t) {
  const v = grown(),
    tone = roomTones[r],
    oak = '#884834',
    rim = '#472731';
  const R = (...a) => box2(g, ...a),
    E = (...a) => oval2(g, ...a),
    L = (...a) => stroke2(g, ...a);
  R(0, 0, 640, 360, '#38283a');
  if (outside) {
    backdrop(g, artIndex(r), 0, -20, 640, 425);
    R(0, 0, 640, 360, '#153e4236');
    if (r === 6) {
      R(0, 0, 640, 174, '#182349e6');
      for (let i = 0; i < 75; i++) E((i * 57 + 12) % 640, (i * 17 + i * i) % 164, 1.3, 1.4, '#ffe7a4');
      E(466, 61, 28, 28, '#ffedb5');
      E(478, 51, 25, 24, '#243055');
    }
    if (r === 5)
      for (let y = 116; y < 185; y += 5) {
        R(0, y, 640, 5, '#458386');
        for (let i = 0; i < 14; i++) R((87 * i + 39 * y + Math.round(t * 10)) % 640, y, 16, 2, '#8bd5ba');
      }
  } else {
    R(0, 0, 640, 159, tone);
    for (let x = 0; x < 640; x += 24) {
      R(x, 5, 2, 160, '#220d2133');
      R(x + 2, 20, 1, 125, '#ffffff25');
    }
    for (let y of [0, 127, 148]) {
      R(0, y, 640, 15, rim);
      R(0, y + 3, 640, 8, oak);
      R(0, y + 3, 640, 2, '#d58448');
    }
    for (let x of [6, 193, 426, 615]) {
      R(x, 0, 19, 164, rim);
      R(x + 3, 0, 12, 164, oak);
      R(x + 4, 0, 3, 164, '#d78743');
    }
    for (let x of [106, 320]) {
      R(x - 66, 23, 132, 100, rim);
      R(x - 62, 26, 124, 94, '#e5a056');
      g.save();
      g.beginPath();
      g.rect(x - 57, 31, 114, 83);
      g.clip();
      backdrop(g, artIndex(r), x - 204, -8, 368, 242);
      R(x - 60, 26, 120, 100, ['#ffbd8026', '#eae9ff18', '#d55d2844', '#0926569f'][v.day]);
      g.restore();
      R(x - 4, 29, 8, 88, oak);
      R(x - 61, 67, 122, 6, oak);
      R(x - 73, 115, 146, 10, rim);
      R(x - 71, 116, 142, 4, '#f8bc6f');
      for (const a of [-1, 1]) {
        R(x + 48 * a - 10, 22, 20, 90, '#963a40');
        R(x + 48 * a - 8, 20, 5, 90, '#d65a48');
        R(x + 48 * a - 11, 78, 23, 5, '#ffca64');
      }
    }
    R(491, 33, 100, 132, rim);
    R(497, 41, 88, 121, '#ae6138');
    for (let x = 0; x < 4; x++) R(501 + x * 21, 43, 3, 117, oak);
    R(494, 76, 94, 5, rim);
    R(494, 140, 94, 6, rim);
    E(564, 115, 6, 6, '#fcce6a');
    const light = g.createRadialGradient(320, 61, 8, 320, 61, 87);
    light.addColorStop(0, '#ffec9b88');
    light.addColorStop(1, '#ffe08600');
    R(221, 0, 190, 154, light);
  }
  const top = outside ? 180 : 160;
  for (let y = top; y < 360; y += 20) {
    R(0, y, 640, 20, rim);
    R(
      0,
      y + 1,
      640,
      18,
      outside
        ? ['#957552', '#a98155', '#946e4c'][(y / 20) % 3]
        : ['#b57449', '#b7714b', '#b97747'][(y / 20) % 3],
    );
    R(0, y + 1, 640, 2, '#ffd98975');
    for (let x = ((y * 7) % 100) - 139; x < 640; x += 139) {
      R(x, y, 3, 20, '#5c3229');
      R(x + 6, y + 8, 3, 3, rim);
      R(x + 20, y + 6, 64, 2, '#57252026');
      R(x + 45, y + 11, 77, 2, '#ffd79833');
    }
  }
  if (outside && r) secretScenery(g, r, t);
  if (outside) {
    for (let x = 0; x <= 640; x += 48) {
      R(x, 135, 10, 56, rim);
      R(x + 1, 135, 7, 54, oak);
      R(x, 134, 10, 3, '#fbd287');
    }
    R(0, 138, 640, 12, rim);
    R(0, 139, 640, 5, '#df965e');
  }
  R(171, 201, 298, 111, rim);
  R(174, 204, 292, 105, tone);
  R(184, 212, 272, 88, '#f4b65d');
  R(188, 216, 264, 80, tone);
  for (let i = 0; i < 15; i++) for (let y of [207, 304]) R(184 + i * 19, y, 7, 3, '#ffdd8a');
  for (let i = -1; i < 2; i++) {
    let x = 320 + 72 * i;
    for (let j = -19; j < 20; j++) {
      let w = 19 - Math.abs(j);
      R(x - w, 256 + j, 2 * w, 1, '#f4bc6c80');
      if (w >= 6) R(x - w + 5, 256 + j, 2 * w - 10, 1, tone);
    }
  }
  for (let x of [10, 585]) {
    roomFurniture(g, 7, x + 21, 223, t);
    roomFurniture(g, 4, x + 21, 350, t);
  }
  if (r) {
    workshopSign(g, r, outside, t);
    roomFurniture(g, 9, 316, 180, t);
    if (!outside) showKeepsake(g, 316, 155, ['', 'Q01', 'Q04', 'Q09', 'SQ10', 'SQ14', 'SQ16'][r], 1.6);
    else {
      showKeepsake(g, 314, 154, 'SQ04', 1.9);
      roomFurniture(g, [0, 0, 1, 2, 3, 4, 5][r], 505, 228, t);
    }
    roomFurniture(g, r - 1, 542, 315, t);
    roomFurniture(g, 8, 101, 308, t);
    const phase = t * 0.94,
      fx = 108 + Math.sin(phase) * 17,
      moves = t > 0 && Math.abs(Math.cos(phase)) > 0.54;
    blit(
      g,
      houses[r].host,
      fx,
      208,
      87,
      moves ? (Math.cos(phase) > 0 ? 3 : 2) : 0,
      moves ? Math.floor(t * 5) % 6 : 0,
      Math.sin(t * 2.7) > 0.988,
    );
    if (!outside)
      for (let j = 0; j < 3; j++) {
        let [x, y] = roomSpots[j];
        const done = [hasPart(r, 0), hasPart(r, 1), found(r)][j];
        E(x, y - 81, 14, 14, done ? '#204f49' : '#724125');
        R(x - 6, y - 83, 13, 4, '#ffdc7f');
        if (!done) R(x - 1, y - 88, 4, 14, '#ffdc7f');
        else {
          L(x - 6, y - 81, x - 2, y - 77, '#fff0bd', 3);
          L(x - 2, y - 77, x + 6, y - 86, '#fff0bd', 3);
        }
      }
  } else {
    for (let j = 0; j < 6; j++) {
      let [x, y] = roomSlots[j];
      roomFurniture(g, v.house[j + (outside ? 6 : 0)], x, y, t);
    }
    tinyPet(g, 456, 281, v.pet, t);
  }
  for (let x of [208, 433]) {
    R(x, 0, 3, 51, rim);
    showKeepsake(g, x, 71, 'SQ04', 1.6);
  }
  R(279, 334, 82, 26, '#49222e');
  R(282, 337, 76, 23, '#d69a58');
  R(286, 342, 68, 3, oak);
  R(286, 351, 68, 3, oak);
}
function roomWalk(j) {
  const st = roomRun;
  if (!st || !$('indoors')) return;
  const [x, y] = roomSpots[j];
  st.dest = [x, y + 40];
  st.after = ['vHost:', 'vDesk:', 'vGate:'][j] + st.r;
  if (save.still) st.redraw();
}
function startRoom(r, outside, edit = false) {
  const el = $('indoors'),
    g = el.getContext('2d'),
    st = { r, x: 320, y: 320, dir: 1, dest: null, after: '', walk: 0 };
  roomRun = st;
  let time = performance.now(),
    last = 0;
  function step(ms) {
    if (!el.isConnected || st !== roomRun) return;
    const dt = Math.max(0.001, Math.min(0.08, (ms - time) / 1000));
    time = ms;
    let action = '';
    if (st.dest) {
      const dx = st.dest[0] - st.x,
        dy = st.dest[1] - st.y,
        d = Math.hypot(dx, dy),
        delta = save.still ? d : Math.min(d, dt * 304);
      if (d) {
        st.x += (dx * delta) / d;
        st.y += (dy * delta) / d;
        st.dir = abs(dx) > abs(dy) ? (dx > 0 ? 3 : 2) : dy > 0 ? 0 : 1;
        st.walk += delta;
      }
      if (d <= delta + 0.1) {
        st.dest = null;
        action = st.after;
        st.after = '';
      }
    }
    if (action) {
      route(action);
      return;
    }
    if (save.still || ms - last > 40 || !last) {
      last = ms;
      cottage(g, r, outside, save.still ? 0 : ms / 1000);
      if (!edit) blit(g, save.avatar, st.x, st.y, 82, st.dir, st.dest ? Math.floor(st.walk / 13) % 6 : 0);
    }
    if (!save.still || st.dest) requestAnimationFrame(step);
  }
  function aimAt(x, y) {
    st.dest = [Math.min(594, Math.max(46, x)), Math.min(325, Math.max(204, y))];
    st.after = '';
    if (save.still) step(performance.now() + 80);
  }
  if (!edit) {
    el.addEventListener('click', (e) => {
      const rect = el.getBoundingClientRect(),
        x = ((e.clientX - rect.left) * 640) / rect.width,
        y = ((e.clientY - rect.top) * 360) / rect.height;
      if (y >= 327 && x >= 266 && x <= 375) return route($('pane').dataset.back);
      if (r && !outside) {
        const j = roomSpots.findIndex(([a, b]) => Math.abs(x - a) < 64 && y > b - 135 && y <= b + 16);
        if (j >= 0) {
          roomWalk(j);
          return;
        }
      }
      if (!r && !outside && Math.abs(x - 542) < 52 && y < 173) return openRoom(0, true);
      aimAt(x, y);
    });
    el.addEventListener('keydown', (e) => {
      const a = { ArrowUp: [0, -33], ArrowDown: [0, 33], ArrowRight: [33, 0], ArrowLeft: [-33, 0] }[e.key];
      if (a) {
        e.preventDefault();
        aimAt(st.x + a[0], st.y + a[1]);
      }
    });
  }
  st.redraw = () => step(performance.now() + 80);
  step(time);
}
function openRoom(r, outside = false) {
  if (r && !villageUnlocked(r)) return;
  const h = houses[r],
    secret = r && outside;
  if (secret && !found(r)) return;
  if (r && save.r !== r) travel(r, true);
  if (r) grant('entries', r);
  const caption = secret ? h.place : r ? h.room : outside ? 'Mein Garten' : 'Mein Haus';
  const lead = secret
    ? '<div class="vWelcome">' +
      portrait(h.host) +
      '<div><b>' +
      h.signal +
      '</b><p>' +
      h.use +
      ' ' +
      h.clue +
      '</p><p>' +
      h.answer +
      '</p><b>Für dein Haus · ' +
      h.keepsake +
      '</b></div></div>'
    : r
      ? '<p class="small">' +
        h.host +
        ' · ' +
        lockState(r) +
        ' · Tippe auf die Figur, den Tisch oder die Tür.</p>'
      : '<p class="small">Tippe zum Laufen. ' +
        petNames[grown().pet] +
        ' begleitet dich. Dekoriere Haus und Garten an je sechs Plätzen.</p>';
  const back = secret ? 'vRoom:' + r : !r && outside ? 'vRoom:0' : 'vRoads';
  const buttons = secret
    ? btn('Erinnerungen', 'vQuest', 'btn') + btn('Zuhause einrichten', 'vDecor:0', 'primary')
    : r
      ? [h.host, 'Werktisch', found(r) ? h.place : 'Tür öffnen']
          .map((s, i) => btn(s, 'vRoomWalk:' + i, 'btn'))
          .join('') + btn('Rucksack', 'vBag:' + r, 'primary', 'save')
      : btn(outside ? 'Ins Haus' : 'In den Garten', outside ? 'vRoom:0' : 'vGarden', 'btn') +
        btn('Einrichten', 'vDecor:' + (outside ? 1 : 0), 'primary');
  modal(
    r ? regions[r] : 'Sternenwacht',
    caption,
    roomCanvas() + lead,
    btn('Zurück', back, 'plain') + buttons,
    back,
    true,
  );
  startRoom(r, outside);
}
function editHouse(garden, keep = false) {
  if (!keep) chosenFurniture = -1;
  const v = grown();
  modal(
    'Zuhause · ' + (garden ? 'Garten' : 'Stube'),
    'Deine Einrichtung',
    '<div class="vSplit decorate"><div>' +
      roomCanvas() +
      '<p class="small">' +
      (chosenFurniture < 0
        ? 'Wähle ein Möbelstück oder tippe ein platziertes an, um es einzupacken.'
        : 'Wähle einen der sechs markierten Plätze.') +
      '</p></div><div class="vWrap">' +
      furniture
        .map((name, k) =>
          furnishingOK(k)
            ? btn(
                name + (v.house.includes(k) ? ' ✓' : ''),
                'vFurniture:' + garden + ':' + k,
                chosenFurniture === k ? 'chosen' : 'btn',
              )
            : '',
        )
        .join('') +
      '<h3>Dein Haustier</h3>' +
      petNames.map((s, k) => btn(s, 'vPet:' + garden + ':' + k, v.pet === k ? 'chosen' : 'btn')).join('') +
      '</div></div>',
    btn(garden ? 'Stube' : 'Garten', 'vDecor:' + (1 - garden), 'btn') +
      btn('Fertig', garden ? 'vGarden' : 'vRoom:0', 'primary'),
    garden ? 'vGarden' : 'vRoom:0',
    true,
  );
  startRoom(0, !!garden, true);
  $('indoors').parentElement.insertAdjacentHTML(
    'beforeend',
    roomSlots
      .map(
        ([x, y], j) =>
          '<button class="vSpot" style="left:' +
          x / 6.4 +
          '%;top:' +
          (y - 20) / 3.6 +
          '%" data-go="vSlot:' +
          garden +
          ':' +
          j +
          '" aria-label="Platz ' +
          (j + 1) +
          '">' +
          (v.house[j + garden * 6] === -1 ? '+' : '✓') +
          '</button>',
      )
      .join(''),
  );
}
function moveDecor(op, g, n) {
  let v = grown();
  if (op === 'vPet') v.pet = n;
  if (op === 'vFurniture') chosenFurniture = chosenFurniture === n ? -1 : n;
  if (op === 'vSlot') {
    const j = n + 6 * g;
    if (chosenFurniture >= 0) v.house = v.house.map((k) => (k === chosenFurniture ? -1 : k));
    v.house[j] = chosenFurniture;
    chosenFurniture = -1;
  }
  persist();
  editHouse(g, true);
}

// Die Fenster und Mechaniken verraten, welches Handwerk hier zu Hause ist.
function waterWheel(g, x, y, r, t, teeth = 12) {
  const col = '#552b32',
    edge = '#ffc46d';
  g.save();
  g.translate(x, y);
  g.rotate(t * 0.23);
  oval2(g, 0, 0, r, r, col);
  oval2(g, 0, 0, r - 3, r - 3, '#c6753b');
  oval2(g, 0, 0, r - 8, r - 8, '#623a38');
  for (let i = 0; i < teeth; i++) {
    g.rotate((2 * Math.PI) / teeth);
    box2(g, -5, -r - 6, 11, 12, col);
    box2(g, -4, -r - 4, 9, 10, '#ec9d48');
    box2(g, -2, -r + 6, 5, r - 8, '#d37d3e');
    box2(g, -1, -r + 6, 2, r - 9, edge);
  }
  oval2(g, 0, 0, 10, 10, col);
  oval2(g, 0, 0, 7, 7, edge);
  oval2(g, 0, 0, 3, 3, col);
  g.restore();
}
function starLoop(g, x, y, w, t) {
  const pts = bowPositions.map(([a, b]) => [x + a * w, y + b * w]);
  for (let [a, b] of bowEdges) stroke2(g, ...pts[a], ...pts[b], '#ffd577aa', 1.8);
  pts.forEach(([a, b], n) => {
    oval2(g, a, b, 6, 6, '#ffe38134');
    const size = 2.7 + 0.8 * Math.sin(t * 2 + n);
    oval2(g, a, b, size, size, '#ffeeb1');
  });
}
function workshopSign(g, r, out, t) {
  if (out) return;
  const dark = '#472530',
    warm = '#f3b964',
    brass = '#bf6936',
    white = '#ffdea4';
  if (r === 1) {
    for (let q = 0; q < 3; q++) {
      box2(g, 24, 139 + q * 7, 120, 6, dark);
      box2(g, 28, 140 + q * 7, 113, 4, warm);
    }
    waterWheel(g, 49, 100, 30, t);
  }
  if (r === 2) {
    for (let x of [44, 165]) {
      oval2(g, x, 85, 23, 48, dark);
      oval2(g, x, 85, 20, 45, warm);
      oval2(g, x, 85, 17, 42, '#438e96');
      oval2(g, x, 79, 14, 35, '#9bdbd8');
      stroke2(g, x - 9, 84, x + 7, 53, '#f1ffff', 4);
      stroke2(g, x - 8, 96, x + 10, 65, '#efeee7', 2);
      box2(g, x - 3, 130, 7, 26, brass);
      box2(g, x - 17, 155, 35, 6, dark);
    }
  }
  if (r === 3) {
    for (let j = 0; j < 20; j++) box2(g, 21 + j * 9, 146, 5, 16, dark);
    box2(g, 20, 149, 180, 4, '#ecd0a3');
    box2(g, 20, 157, 180, 3, '#dab986');
    showKeepsake(g, 107 + Math.sin(0.66 * t) * 47, 148, 'Q09', 2.4);
  }
  if (r === 4) {
    roomFurniture(g, 3, 52, 157, t);
    roomFurniture(g, 3, 166, 157, t);
  }
  if (r === 5) {
    for (let s of [-1, 1]) {
      stroke2(g, 105 + 73 * s, 151, 105 - 64 * s, 39, dark, 9);
      stroke2(g, 105 + 73 * s, 151, 105 - 64 * s, 39, warm, 5);
      stroke2(g, 105 + 73 * s, 151, 105 + 41 * s, 125, brass, 15);
    }
    oval2(g, 105, 82, 27, 27, dark);
    oval2(g, 105, 82, 24, 24, white);
    oval2(g, 105, 82, 13, 13, '#336370');
    for (let s of [-1, 1]) {
      box2(g, 99, 77 + s * 18, 11, 11, '#cc5342');
      box2(g, 100 + s * 18, 76, 11, 11, '#cc5342');
    }
  }
  if (r === 6) {
    box2(g, 43, 24, 128, 91, dark);
    box2(g, 46, 27, 122, 85, '#1c3559');
    starLoop(g, 46, 41, 0.29, t);
    roomFurniture(g, 5, 52, 162, t);
  }
}
function secretScenery(g, r, t) {
  const R = (...a) => box2(g, ...a),
    E = (...a) => oval2(g, ...a),
    L = (...a) => stroke2(g, ...a);
  if (r === 1) {
    for (let s of [-1, 1]) {
      let x = 320 + 243 * s;
      L(x + 45 * s, 180, x - 32 * s, 0, '#482835', 94);
      L(x + 45 * s, 180, x - 32 * s, 0, '#8e4f35', 80);
      for (let j = 0; j < 6; j++) L(x + 15 * s + j * 8, 144, x - 45 * s + j * 8, 0, '#b56b38', 4);
      for (let i = 0; i < 21; i++) {
        let b = x + (64 - i * 11) * s,
          y = 8 + Math.cos(i * 13) * 19;
        E(b, y, 32, 31, '#255239');
        E(b - 1, y - 7, 30, 27, i % 3 ? '#528533' : '#7da838');
        E(b - 6, y - 16, 14, 12, '#acbd45');
      }
    }
    for (let x of [264, 381]) L(x, 0, x, 47, '#3a2221', 4);
    R(257, 45, 131, 43, '#542e31');
    R(260, 49, 125, 36, '#d7934d');
    for (let j = 0; j < 7; j++) {
      const x = 274 + j * 16;
      L(x, 58, x, 72, '#573539', 3);
      L(x, 72, x + 5, 68, '#573539', 3);
      if (j < 6) E(x + 3, 72, 5, 7, '#fff0a1');
    }
  } else if (r === 2) {
    R(0, 0, 640, 180, '#3e2e30dc');
    for (let s of [0, 1]) {
      waterWheel(g, 93 + 458 * s, 91, 76, t, 18);
      waterWheel(g, 192 + 258 * s, 26, 34, -2 * t, 9);
    }
    E(320, 82, 78, 78, '#633534');
    E(320, 82, 74, 74, '#efaa5a');
    E(320, 82, 65, 65, '#ffe5ae');
    for (let i = 0; i < 12; i++)
      E(320 + Math.sin((i * Math.PI) / 6) * 57, 82 + Math.cos((i * Math.PI) / 6) * 57, 3, 4, '#673339');
    L(320, 82, 336, 46, '#523044', 5);
    L(320, 82, 288, 69, '#753845', 4);
    E(320, 82, 6, 6, '#b27619');
  } else if (r === 3) {
    R(0, 86, 640, 86, '#473937');
    for (let i = 0; i < 35; i++) R(i * 20, 86, 10, 82, '#a9644f');
    for (let y of [101, 124]) {
      R(0, y, 640, 8, '#333134');
      R(0, y, 640, 3, '#c2cac4');
    }
    showKeepsake(g, 465, 114, 'Q09', 5.7);
    for (let x of [117, 193]) R(x, 22, 10, 121, '#562e34');
    R(61, 26, 199, 42, '#78432e');
    R(64, 29, 193, 36, '#ffe8ae');
    g.font = '800 16px Nunito, sans-serif';
    g.textAlign = 'center';
    g.fillStyle = '#542936';
    g.fillText('→ FESTBANK', 160, 52);
  } else if (r === 4) {
    R(0, 0, 640, 183, '#3b2735');
    for (let j = 0; j < 8; j++) for (let y of [83, 167]) roomFurniture(g, 3, 40 + j * 80, y, t);
    R(246, 0, 150, 149, '#682e25');
    R(251, 5, 140, 140, '#d58448');
    R(259, 13, 124, 124, '#ffecbc');
    R(269, 23, 104, 101, '#89644a');
    showKeepsake(g, 322, 92, 'SQ04', 3.3);
  } else if (r === 5) {
    for (let s of [-1, 1])
      for (let i = 0; i < 17; i++) {
        const x = 320 + s * (187 + i * 9),
          b = 44 + 23 * Math.sin(i * 4),
          u = x + 5 * Math.sin(t + i);
        L(x, 165, u, 151 - b, '#465b30', 5);
        L(u, 151 - b, u, 128 - b, '#8f4b2b', 8);
        L(x, 166, x - 13 * s, 116 - b * 0.4, '#8b9939', 5);
      }
    for (let x of [167, 454]) {
      E(x, 127, 23, 7, '#84b766');
      E(x, 121, 7, 6, '#ffd3c4');
    }
  } else if (r === 6) {
    starLoop(g, 140, -6, 0.76, t);
  }
}

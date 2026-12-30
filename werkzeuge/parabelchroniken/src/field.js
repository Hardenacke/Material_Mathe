// Freie Versuche mit anderen Ausgangswerten als in den Pflichtaufträgen.
const fieldScenes = {
  Q01: {
    title: 'Steine im Bach',
    brief:
      'Zwei Trittsteine fehlen. Triff die goldenen Kreise mit einer einzigen Kurve. Wie hängen die beiden Ufer zusammen?',
    inputs: [
      ['Faktor a', 0.25, 2, 0.25, 1],
      ['Mitte d', -2, 2, 0.5, -1],
      ['Höhe e', 0, 2, 0.5, 1],
    ],
    action: 'Steine setzen',
  },
  'Q14-B': {
    title: 'Freier Wurf',
    brief:
      'Kann der Ball von der Seite richtig aussehen und trotzdem vorbeifliegen? Wirf zuerst. Schau dann von vorn.',
    inputs: [
      ['Faktor a', -0.3, -0.08, 0.01, -0.2],
      ['Scheitellage d', 2.5, 4, 0.1, 3],
      ['Seitlich am Korb in m', -0.6, 0.6, 0.1, 0.4],
    ],
    action: 'Werfen',
  },
  'Q14-C': {
    title: 'Brücke am Nebenarm',
    brief:
      'Ein Boot mit vier Metern Breite und drei Metern Höhe soll mittig unter der Brücke durch. Halte die Ufer frei. Wechsle auch den Ursprung.',
    inputs: [
      ['Spannweite in m', 8, 20, 2, 12],
      ['Höhe in m', 2, 6, 0.5, 3],
    ],
    action: 'Boot losschicken',
    reward: 11,
  },
  'Q14-D': {
    title: 'Ein Brunnen für den Garten',
    brief:
      'Das Wasser soll bei sieben Metern im Auffangbecken landen. Der Bogen muss über das vier Meter hohe Schild bei drei Metern reichen.',
    inputs: [
      ['Faktor a', -1, -0.25, 0.25, -0.5],
      ['Lage d', 2, 5, 0.5, 3],
      ['Höhe e', 2, 9, 0.5, 5],
    ],
    action: 'Wasser an',
  },
  'Q14-E': {
    title: 'Mehr Platz für Klee',
    brief:
      'Zwanzig Meter Zaun, drei Seiten und eine Hauswand. Schaffst du eine Wiese mit mindestens 48 Quadratmetern? Findest du auch das Maximum?',
    inputs: [['Tiefe x in m', 1, 9, 0.5, 2]],
    action: 'Klee freilassen',
    reward: 12,
  },
};
fieldScenes['Q14-D'].reward = 10;
let openDemo = null;
const fieldAllowed = (k) => !!fieldScenes[k] && included(story(k)) && villageUnlocked(story(k).r);
function fieldIndex() {
  const list = Object.keys(fieldScenes).filter(fieldAllowed);
  modal(
    'Freies Experimentieren',
    'Feldversuche',
    '<p>Du kannst die Versuche wiederholen und eigene Entwürfe bauen. Die Rechnungen im Tagebuch bleiben dir überlassen.</p><div class="vGrid">' +
      list
        .map((k) =>
          feather(
            fieldScenes[k].title,
            story(k).npc + ' · ' + regions[story(k).r],
            'vModel:' + k + ':list',
            'chart',
          ),
        )
        .join('') +
      '</div>' +
      (lesson
        ? ''
        : '<p class="small">Im Flusstal warten Wurf, Brückenbau, Wasserspiele und Klees Wiese auf dich.</p>') +
      (!list.length ? '<p>Für diesen Unterrichtslink steht das Kurvenlabor zur Verfügung.</p>' : ''),
    btn('Entdecken', 'vRoads', 'lite') + btn('Kurvenlabor', 'lab', 'btn', 'chart'),
    'vRoads',
  );
}
function openField(k, from) {
  if (!fieldAllowed(k)) return;
  const data = fieldScenes[k],
    v = grown(),
    state = {
      k,
      values: [...(v.models[k] || data.inputs.map((a) => a[4]))],
      front: false,
      done: false,
      start: null,
      frame: null,
      ghost: null,
    };
  openDemo = state;
  const back =
    from === 'work' ? 'workReturn' : from === 'offer' ? 'offer:' + k : from === 'world' ? 'close' : 'vLabs';
  const side = k === 'Q14-B' || k === 'Q14-C';
  const controllers = data.inputs
    .map(
      ([n, min, max, step], i) =>
        `<label class="vRange">${n}<output id="fo${i}"></output><input aria-label="${n}" type="range" min="${min}" max="${max}" step="${step}" value="${state.values[i]}" id="fader${i}"></label>`,
    )
    .join('');
  modal(
    story(k).npc + ' · Freie Probe',
    data.title,
    `<div class="fieldFlex"><div><canvas id="modelView" role="img" aria-label="${data.title} im Modell" width="1000" height="640"></canvas><div id="fieldEq"></div><div role="status" id="fieldReply" class="vNote"></div></div><div><div class="vWelcome">${portrait(story(k).npc)}<p>${data.brief}</p></div>${controllers}<div class="vWrap">${side ? btn(k === 'Q14-B' ? 'Von vorn' : 'Ursprung wechseln', 'vFieldAct:front', 'btn') : ''}${btn('Ausgangslage', 'vFieldAct:reset', 'lite')}</div></div></div>`,
    btn(from === 'work' ? 'Zur Aufgabe' : 'Zurück', back, 'btn') +
      btn(data.action, 'vFieldAct:run', 'primary', 'play'),
    back,
    true,
  );
  data.inputs.forEach((s, j) =>
    $('fader' + j).addEventListener('input', (e) => {
      state.values[j] = +e.target.value;
      state.done = false;
      state.start = null;
      v.models[k] = state.values.slice();
      persist();
      renderField();
    }),
  );
  renderField();
}
function assessField(k, arr) {
  let [a, d, e] = arr,
    ok = false,
    msg = '',
    term = '',
    at = (x) => a * (x - d) ** 2 + e,
    unit = '\\,\\mathrm{m}';
  const expr = (a, d, e) => fmt(a) + '(x' + (d < 0 ? '+' : '-') + fmt(abs(d)) + ')^2+' + fmt(e);
  switch (k) {
    case 'Q01': {
      term = 'f(x)=' + expr(a, d, e);
      ok = eq(at(-2), 3) && eq(at(2), 3);
      msg = ok
        ? 'Beide Steine sitzen auf der richtigen Höhe. Haben sie denselben Abstand von der Mitte?'
        : !eq(at(-2), at(2))
          ? 'Ein Ufer liegt höher. Verschiebe zuerst die Mitte.'
          : 'Beide Steine liegen gleich hoch. Ändere die Krümmung oder die Höhe.';
      break;
    }
    case 'Q14-B': {
      const offset = e;
      e = 2 - a * d * d;
      const delta = at(5) - 3;
      ok = abs(delta) < 0.035 && abs(offset) < 0.12;
      term = 'h(x)=' + expr(a, d, e);
      msg =
        abs(delta) >= 0.035
          ? delta > 0
            ? 'Von der Seite liegt der Ball zu hoch.'
            : 'Von der Seite ist der Ball zu tief.'
          : ok
            ? 'Die Ballmitte erreicht im Modell die Korböffnung. Ändere nur den seitlichen Versatz.'
            : 'Von der Seite passt es. Von vorn erkennst du, warum der Ball vorbeifliegt.';
      break;
    }
    case 'Q14-C': {
      const span = a;
      e = d;
      d = 0;
      a = (-4 * e) / (span * span);
      ok = at(2) > 3;
      term =
        'h(x)=' +
        fmt(e) +
        '-\\frac{' +
        fmt(4 * e) +
        '}{' +
        fmt(span * span) +
        '}' +
        (openDemo?.front ? '(x-' + fmt(span / 2) + ')^2' : 'x^2');
      msg = ok
        ? 'Das Boot kommt hindurch. Verschiebe den Ursprung. Was bleibt gleich?'
        : 'An der äußeren Kabinenecke reicht der Platz nicht. Probiere einen höheren oder breiteren Bogen.';
      break;
    }
    case 'Q14-D': {
      const impact = d + Math.sqrt(-e / a);
      ok = abs(impact - 7) <= 0.22 && at(3) > 4;
      term = 'h(x)=' + expr(a, d, e);
      msg =
        at(3) <= 4
          ? 'Das Schild wird nass. Schau dir die Höhe an der Stelle drei an.'
          : ok
            ? 'Das Wasser landet im Becken! Probiere auch einen anderen Bogen.'
            : impact > 7
              ? 'Der Strahl fliegt über das Becken hinaus.'
              : 'Das Wasser landet vor dem Becken.';
      break;
    }
    case 'Q14-E': {
      const len = 20 - 2 * a;
      ok = a * len >= 48;
      term = 'A(x)=x(20-2x)\\qquad A(' + fmt(a) + ')=' + fmt(a * len) + unit + '^2';
      msg = ok
        ? eq(a, 5)
          ? 'Das ist die größte Fläche. Vergleiche einen Schritt davor und einen danach.'
          : 'Klee hat Platz. Kannst du die Fläche noch vergrößern?'
        : 'Beide kurzen Zaunstücke wachsen gleichzeitig. Achte auf die lange Seite.';
      break;
    }
  }
  return { ok, msg, term, at, peak: e };
}
function fieldAct(which) {
  const st = openDemo;
  if (!st || !$('modelView')) return;
  const form = fieldScenes[st.k],
    v = grown();
  if (which === 'front') {
    st.front = !st.front;
    const el = document.querySelector('[data-go="vFieldAct:front"]');
    el.textContent =
      st.k === 'Q14-B'
        ? st.front
          ? 'Von der Seite'
          : 'Von vorn'
        : st.front
          ? 'Ursprung in die Mitte'
          : 'Ursprung nach links';
  }
  if (which === 'reset') {
    st.values = form.inputs.map((t) => t[4]);
    st.ghost = null;
    st.done = false;
    st.start = null;
    st.values.forEach((x, i) => ($('fader' + i).value = x));
  }
  if (which === 'run') {
    st.done = true;
    st.start = save.still ? null : performance.now();
    const { ok } = assessField(st.k, st.values);
    if (ok) {
      if (form.reward) {
        grant('items', form.reward);
        v.gardenModels[form.reward] = st.values.slice();
      }
      sfx('ok');
    }
  }
  v.models[st.k] = st.values.slice();
  persist();
  renderField();
}
function renderField() {
  const st = openDemo,
    { k, values } = st,
    form = fieldScenes[k],
    res = assessField(k, values),
    cv = $('modelView');
  if (!cv) return;
  values.forEach((x, i) => ($('fo' + i).innerHTML = math(fmt(x))));
  $('fieldEq').innerHTML = math(res.term);
  $('fieldReply').innerHTML = st.done
    ? res.msg + (res.ok && form.reward ? '<br><b>Für deinen Garten · ' + furniture[form.reward] + '</b>' : '')
    : 'Verändere einen Regler und beobachte den Entwurf. Deine Idee kannst du gleich ausprobieren.';
  cancelAnimationFrame(st.frame);
  function redraw(t) {
    if (openDemo !== st || !cv.isConnected) return;
    const u = st.start === null ? 1 : Math.min(1, (t - st.start) / 1400);
    paintField(cv, st, res, u);
    if (u < 1) st.frame = requestAnimationFrame(redraw);
    else if (st.done) {
      st.start = null;
      st.ghost = values.slice();
    }
  }
  redraw(performance.now());
}
function paintField(cv, st, res, u) {
  const g = cv.getContext('2d'),
    k = st.k,
    [a, d, e] = st.values,
    s = st.done ? u : 0;
  g.setTransform(2, 0, 0, 2, 0, 0);
  g.fillStyle = '#182f3d';
  g.fillRect(0, 0, 500, 320);
  const line = (x, y, X, Y, c, w = 2) => stroke2(g, x, y, X, Y, c, w);
  const dot = (x, y, w, h, c) => oval2(g, x, y, w, h, c),
    box = (x, y, w, h, c) => box2(g, x, y, w, h, c);
  const txt = (v, x, y, c = '#f7edc7', fs = 14) => {
    g.fillStyle = c;
    g.textAlign = 'center';
    g.font = '800 ' + fs + 'px Nunito, sans-serif';
    g.fillText(v, x, y);
  };
  const river = '#477e8c',
    light = '#fbda85',
    green = '#74e1c0',
    cream = '#fff0c1',
    red = '#ff8863',
    f = res.at;
  const bg = g.createLinearGradient(0, 0, 0, 320);
  bg.addColorStop(0, '#1b3146');
  bg.addColorStop(0.85, '#386964');
  g.fillStyle = bg;
  g.fillRect(0, 0, 500, 320);
  for (let i = 0; i < 38; i++) dot((17 + i * 113) % 500, (i * i * 31 + 9) % 170, 1.3, 1.3, '#f8eabd88');
  if (k === 'Q14-E') {
    const length = 20 - 2 * a,
      w = length * 20,
      h = a * 20,
      x = 250 - w / 2;
    box(49, 62, 402, 205, '#81a264');
    box(54, 22, 392, 44, '#985f41');
    for (let t = 0; t < 25; t++) box(55 + 16 * t, 25, 2, 40, '#b17f54');
    txt('Hauswand', 250, 50);
    box(x, 66, w, h, '#b8d674');
    for (let i = 0; i < 22; i++)
      dot(x + 4 + ((i * 47) % (w - 8)), 69 + ((i * 51) % (h - 6)), 2, 2, '#88a758');
    for (let sign of [0, 1]) {
      box(x + w * sign - 3, 63, 6, h + 9, '#77452b');
      for (let j = 0; j < h; j += 20) box(x + w * sign - 4, 69 + j, 8, 4, light);
    }
    box(x - 3, 65 + h, w + 6, 7, '#98512d');
    for (let j = 0; j <= w; j += 20) box(x + j - 3, 62 + h, 6, 12, light);
    const scale = Math.min(1.3, h / 24, w / 24);
    showKeepsake(
      g,
      x + w * (0.23 + 0.55 * s),
      68 + h * 0.74 - abs(Math.sin(s * 3 * Math.PI)) * Math.min(10, h * 0.12),
      'Q14-E',
      scale,
    );
    txt(String(length).replace('.', ',') + ' m', 250, 90 + h);
    txt(String(a).replace('.', ',') + ' m', x + w + 30, 71 + h / 2);
    txt('Die Hauswand ersetzt die vierte Seite.', 250, 302);
    return;
  }
  if (k === 'Q14-B' && st.front) {
    box(135, 45, 230, 110, '#f4fcfe30');
    box(183, 139, 134, 6, red);
    box(186, 142, 128, 40, '#faf1e03a');
    for (let j = 0; j < 10; j++) line(186 + 13 * j, 142, 201 + 10 * j, 182, '#feebab99');
    line(250, 30, 250, 275, '#c7e2c150');
    txt('Blick von vorn · am Korb', 250, 24);
    txt('Versatz in m', 248, 302);
    for (let i = -2; i <= 2; i++) {
      let x = 250 + i * 90;
      txt((i * 0.3).toFixed(1).replace('.', ','), x, 282);
    }
    const bx = 250 + e * 300 * (st.done ? u : 1),
      by = 139 + (3 - f(5 * (st.done ? u : 1))) * 28;
    dot(bx, by, 31, 31, '#412234');
    dot(bx, by, 29, 29, '#eb7033');
    line(bx - 25, by, bx + 25, by, '#763b2a');
    line(bx, by - 26, bx, by + 26, '#763b2a');
    return;
  }
  const span = k === 'Q14-C' ? a : 0,
    limits = { Q01: [-4, 4, 9], 'Q14-B': [-0.5, 6.6, 7.3], 'Q14-C': [-11, 11, 8], 'Q14-D': [-0.6, 12, 11] }[
      k
    ];
  const [xmin, xmax, top] = limits,
    X = (x) => 39 + (437 * (x - xmin)) / (xmax - xmin),
    Y = (y) => 272 - (242 * y) / top;
  box(0, 272, 500, 48, river);
  const offset = span && st.front ? span / 2 : 0;
  for (let j = Math.ceil(xmin); j <= xmax; j++) {
    const pos = X(j);
    line(pos, 28, pos, 272, '#b4d7de25', 1);
    if ((j + offset) % (span ? 2 : 1) === 0) txt(j + offset, pos, 292, cream, 12);
  }
  for (let j = 0; j <= top; j++) {
    line(39, Y(j), 476, Y(j), '#b4d7de29', 1);
    txt(j, 23, Y(j) + 4, cream, 12);
  }
  line(X(-offset), 24, X(-offset), 272, cream, 1.3);
  line(30, 272, 487, 272, cream, 1.3);
  txt('x', 488, 290);
  txt(k === 'Q01' ? 'Höhe' : 'Höhe in m', 93, 18, cream, 13);
  function routeCurve(fn, lo, hi, color, width, dots = false) {
    g.save();
    g.beginPath();
    g.rect(36, 20, 443, 253);
    g.clip();
    g.beginPath();
    if (dots) g.setLineDash([6, 6]);
    for (let j = 0; j <= 180; j++) {
      let x = lo + ((hi - lo) * j) / 180;
      g.lineTo(X(x), Y(fn(x)));
    }
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
    g.restore();
  }
  const start = k === 'Q14-D' ? Math.max(0, d - Math.sqrt(-e / a)) : span ? -span / 2 : k === 'Q01' ? -4 : 0;
  const stop = k === 'Q14-D' ? d + Math.sqrt(-e / a) : span ? span / 2 : k === 'Q01' ? 4 : 5;
  if (!span && st.ghost && st.ghost.some((v, i) => v !== st.values[i]))
    routeCurve(assessField(k, st.ghost).at, start, stop, '#faecbe77', 2, true);
  if (k === 'Q01') {
    routeCurve(f, -4, 4, green, 3);
    for (let j of [-2, 2]) {
      let x = X(j),
        y = Y(3);
      g.beginPath();
      g.arc(x, y, 13, 0, Math.PI * 2);
      g.strokeStyle = light;
      g.lineWidth = 3;
      g.stroke();
      if (f(j) <= top) {
        dot(x, Y(f(j)) - 6 * (1 - u), 10, 6, '#efbb7f');
        dot(x, Y(f(j)) - 8 * (1 - u) - 2, 8, 4, cream);
      } else txt('↑', x, 25, light, 23);
    }
  } else if (span) {
    const w = X(2) - X(-2),
      h = Y(0) - Y(3);
    routeCurve(f, start, stop, '#6c4232', 18);
    routeCurve(f, start, stop, '#e1a465', 11);
    routeCurve(f, start, stop, cream, 2);
    const scale = st.done ? 0.52 + 0.48 * u : 1;
    g.save();
    g.translate(X(0), 272);
    g.scale(scale, scale);
    box(-w / 2, -h, w, h, '#fff2be55');
    box(-w / 2, -h, w, 5, res.ok ? green : red);
    box(-w / 2, -h, 5, h, light);
    box(w / 2 - 5, -h, 5, h, light);
    box(-w / 2 + 9, -h + 15, w - 18, 24, river);
    box(-w / 2 - 6, -21, w + 12, 21, '#c07542');
    g.restore();
    txt(st.front ? 'Ursprung links' : 'Ursprung mittig', 250, 313);
  } else if (k === 'Q14-B') {
    box(X(5.36), Y(3.55), 6, 272 - Y(3.55), '#998269');
    box(X(5.28), Y(4), 5, Y(2.85) - Y(4), '#ffc994');
    const w = X(5.23) - X(5);
    line(X(5) - w, Y(3), X(5) + w, Y(3), red, 5);
    for (let n = -2; n < 3; n++) line(X(5) + (w * n) / 2, Y(3), X(5) + w * n * 0.36, Y(2.53), '#fbedd5', 1);
    routeCurve(f, 0, 5, green, 2, true);
    const x = 5 * s,
      y = f(x);
    blit(g, 'Jori', X(0), 272, 70);
    dot(X(x), Y(y), 8, 8, '#f4913d');
    line(X(x) - 7, Y(y), X(x) + 7, Y(y), '#79332a');
    txt('Seitenansicht · Korb bei (5 | 3)', 250, 313);
  } else {
    box(X(3) - 5, Y(4), 10, 272 - Y(4), '#a95938');
    box(X(3) - 19, Y(4), 38, 15, light);
    box(X(7) - 13, 263, 26, 14, '#dc9e53');
    box(X(7) - 9, 263, 18, 10, river);
    routeCurve(f, start, stop, '#c4f6ff90', 2, true);
    routeCurve(f, start, start + (stop - start) * s, '#8de6ed', 6);
    let x = start + (stop - start) * s;
    dot(X(x), Y(f(x)), 5, 5, '#eeffd6');
    txt('Auffangbecken bei x = 7 m', 250, 312);
  }
}

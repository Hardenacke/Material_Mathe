// Exakte Daten, unabhängig von der Auflösung der Spielwelt.
const inks = ['#126456', '#ac451b', '#5342b1', '#97265c', '#1762a1'];
function plotFrame(p) {
  return (
    '<div><div class="graph ' +
    (p.xs ? 'edit' : '') +
    '" id="plot" role="img" aria-label="Koordinatensystem"><canvas></canvas></div><div class="legend"></div>' +
    (p.xs
      ? '<p class="small">Tippe die Gitterpunkte an oder trage die Höhen in die Felder ein. Du kannst jedes Kreuz versetzen.</p>'
      : '') +
    '</div>'
  );
}
function getRange(p) {
  if (p.range) return p.range;
  let ds = p.curves.map(([a, b]) => -b / (2 * a));
  let es = p.curves.map((v, i) => val(v, ds[i]));
  let zoom = Math.max(2, ...p.curves.map(([a], i) => Math.min(5, Math.sqrt((4 + abs(es[i])) / abs(a)))));
  let l = Math.min(-1, ...ds.map((x) => Math.floor(x - zoom))),
    r = Math.max(1, ...ds.map((x) => Math.ceil(x + zoom)));
  let b = Math.min(-1, ...es.map((x) => Math.floor(x - 3))),
    t = Math.max(1, ...es.map((x) => Math.ceil(x + 3)));
  if (p.points?.length) {
    for (let [x, y] of p.points) {
      l = Math.min(l, x - 1);
      r = Math.max(r, x + 1);
      b = Math.min(b, y - 1);
      t = Math.max(t, y + 1);
    }
  }
  if (p.curves.some((v) => v[0] > 0)) t += 3;
  if (p.curves.some((v) => v[0] < 0)) b -= 3;
  return [l, r, b, t];
}
let watching;
function mountPlot(p) {
  const wrap = $('plot');
  if (!wrap || !p) return;
  const cv = wrap.querySelector('canvas'),
    [l, r, b, t] = getRange(p);
  wrap.style.height = 'clamp(245px,44vh,425px)';
  if (p.xs && t - b >= 18) wrap.style.height = 'min(440px,65vh)';
  if (p.curves.length > 1)
    wrap.nextElementSibling.innerHTML = p.curves
      .map(
        (_, i) =>
          '<span style="color:' +
          inks[i % inks.length] +
          '">' +
          (p.focus === i ? '◆ ' : '') +
          (p.labels?.[i] || 'ABCDE'[i]) +
          ' ' +
          ['━━', '┅┅', '···', '┅·', '╍╍'][i % 5] +
          '</span>',
      )
      .join('');
  let px, py;
  const paint = () => {
    const w = wrap.clientWidth,
      h = wrap.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(3, window.devicePixelRatio || 1);
    cv.width = w * ratio;
    cv.height = h * ratio;
    const g = cv.getContext('2d');
    g.scale(ratio, ratio);
    for (let el of wrap.querySelectorAll('.tick')) el.remove();
    let dx = (w - 55) / (r - l),
      dy = (h - 44) / (t - b);
    px = (x) => 35 + (x - l) * dx;
    py = (y) => h - 24 - (y - b) * dy;
    const line = (x, y, X, Y, col, width = 1) => {
      g.beginPath();
      g.strokeStyle = col;
      g.lineWidth = width;
      g.moveTo(x, y);
      g.lineTo(X, Y);
      g.stroke();
    };
    const label = (n, x, y) => {
      let el = document.createElement('span');
      el.className = 'tick';
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.innerHTML = math(String(n));
      wrap.append(el);
    };
    let sx = Math.max(1, Math.ceil(25 / dx)),
      sy = Math.max(1, Math.ceil(20 / dy));
    for (let x = Math.ceil(l / sx) * sx; x <= r; x += sx) {
      line(px(x), py(b), px(x), py(t), '#e1dac6');
      label(x, px(x), h - 12);
    }
    for (let y = Math.ceil(b / sy) * sy; y <= t; y += sy) {
      line(px(l), py(y), px(r), py(y), '#e1dac6');
      label(y, 17, py(y));
    }
    if (l <= 0 && r >= 0) {
      line(px(0), py(b), px(0), 12, '#575547', 1.45);
      label('y', px(0), 9);
    }
    if (b <= 0 && t >= 0) {
      line(px(l), py(0), w - 10, py(0), '#575547', 1.45);
      label('x', w - 9, py(0));
    }
    g.save();
    g.beginPath();
    g.rect(px(l) - 1, py(t) - 1, w - 53, h - 42);
    g.clip();
    p.curves.forEach((v, i) => {
      g.beginPath();
      g.lineWidth = p.focus === i ? 3.5 : 2.4;
      g.globalAlpha = p.focus == null || p.focus === i ? 1 : 0.21;
      g.strokeStyle = inks[i % inks.length];
      g.setLineDash([[], [6, 4], [2, 4], [8, 3, 2, 3], [12, 4]][i % 5] || []);
      for (let z = 0; z <= w * 2; z++) {
        let x = l + ((r - l) * z) / (w * 2);
        let y = val(v, x);
        g.lineTo(px(x), py(y));
      }
      g.stroke();
    });
    g.restore();
    if (p.box) {
      let [x, a, k] = p.box;
      g.fillStyle = '#be792b38';
      g.strokeStyle = '#945d1d';
      g.lineWidth = 2;
      g.fillRect(px(x - a / 2), py(k), dx * a, k * dy);
      g.strokeRect(px(x - a / 2), py(k), dx * a, k * dy);
    }
    let points = p.points || [];
    if (p.xs) points = p.xs.map((x, i) => [x, readNum($('f' + i)?.value)]);
    for (let [x, y] of points) {
      if (!Number.isFinite(y) || y < b || y > t) continue;
      let X = px(x),
        Y = py(y);
      line(X - 5, Y - 5, X + 5, Y + 5, '#ac3d25', 3);
      line(X + 5, Y - 5, X - 5, Y + 5, '#ac3d25', 3);
    }
    wrap.setAttribute(
      'aria-label',
      'Graph von x ' +
        l +
        ' bis ' +
        r +
        ', Höhe ' +
        b +
        ' bis ' +
        t +
        '. ' +
        points
          .filter((v) => Number.isFinite(v[1]))
          .map((v) => v.join(' zu '))
          .join(', '),
    );
  };
  if (p.xs)
    wrap.onclick = (e) => {
      let u = wrap.getBoundingClientRect(),
        rx = e.clientX - u.left - 1,
        ry = e.clientY - u.top - 1;
      const i = p.xs.reduce((best, x, j) => (abs(px(x) - rx) < abs(px(p.xs[best]) - rx) ? j : best), 0);
      const m = p.xs.length === 5 && l === -5 ? 4 : 1;
      let y = Math.round((b + (py(b) - ry) / (py(b) - py(b + 1))) * m) / m;
      let inp = $('f' + i);
      if (inp.disabled) return;
      inp.value = String(Math.max(b, Math.min(t, y))).replace('.', ',');
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    };
  wrap.refresh = paint;
  watching = new ResizeObserver(paint);
  watching.observe(wrap);
  paint();
}

// Andenken folgen dem jeweiligen Auftrag, auch wenn sich die Reihenfolge der Aufgaben ändert.
const keepsakeArt = {
  Q01: 'path',
  Q02: 'water',
  Q03: 'clock',
  Q04: 'compass',
  Q05: 'arch',
  Q06: 'postcard',
  Q07: 'light',
  Q08: 'basket',
  Q09: 'wagon',
  Q10: 'book',
  Q11: 'prism',
  Q12: 'postcard',
  Q13: 'row',
  'Q14-A': 'wagon',
  'Q14-B': 'hoop',
  'Q14-C': 'bridge',
  'Q14-D': 'fountain',
  'Q14-E': 'rabbit',
  'Q15-A': 'plot',
  'Q15-B': 'book',
  'Q15-C': 'plot',
  'Q15-D': 'frame',
  SQ01: 'flower',
  SQ02: 'clay',
  SQ03: 'fern',
  SQ04: 'lamp',
  SQ05: 'shadow',
  SQ06: 'row',
  SQ07: 'compass',
  SQ08: 'book',
  SQ09: 'window',
  SQ10: 'book',
  SQ11: 'tiles',
  SQ12: 'fan',
  SQ13: 'garden',
  SQ14: 'boat',
  SQ15: 'fountain',
  SQ16: 'constellation',
  SQ17: 'projector',
  SQ18: 'constellation',
};
function showKeepsake(g, x, y, id, s) {
  const kind = keepsakeArt[id],
    reuse = { water: 1, clock: 2, arch: 3, book: 4, lamp: 5, wagon: 7 };
  if (reuse[kind] != null) return gift(g, x, y, reuse[kind], s);
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  const r = (x, y, w, h, c) => box2(g, x, y, w, h, c),
    o = (x, y, w, h, c) => oval2(g, x, y, w, h, c),
    l = (x, y, a, b, c, w = 2) => stroke2(g, x, y, a, b, c, w);
  const frame = (c) => {
    r(-12, -19, 24, 20, wood);
    r(-11, -18, 22, 18, edge);
    r(-9, -16, 18, 14, c);
  };
  const sprout = (x, y) => {
    l(x, y, x, y - 9, leaf);
    o(x - 3, y - 6, 3, 2, bud);
    o(x + 3, y - 4, 3, 2, leaf);
  };
  switch (kind) {
    case 'path':
      for (let i = -2; i <= 2; i++) {
        let x = i * 5,
          y = -2 - 3 * i * i;
        r(x - 2, y - 2, 5, 5, wood);
        r(x - 2, y - 2, 5, 2, edge);
      }
      break;
    case 'bridge':
      gift(g, 0, 0, 3, 1);
      r(-13, -18, 26, 3, oak);
      r(-13, -2, 26, 2, skyBlue);
      break;
    case 'compass':
      o(0, -10, 11, 11, wood);
      o(0, -10, 9, 9, edge);
      o(0, -10, 7, 7, id === 'Q04' ? skyBlue : '#c8b4ef');
      l(-5, -5, 5, -15, coral, 3);
      o(0, -10, 2, 2, ink);
      break;
    case 'light':
      gift(g, 0, -1, 6, 1);
      r(-9, -3, 18, 4, wood);
      r(-2, -18, 2, 9, ivory);
      r(-5, -15, 8, 2, ivory);
      break;
    case 'row':
      for (let j = -1; j < 2; j++) gift(g, j * 9, 0, 5, j ? 0.48 : 0.68);
      break;
    case 'basket':
    case 'hoop':
      r(-11, -10, 22, 10, wood);
      for (let i = -8; i <= 8; i += 4) r(i, -9, 2, 8, edge);
      if (kind === 'hoop') {
        r(9, -22, 3, 22, ink);
        r(0, -22, 13, 5, ivory);
        o(0, -11, 11, 3, coral);
        o(0, -11, 9, 2, ink);
      } else {
        l(-11, -11, 0, -21, ink);
        l(0, -21, 11, -11, ink);
        o(0, -20, 3, 3, edge);
      }
      break;
    case 'prism':
      for (let i = 0; i < 19; i++) {
        const w = 1 + i * 0.56;
        r(-w, i - 19, 2 * w, 1.5, violet);
        r(-w + 1, i - 19, w, 1.5, skyBlue);
      }
      break;
    case 'clay':
      o(0, -6, 10, 7, wood);
      o(0, -8, 11, 6, oak);
      o(0, -11, 12, 4, edge);
      o(0, -11, 9, 3, wood);
      break;
    case 'fountain':
      gift(g, 0, 0, 1, 0.95);
      for (let k of [-1, 1])
        for (let n = 0; n < 11; n++) o(k * n, -10 - n * (10 - n) * 0.37, 1.2, 1.5, skyBlue);
      break;
    case 'rabbit':
      o(1, -6, 10, 7, ink);
      o(1, -6, 9, 6, ivory);
      o(6, -11, 6, 5, ivory);
      o(2, -16, 2, 7, ivory);
      o(7, -16, 2, 6, '#efb89b');
      o(8, -11, 1.5, 1.5, ink);
      o(-9, -6, 3, 3, ivory);
      break;
    case 'fern':
    case 'flower':
      sprout(0, 0);
      if (kind === 'flower') {
        for (let i = 0; i < 5; i++)
          o(Math.sin(i * 1.257) * 5, -13 + Math.cos(i * 1.257) * 5, 3.8, 3.8, coral);
        o(0, -13, 3, 3, edge);
      } else for (let j = 1; j <= 4; j++) sprout(j * 1.45, -j * 3);
      break;
    case 'garden':
      for (let j of [-7, 0, 7]) sprout(j, -6);
      r(-12, -7, 24, 7, wood);
      r(-13, -8, 26, 2, edge);
      break;
    case 'boat':
      r(-10, -5, 20, 5, wood);
      r(-13, -7, 26, 3, oak);
      l(0, -7, 0, -22, ink);
      for (let i = 0; i < 11; i++) r(1, i - 20, i + 1, 1.5, ivory);
      break;
    case 'fan':
      for (let j of [-1, 0, 1]) {
        g.save();
        g.rotate(j * 0.45);
        r(-4, -21, 8, 21, [teal, edge, coral][1 + j]);
        g.restore();
      }
      o(0, -2, 2, 2, ink);
      break;
    case 'projector':
      for (let j of [-1, 1]) {
        r(j * 6 - 5, -10, 10, 10, teal);
        o(j * 6, -10, 5, 5, ink);
        o(j * 6, -10, 3, 3, skyBlue);
        o(j * 6, -20, 2, 2, ivory);
      }
      break;
    case 'postcard':
      frame(skyBlue);
      o(-4, -12, 3, 3, ivory);
      r(-9, -6, 18, 4, leaf);
      if (id === 'Q06') r(1, -14, 4, 10, wood);
      else l(-6, -3, 7, -10, teal, 3);
      break;
    case 'frame':
      frame(ivory);
      break;
    case 'plot':
      frame(ivory);
      for (let i = -7; i <= 7; i++) r(i, -5 - i * i * 0.21, 2, 2, teal);
      break;
    case 'tiles':
    case 'window':
      frame(teal);
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 2; j++)
          r(-8 + i * 6, -15 + 7 * j, 5, 6, kind === 'tiles' ? [skyBlue, edge, coral][(i + j) % 3] : skyBlue);
      break;
    case 'shadow':
      frame(ivory);
      o(0, -8, 6, 4, ink);
      o(4, -11, 3, 3, ink);
      l(-5, -9, -8, -12, ink);
      break;
    case 'constellation':
      frame('#203857');
      l(-6, -6, -2, -12, skyBlue, 1);
      l(-2, -12, 6, -8, skyBlue, 1);
      for (let [x, y] of [
        [-6, -6],
        [-2, -12],
        [6, -8],
      ])
        o(x, y, 1.7, 1.7, ivory);
      break;
  }
  g.restore();
}
const benchLocation = () => (fest() ? [525, 302] : [515, 395]);
function festivalBench(t) {
  const [x, y] = benchLocation();
  localDraw(x, y, 1, () => {
    orb(0, 1, 55, 7, '#321d2d55');
    for (let i of [-39, 29]) rim(i, -26, 9, 26, wood);
    rim(-48, -34, 96, 10, oak);
    sq(-46, -33, 92, 3, edge);
    if (fest()) {
      rim(-28, -23, 54, 23, ivory);
      sq(-27, -22, 7, 22, coral);
      sq(19, -22, 7, 22, coral);
      sparkle(0, -12, oak, 7);
    }
    for (let k of [-1, 1]) {
      orb(k * 8, -29, 9, 7, ink);
      orb(k * 8, -29, 8, 6, coral);
      orb(k * 8, -29, 4, 3, wood);
    }
    dot(0, -29, 4, edge);
    // Die Schnecke und der Spatz bleiben bei reduzierter Bewegung ruhig.
    sq(-28, -3, 19, 4, ivory);
    dot(-22, -7, 6, oak);
    dot(-22, -7, 2, edge);
    sq(-12, -8, 3, 7, ivory);
    sq(-12, -9, 3, 2, ink);
    const hop = save.still ? 0 : Math.max(0, Math.sin(t * 4.2)) * 6;
    localDraw(29, -35 - hop, -1, () => {
      sq(-5, -5, 3, 5, ink);
      sq(3, -5, 3, 5, ink);
      orb(0, -10, 11, 8, ink);
      orb(1, -10, 10, 7, '#eeab61');
      sq(-15, -12, 10, 4, wood);
      orb(-4, -11, 7, 4, wood);
      dot(6, -17, 6, '#ebbc82');
      sq(8, -19, 2, 2, ink);
      sq(12, -17, 5, 3, edge);
    });
  });
}

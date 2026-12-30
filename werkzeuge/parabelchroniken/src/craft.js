// Pixelwerkzeuge. Koordinaten beziehen sich auf die Fußlinie der Figur.
const ink = '#412830',
  wood = '#995137',
  oak = '#d48245',
  edge = '#ffc973',
  ivory = '#fff1bd',
  teal = '#227b80',
  skyBlue = '#82e4df',
  leaf = '#538a42',
  bud = '#badd62',
  coral = '#e3593c',
  violet = '#7452a1';
const sq = (x, y, w, h, c) => box2(pen, Math.round(x), Math.round(y), Math.round(w), Math.round(h), c);
const orb = (x, y, w, h, c) => oval2(pen, Math.round(x), Math.round(y), w, h, c);
const rod = (x, y, u, v, c, w = 2) =>
  stroke2(pen, Math.round(x), Math.round(y), Math.round(u), Math.round(v), c, w);
function rim(x, y, w, h, c) {
  sq(x - 1, y - 1, w + 2, h + 2, ink);
  sq(x, y, w, h, c);
}
function dot(x, y, w, c) {
  orb(x, y, w + 1, w + 1, ink);
  orb(x, y, w, w, c);
}
function sparkle(x, y, c, size = 4) {
  sq(x - 1, y - size, 2, size * 2, c);
  sq(x - size, y - 1, size * 2, 2, c);
  sq(x - 1, y - 1, 2, 2, '#fffada');
}
function localDraw(x, y, side, callback, angle = 0, zoom = 1) {
  pen.save();
  pen.translate(Math.round(x), Math.round(y));
  pen.scale(side * zoom, zoom);
  if (angle) pen.rotate(angle);
  callback();
  pen.restore();
}
function glimmer(x, y, r, colour) {
  const glow = pen.createRadialGradient(x, y, 1, x, y, r);
  glow.addColorStop(0, colour);
  glow.addColorStop(1, '#fff2a000');
  orb(x, y, r, r, glow);
}
function cog(x, y, r, t) {
  localDraw(
    x,
    y,
    1,
    () => {
      for (let j = 0; j < 4; j++) {
        rim(-2, -r - 3, 4, 2 * r + 6, edge);
        pen.rotate(Math.PI / 4);
      }
      dot(0, 0, r, oak);
      dot(0, 0, r * 0.58, ivory);
      dot(0, 0, 1.3, teal);
    },
    t,
  );
}
function jar(x, y, color, h = 11) {
  orb(x, y, 9, 3, ink);
  orb(x, y - h * 0.52, 9, h * 0.61, ink);
  orb(x, y - h * 0.52, 7, h * 0.52, color);
  rim(x - 6, y - h - 2, 12, 4, color);
  sq(x - 4, y - h - 2, 8, 2, ink);
  sq(x - 5, y - h + 3, 3, 3, edge);
  sq(x - 6, y - 4, 12, 2, ivory);
}
function plant(x, y, h, color, offset = 0) {
  rod(x, y, x + offset, y - h, '#385235', 3);
  orb(x - 3, y - h * 0.55, 4, 2, leaf);
  orb(x + 3, y - h * 0.35, 4, 2, bud);
  for (let i = 0; i < 4; i++)
    orb(x + offset + Math.cos(i * 1.57) * 3, y - h + Math.sin(i * 1.57) * 3, 2.4, 2.4, color);
  orb(x + offset, y - h, 2, 2, edge);
}
function paperBoat(x, y) {
  localDraw(x, y, 1, () => {
    rim(-10, -5, 20, 4, oak);
    rim(-7, -1, 14, 2, wood);
    rod(0, -5, 0, -20, ink);
    for (let j = 0; j < 5; j++) sq(1, -19 + j * 3, 2 + j * 2, 3, j === 2 ? coral : ivory);
    sq(-6, -19, 6, 3, coral);
  });
}
function tool(kind, x, y, t, side = 1, angle = 0, scale = 1) {
  localDraw(
    x,
    y,
    side,
    () => {
      const f = Math.sin(4 * t);
      switch (kind) {
        case 'lantern':
          glimmer(0, 1, 18, '#ffec86c0');
          rim(-5, -6, 10, 13, coral);
          sq(-3, -5, 6, 10, edge);
          sq(-1, -3, 3, 7, ivory);
          rim(-6, -8, 12, 3, wood);
          rim(-5, 6, 10, 2, wood);
          rod(0, 8, 0, 13, coral, 3);
          break;
        case 'book':
        case 'scroll':
          rim(-9, -5, 18, 11, kind === 'book' ? teal : oak);
          sq(-8, -5, 16, 8, ivory);
          for (let i = 0; i < 3; i++) sq(-5, -3 + 2 * i, 9 - (i % 2) * 3, 1, wood);
          if (kind === 'scroll') {
            rim(-10, -7, 3, 14, edge);
            rim(7, -7, 3, 14, edge);
          } else sq(0, -5, 1, 10, wood);
          break;
        case 'can':
          dot(-6, -1, 5, skyBlue);
          dot(-6, -1, 3, teal);
          rod(2, 2, 15, -5, ink, 5);
          rod(2, 2, 15, -5, skyBlue, 3);
          rim(-5, -5, 13, 12, teal);
          sq(-4, -4, 11, 3, skyBlue);
          rim(13, -6, 4, 6, skyBlue);
          sq(-3, 0, 3, 5, skyBlue);
          break;
        case 'ruler':
          rim(-6, -2, 23, 5, edge);
          for (let i = 0; i < 6; i++) sq(-4 + 4 * i, -2, 1, i % 2 ? 2 : 3, ink);
          break;
        case 'flower':
          plant(0, 6, 14, '#ff8b89');
          break;
        case 'pot':
          jar(2, 5, oak);
          break;
        case 'gear':
          cog(0, 0, 6, t);
          break;
        case 'lens':
        case 'mirror':
          rod(-4, 5, -11, 11, ink, 5);
          rod(-4, 5, -11, 11, edge, 2);
          dot(0, 0, 7, edge);
          dot(0, 0, 5, skyBlue);
          sq(-3, -3, 4, 2, ivory);
          break;
        case 'spanner':
          rod(0, 3, 7, -9, ink, 6);
          rod(0, 3, 7, -9, '#b3c1c8', 3);
          dot(7, -9, 4, '#cbdade');
          sq(7, -14, 5, 5, ink);
          break;
        case 'flag':
          rod(0, 7, 0, -18, ink, 3);
          sq(1, -17, 9, 8, coral);
          sq(10, -16 + f, 6, 6, edge);
          sq(1, -17, 10, 2, edge);
          break;
        case 'star':
          sparkle(0, 0, edge, 8);
          sparkle(6, -6, ivory, 3);
          break;
        case 'hammer':
          rod(-2, 3, 5, -12, ink, 5);
          rod(-2, 3, 5, -12, oak, 3);
          rim(-2, -15, 15, 7, '#6a7683');
          sq(0, -15, 13, 2, '#e1e2db');
          break;
        case 'brush':
        case 'quill':
          rod(-3, 4, 8, -11, ink, 3);
          rod(-3, 3, 8, -10, oak, 1);
          if (kind === 'quill') {
            for (let i = 0; i < 5; i++) sq(2 + i, -7 - i * 2, 6 - i, 3, i % 2 ? ivory : edge);
          } else {
            rim(5, -16, 7, 7, ivory);
            sq(6, -16, 6, 3, teal);
          }
          break;
        case 'gem':
          for (let i = -8; i < 9; i++) {
            let w = 7 - abs(i) * 0.67;
            sq(-w, i, w * 2, 2, violet);
            sq(-w + 1, i, w, 1, '#cab0eb');
          }
          sparkle(2, -3, ivory, 3);
          break;
        case 'ball':
          dot(0, 0, 7, '#e67134');
          rod(-6, 0, 6, 0, ink, 1.4);
          rod(0, -7, 0, 7, ink, 1.4);
          sq(-4, -4, 2, 2, edge);
          break;
        case 'carrot':
          for (let j = 0; j < 5; j++) sq(-3 + j, -3 + j * 2, 8 - j, 2, j % 2 ? coral : oak);
          sq(-4, -8, 3, 5, leaf);
          sq(0, -10, 4, 7, bud);
          break;
        case 'boat':
          paperBoat(1, 6);
          break;
      }
    },
    angle,
    scale,
  );
}
function trestle(w = 36) {
  for (let j of [-1, 1]) {
    rim(j * (w / 2 - 5) - 2, -10, 5, 11, wood);
    sq(j * (w / 2 - 5) - 1, -8, 2, 6, oak);
  }
  rim(-w / 2, -13, w, 6, wood);
  sq(-w / 2, -13, w, 3, edge);
  sq(-w / 2 + 2, -10, w - 4, 1, oak);
}
function rabbit(x, y, t) {
  const leap = Math.max(0, Math.sin(t * 5));
  orb(x, y, 10, 3, '#49302e55');
  localDraw(x, y - leap * 5, 1, () => {
    orb(7, -6, 4, 4, ivory);
    orb(0, -6, 9, 6, ink);
    orb(0, -6, 8, 5, ivory);
    for (let j = 0; j < 2; j++) {
      rim(-9 + j * 5, -21 + j * 2 + leap, 4, 10, ivory);
      sq(-8 + j * 5, -20 + j * 2 + leap, 2, 6, '#ef9796');
    }
    dot(-6, -10, 6, ivory);
    sq(-10, -12, 2, 3, ink);
    sq(-13, -9, 3, 2, '#fb8583');
    sq(-7, -3, 5, 3, ivory);
  });
}
function smallCart(x, y, full, t) {
  localDraw(x, y, 1, () => {
    rim(-13, -14, 26, 10, oak);
    sq(-14, -14, 28, 2, edge);
    for (let j of [-8, 8]) {
      dot(j, -3, 4, '#575468');
      rod(j - 3 * Math.cos(t), -3 - 3 * Math.sin(t), j + 3 * Math.cos(t), -3 + 3 * Math.sin(t), edge, 1);
    }
    if (full) {
      rim(-9, -23, 18, 10, wood);
      sq(-8, -23, 16, 2, edge);
      sq(-2, -22, 4, 8, coral);
    }
  });
}
// Der Arbeitstisch bleibt stehen, auch wenn seine Besitzerin gerade unterwegs ist.
function drawBench(a) {
  const k = a.job[0],
    active = a.atDesk,
    finished = a.completed;
  const time = active ? a.time : 0,
    beat = Math.sin(time * 4),
    u = active ? a.fraction : finished ? 1 : 0;
  const x = a.ax + a.side * 33,
    y = a.ay + 4;
  localDraw(x, y, a.side, () => {
    orb(0, 0, 21, 5, '#3524234b');
    switch (k) {
      case 'lamp':
      case 'paper':
        rim(6, -41, 4, 41, wood);
        rim(-9, -42, 21, 4, oak);
        rod(-2, -38, -2, -30, ink, 2);
        tool('lantern', -2, -23, time, 1, beat * 0.075, 1.36);
        if (finished || active) glimmer(-2, -23, 28 + beat * 2, '#ffc45788');
        break;
      case 'map':
      case 'herb':
      case 'book':
      case 'bind':
      case 'stars':
      case 'tablet':
      case 'tiles': {
        trestle(39);
        rim(-16, -28, 32, 16, k === 'stars' ? '#324577' : k === 'tablet' ? '#617575' : ivory);
        if (k === 'map') {
          for (let j = -12; j <= 12; j += 6) sq(j, -27, 1, 14, '#eac890');
          for (let j = 0; j < 3; j++) sq(-14, -26 + j * 5, 29, 1, '#eac890');
          for (let j = 0; j <= 12 * (finished ? 1 : u); j++)
            sq(-13 + j * 2, -25 + Math.sin(j * 0.47) * 4 + j * 0.65, 3, 2, teal);
          dot(-12, -25, 2, coral);
          if (finished) {
            dot(12, -20, 2, coral);
            for (let z = -3; z <= 3; z++) sq(z * 4, -16 - z * z, 2, 2, wood);
          }
        } else if (k === 'tiles') {
          for (let j = 0; j < 15; j++)
            sq(
              -14 + 6 * (j % 5),
              -26 + Math.floor(j / 5) * 5,
              5,
              4,
              j <= 15 * u ? [coral, teal, edge, violet][j % 4] : '#dfbb89',
            );
        } else if (k === 'stars') {
          for (let j = 0; j < 5; j++) {
            let v = -21 + Math.sin(j * 2) * 4;
            if (j && u >= j / 6)
              rod(-18 + 6 * j, -21 + Math.sin((j - 1) * 2) * 4, -12 + j * 6, v, skyBlue, 1);
            sparkle(-12 + j * 6, v, edge, 2);
          }
        } else if (k === 'herb') {
          plant(-6, -14, 10, '#ee777d', beat);
          plant(7, -15, 8, edge);
        } else if (k === 'tablet') {
          for (let j = 0; j < 3; j++) sq(-13, -25 + j * 5, 13 + j * 4, 2, ivory);
          sq(-14 + u * 28, -27, Math.max(0, 28 - u * 28), 15, '#af8059');
        } else {
          for (let j = -1; j < 2; j += 2)
            for (let i = 0; i < 4; i++) sq(j * 8 - 5, -26 + i * 3, 10, 1, wood);
          sq(0, -28, 1, 16, oak);
          if (k === 'book') {
            let v = 12 * Math.sin(6 * Math.PI * u);
            rim(Math.min(0, v), -29, Math.abs(v) + 1, 14, '#ffedac');
          } else for (let j = 0; j < 7 * u; j++) sq(-3, -27 + j * 2, 7, 1, coral);
        }
        break;
      }
      case 'garden': {
        rim(-18, -12, 36, 13, wood);
        sq(-18, -12, 36, 3, edge);
        sq(-16, -6, 32, 2, oak);
        for (let j = -1; j <= 1; j++)
          plant(
            j * 12,
            -12,
            10 + 4 * (j === 0) + 4 * (finished || u > 0.65),
            [ivory, coral, '#f49acd'][j + 1],
            beat * 1.2,
          );
        break;
      }
      case 'wood':
      case 'track':
      case 'bridge':
        if (k === 'bridge') {
          for (let j = -18; j <= 18; j += 4) rim(j, -20 + 0.052 * j * j, 4, 7, j % 3 ? oak : edge);
          rim(-21, -7, 8, 7, wood);
          rim(15, -7, 8, 7, wood);
        } else if (k === 'track') {
          for (let i = -15; i <= 15; i += 7) rim(i, -14, 5, 14, oak);
          for (let j of [-12, -3]) rim(-19, j, 40, 3, '#a8b7b3');
        } else {
          trestle();
          rim(-21, -21, 42, 8, oak);
          dot(17, -17, 4, edge);
          sq(-16, -20, 24, 2, edge);
          sq(-3, -20, 2, 8, ink);
        }
        break;
      case 'pot':
        rim(-9, -11, 18, 12, wood);
        orb(0, -12, 17, 5, ink);
        orb(0, -13, 16, 4, edge);
        orb(13 * Math.cos(time * 7), -13 + 3 * Math.sin(time * 7), 2, 1, wood);
        if (active || save.still) jar(0, -14, finished ? teal : '#d56b4a', 8 + Math.round(9 * u));
        if (finished) jar(16, 0, teal);
        break;
      case 'clock':
      case 'gear':
        trestle();
        if (k === 'gear') {
          cog(5, -27, 11, time * 1.4);
          cog(-10, -19, 6, -time * 2);
        } else {
          dot(0, -26, 15, wood);
          dot(0, -26, 12, ivory);
          for (let j = 0; j < 4; j++)
            orb(Math.cos(j * 1.57) * 10, -26 + Math.sin(j * 1.57) * 10, 1, 1, wood);
          rod(0, -26, Math.sin(time * 2) * 10, -26 - 10 * Math.cos(time * 2), ink);
          rod(0, -26, -6, -28, coral, 2);
          dot(0, -26, 1, coral);
        }
        break;
      case 'mirror':
        rim(-2, -26, 5, 26, wood);
        rim(-10, -2, 20, 3, oak);
        orb(0, -27, 14, 19, ink);
        orb(0, -27, 12, 17, edge);
        orb(0, -27, 10, 15, skyBlue);
        rod(-7, -26, 1, -37, ivory, 3);
        sparkle(4 + 3 * beat, -22 - 5 * beat, ivory, 4);
        break;
      case 'flags':
        for (let j of [-18, 18]) rim(j, -37, 3, 38, wood);
        for (let j = 0; j < 5; j++) {
          let v = -35 + 3 * Math.sin(j * 0.78);
          sq(-16 + j * 7, v, 8, 1, ink);
          for (let h = 0; h < 4; h++)
            sq(
              -16 + j * 7 + h + beat * h * 0.55,
              v + 1 + 2 * h,
              7 - 2 * h,
              2,
              [coral, skyBlue, edge][j % 3],
            );
        }
        break;
      case 'theatre':
        rim(-19, -35, 38, 35, wood);
        sq(-16, -31, 32, 23, '#ffe691');
        sq(-19, -35, 38, 5, coral);
        for (let j of [-15, 10]) sq(j, -31, 6, 24, coral);
        orb(beat * 4, -18, 5, 4, ink);
        rod(beat * 4 - 2, -18, -9, -18 - beat * 7, ink, 3);
        rod(beat * 4 + 2, -18, 9, -18 - beat * 7, ink, 3);
        break;
      case 'cart':
      case 'model':
      case 'train': {
        const u = k === 'train' ? beat * 11 : 0;
        if (k === 'train') {
          rim(-24, -3, 48, 3, wood);
          sq(-24, -3, 48, 1, ivory);
        }
        smallCart(u, -2, k === 'cart' && (finished || beat > 0), time * 3);
        if (k === 'train') tool('gem', u, -20, time);
        if (k === 'model' && finished) rim(-7, -22, 14, 8, teal);
        break;
      }
      case 'survey':
      case 'sky':
        rod(0, -20, -12, 0, wood, 4);
        rod(0, -20, 12, 0, wood, 4);
        rod(0, -22, 0, 1, ink, 3);
        localDraw(
          0,
          -24,
          1,
          () => {
            rim(-13, -4, 30, 8, teal);
            rim(11, -7, 7, 14, edge);
            sq(17, -5, 2, 10, skyBlue);
            sq(-10, -4, 21, 2, skyBlue);
            rim(-16, -3, 4, 6, wood);
          },
          -0.37 + beat * 0.18,
        );
        if (active && beat > 0.6) sparkle(21, -31, ivory, 4);
        break;
      case 'prism':
        trestle();
        tool('gem', 0, -24, time, 1, 0, 1.4);
        if (active || finished) {
          for (let j = -1; j < 2; j++)
            rod(3, -23, 24 + j * 6, -37 + j * 8 + beat * 4, [coral, edge, skyBlue][j + 1], 2);
          glimmer(0, -24, 18, '#9b8cff99');
        }
        break;
      case 'hoop':
        rim(14, -52, 4, 52, wood);
        rim(8, -57, 19, 22, ivory);
        rim(10, -54, 14, 15, coral);
        sq(12, -52, 10, 11, ivory);
        for (let j = 0; j < 4; j++) rod(-6 + j * 5, -37, -3 + j * 3, -26, ivory, 1.5);
        rod(-4, -26, 7, -26, ivory);
        rim(-9, -39, 23, 3, coral);
        break;
      case 'rabbit':
        rim(-14, -10, 29, 10, wood);
        sq(-13, -10, 27, 3, edge);
        tool('carrot', 5, -14, time, 1, -0.5);
        rabbit(-4 + 3 * beat, 4, time);
        if (finished) rabbit(14, 3, time + 0.8);
        break;
      case 'boat':
      case 'fountain':
        orb(0, -5, 23, 9, ink);
        orb(0, -6, 21, 7, '#9fafa1');
        orb(0, -7, 19, 5, teal);
        sq(0, -7, 14, 2, skyBlue);
        if (k === 'boat') paperBoat(8 * beat, -8 + Math.cos(time * 4));
        else {
          rim(-12, -23, 5, 15, wood);
          for (let j = 0; j < 19; j++) {
            let v = ((active ? time : 0) + j / 19) % 1;
            sq(-10 + v * 24, -22 - 75 * v * (1 - v) + v * 14, 2, 3, j % 3 ? skyBlue : ivory);
          }
        }
        break;
    }
    if (
      finished &&
      ['clock', 'gear', 'prism', 'flags', 'paper', 'mirror', 'tiles', 'stars', 'sky'].includes(k)
    ) {
      if (active && beat > 0.45) sparkle(-14, -29 + beat * 2, ivory, 4);
    }
    if (finished) {
      rim(8, -5, 10, 7, teal);
      rod(10, -2, 12, 0, ivory, 1.5);
      rod(12, 0, 16, -4, ivory, 1.5);
    }
  });
}

// Der Arm bleibt an der Schulter verankert. Zielpunkt und Werkzeug folgen dem Arbeitsgang.
function arm(a, x, y) {
  const left = 0,
    top = -a.size * 0.275;
  rod(left, top, x, y, ink, 8);
  rod(left, top, x, y, a.tint, 6);
  dot(x, y, 3, a.fur);
}
function droplets(x, y, n, t) {
  for (let j = 0; j < 7; j++) {
    let q = (t * 1.35 + j / 7) % 1;
    sq(x + n * q, y + 14 * q * q, 2, 3, j % 2 ? '#55bdcc' : skyBlue);
  }
}
function drawHandwork(a) {
  const t = a.time,
    k = a.job[0],
    v = a.job[1],
    s = a.sideNow;
  const beat = Math.sin(t * 4),
    swing = Math.sin(t * 6),
    reach = 15 + 2 * beat;
  if (a.called || a.signal > 0) {
    if (!save.still)
      localDraw(a.x, a.y, save.x < a.x ? -1 : 1, () => {
        arm(a, 12 + 2 * beat, -a.size * 0.34 - Math.sin(a.signal * 11) * 2);
      });
    return;
  }
  if (a.phase === 1 || a.phase === 3) {
    const side = a.facing === 2 ? -1 : a.facing === 3 ? 1 : s;
    tool(
      a.job[2],
      a.x + side * 14,
      a.y - a.size * 0.225 - abs(Math.sin((a.frame * Math.PI) / 3)) * 2,
      t,
      side,
      0.1 * beat,
      0.88,
    );
    return;
  }
  const partner = a.field && a.meeting;
  localDraw(a.x, a.y, s, () => {
    if (partner) {
      arm(a, reach, -21 - 2 * swing);
      return;
    }
    if (a.atDesk) {
      if (['map', 'herb', 'book', 'bind', 'tablet', 'tiles', 'stars'].includes(k)) {
        let y = -19 + 2 * beat,
          x = 21 + 4 * swing;
        arm(a, x, y);
        if (k === 'book') sq(x + 1, y, 4, 2, ivory);
        else if (k === 'tiles') tool('gem', x + 2, y, t, 1, beat * 0.2, 0.53);
        else if (k === 'tablet') tool('brush', x + 1, y, t, 1, 2.52 + beat * 0.4, 0.66);
        else if (k === 'herb') tool('flower', x + 3, y - 1, t, 1, beat * 0.3, 0.72);
        else tool('quill', x + 4, y - 2, t, 1, -0.33 + 0.24 * beat, 0.94);
        return;
      }
      if (k === 'hoop') {
        let u = (a.fraction * 2) % 1,
          jump = u < 0.6 ? u / 0.6 : 1,
          drop = lifeClamp((u - 0.6) / 0.4);
        const bx = u < 0.6 ? 12 + 21 * jump : 33 - 21 * lifeClamp((drop - 0.28) / 0.72);
        const by =
          u < 0.6
            ? -23 - 13 * jump - 95 * jump * (1 - jump)
            : drop < 0.38
              ? -36 + 29 * (drop / 0.38) ** 2
              : -7 - 16 * (1 - (1 - (drop - 0.38) / 0.62) ** 2);
        arm(a, 12, -24 - 7 * Math.sin(Math.PI * jump));
        tool('ball', bx, by, t, 1, t * 3);
        if (u > 0.58 && u < 0.72) {
          sparkle(40, -29, ivory, 3);
          sparkle(24, -32, edge, 2);
        }
        return;
      }
      if (k === 'garden' && a.completed && a.name === 'Miko') {
        arm(a, reach, -18);
        tool('can', 14, -17, t, 1, 0.75 + beat * 0.1);
        droplets(27, -12, 4, t);
        gift(pen, 32, 1, 1, 0.83);
        return;
      }
      if (k === 'garden') {
        arm(a, 13, -17);
        tool('can', 13, -16, t, 1, 0.41 + beat * 0.14);
        droplets(27, -15, 6, t);
        return;
      }
      if (k === 'wood') {
        let u = beat * 6;
        arm(a, 14 + u, -18);
        rim(14 + u, -21, 6, 6, wood);
        rim(20 + u, -21, 21, 5, '#c4c9bf');
        for (let j = 0; j < 6; j++) sq(20 + u + j * 4, -16, 2, 2, ink);
        if (beat > 0.25) for (let j = 0; j < 4; j++) sq(29 + j * 3, -18 - ((j % 2) + beat) * 5, 2, 2, edge);
        return;
      }
      if (['bridge', 'model', 'track'].includes(k)) {
        const swingDown = (1 + Math.sin(5.5 * t)) * 0.5;
        arm(a, 13 + 3 * swingDown, -24 + 9 * swingDown);
        tool('hammer', 13 + 3 * swingDown, -24 + 9 * swingDown, t, 1, -0.3 + swingDown * 1.63);
        if (swingDown > 0.93) sparkle(29, -17, edge, 4);
        return;
      }
      if (k === 'pot') {
        arm(a, 22 + 1.6 * beat, -14 - 6 * a.fraction);
        sq(24, -14 - 4 * a.fraction, 4, 2, ivory);
        return;
      }
      if (k === 'rabbit') {
        arm(a, 15 + 2 * beat, -12 + beat * 3);
        tool('carrot', 20 + 2 * beat, -12 + beat * 3, t, 1, -0.8);
        return;
      }
      if (k === 'theatre') {
        arm(a, 17, -20 + beat * 7);
        return;
      }
      if (k === 'flags') {
        arm(a, 16, -24 - swing * 4);
        tool('flag', 17, -24 - swing * 4, t, 1, 0.3 + beat * 0.36, 0.8);
        return;
      }
      if (['gear', 'clock', 'train', 'fountain'].includes(k)) {
        arm(a, 15 + beat * 3, -17);
        tool('spanner', 16 + beat * 3, -17, t, 1, 0.6 + 0.65 * swing, 0.9);
        return;
      }
      if (k === 'cart') {
        let z = (beat + 1) * 0.5;
        arm(a, 13 + 9 * z, -14 - 11 * z);
        rim(11 + 11 * z, -21 - 10 * z, 13, 12, oak);
        sq(16 + 11 * z, -21 - 10 * z, 3, 12, edge);
        return;
      }
      if (k === 'boat') {
        arm(a, reach, -11 + swing);
        rod(14, -12 + swing, 27, -4, wood);
        sq(24, -6, 9, 3, oak);
        return;
      }
      if (['mirror', 'lamp', 'paper'].includes(k)) {
        arm(a, 19 + 3 * beat, -19 + 4 * swing);
        orb(21 + 3 * beat, -19 + 4 * swing, 4, 4, ivory);
        if (beat > 0.4) sparkle(27, -18, ivory, 3);
        return;
      }
      arm(a, 18 + 3 * beat, -19 + 3 * beat);
      if (k === 'prism') tool('gem', 22, -19 + beat * 3, t, 1, beat * 0.27, 0.73);
      return;
    }
    switch (v) {
      case 'water':
        plant(32, 0, 9, coral, swing);
        arm(a, 13, -17);
        tool('can', 15, -15, t, 1, 0.56 + beat * 0.16);
        droplets(28, -14, 5, t);
        break;
      case 'feed':
        arm(a, 15, -14);
        tool('carrot', 18, -12 + beat * 2, t, 1, -0.8);
        rabbit(37 - 9 * a.fraction, 1, t);
        break;
      case 'harvest':
        arm(a, 15, -11 + 4 * beat);
        tool('carrot', 18, -10 + 4 * beat, t);
        plant(28, 0, 8, ivory, swing);
        break;
      case 'signal':
      case 'wave':
        arm(a, 14, -23 + 4 * swing);
        tool(a.job[2], 14, -23 + 4 * swing, t, 1, beat * 0.63);
        break;
      case 'measure':
      case 'survey':
        arm(a, 14, -14 + beat);
        tool('ruler', 18, -13 + beat, t, 1, 0.16 * beat);
        for (let j of [8, 34]) {
          rim(j, -7, 3, 8, wood);
          sq(j, -8, 4, 2, edge);
        }
        break;
      case 'lens':
        arm(a, reach, -26 + beat * 3);
        tool('lens', reach + 4, -28 + beat * 3, t);
        if (beat > 0.5) sparkle(23, -34, ivory, 3);
        break;
      case 'light':
        arm(a, reach, -25 + beat * 3);
        tool('lantern', reach + 2, -25 + beat * 3, t, 1, 0.2 * swing);
        glimmer(20, -19, 21 + 3 * beat, '#fff78fb0');
        break;
      case 'write':
        tool('book', 19, -15, t, 1, 0, 1.1);
        arm(a, 14 + beat * 3, -18);
        tool('quill', 18 + beat * 3, -18, t, 1, -0.2 + swing * 0.24);
        break;
      case 'hammer':
        rim(21, -10, 14, 10, wood);
        arm(a, 13, -16 + 4 * swing);
        tool('hammer', 14, -16 + 4 * swing, t, 1, 0.69 + swing * 0.77);
        break;
      case 'bounce': {
        const h = abs(Math.sin(t * 4));
        arm(a, 15, -18 - h * 6);
        orb(16, 0, 5, 1, '#562a3044');
        tool('ball', 16, -7 - 12 * h, t, 1, t * 1.4);
        break;
      }
      case 'polish':
        tool(a.job[2] === 'brush' ? 'book' : a.job[2], 23, -12, t);
        arm(a, 16 + beat * 3, -18 + swing * 3);
        orb(18 + beat * 3, -18 + swing * 3, 4, 3, ivory);
        break;
      case 'shadow':
        arm(a, 14, -20);
        orb(24, -23, 5, 3, ink);
        rod(24, -25, 14, -23 - 8 * beat, ink, 3);
        rod(24, -25, 34, -23 - 8 * beat, ink, 3);
        break;
    }
  });
}
function drawMeeting() {
  const pair = appointments[sceneNumber],
    a = stageActors.find((z) => z.name === pair[0]),
    b = stageActors.find((z) => z.name === pair[1]);
  if (!a?.field || !b?.field || !a.meeting || save.still) return;
  const from = a.x + 17 * a.sideNow,
    to = b.x + 17 * b.sideNow,
    pass = workSmooth(lifeClamp((a.fraction - 0.19) / 0.52));
  const x = from + (to - from) * pass,
    y = a.y + (b.y - a.y) * pass - 23 - 54 * pass * (1 - pass);
  tool(pair[2], x, y, a.time, 1, 0.13 * Math.sin(pass * 7), 1.08);
  if (pass === 1) {
    const q = lifeClamp((a.fraction - 0.71) / 0.29);
    sparkle(to + 4, b.y - 32 - 14 * q, ivory, 3);
    sparkle(to - 4, b.y - 32 - 7 * q, edge, 2);
  }
}
function paintResident(a) {
  const t = a.time;
  const lean = a.walk || a.called || a.wait ? 0 : Math.round(Math.sin(4 * t) * 1.6);
  // Füße bleiben bei den Arbeitsschritten am Boden, nur der Oberkörper lehnt sich vor.
  if (!lean) blit(pen, a.name, a.x, a.y, a.size, a.facing, a.frame, a.blink);
  else {
    const z = a.size / 64,
      cut = Math.round(a.y - 10 * z),
      x = Math.round(a.x - 24 * z),
      w = Math.round(48 * z);
    const master = sheet(a.name, a.blink);
    pen.imageSmoothingEnabled = false;
    pen.drawImage(master, 0, a.facing * 64 + 50, 48, 14, x, cut, w, Math.round(a.y + 4 * z) - cut);
    pen.drawImage(
      master,
      0,
      a.facing * 64,
      48,
      50,
      x + lean * a.sideNow,
      Math.round(a.y - 60 * z),
      w,
      cut - Math.round(a.y - 60 * z),
    );
  }
  drawHandwork(a);
}

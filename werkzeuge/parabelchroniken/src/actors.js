// Sprite-Master. Raster je Frame 48 × 64, Fußpunkt (24,60).
const actors = {
  Fuchs: 'fox e87830 197c7c',
  Otter: 'otter a57150 29847d',
  Hase: 'hare e3b186 25807a',
  Frosch: 'frog 82ad51 267d7c',
  Neri: 'otter a96d41 578965',
  Taro: 'badger 62545a 416697',
  Elin: 'hare eaba88 935474',
  Venn: 'turtle 99aa56 b98540',
  Orven: 'owl 94624d 5c548f',
  Miko: 'deer c88852 568052',
  Lio: 'mouse 9f7d73 b74837',
  Fenn: 'beaver 976046 ab673c',
  Mara: 'lynx d99041 be693a',
  Suri: 'ferret c8a786 378186',
  Juna: 'goat f1ddc2 d78d34',
  Runa: 'newt 4b4d59 c86338',
  Ivo: 'ram d7baa1 9d7657',
  Ada: 'marten a76942 875c92',
  Samir: 'squirrel d58040 779aa6',
  Vela: 'moth cbbba0 b67768',
  Mava: 'fox de7639 455f86',
  Jori: 'weasel ad7452 509065',
  Brin: 'frog 88b459 ad7045',
  Yara: 'bee f3c558 56865b',
  Sela: 'racoon 8d8377 748550',
  Ilda: 'dormouse c09373 cd915c',
  Piko: 'badger 765c50 c65d40',
  Lumi: 'robin 906045 c0513a',
  Nox: 'bat 716782 935392',
  Enna: 'goat c19c76 3d765d',
  Kobi: 'hedgehog 9c6a49 426e96',
  Tilda: 'weasel d8985c b96c68',
  Fio: 'gecko 449b91 486ca5',
  Bente: 'llama e3c59c b64540',
  Pavo: 'kingfisher 278998 3b7381',
  Mira: 'ermine ece2c9 445d91',
  Aurel: 'crane e6e3d6 667990',
};
const avatars = Object.keys(actors).slice(0, 4);
const spriteCache = new Map();
function shade(c, h) {
  return (
    '#' +
    [1, 3, 5]
      .map((i) =>
        Math.min(255, Math.max(0, parseInt(c.slice(i, i + 2), 16) + h))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
}
function sheet(name, blink = false) {
  const key = name + (blink ? '-blink' : '');
  if (spriteCache.has(key)) return spriteCache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = 48 * 6;
  canvas.height = 64 * 4;
  const g = canvas.getContext('2d'),
    [sp, fur, coat] = actors[name].split(' '),
    p = '#' + fur,
    c = '#' + coat,
    D = '#36212a',
    B = '#71402c',
    W = '#ffe7b6',
    L = '#fff2d6',
    T = '#e89b79',
    I = '#2a1e2b',
    G = '#ffd370',
    f = shade(p, -39),
    hl = shade(p, 33),
    cs = shade(c, -38);
  const is = (...a) => a.includes(sp),
    hero = avatars.includes(name);
  for (let dir = 0; dir < 4; dir++)
    for (let frame = 0; frame < 6; frame++) {
      const side = dir >= 2,
        back = dir === 1,
        step = [0, 2, 3, 0, -2, -3][frame],
        bounce = [0, -1, -2, 0, -1, -2][frame];
      g.save();
      g.translate(48 * frame + (dir === 2 ? 47 : 0), 64 * dir);
      if (dir === 2) g.scale(-1, 1);
      function r(x, y, w, h, t) {
        g.fillStyle = t;
        g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
      }
      function oval(x, y, a, b, t) {
        for (let j = -b; j <= b; j++) {
          let v = Math.round(a * Math.sqrt(1 - (j / (b + 0.3)) ** 2));
          r(x - v, y + j, 2 * v + 1, 1, t);
        }
      }
      function e(x, y, a, b, t) {
        oval(x, y, a, b, D);
        oval(x, y, a - 1, b - 1, t);
      }
      function poly(t, ...z) {
        let ys = z.filter((v, i) => i % 2);
        for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
          let xs = [];
          for (let i = 0; i < z.length; i += 2) {
            let j = (i + 2) % z.length;
            if (z[i + 1] > y !== z[j + 1] > y)
              xs.push(Math.round(z[i] + ((y - z[i + 1]) * (z[j] - z[i])) / (z[j + 1] - z[i + 1])));
          }
          xs.sort((a, b) => a - b);
          for (let i = 0; i < xs.length; i += 2) r(xs[i], y, xs[i + 1] - xs[i] + 1, 1, t);
        }
      }
      function line(x, y, u, v, t, w = 1) {
        let l = Math.max(Math.abs(x - u), Math.abs(y - v), 1);
        for (let i = 0; i <= l; i++) r(x + ((u - x) * i) / l, y + ((v - y) * i) / l, w, w, t);
      }
      // Beine, Stiefel und Schwanz
      for (let k of [-1, 1]) {
        let x = 23 + (side ? step * 2 : 5) * k,
          y = 55 - Math.max(0, k * step);
        r(x - 3, 46, 7, y - 42, D);
        r(x - 2, 47, 5, y - 46, '#785442');
        e(x + (side ? 1 : 0), y + 2, 4, 2, B);
        r(x - 2, y, 4, 1, '#be8151');
      }
      g.translate(0, bounce);
      if (
        is(
          'fox',
          'squirrel',
          'racoon',
          'otter',
          'marten',
          'ermine',
          'beaver',
          'weasel',
          'ferret',
          'dormouse',
        )
      ) {
        let y = side ? 38 : 40;
        if (is('squirrel')) y = 26;
        g.save();
        g.translate(0, Math.sign(step));
        poly(D, 20, 43, 11, y + 2, 5, y - 5, 1, y - 6, 1, y + 4, 4, 49, 10, 53, 21, 53);
        poly(p, 19, 44, 10, y + 3, 3, y - 4, 2, y + 2, 5, 48, 11, 52, 19, 52);
        poly(f, 3, y + 3, 8, 47, 17, 50, 17, 52, 10, 52, 5, 48);
        if (is('fox', 'ermine')) poly(is('fox') ? L : D, 2, y - 4, 11, y + 3, 8, y + 3, 9, y + 7, 3, y + 4);
        if (is('squirrel', 'beaver')) e(8, y + 5, 7, 10, p);
        if (is('racoon')) {
          line(4, 40, 9, 38, D, 3);
          line(7, 48, 13, 44, D, 3);
        }
        g.restore();
      }
      if (is('moth', 'bee', 'bat'))
        for (let k of [-1, 1]) {
          e(23 + k * 15, 38, 7, 9, is('bat') ? cs : '#c9d2cd');
          e(23 + k * 15, 46, 5, 5, is('bat') ? c : W);
        }
      if (is('turtle')) e(18, 42, 12, 12, '#58663d');
      let shirt = hero ? '#eeca91' : c;
      e(23, 43, 10, 10, shirt);
      r(14, 42, 19, 10, D);
      r(15, 41, 17, 10, shirt);
      r(15, 44, 3, 7, shade(shirt, -34));
      r(18, 43, 1, 6, shade(shirt, 25));
      r(15, 49, 17, 2, shade(shirt, -32));
      r(15, 47, 17, 2, B);
      r(22, 47, 3, 2, G);
      for (let k of [-1, 1]) {
        let x = 23 + (side ? -step * 1.6 : 10) * k;
        if (side && k === 1) continue;
        let y = 43 + (!side ? k * step : 0);
        e(x, y, 3, 5, shirt);
        e(x, y + 4, 3, 3, p);
        r(x - 1, y + 3, 2, 1, hl);
      }
      if (hero || ['Neri', 'Mava', 'Ilda', 'Enna', 'Fenn', 'Miko'].includes(name)) {
        line(15, 37, 29, 48, D, 3);
        line(15, 37, 29, 48, '#995732', 2);
        r(25, 44, 10, 8, D);
        r(26, 45, 8, 6, B);
        r(26, 45, 8, 3, '#b57644');
        r(29, 47, 2, 2, G);
      }
      if (!hero && !back) {
        r(22, 42, 2, 2, G);
        r(22, 45, 2, 1, G);
      }
      if (side || back) poly(D, 20, 37, 8, 34, 2, 39, 7, 39, 3, 43, 21, 40);
      if (side || back) poly(c, 20, 38, 9, 35, 5, 38, 10, 38, 6, 42, 20, 39);
      e(23, 37, 11, 4, cs);
      oval(23, 36, 10, 3, c);
      r(17, 37, 10, 1, shade(c, 38));
      // Kopf und artspezifische Silhouetten
      let cx = side ? 24 : 23,
        h = 25;
      if (is('hedgehog')) {
        for (let a = 0; a < 15; a++) {
          let angle = Math.PI * (0.9 + a / 13);
          let x = Math.round(23 + 18 * Math.cos(angle)),
            y = Math.round(25 + 17 * Math.sin(angle));
          poly(D, x, y, x + 6, 25, 19, 31, 11, 23);
          poly(B, x, y + 2, x + 4, 25, 18, 29, 13, 25);
        }
      }
      for (let k of [-1, 1]) {
        let x = cx + k * (side ? 7 : 10) - (side ? 4 : 0);
        if (is('hare', 'llama')) {
          e(x, 12, 4, 11, p);
          oval(x, 12, 2, 8, T);
          r(x - 1, 4, 2, 4, L);
        } else if (is('fox', 'lynx', 'bat')) {
          let a = x + 3 * k;
          poly(D, x - 7, 22, a, 5, a + k * 3, 6, x + 7, 22);
          poly(p, x - 5, 21, a, 8, a + k, 9, x + 5, 21);
          poly(back ? f : T, x - 3, 20, a, 12, x + 3, 20);
          if (is('lynx')) line(a, 9, a + k * 2, 3, D, 2);
        } else if (is('goat', 'ram', 'deer')) {
          e(x + k * 3, 18, 5, 3, p);
          if (is('ram')) {
            e(x, 17, 6, 7, '#bd8c57');
            e(x, 18, 3, 4, '#976445');
          } else {
            line(x, 18, x + 3 * k, 8, B, 3);
            line(x, 17, x + 3 * k, 8, G);
            if (is('deer')) line(x + 2 * k, 13, x, 9, B, 2);
          }
        } else if (is('frog', 'newt', 'gecko')) e(x, 19, 6, 6, p);
        else if (is('bee', 'moth')) {
          line(x, 18, x + 4 * k, 8, D, 2);
          e(x + 4 * k, 8, 2, 2, G);
        } else if (is('owl', 'kingfisher')) poly(D, x - 6, 20, x + 5 * k, 10, x + 6, 20);
        else if (!is('crane', 'robin', 'hedgehog')) {
          let j = is('mouse', 'dormouse') ? 7 : 4;
          e(x, 17, j, j, f);
          oval(x, 17, j - 2, j - 2, T);
        }
      }
      e(cx, h, 14, 12, f);
      oval(cx, h - 1, 13, 10, p);
      oval(cx - 3, 18, 7, 3, hl);
      r(cx - 5, 16, 6, 1, shade(hl, 20));
      if (is('fox', 'lynx', 'badger', 'racoon', 'squirrel', 'ferret', 'owl', 'dormouse'))
        for (let k of [-1, 1]) {
          let x = cx + 12 * k;
          poly(D, x - 4 * k, 23, x + 5 * k, 25, x + 3 * k, 27, x + 5 * k, 31, x - 5 * k, 34);
          poly(p, x - 5 * k, 23, x + 3 * k, 26, x, 27, x + 3 * k, 30, x - 5 * k, 33);
        }
      if (!back) {
        let muzzle = side ? cx + 9 : cx;
        let cheek = is('robin') ? '#ee823b' : is('frog', 'gecko', 'turtle', 'newt') ? '#efd599' : L;
        if (is('badger')) {
          oval(cx, 24, 12, 10, L);
          poly(p, cx - 3, 15, cx + 3, 15, cx + 5, 19, cx - 4, 19);
        }
        if (is('deer', 'newt', 'gecko', 'lynx'))
          for (let i of [-5, 0, 5]) oval(cx + i, (19 + Math.abs(i) / 3) | 0, 1, 1, is('lynx') ? B : G);
        if (is('crane')) oval(cx, 16, 5, 2, '#b53e35');
        if (is('frog', 'newt', 'gecko', 'turtle')) {
          oval(cx, 30, 12, 5, cheek);
        } else {
          oval(muzzle - 4, 30, 8, 5, cheek);
          oval(muzzle + 4, 30, side ? 5 : 8, 5, cheek);
        }
        for (let k of [-1, 1]) {
          if (side && k > 0) continue;
          let x = side ? cx + 5 : cx + k * 7,
            y = is('frog', 'gecko') ? 21 : 25;
          if (is('badger', 'racoon', 'ferret')) {
            oval(x, y, 6, 5, is('ferret') ? f : '#4a3e40');
            if (is('badger')) line(x - 1, y, x + k, 18, '#4a3e40', 3);
            oval(x, y, 3, 3, '#f3d9ac');
          }
          if (is('owl', 'moth')) e(x, y, 6, 6, W);
          if (['Elin', 'Nox', 'Venn', 'Orven', 'Aurel'].includes(name)) {
            e(x, y, 6, 5, '#ffecbe');
            if (!side) r(cx - 1, 24, 3, 1, B);
          }
          if (blink) {
            r(x - 2, y, 5, 1, I);
            r(x - 1, y + 1, 3, 1, B);
          } else {
            r(x - 1, y - 2, 3, 5, I);
            r(x - 1, y - 2, 1, 2, '#ffffff');
            r(x + 1, y + 2, 1, 1, B);
          }
          r(x - 2, y + 4, 4, 1, T);
          if (!is('frog', 'gecko', 'owl', 'badger')) line(x - 1, 20, x + 2, 20, f);
        }
        let snout = muzzle + (side ? 4 : 0);
        if (is('robin', 'kingfisher', 'crane', 'owl')) {
          poly(D, snout - 2, 26, snout + (side ? 9 : 3), 28, snout, 33, snout - 4, 27);
          poly('#ef923b', snout - 2, 27, snout + (side ? 7 : 2), 28, snout, 31);
        } else {
          if (!is('frog', 'newt', 'gecko', 'turtle')) {
            r(snout - 2, 28, 5, 2, I);
            r(snout - 1, 30, 3, 1, I);
          }
          line(snout - 2, 32, snout + 1, 32, B);
          r(snout + 2, 31, 1, 1, B);
          if (is('beaver')) r(snout - 1, 33, 3, 2, 'white');
        }
      }
      if (['Neri', 'Piko', 'Bente', 'Samir', 'Miko', 'Ilda'].includes(name)) {
        e(22, 14, 12, 4, cs);
        oval(21, 13, 10, 3, c);
        r(12, 15, 22, 2, cs);
        r(15, 14, 14, 1, shade(c, 31));
        r(28, 12, 3, 3, G);
      }
      if (['Taro', 'Mara', 'Kobi'].includes(name)) {
        r(10, 16, 27, 3, B);
        for (let x of [18, 28]) {
          e(x, 16, 5, 4, '#bd8335');
          oval(x, 16, 3, 2, '#477885');
          r(x - 2, 15, 3, 1, L);
        }
      }
      if (['Elin', 'Lumi', 'Yara', 'Tilda', 'Mira', 'Juna'].includes(name)) {
        oval(12, 17, 4, 3, '#b74a38');
        oval(14, 15, 2, 3, '#de6448');
        oval(13, 17, 2, 2, G);
      }
      if (name === 'Orven') {
        r(22, 10, 3, 6, G);
        r(20, 12, 7, 2, G);
      }
      g.restore();
    }
  spriteCache.set(key, canvas);
  return canvas;
}
function blit(ctx, name, x, y, size, dir = 0, frame = 0, blink = false) {
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(
    sheet(name, blink),
    48 * frame,
    64 * dir,
    48,
    64,
    Math.round(x - 0.375 * size),
    Math.round(y - 0.9375 * size),
    Math.round(0.75 * size),
    size,
  );
}

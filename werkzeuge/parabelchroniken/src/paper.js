// Scherenschnitte, Miniaturen und mechanische Anzeigen für die Bühne.
function cutSvg(w, h, art, label = '') {
  return `<svg class="cut" viewBox="0 0 ${w} ${h}" ${label ? 'role="img" aria-label="' + esc(label) + '"' : 'aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg">${art}</svg>`;
}
const cutGroup = (x, y, k, s) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const cutPath = (d, c = 'none', s = 'none', w = 1) =>
  `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const dotCut = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const cutRect = (x, y, w, h, r, c) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const cutText = (x, y, v, c = '#ffefc2', fs = 14) =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${fs}" font-weight="800">${v}</text>`;
const twinkles = (w, h) =>
  Array.from({ length: 42 }, (_, j) =>
    dotCut((j * 93 + 31) % w, (j * j * 29 + 23) % h, j % 5 === 0 ? 1.9 : 0.92, '#ffecb995'),
  ).join('');
const bowPositions = [
  [48, 100],
  [115, 42],
  [115, 158],
  [210, 100],
  [305, 42],
  [305, 158],
  [372, 100],
];
const theaterBow = (edges = bowEdges.map((_, j) => j), p = []) =>
  bowEdges
    .map(([a, b], j) =>
      cutPath(
        'M' + bowPositions[a] + 'L' + bowPositions[b],
        'none',
        edges.includes(j) ? '#ffde87' : '#abc4ce88',
        edges.includes(j) ? 4 : 2.6,
      ),
    )
    .join('') +
  bowPositions
    .map(
      ([x, y], j) => dotCut(x, y, 13, '#fff0a51c') + dotCut(x, y, 6, p.at(-1) === j ? '#ffb161' : '#fff3ba'),
    )
    .join('');
function shadowBird(r = [0, 0, 0], ink = '#182734', brass = '#ffda83') {
  return cutGroup(
    0,
    0,
    1,
    `<g transform="translate(-34 0) rotate(${r[1] * 90})">${cutPath('M10 0L-50 -22L-39 -2L-51 9L10 15Z', ink)}</g>` +
      `<ellipse rx="47" ry="28" fill="${ink}"/>` +
      `<g transform="translate(35 -14) rotate(${r[0] * 90})">${dotCut(0, 0, 26, ink) + cutPath('M18 -6L49 0L19 9', ink) + dotCut(8, -6, 5, brass) + dotCut(9, -7, 2, ink)}</g>` +
      `<g transform="rotate(${r[2] * 90})">${cutPath('M-29 -2Q-62 -11 -71 -64Q-62 -59 -52 -55L-55 -69Q-2 -57 13 -9Q8 10 -29 -2', '#304151', brass, 2)}</g>` +
      dotCut(-33, 0, 3.8, brass) +
      dotCut(0, -5, 4, brass) +
      cutPath('M-8 22L-16 34L-24 34M8 21L3 34L-4 34', 'none', ink, 4),
  );
}
function paperSeat(j) {
  const c = '#ad7956';
  return [
    dotCut(-4, -13, 15, '#c38445') +
      cutPath('M-3 -12q3 -6 6 0q1 7 -6 7q-10 -1 -9 -10q3 -12 14 -8', 'none', c, 3) +
      cutPath('M-19 0H18V-14Q7 -16 8 -6H-19Z', c) +
      cutPath('M13 -13L9 -21M17 -13L22 -21', 'none', c, 2) +
      dotCut(9, -22, 2, c) +
      dotCut(22, -22, 2, c),
    dotCut(0, -13, 20, '#fff6b833') +
      dotCut(0, -13, 12, '#ffc450') +
      dotCut(-8, -23, 7, '#ffffcd') +
      dotCut(8, -23, 7, '#ffffcd') +
      dotCut(0, -20, 6, c) +
      dotCut(0, -9, 6, '#fffdb9'),
    cutPath(
      'M-19 0Q-24 -20 1 -21Q-15 -54 -5 -52Q0 -53 5 -34Q10 -59 15 -52L11 -31Q28 -17 14 -9L19 0',
      '#ca8964',
    ) +
      dotCut(14, -21, 2.2, '#fff1c7') +
      dotCut(-18, -10, 5, '#fff6d8'),
    cutGroup(0, -10, 0.28, shadowBird([0, 0, 0], '#ecbe80')),
  ][j];
}
function benchCut() {
  return (
    cutRect(-68, -45, 15, 45, 2, '#7d482e') +
    cutRect(52, -45, 15, 45, 2, '#7d482e') +
    cutRect(-79, -55, 157, 15, 4, '#aa6542') +
    cutPath('M0 -43Q-53 -73 -34 -27L0 -43Q51 -74 34 -27Z', '#b84239', '#f8c076', 3) +
    dotCut(0, -43, 7, '#ffbb6c')
  );
}
function littleBoat() {
  return (
    cutPath('M-64 -18H64L44 0H-42Z', '#88452e', '#ffc471', 3) +
    cutPath('M-53 -12H53', 'none', '#ffda91', 3) +
    cutPath('M0 -20V-74L37 -44L1 -40', '#f3d9a1', '#763625', 3)
  );
}
function playPicture(j) {
  return [
    cutGroup(0, 0, 0.42, shadowBird()),
    cutGroup(0, 16, 0.47, littleBoat()) + cutPath('M-33 23Q-18 17 0 23T33 23', 'none', '#95dbd4', 3),
    cutGroup(-38, -18, 0.18, theaterBow()),
    cutGroup(0, 13, 0.44, benchCut()),
  ][j];
}
function boardTap(a, content, cls = '', label = '', off = false) {
  return `<button type="button" class="${cls}" data-go="playMove:${a}" ${off ? 'disabled' : ''} ${label ? 'aria-label="' + esc(label) + '"' : ''}>${content}</button>`;
}
function stagePin(a, x, y, label, extra = '') {
  return `<button class="stagePin ${extra}" style="left:${x}%;top:${y}%" data-go="playMove:${a}" aria-label="${label}"></button>`;
}
function littleWood(n, r) {
  const p = woodCoords(n, r);
  return cutSvg(
    74,
    70,
    p
      .map(([x, y], i) => {
        const l = 37 + (x - (Math.min(...p.map((t) => t[0])) + Math.max(...p.map((t) => t[0]))) / 2) * 22,
          t = 35 + (y - (Math.min(...p.map((t) => t[1])) + Math.max(...p.map((t) => t[1]))) / 2) * 22;
        return (
          cutRect(l - 10.6, t - 10.6, 21.2, 21.2, 3, woodColors[n]) +
          (i ? '' : dotCut(l, t, 5, '#fff6d0') + dotCut(l, t, 2.5, '#263f42'))
        );
      })
      .join(''),
  );
}
function woodScreen(b) {
  return `<div class="woodTable"><div class="woodTray" style="--width:${b.w}">${b.cells
    .map((n, j) => {
      const mark = n === -2 ? (b.w === 4 ? 'Pfosten' : 'Rad') : n === -1 ? 'frei' : woodNames[n];
      const item =
        n === -2
          ? cutSvg(
              54,
              54,
              dotCut(27, 27, 22, '#d9aa67') +
                dotCut(27, 27, 17, '#724629') +
                (b.w === 4
                  ? dotCut(27, 27, 15, '#e1aa6e') +
                    dotCut(27, 27, 12, '#b67342') +
                    dotCut(27, 27, 9, '#d69351')
                  : cutPath('M13 27H41M27 13V41M17 17L37 37M17 37L37 17', 'none', '#fdcf8c', 3)) +
                dotCut(27, 27, 4, '#663f2c'),
            )
          : n >= 0
            ? cutSvg(
                54,
                54,
                cutRect(0, 0, 54, 54, 5, woodColors[n]) +
                  cutPath('M4 10Q18 14 50 9M6 45Q29 39 48 44', 'none', '#fff7cc66', 2) +
                  cutText(27, 33, ['✤', '●', '≡', '═'][n], '#fff9e3', 22),
              )
            : '';
      return boardTap(
        j,
        item,
        'woodSpot',
        String.fromCharCode(65 + (j % b.w)) + (1 + Math.floor(j / b.w)) + ' · ' + mark,
      );
    })
    .join(
      '',
    )}</div></div><div class="handTools">${woodNames.map((s, n) => boardTap(n + 20, littleWood(n, b.turns[n]), 'piece ' + (b.piece === n ? 'chosen' : ''), s, b.cells.includes(n))).join('')}</div>${boardTap(24, '↻ Drehen', 'btn', 'Gewähltes Holz drehen', b.piece < 0)}`;
}
const toneStrip = (arr) =>
  `<div class="notes">${arr.map((j) => `<span>${instruments[j]} ${toneNames[j]}</span>`).join('')}</div>`;
function soundBoard(b, custom = false) {
  return `<div class="stagePanel">${custom ? '' : toneStrip([0, 2, 1, 2])}<div class="bells">${toneNames.map((t, j) => boardTap(j, cutSvg(92, 88, cutPath('M5 33Q11 78 46 78Q82 78 87 33Z', ['#70b5a2', '#79a9d1', '#cd8968'][j]) + cutPath('M5 33Q46 18 87 33Q46 49 5 33', '#2f4547', '#ffcf80', 4) + cutPath('M13 47Q47 59 79 47', 'none', '#ffefbc', 3) + (j === 0 && save.done.SQ02 ? cutPath('M37 67Q35 53 56 56Q55 71 37 67', '#fede70') : '') + cutText(46, 19, instruments[j], '#ffecb9', 22)) + t, 'bell')).join('')}</div>${b.path.length ? toneStrip(!custom && shadowSolved(2, b) ? theaterCall() : b.path) : '<p>Dein Echo …</p>'}</div>`;
}
function mirrorView(b) {
  const [a, c, e] = b.rot;
  const ms = [
    [210, 156],
    [210, 43],
    [360, 43],
  ];
  let d = 'M46 156H210' + (!a ? 'V220' : 'V43' + (!c ? 'H34' : 'H360' + (e ? 'V194' : 'V0')));
  return (
    '<div class="plate">' +
    cutSvg(
      420,
      232,
      twinkles(420, 230) +
        cutRect(20, 131, 31, 50, 5, save.done.SQ04 ? '#e46855' : '#bf8045') +
        cutRect(24, 138, 23, 36, 3, '#ffec89') +
        (save.done.SQ04 ? cutPath('M21 142H49M21 152H49M21 162H49M21 172H49', 'none', '#c95748', 2) : '') +
        cutPath('M24 128L35 115L48 128', '#dfbc84') +
        cutPath(d, 'none', '#ffcd6978', 13) +
        cutPath(d, 'none', '#fff7af', 4) +
        cutRect(307, 186, 100, 39, 5, a && c && e ? '#fff5b7' : '#98a2ae') +
        cutGroup(357, 208, 0.34, shadowBird(theaterWing())) +
        cutPath('M35 42Q3 5 14 55Q17 66 35 48Q65 83 56 33Q53 22 35 42', b.moth ? '#ffc271' : '#8e98ac') +
        dotCut(35, 44, 4, '#fffbcd') +
        ms
          .map(([x, y], j) =>
            cutGroup(
              x,
              y,
              1,
              dotCut(0, 0, 24, '#355265') +
                cutPath(
                  (b.rot[j] !== 0) === (j !== 2) ? 'M-15 15L15 -15' : 'M-15 -15L15 15',
                  'none',
                  '#97dee7',
                  8,
                ),
            ),
          )
          .join(''),
      'Lampe, drei drehbare Spiegel und eine Leinwand',
    ) +
    ms
      .map(([x, y], j) =>
        stagePin(j, x / 4.2, y / 2.32, ['Spiegel in der Mitte', 'Spiegel oben', 'Spiegel rechts'][j]),
      )
      .join('') +
    '</div>'
  );
}
function trainImage(b) {
  const [first, second] = b.route;
  let d = 'M15 100H65',
    x = 385,
    y = second ? 48 : 153;
  const line = (p, on) =>
    cutPath(p, 'none', '#182735', 14) +
    cutPath(p, 'none', on ? '#e8b465' : '#759294', 6) +
    cutPath(p, 'none', on ? '#ffe9a8' : '#3e5b61', 2);
  return cutSvg(
    420,
    200,
    line(d, true) +
      line('M65 100Q90 48 110 48H155Q180 48 205 100', !!first) +
      line('M65 100Q90 153 110 153H155Q180 153 205 100', !first) +
      line('M205 100H258', true) +
      line('M258 100Q280 48 314 48H401', !!second) +
      line('M258 100Q280 153 314 153H401', !second) +
      cutText(132, 24, 'Ladegleis') +
      cutText(135, 184, 'Abkürzung') +
      cutText(350, 24, 'Archiv') +
      cutText(345, 184, 'Remise') +
      cutText(225, 82, 'Brücke', '#b5dfcd', 12) +
      [65, 258]
        .map(
          (x, j) => dotCut(x, 100, 15, '#f3c27b') + cutText(x, 106, b.route[j] ? '↗' : '↘', '#23444b', 20),
        )
        .join('') +
      cutGroup(
        b.ride ? x : 32,
        b.ride ? y : 100,
        1,
        cutRect(-20, -20, 36, 20, 3, '#ca674e') +
          cutRect(-17, -32, 19, 17, 3, '#ffdf84') +
          dotCut(-10, 1, 7, '#152237') +
          dotCut(10, 1, 7, '#152237'),
      ) +
      cutGroup(
        b.ride ? (first ? 334 : 130) : 130,
        b.ride && first ? y : 48,
        1,
        minePlay(5)
          ? cutGroup(0, -2, 0.34, stageWagon(false))
          : cutRect(-18, -20, 36, 20, 3, '#ce9957') +
              cutPath('M-16 -18L16 -2M16 -18L-16 -2', 'none', '#fbe59b', 3),
      ),
    'Strecke vom Depot zum Archiv',
  );
}
function sequenceBoard(i, b) {
  const cards = i === 7 ? sceneNames : seatNames;
  const items = [2, 0, 3, 1]
    .map((n) =>
      boardTap(
        n,
        cutSvg(80, 60, cutGroup(40, i === 7 ? 30 : 55, 1, i === 7 ? playPicture(n) : paperSeat(n))) +
          '<span>' +
          cards[n] +
          '</span>',
        'littleCard',
        cards[n],
        b.path.includes(n),
      ),
    )
    .join('');
  return (
    '<div class="stagePanel"><div class="lineCards">' +
    [0, 1, 2, 3]
      .map((j) => '<div>' + (b.path[j] === undefined ? '·' : cards[b.path[j]]) + '</div>')
      .join('') +
    '</div><div class="lineCards">' +
    items +
    '</div></div>'
  );
}
function riverCards(b) {
  return (
    '<div class="riverGame"><div class="riverEdge"><span>Quelle →</span><span>← Anleger</span></div><div class="riverTiles">' +
    b.rot
      .map((r, j) =>
        boardTap(
          j,
          cutSvg(
            100,
            100,
            cutRect(0, 0, 100, 100, 2, '#b3c18d') +
              dotCut(20, 23, 11, '#72986c') +
              dotCut(32, 18, 8, '#46775e') +
              '<g transform="rotate(' +
              90 * r +
              ' 50 50)">' +
              ['#f5dfad', '#44999e', '#80c7c4']
                .map((c, k) =>
                  cutPath(
                    j % 2 ? (j === 1 ? 'M-3 50Q50 50 50 103' : 'M50 -3Q50 50 -3 50') : 'M-3 50H103',
                    'none',
                    c,
                    [39, 27, 9][k],
                  ),
                )
                .join('') +
              '</g>',
          ),
          'tileRiver',
          'Flussstück ' + ['oben links', 'oben rechts', 'unten links', 'unten rechts'][j],
        ),
      )
      .join('') +
    '</div></div>'
  );
}

function cargoView(b) {
  const tilt = loadTilting(b),
    boxes = ['Boden', 'Lichtkasten', 'Figuren'];
  let l = 0,
    r = 0;
  const boat =
    cutPath('M-150 -18Q-50 12 150 -18L124 21H-115Z', '#9a6040', '#ffd17a', 3) +
    cutPath('M0 -63V17', 'none', '#f8db94', 4) +
    cutPath('M0 -63L28 -55L0 -47', '#cb7053') +
    b.cargo
      .map((v, j) =>
        v
          ? cutGroup(
              v * 77,
              -13 - (v < 0 ? l++ : r++) * 26,
              1,
              cutRect(-49, -24, 98, 25, 4, ['#dea448', '#72bfb0', '#ce9073'][j]) +
                cutText(0, -7, boxes[j], '#102e38', 14),
            )
          : '',
      )
      .join('');
  const edge = tilt === 0 ? 'im Gleichgewicht' : tilt < 0 ? 'links schwerer' : 'rechts schwerer';
  return (
    '<div class="plate">' +
    cutSvg(
      420,
      166,
      twinkles(420, 95) +
        cutPath('M0 114Q50 104 105 114T210 114T315 114T420 114V166H0Z', '#428689') +
        `<g transform="translate(210 111) rotate(${tilt * 1.95})">${boat}</g>` +
        cutPath('M15 111H405', 'none', '#bfebe4', 2) +
        cutText(210, 155, edge),
      'Fähre · ' + edge,
    ) +
    '</div>' +
    boxes
      .map(
        (v, j) =>
          '<div class="cargoTools">' +
          boardTap(j * 2, '← Links', b.cargo[j] < 0 ? 'chosen' : 'btn', v + ' links') +
          '<b>' +
          v +
          ' ' +
          'Ⅰ'.repeat(3 - j) +
          '</b>' +
          boardTap(j * 2 + 1, 'Rechts →', b.cargo[j] > 0 ? 'chosen' : 'btn', v + ' rechts') +
          '</div>',
      )
      .join('')
  );
}
function starView(b) {
  const s = [0.68, 1, 1.26][b.size];
  let sky =
    twinkles(420, 225) +
    bowPositions
      .map(([x, y], j) => dotCut(210 + (x - 210) * 0.8, 112 + (y - 100) * 0.8, 5, '#fff2b0'))
      .join('') +
    dotCut(134, 65.6, 10, '#ffc980') +
    cutPath('M286 147.4L297 158.4L286 169.4L275 158.4Z', '#ffc980');
  sky += `<g transform="translate(210 112) rotate(${b.angle * 45}) scale(${s})"><circle r="87" fill="#c0edef0e" stroke="#90cfd780" stroke-width="2"/><circle cx="-76" cy="-46.4" r="16" stroke="#9de4d9" stroke-width="4" fill="none"/>${cutPath('M76 25L97 46.4L76 67L55 46.4Z', 'none', '#9de4d9', 4)}</g>`;
  return (
    '<div class="plate">' +
    cutSvg(420, 225, sky, 'Gelbe Sterne und türkisfarbene Ringe für Kreis und Raute') +
    '</div><div class="handTools">' +
    boardTap(0, '↶ Links', 'btn') +
    boardTap(2, 'Größe · ' + ['klein', 'mittel', 'groß'][b.size], 'btn') +
    boardTap(1, 'Rechts ↷', 'btn') +
    '</div>'
  );
}
function shadowScreen(i, b) {
  switch (i) {
    case 1:
    case 5:
      return woodScreen(b);
    case 2:
      return soundBoard(b);
    case 3:
      return (
        '<div class="plate cutLight">' +
        cutSvg(
          420,
          228,
          dotCut(201, 114, 106, '#fff0bd') +
            cutPath('M350 178V64', 'none', '#714635', 5) +
            cutPath('M349 65L396 78L349 96Z', '#b44d33') +
            cutGroup(203, 114, 1.16, shadowBird(b.rot)),
          'Ein Spatz mit beweglichen Gelenken vor einem Wimpel',
        ) +
        '</div><div class="handTools">' +
        ['Kopf', 'Schwanz', 'Flügel'].map((s, j) => boardTap(j, '↻ ' + s, 'btn')).join('') +
        '</div>'
      );
    case 4:
      return mirrorView(b);
    case 6:
      return (
        '<div class="plate">' +
        trainImage(b) +
        '</div><div class="handTools">' +
        boardTap(0, b.route[0] ? '↗ Ladegleis' : '↘ Abkürzung', 'btn') +
        boardTap(1, b.route[1] ? '↗ Archiv' : '↘ Remise', 'btn') +
        boardTap(2, 'Losfahren', 'primary') +
        '</div>'
      );
    case 7:
      return sequenceBoard(i, b);
    case 8:
      return riverCards(b);
    case 9:
      return cargoView(b);
    case 10:
      return b.called
        ? sequenceBoard(i, b)
        : '<div class="stagePanel">' +
            cutSvg(
              420,
              110,
              [0, 1, 2].map((n, j) => cutGroup(72 + 92 * j, 91, 1.4, paperSeat(n))).join('') +
                cutText(348, 84, '?', '#ffe592', 36),
            ) +
            toneStrip(theaterCall()) +
            boardTap(4, minePlay(2) ? 'Deinen Schalenruf spielen' : 'Selas Ruf spielen', 'btn') +
            '</div>';
    case 11:
      return starView(b);
    case 12:
      return (
        '<div class="plate">' +
        cutSvg(
          420,
          200,
          twinkles(420, 190) + (minePlay(11) ? starGuide() : '') + theaterBow(drawnEdges(b.path), b.path),
          'Sieben Sterne, verbunden durch acht Linien',
        ) +
        bowPositions
          .map(([x, y], j) =>
            stagePin(
              j,
              x / 4.2,
              y / 2,
              [
                'Links außen',
                'Links oben',
                'Links unten',
                'Mitte',
                'Rechts oben',
                'Rechts unten',
                'Rechts außen',
              ][j],
              j === b.path.at(-1) ? 'on' : j === b.path[0] ? 'start' : '',
            ),
          )
          .join('') +
        '</div>'
      );
  }
}
function performanceCut(j) {
  const evening = j >= 2;
  const stageWood = minePlay(1) ? replayPlay(1, save.theater.gifts[1]).cells : [],
    row = stageWood.length ? stageWood.filter((v) => v >= 0) : Array(11).fill(-1);
  let art =
    cutRect(0, 0, 660, 330, 0, evening ? '#213553' : '#edb573') +
    twinkles(660, 200) +
    dotCut(j === 2 ? 120 : 505, 83, 40, evening ? '#ffe9b7' : '#fff4c2') +
    cutPath('M0 213L160 122L260 179L419 111L660 205V330H0Z', evening ? '#364962' : '#af8e67') +
    cutPath('M0 196Q118 135 260 219Q404 159 660 209V330H0Z', evening ? '#173a45' : '#48615a');
  if (j === 0) {
    art += cutGroup(158, 211, 0.84, benchCut());
    if (minePlay(5) || minePlay(6)) art += cutGroup(442, 228, 0.8, stageWagon());
  }
  if (minePlay(4)) art += cutPath('M95 237L224 47H428L558 237Z', '#fff2c215');
  if (j === 1)
    art +=
      cutPath(
        minePlay(8) ? 'M40 195Q600 172 535 212Q500 233 45 235V258H40' : 'M0 211H660V250H0Z',
        '#6cb6ba',
      ) + (minePlay(9) ? cutGroup(346, 220, 0.88, littleBoat()) : '');
  if (j === 2)
    art += minePlay(12)
      ? cutGroup(132, 41, 0.94, theaterTrail())
      : minePlay(11)
        ? cutGroup(132, 41, 0.94, theaterBow([]))
        : [0, 1, 2].map((v) => dotCut(250 + 80 * v, 112 - (v % 2) * 50, 6, '#ffe293')).join('');
  if (j === 3)
    art +=
      cutGroup(362, 235, 1.8, benchCut()) +
      (minePlay(12) ? cutGroup(grown().arch && grown().lit ? 145 : 309, 49, 0.24, theaterBow()) : '');
  const [x, y] = [
    [260, 111],
    [400, 90],
    [165, 190],
    [346, 212],
  ][j];
  art +=
    '<g class="flightCut">' +
    cutGroup(
      x,
      y,
      j === 3 ? 0.44 : j === 2 ? 0.54 : 0.68,
      shadowBird(theaterWing(), evening ? '#f2cd84' : '#1f2c36', evening ? '#4a2d28' : '#ffda83'),
    ) +
    '</g>';
  art +=
    row.map((n, k) => cutRect(0 + k * 60, 240, 59, 15, 2, woodColors[n] || '#b47d59')).join('') +
    cutRect(0, 255, 660, 75, 0, '#1b2433');
  for (let s of [0, 1])
    art += `<g transform="translate(${660 * s} 0) scale(${s ? -1 : 1} 1)">${cutPath('M0 0H224Q160 45 69 141Q105 213 118 268H0Z', '#8f3841', '#df9957', 4) + cutPath('M20 0L42 140L63 267M77 0L56 140L91 260M139 0L64 135', 'none', '#5b2938', 12) + cutPath('M24 144L79 134', 'none', '#ffcb63', 10)}</g>`;
  art += cutPath(
    'M0 0H660V22Q575 68 495 20Q410 68 330 20Q245 68 165 20Q80 68 0 22Z',
    '#a34549',
    '#eeb366',
    4,
  );
  if (save.done.SQ04)
    for (let x of [51, 609])
      art += cutGroup(
        x,
        87,
        1,
        cutPath('M0 -66V-28', 'none', '#ffcb63', 2) +
          cutRect(-14, -29, 28, 44, 12, '#ffc471') +
          cutPath('M-14 -18H14M-14 -8H14M-14 3H14', 'none', '#c95748', 3) +
          cutRect(-10, -32, 20, 6, 2, '#763f35') +
          cutRect(-10, 14, 20, 6, 2, '#763f35'),
      );
  if (grown().lit) {
    const v = grown(),
      c = homeColors[v.theme];
    if (j === 3 && v.arch) {
      art +=
        '<g class="seventhLight archScene">' +
        cutGroup(
          180,
          7,
          0.75,
          cutPath('M100 310V226M300 226V310', 'none', '#ac6a43', 9) + archArt(v.arch, false),
        ) +
        '</g>';
    } else
      art +=
        '<g class="seventhLight">' +
        cutGroup(
          53,
          195,
          1,
          cutPath('M0 -63V-31', 'none', '#ffda7e', 3) +
            dotCut(0, 0, 49, c + '55') +
            cutRect(-25, -30, 50, 59, 17, c) +
            cutRect(-20, -28, 40, 55, 14, '#fff2bc') +
            cutGroup(0, 0, 0.49, shadeMotif(v.shape, '#a35237')) +
            cutRect(-21, -33, 42, 7, 3, '#562d30') +
            cutRect(-21, 25, 42, 7, 3, '#562d30') +
            country
              .filter(found)
              .map((r) => dotCut((r - 3.5) * 6.5, 28, 2, '#ffec92'))
              .join('') +
            cutPath('M0 32L-4 44H4Z', '#ffc66a'),
        ) +
        '</g>';
  }
  const seats = minePlay(10) ? [0, 1, 2, 3] : [0, 3];
  return cutSvg(
    660,
    330,
    art +
      seats
        .map((n, k) => cutGroup(330 + (k - (seats.length - 1) / 2) * 89, 318, 1.05, paperSeat(n)))
        .join(''),
    'Schattentheater · ' + sceneNames[j],
  );
}

function stageWagon(locomotive = true) {
  let body =
    cutRect(-56, -10, 112, 12, 2, '#763f35') + dotCut(-34, 4, 10, '#223645') + dotCut(34, 4, 10, '#223645');
  if (minePlay(5)) {
    const cells = replayPlay(5, save.theater.gifts[5]).cells;
    body += cells
      .map((n, k) =>
        n < 0 ? '' : cutRect(-49 + (k % 5) * 20, -58 + Math.floor(k / 5) * 16, 19, 15, 2, woodColors[n]),
      )
      .join('');
  }
  if (locomotive && minePlay(6))
    body +=
      cutRect(56, -28, 48, 30, 4, '#c96849') +
      cutRect(58, -55, 24, 28, 2, '#f3c470') +
      cutRect(91, -45, 10, 19, 1, '#243544') +
      dotCut(70, 4, 9, '#243544') +
      dotCut(95, 4, 9, '#243544');
  return body;
}
function starGuide() {
  return (
    '<circle cx="115" cy="42" r="20" fill="#58b79b44" stroke="#99dacf" stroke-width="2"/>' +
    cutPath('M305 137L326 158L305 179L284 158Z', '#58b79b44', '#99dacf', 2)
  );
}
function theaterTrail() {
  const path = replayPlay(12, save.theater.gifts[12]).path;
  return (
    (minePlay(11) ? starGuide() : '') +
    theaterBow([]) +
    `<path class="starTrail" d="M${path.map((j) => bowPositions[j].join(',')).join(' L')}" stroke="#ffdf72" stroke-width="4" stroke-linejoin="round" fill="none"/>`
  );
}

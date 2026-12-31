// Jede Etappe hat testbare Bedingungen und einen fachlichen Rückweg.
const tasks = {},
  abs = Math.abs,
  eq = (x, y) => Number.isFinite(x) && Math.abs(x - y) < 1e-8;
function readNum(s) {
  s = String(s ?? '')
    .trim()
    .replaceAll('−', '-')
    .replaceAll(',', '.')
    .replace(/\s*\/\s*/g, '/');
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(s) || s.length > 30)
    return NaN;
  const [n, d = 1] = s.split('/').map(Number);
  return d !== 0 && Number.isFinite(n / d) ? n / d : NaN;
}
const N = (label, ans, test) => ({ label, ans, test }),
  M = (...a) => a.map((v, i) => N('$' + ['a', 'd', 'e'][i] + '$', v)),
  C = (label, ans, ...others) => ({ label, ans, options: [ans, ...others] }),
  F = (s, ...a) => s.split('|').map((l, i) => N(l, a[i])),
  T = (text, fields, why, extra = {}) => ({ text, fields, why, ...extra }),
  V = (a, d, e) => [a, -2 * a * d, a * d * d + e],
  val = ([a, b, c], x) => a * x * x + b * x + c,
  sol = (a, d, e) => ({ curves: [V(a, d, e)] }),
  vert = 'Baue den Term $a(x-d)^2+e$ aus seinen drei Parametern.',
  norm = 'Gib die Koeffizienten von $ax^2+bx+c$ an.',
  normal = (text, a, b, c, why) =>
    T(text + ' ' + norm, F('$a$|$b$|$c$', a, b, c), why, { after: { curves: [[a, b, c]] }, form: 'n' }),
  vertex = (text, a, d, e, why) =>
    T(text + ' ' + vert, M(a, d, e), why, { after: sol(a, d, e), form: 'v' }),
  row = (xs, answers) => xs.map((x, i) => N('$f(' + x + ')$', answers[i])),
  draw = (text, xs, coeff, range, why) =>
    T(
      text,
      row(
        xs,
        xs.map((x) => val(coeff, x)),
      ),
      why,
      { plot: { xs, range, curves: [] }, after: { curves: [coeff], range } },
    ),
  curves = (...curves) => ({ curves }),
  add = (id, ...steps) => (tasks[id] = steps),
  triples = (n) =>
    Array.from({ length: n }, (_, i) => 'ABC'[i]).flatMap((l) =>
      ['a', 'd', 'e'].map((k) => l + ' · $' + k + '$'),
    ),
  same3 = (v, i, j) => [0, 1, 2].every((k) => eq(v[i + k], v[j + k])),
  own = (text, examples, test, why) =>
    T(
      text + ' Verwende jeweils $a(x-d)^2+e$.',
      triples(examples.length).map((l, i) => N(l, examples.flat()[i], () => true)),
      why,
      {
        form: 'multi',
        group(v) {
          let cs = [];
          for (let i = 0; i < v.length; i += 3) {
            let [a, d, e] = v.slice(i, i + 3);
            if (eq(a, 0))
              return 'Bei Entwurf ' + 'ABC'[i / 3] + ' muss der Vorfaktor von null verschieden sein.';
            if (!test(a, d, e, i / 3)) return 'Prüfe Entwurf ' + 'ABC'[i / 3] + '. ' + why;
            if (cs.some((j) => same3(v, i, j)))
              return 'Zwei Entwürfe sind identisch. Ändere einen freien Parameter.';
            cs.push(i);
          }
          return '';
        },
        dynamic: (v) => curves(...examples.map((_, i) => V(...v.slice(i * 3, i * 3 + 3)))),
      },
    ),
  chooseSym = C(
    'Warum liegen die Punkte paarweise gleich hoch?',
    'Entgegengesetzte Zahlen haben dasselbe Quadrat.',
    'Ein negatives Argument gibt immer einen negativen Wert.',
    'Bei jedem Schritt steigt die Höhe gleich stark.',
  ),
  square = 'Setze auch negative Zahlen in Klammern ein. Quadriere zuerst, multipliziere danach.',
  signRule =
    'Bestimme, bei welcher Zahl die Klammer null wird. Dies ist die waagerechte Lage des Scheitels.',
  expand = 'Nutze $(x+u)^2=x^2+2ux+u^2$. Multipliziere jeden Term in der Klammer mit dem Vorfaktor.',
  complete =
    'Klammere zuerst $a$ aus den beiden Termen mit $x$ aus. Halbiere dann den Koeffizienten von $x$ in der Klammer und ergänze sein Quadrat. Gleiche die Ergänzung wieder aus.',
  roots =
    'Setze den Term gleich null. Ein positives Quadrat hat zwei mögliche Ausgangszahlen. Ein reelles Quadrat ist nie negativ.',
  probe =
    'Setze die waagerechte Koordinate ein und vergleiche den berechneten Wert mit der gemeldeten Höhe.',
  area =
    'Bestimme zuerst die gesamte Länge der parallelen Seiten. Die Fläche berechnest du als Produkt der zwei Seitenlängen.',
  height =
    'Der Scheitel einer nach unten geöffneten Parabel ist ihr höchster Punkt. Die Starthöhe bestimmst du mit $x=0$.';
add(
  'Q01',
  T(
    'Berechne die fehlenden Höhen mit $f(x)=2x^2$ und trage sie in die Tabelle ein. Dabei ist $x$ die Stelle am Bach und $f(x)$ die Höhe.',
    row([-3, -2, -1, 0, 1, 2, 3], [18, 8, 2, 0, 2, 8, 18]),
    square,
    { table: true },
  ),
  draw(
    'Setze für $f(x)=2x^2$ die sieben Steine als Kreuze in den Plan. Die Tabelle aus dem ersten Schritt hilft dir dabei.',
    [-3, -2, -1, 0, 1, 2, 3],
    [2, 0, 0],
    [-4, 4, -2, 20],
    'Lies zuerst die waagerechte Koordinate ab. Setze das Kreuz dann über dieser Stelle in die berechnete Höhe.',
  ),
  T(
    'Berechne die Höhe für den nächsten Stein bei $x=-4$ mit $f(x)=2x^2$. Begründe, warum Neri die andere Seite spiegeln kann.',
    [N('Höhe bei $x=-4$', 32), chooseSym],
    square,
    {
      plot: sol(2, 0, 0),
    },
  ),
);
const cups = [
  [1, 0, 0],
  [2, 0, 0],
  [0.5, 0, 0],
  [-1, 0, 0],
];
add(
  'Q02',
  ...['x^2', '2x^2', '0{,}5x^2', '-x^2'].map((term, i) =>
    draw(
      'Zeichne den Querschnitt $' + 'fghi'[i] + '(x)=' + term + '$ über drei Stützpunkte.',
      [-2, 0, 2],
      cups[i],
      [-3, 3, -5, 9],
      square,
    ),
  ),
  T(
    'Vergleiche $f(x)=x^2$, $g(x)=2x^2$, $h(x)=0{,}5x^2$ und $i(x)=-x^2$.',
    [
      C('Gleiche Breite', '$f$ und $i$', '$g$ und $h$', '$f$ und $h$'),
      C('Schmalste Schale', '$g$', '$i$', '$h$', '$f$'),
      N('Eigener positiver Faktor für eine noch schmalere Schale', 3, (a) => a > 2),
    ],
    'Je größer der Betrag von $a$, desto schmaler der Graph. Das Vorzeichen bestimmt die Öffnung.',
    {
      plot: { curves: cups, labels: ['f', 'g', 'h', 'i'], range: [-3, 3, -5, 9] },
      dynamic: (v) => sol(v[2], 0, 0),
    },
  ),
);
add(
  'Q03',
  T(
    'Bestimme die Einstellungen für den Lichtbogen $f(x)=-2(x-3)^2+4$ über dem Zifferblatt.',
    [
      ...F('Achse $x=$|Scheitelhöhe|Faktor $a$|$f(0)$', 3, 4, -2, -14),
      C('Form gegenüber $x^2$', 'schmaler, nach unten', 'breiter, nach unten', 'schmaler, nach oben'),
      C('Extremwert', 'Maximum', 'Minimum'),
    ],
    signRule + ' Setze für den Schnitt mit der senkrechten Achse $x=0$ ein.',
    { after: sol(-2, 3, 4) },
  ),
);
const gates = ['x^2+4', 'x^2-3', '(x-5)^2', '(x+2)^2', '3(x-2)^2+1', '-0{,}5(x+4)^2-3'];
add(
  'Q04',
  ...[
    [1, 0, 4],
    [1, 0, -3],
    [1, 5, 0],
    [1, -2, 0],
    [3, 2, 1],
    [-0.5, -4, -3],
  ].map((a, i) =>
    vertex(
      'Stelle den Spiegel für das Tor $' +
        gates[i] +
        '$ ein. Ein positives $d$ verschiebt nach rechts, ein positives $e$ nach oben.',
      ...a,
      signRule,
    ),
  ),
  T(
    'Begründe die Verschiebung von $(x+3)^2$.',
    [
      C(
        'Welche Aussage passt?',
        'Bei $x=-3$ wird die Klammer null.',
        'Das Plus verschiebt den Graphen nach rechts.',
        'Der Scheitel liegt drei Einheiten höher.',
      ),
    ],
    signRule,
  ),
);
add(
  'Q05',
  ...[
    ['Verschiebe die Normalparabel um $4$ nach oben.', 1, 0, 4],
    ['Verschiebe die Normalparabel um $3$ nach links.', 1, -3, 0],
    [
      'Strecke die Normalparabel in senkrechter Richtung mit Faktor $2$ und verschiebe sie um $5$ nach unten.',
      2,
      0,
      -5,
    ],
    ['Baue einen Bogen mit $S(-3|2)$ und $a=-0{,}5$.', -0.5, -3, 2],
    [
      'Spiegle die Normalparabel an der $x$-Achse, strecke mit Faktor $3$ und verschiebe um $2$ nach rechts und $4$ nach oben.',
      -3,
      2,
      4,
    ],
  ].map(([s, ...v]) =>
    vertex(
      s,
      ...v,
      'Der Scheitel ist $S(d|e)$. Eine Spiegelung an der waagerechten Achse kehrt das Vorzeichen von $a$ um.',
    ),
  ),
);
const mirrors = [
    [2, 2, 1],
    [1, -2, 1],
    [0.5, 2, 1],
    [-1, 2, 1],
    [1, 2, 1],
  ],
  mirrorOpts = ['$2(x-2)^2+1$', '$(x+2)^2+1$', '$0{,}5(x-2)^2+1$', '$-(x-2)^2+1$', '$(x-2)^2+1$'];
add(
  'Q06',
  ...mirrors.map(([a, d, e], i) =>
    T(
      'Lies den hervorgehobenen Graphen ' + 'ABCDE'[i] + ' ab. Ordne ihm eine Tafel und zwei Merkmale zu.',
      [
        C('Passender Term', mirrorOpts[i], ...mirrorOpts.filter((_, j) => i !== j)),
        ...F('Achse $x=$|Faktor $a$', d, a),
      ],
      'Vergleiche zuerst die Lage des Scheitels. Gehe von dort eine Einheit nach rechts. Die Höhenänderung ergibt $a$.',
      { plot: { curves: mirrors.map((v) => V(...v)), range: [-5, 6, -3, 9], focus: i } },
    ),
  ),
  T(
    'Welche Lichtzeichen besitzen denselben Scheitel?',
    [C('Wähle die vollständige Gruppe.', 'A, C, D und E', 'A, B und C', 'A und E', 'B, C und D')],
    signRule,
    { plot: { curves: mirrors.map((v) => V(...v)), range: [-5, 6, -3, 9] } },
  ),
);
function points(term, coef, pts) {
  return pts.map(([x, y], i) => {
    let v = val(coef, x);
    return T(
      'Prüfe den Kristall $' + 'ABCDE'[i] + '(' + x + '|' + y + ')$ für $f(x)=' + term + '$.',
      [
        N('$f(' + x + ')$', v),
        C('Liegt er auf dem Graphen?', v === y ? 'Ja' : 'Nein', v === y ? 'Nein' : 'Ja'),
      ],
      probe,
      { after: { curves: [coef], points: [[x, y]] } },
    );
  });
}
add(
  'Q07',
  ...points('2(x-1)^2-3', V(2, 1, -3), [
    [1, -3],
    [2, -1],
    [3, 7],
    [-1, 5],
    [0, 1],
  ]),
  T('Berechne die fehlende Höhe mit $f(x)=2(x-1)^2-3$.', [N('$f(4)$', 15)], probe),
);
add(
  'Q08',
  T(
    'Die Förderkurve $f(x)=ax^2$ führt durch $P(3|18)$.',
    [
      ...F('Wert von $3^2$|Faktor $a$|Höhe bei $x=-2$', 9, 2, 8),
      C('Liegt $Q(-2|8)$ auf der Bahn?', 'Ja', 'Nein'),
    ],
    'Setze beide Koordinaten ein und teile die Höhe durch das Quadrat der waagerechten Koordinate.',
    { after: sol(2, 0, 0) },
  ),
);
add(
  'Q09',
  vertex(
    'Die Schiene hat den Scheitel $S(2|-3)$ und verläuft durch die Schwelle $P(4|5)$.',
    2,
    2,
    -3,
    'Nutze $5=a(4-2)^2-3$. Isoliere den Faktor durch Addition und Division.',
  ),
  draw(
    'Zeichne deine Führungskurve von $S(2|-3)$ durch $P(4|5)$ an fünf Stellen.',
    [0, 1, 2, 3, 4],
    V(2, 2, -3),
    [-1, 5, -4, 7],
    probe,
  ),
  T(
    'Weshalb brauchte Ivo den zweiten Punkt?',
    [
      C(
        'Welche Angabe fehlte?',
        'Der Scheitel allein legt die Breite und Öffnung nicht fest.',
        'Nur der zweite Punkt bestimmt die Symmetrieachse.',
        'Ein Punkt ist stets eine Nullstelle.',
      ),
    ],
    'Welche Größen erhältst du bereits aus $S(d|e)$?',
  ),
);
add(
  'Q10',
  ...[
    ['(x+3)^2', 1, 6, 9],
    ['(x-4)^2+2', 1, -8, 18],
    ['2(x-3)^2+5', 2, -12, 23],
    ['-(x+2)^2-4', -1, -4, -8],
    ['-0{,}5(x-6)^2+8', -0.5, 6, -10],
    ['\\frac32(x+4)^2-7', 1.5, 12, 17],
  ].map(([s, ...v]) => normal('Multipliziere $' + s + '$ aus.', ...v, expand)),
  T(
    'Was erkennst du an $ax^2+bx+c$?',
    [
      C('$c$ ist …', 'die Höhe bei $x=0$.', 'immer die Scheitelhöhe.', 'die Lage der Achse.'),
      C(
        '$a$ bestimmt …',
        'Öffnungsrichtung und Breite.',
        'nur die Position der Nullstellen.',
        'allein die Scheitelhöhe.',
      ),
    ],
    'Setze $x=0$ ein. Vergleiche die Rolle von $a$ mit der Scheitelpunktform.',
  ),
);
add(
  'Q11',
  ...[
    ['x^2+6x+5', 1, -3, -4],
    ['x^2-8x+3', 1, 4, -13],
    ['2x^2+8x-1', 2, -2, -9],
    ['-x^2+6x+2', -1, 3, 11],
    ['3x^2-12x+7', 3, 2, -5],
    ['-0{,}5x^2+3x-2', -0.5, 3, 2.5],
  ].map(([s, a, d, e]) => {
    let u = vertex('Ergänze zum Quadrat für $' + s + '$.', a, d, e, complete);
    u.fields.push(
      N('Rückprobe $f(0)$', a * d * d + e),
      C('Extremum', a > 0 ? 'Minimum' : 'Maximum', a > 0 ? 'Maximum' : 'Minimum'),
    );
    return u;
  }),
);
add(
  'Q12',
  vertex(
    'Lies das Archivblatt ab. Für $x=-1,0,1,2,3,4,5$ sind die Höhen der Reihe nach $15,5,-1,-3,-1,5,15$.',
    2,
    2,
    -3,
    'Nutze die Spiegelpaare, finde die niedrigste Höhe und setze einen weiteren Punkt ein.',
  ),
  normal('Wandle die wiederhergestellte Bahn $2(x-2)^2-3$ in die Normalform um.', 2, -8, 5, expand),
);
function rootTask(term, ans, abc) {
  return T(
    'Wo trifft $f(x)=' +
      term +
      '$ die Bodenlinie? Gib verschiedene Nullstellen in aufsteigender Reihenfolge ein.',
    [N('Anzahl', ans.length), ...ans.map((a, i) => N('$x_' + (i + 1) + '$', a))],
    roots,
    { after: { curves: [abc] }, zeros: true },
  );
}
add(
  'Q13',
  rootTask('x^2+4', [], [1, 0, 4]),
  rootTask('x^2-9', [-3, 3], [1, 0, -9]),
  rootTask('(x-3)^2', [3], V(1, 3, 0)),
  rootTask('-(x+2)^2+4', [-4, 0], V(-1, -2, 4)),
  rootTask('-2(x-1)^2-3', [], V(-2, 1, -3)),
);

add(
  'Q14-A',
  T(
    'Der Tunnel folgt $f(x)=-0{,}25x^2+5$. Das Fahrzeug ist $3$ m breit und $4{,}2$ m hoch. Überprüfe die mittige Fahrt. Alle Maße in Metern.',
    F('Maximale Höhe|Abstand der Ecke zur Mitte|Tunnelhöhe an der Ecke', 5, 1.5, 4.4375),
    'Halbiere die Fahrzeugbreite und setze den Abstand in den Term ein.',
    { plot: { curves: [[-0.25, 0, 5]], box: [0, 3, 4.2], range: [-5, 5, -1, 6] } },
  ),
  T(
    'Verschiebe das Fahrzeug um $0{,}5$ m nach rechts. Nutze $f(x)=-0{,}25x^2+5$ und vergleiche mit der Fahrzeughöhe $4{,}2$ m.',
    [
      ...F('Rechte Ecke bei $x=$|Tunnelhöhe dort', 2, 4),
      C(
        'Was folgt für das Modell?',
        'Nur mittig passt es von den beiden Varianten.',
        'Beide Varianten passen.',
        'In beiden Fällen ist es zu hoch.',
      ),
    ],
    'Die äußere Ecke hat den größten Abstand von der Mitte. Das Modell erlaubt keine reale Sicherheitsprüfung.',
    { plot: { curves: [[-0.25, 0, 5]], box: [0.5, 3, 4.2], range: [-5, 5, -1, 6] } },
  ),
);
add(
  'Q14-B',
  T(
    'Die Ballmitte folgt $h(x)=-0{,}15(x-3)^2+3{,}65$. Der Korb liegt bei $(5|3{,}05)$. Rechne in Metern.',
    [
      ...F('Abwurfhöhe|Maximale Höhe|Abstand beim Maximum|$h(5)$', 2.3, 3.65, 3, 3.05),
      C(
        'Welche Aussage ist zulässig?',
        'Das Modell trifft die Korbmitte. Räumliche Abweichungen bleiben offen.',
        'Ein Treffer ist in jedem Fall garantiert.',
        'Der Ball erreicht den Korb im Modell nicht.',
      ),
    ],
    height,
    { after: { curves: [V(-0.15, 3, 3.65)], range: [0, 9, 0, 5], points: [[5, 3.05]] } },
  ),
);
add(
  'Q14-C',
  T(
    'Eine Brücke ist $40$ m breit und $8$ m hoch. Lege den Ursprung am Boden fest. Wähle die Brückenmitte oder das linke Ende und baue dazu $a(x-d)^2+e$.',
    [
      N('$a$', -0.02),
      N('$d$', 0, (d) => eq(d, 0) || eq(d, 20)),
      N('$e$', 8),
      { ...C('Wo liegt dein Ursprung?', 'Mitte', 'Linkes Ende'), anyChoice: true },
    ],
    'Nutze die halbe Spannweite als Abstand eines Endes von der Achse.',
    {
      form: 'v',
      group: (v) =>
        eq(v[1], v[3] === 'Mitte' ? 0 : 20) ? '' : 'Passt die Lage des Scheitels zum gewählten Ursprung?',
      dynamic: (v) => ({ curves: [V(...v.slice(0, 3))], range: [v[1] - 22, v[1] + 22, -1, 10] }),
    },
  ),
  T(
    'Der Bogen ist $40$ m breit und $8$ m hoch. Miss jetzt vom Ursprung in der Mitte aus. Berechne die beiden Höhen in Metern.',
    F('Höhe bei $x=6$|Höhe fünf Meter vom linken Ende', 7.28, 3.5),
    'Das linke Ende liegt $20$ m links vom Ursprung. Gehe von dort nach rechts.',
  ),
  vertex(
    'Setze den Ursprung für den $40$ m breiten und $8$ m hohen Bogen ans linke Ende.',
    -0.02,
    20,
    8,
    'Der Scheitel liegt nun eine halbe Spannweite rechts vom Ursprung.',
  ),
);
add(
  'Q14-D',
  vertex('Forme die Fontäne $h(x)=-0{,}5x^2+4x+1$ um.', -0.5, 4, 9, complete),
  T(
    'Berechne die Höhen der Fontäne $h(x)=-0{,}5x^2+4x+1$ in Metern.',
    [
      ...F('Austritt|Größte Höhe|Position des Maximums|Höhe bei $x=6$', 1, 9, 4, 7),
      C(
        'Woran liest du das Maximum direkt ab?',
        'Am Scheitel der Scheitelpunktform.',
        'Am konstanten Glied der Normalform.',
        'Am Wert der ersten Nullstelle.',
      ),
    ],
    height,
    { after: { curves: [[-0.5, 4, 1]], range: [0, 10, 0, 10] } },
  ),
);
add(
  'Q14-E',
  T(
    'Für ein Rechteck an einer Hauswand hast du $24$ m Zaun für drei Seiten. Die Tiefe $x$ kommt doppelt vor. Berechne die Flächen in Quadratmetern.',
    [1, 3, 5, 8].map((x) => N('$x=' + x + '$', x * (24 - 2 * x))),
    area,
  ),
  T(
    'Probiere zwei weitere, verschiedene Tiefen für das Gehege aus. Verwende wieder $24$ m Zaun an drei Seiten. Gib für jeden Versuch Tiefe, Länge und Fläche ein.',
    F('Tiefe A|Länge A|Fläche A|Tiefe B|Länge B|Fläche B', 2, 20, 40, 4, 16, 64).map((f) => ({
      ...f,
      test: () => true,
    })),
    area,
    {
      form: 'rect',
      group: (v) => {
        for (let i of [0, 3]) {
          let [x, y, f] = v.slice(i, i + 3);
          if (!(x > 0 && y > 0 && eq(2 * x + y, 24)))
            return (
              'Prüfe bei ' +
              (i ? 'B' : 'A') +
              ', ob zwei Tiefen und eine Länge die gesamte Zaunlänge ergeben.'
            );
          if (!eq(x * y, f)) return 'Prüfe den Flächeninhalt bei ' + (i ? 'B' : 'A') + '.';
        }
        return eq(v[0], v[3]) ? 'Wähle für den zweiten Versuch eine andere Tiefe.' : '';
      },
    },
  ),
  vertex(
    'Für drei Seiten stehen $24$ m Zaun zur Verfügung. Gib die Fläche in Abhängigkeit von der Tiefe $x$ in Scheitelpunktform an.',
    -2,
    6,
    72,
    area + ' ' + complete,
  ),
  T(
    'Welche Maße liefern mit $24$ m Zaun an drei Seiten die größte Fläche? Rechne in Metern und Quadratmetern.',
    [
      ...F('Tiefe|Länge an der Wand|Fläche', 6, 12, 72),
      C('Sinnvolle Tiefen', '$0<x<12$', '$0<x<24$', '$x>0$'),
    ],
    'Beide Seiten müssen positiv sein. Berechne die Länge mit $24-2x$.',
  ),
);
add(
  'Q15-A',
  T(
    'Orven vermutet für $f(x)=2(x+3)^2-4$ den Scheitel $S(3|-4)$. Prüfe das.',
    [
      ...F('Wahrer Scheitel · $x$|Scheitelhöhe|$f(3)$', -3, -4, 68),
      C(
        'Was passiert am Scheitel?',
        'Die Klammer wird null, das positive Vielfache des Quadrats ist minimal.',
        'Die Klammer erreicht ihren größten Wert.',
        'Das Quadrat ist dort negativ.',
      ),
    ],
    signRule,
    { after: sol(2, -3, -4) },
  ),
);
add(
  'Q15-B',
  ...[
    [
      'Jede Parabel einer quadratischen Funktion hat genau eine Symmetrieachse.',
      true,
      'Die Spiegelachse ist die Senkrechte durch den Scheitel.',
      'Sie hat für jede Nullstelle eine Achse.',
    ],
    [
      'Jede quadratische Funktion hat zwei verschiedene Nullstellen.',
      false,
      '$x^2+1$ bleibt stets positiv.',
      '$x^2-1$ besitzt zwei Schnittpunkte.',
    ],
    [
      'Für $a<0$ ist die Parabel nach unten geöffnet.',
      true,
      'Das negative Vielfache eines Quadrats ist höchstens null.',
      'Der Scheitel liegt immer unterhalb der $x$-Achse.',
    ],
    [
      'Zwei Parabeln mit demselben Scheitelpunkt sind identisch.',
      false,
      '$x^2$ und $2x^2$ haben denselben Scheitel, aber unterschiedliche Breiten.',
      'Ein Scheitel legt alle drei Parameter fest.',
    ],
    [
      'Eine Parabel mit $a=-3$ ist breiter als die Normalparabel.',
      false,
      'Der Betrag des Faktors ist größer als eins, daher ist sie schmaler.',
      'Das Minuszeichen vergrößert die Breite.',
    ],
    [
      '$c$ ist in der Normalform der $y$-Achsenabschnitt.',
      true,
      'Bei $x=0$ verschwinden die beiden anderen Summanden.',
      'Die Symmetrieachse liegt immer bei $x=c$.',
    ],
    [
      'Jede nach oben geöffnete Parabel besitzt einen kleinsten Funktionswert.',
      true,
      'Der quadratische Anteil der Scheitelpunktform ist dann nichtnegativ.',
      'Ein Minimum braucht zwei Nullstellen.',
    ],
  ].map(([s, b, j, k]) =>
    T(
      '„' + s + '“',
      [
        C('Urteil', b ? 'Wahr' : 'Falsch', b ? 'Falsch' : 'Wahr'),
        C('Passende Begründung', j, k, 'Ein passender Graph reicht als Beweis für alle Fälle.'),
      ],
      'Suche einen allgemeinen Grund oder ein Gegenbeispiel. Prüfe, ob die Begründung wirklich zur Aussage passt.',
    ),
  ),
);
add(
  'Q15-C',
  own(
    'Entwirf drei verschiedene Parabeln mit $S(2|3)$.',
    [
      [1, 2, 3],
      [2, 2, 3],
      [-1, 2, 3],
    ],
    (a, d, e) => eq(d, 2) && eq(e, 3),
    'Halte die Scheitelkoordinaten fest und variiere die Öffnung.',
  ),
  own(
    'Entwirf drei verschiedene Parabeln ohne reelle Nullstellen.',
    [
      [1, 0, 1],
      [1, 1, 1],
      [-1, 2, -1],
    ],
    (a, d, e) => a * e > 0,
    'Der Graph muss oberhalb der Achse nach oben oder unterhalb nach unten öffnen.',
  ),
  own(
    'Entwirf drei verschiedene nach unten geöffnete Parabeln mit maximalem Wert $5$.',
    [
      [-1, 0, 5],
      [-2, 1, 5],
      [-3, 0, 5],
    ],
    (a, d, e) => a < 0 && eq(e, 5),
    'Beachte das Vorzeichen von $a$ und den Wert von $e$.',
  ),
  own(
    'Entwirf drei verschiedene Parabeln durch $P(0|4)$.',
    [
      [1, 0, 4],
      [-1, 0, 4],
      [1, 1, 3],
    ],
    (a, d, e) => eq(a * d * d + e, 4),
    'Setze $x=0$ in deinen Term ein. Prüfe die Höhe.',
  ),
);
add(
  'Q15-D',
  ...[
    ['Nur der Scheitel ist bekannt.', 0, 'Die Breite lässt sich noch ändern.'],
    ['Scheitel und $a$ mit $a\\ne0$ sind bekannt.', 1, 'Alle Parameter der Scheitelpunktform liegen fest.'],
    [
      'Scheitel und ein weiterer Punkt außerhalb der Symmetrieachse mit anderer Höhe sind bekannt.',
      1,
      'Durch Einsetzen des Punktes lässt sich $a$ eindeutig bestimmen.',
    ],
    [
      'Zwei Punkte mit verschiedenen waagerechten Koordinaten sind bekannt.',
      0,
      'Durch zwei Punkte können mehrere quadratische Graphen verlaufen.',
    ],
    ['Scheitel und Öffnungsrichtung sind bekannt.', 0, 'Der Betrag von $a$ kann sich noch ändern.'],
    [
      'Drei Punkte mit verschiedenen waagerechten Koordinaten liegen nicht auf einer Geraden.',
      1,
      'Sie legen die drei Koeffizienten fest und die Kurve ist keine Gerade.',
    ],
    [
      'Zum Scheitel kommt ein Punkt auf derselben Höhe außerhalb der Symmetrieachse.',
      2,
      'Die Scheitelhöhe wird nur am Scheitel erreicht.',
    ],
  ].map(([s, b, j]) => {
    let opt = ['Mehrere möglich', 'Genau eine', 'Keine möglich'];
    return T(
      s,
      [
        C('Wie viele quadratische Funktionen passen?', opt[b], ...opt.filter((_, i) => i !== b)),
        C(
          'Begründe dein Urteil.',
          j,
          'Jeder Punkt muss auf einer Achse liegen.',
          'Zwei beliebige Angaben bestimmen stets einen eindeutigen Term.',
        ),
      ],
      'Bestimme, welche der drei Parameter festliegen. Prüfe auch, ob die Bedingungen einander widersprechen.',
    );
  }),
  own(
    'Belege die Mehrdeutigkeit mit zwei Funktionen durch $(-1|2)$ und $(1|2)$.',
    [
      [2, 0, 0],
      [1, 0, 1],
    ],
    (a, d, e) => eq(d, 0) && eq(a + e, 2),
    'Beide Punkte sind gleich hoch. Nutze die Mitte als Symmetrieachse und variiere die Öffnung.',
  ),
);
add(
  'SQ01',
  T(
    'Der Blütenbogen folgt $f(x)=ax^2$ und geht durch $P(2|3)$. Bestimme $a$ und begründe die Symmetrie.',
    [N('$a$', 0.75), chooseSym],
    probe,
  ),
  draw(
    'Zeichne den Blütenbogen durch $P(2|3)$ mit Scheitel im Ursprung. Zwei Höhen liegen zwischen den Gitterlinien. Nutze dafür die Eingabefelder.',
    [-4, -1, 0, 1, 4],
    [0.75, 0, 0],
    [-5, 5, -1, 13],
    square,
  ),
);
add(
  'SQ02',
  T(
    'Pikos Schalen haben die Formen $f(x)=0{,}5x^2$ und $g(x)=2x^2$. Bestimme bei Höhe $8$ beide Ränder von links nach rechts und die Öffnungsbreiten.',
    [
      ...F('$f$ links|$f$ rechts|Breite $f$|$g$ links|$g$ rechts|Breite $g$', -4, 4, 8, -2, 2, 4),
      C(
        'Bei gleicher Höhe gilt für positive Faktoren …',
        'Je größer der Faktor, desto schmaler die Öffnung.',
        'Je größer der Faktor, desto breiter die Öffnung.',
      ),
    ],
    'Setze beide Terme gleich acht. Der Abstand der beiden Lösungen ergibt die Breite.',
    { after: curves([0.5, 0, 0], [2, 0, 0]) },
  ),
);
add(
  'SQ03',
  T(
    'Finde die Grenzen für $a>0$ in $f(x)=ax^2$. Es gilt $f(2)\\le4$ und $f(4)\\ge8$.',
    F('Kleinster Faktor|Größter Faktor', 0.5, 1),
    'Setze beide waagerechten Koordinaten ein und vergleiche die beiden Bedingungen.',
  ),
  own(
    'Gib zwei passende Farnbögen zu den beiden Bedingungen an.',
    [
      [0.5, 0, 0],
      [0.75, 0, 0],
    ],
    (a, d, e) => a >= 0.5 && a <= 1 && eq(d, 0) && eq(e, 0),
    'Beachte beide Grenzen. Der Scheitel soll im Ursprung bleiben.',
  ),
);
add(
  'SQ04',
  vertex(
    'Verschiebe $-2(x-3)^2+8$ um $4$ nach links und $1$ nach unten.',
    -2,
    -1,
    7,
    'Der Faktor bleibt gleich. Ziehe die Verschiebung von den jeweiligen Koordinaten ab.',
  ),
);
add(
  'SQ05',
  vertex(
    'Spiegle $0{,}5(x-2)^2-3$ an der $y$-Achse.',
    0.5,
    -2,
    -3,
    'Die waagerechte Koordinate wechselt ihr Vorzeichen.',
  ),
  vertex(
    'Spiegle nun den ursprünglichen Graphen $0{,}5(x-2)^2-3$ an der $x$-Achse.',
    -0.5,
    2,
    3,
    'Alle Höhen wechseln das Vorzeichen, auch die des Scheitels.',
  ),
);
add(
  'SQ06',
  T('Die Lichtfamilie $f_a(x)=a(x-2)^2+1$ soll durch $P(4|9)$ gehen.', F('$a$|$f_a(0)$', 2, 9), probe),
  own(
    'Ergänze die Lichtfamilie mit Scheitel $S(2|1)$ um eine nach oben geöffnete Kurve A und eine nach unten geöffnete Kurve B. Lasse den Faktor $2$ aus.',
    [
      [1, 2, 1],
      [-1, 2, 1],
    ],
    (a, d, e, i) => eq(d, 2) && eq(e, 1) && !eq(a, 2) && (i ? a < 0 : a > 0),
    'Wähle für A einen positiven und für B einen negativen Faktor.',
  ),
);
add(
  'SQ07',
  ...points('-0{,}5(x-1)^2+7', V(-0.5, 1, 7), [
    [3, 5],
    [-1, 4],
    [1, 7],
    [5, 1],
  ]),
);
add(
  'SQ08',
  T(
    'Kobis Baupläne nennen $f(x)=a(x+1)^2+2$, $P(1|10)$ und $Q(2|11)$. Welche Faktoren ergeben sich getrennt?',
    F(
      '$a$ aus P|$a$ aus Q|Höhe bei $x=2$ mit dem Faktor aus P|Höhe bei $x=1$ mit dem Faktor aus Q',
      2,
      1,
      20,
      6,
    ),
    probe,
  ),
  T(
    'Wie soll Kobi mit den beiden Meldungen umgehen?',
    [
      C(
        'Wähle den fachlich passenden Rat.',
        'Erneut messen. Die Daten widersprechen sich und keine Quelle ist sicherer.',
        'Immer den größeren Faktor verwenden.',
        'Den Mittelwert als exakte Lösung eintragen.',
      ),
    ],
    'Beide Angaben müssten denselben Faktor ergeben.',
  ),
);
add(
  'SQ09',
  T(
    'Der Scheitel liegt bei $S(1|2)$. Für $x=3$ ist jede gemessene Höhe zwischen $6$ und $10$ einschließlich möglich.',
    [
      ...F('Kleinster Faktor $a$|Größter Faktor $a$', 1, 2),
      N('Ein innerer Wert für $a$', 1.5, (n) => n > 1 && n < 2),
      C('Folgerung', 'Eine ganze Familie passt.', 'Die Randwerte sind die einzigen Lösungen.'),
    ],
    'Setze $x=3$ ein. Vergleiche den Term mit der oberen und der unteren Grenze.',
    { after: curves(V(1, 1, 2), V(2, 1, 2)) },
  ),
);
add(
  'SQ10',
  normal('Tilda liest $-2(x-3)^2+5=-2x^2-13$. Korrigiere die rechte Seite.', -2, 12, -13, expand),
  T(
    'Prüfe die alte Zeile $-2(x-3)^2+5=-2x^2-13$ bei $x=1$. Vergleiche beide Seiten.',
    [
      ...F('Linke Seite|Alte rechte Seite', -3, -15),
      C(
        'Eine Abweichung …',
        'widerlegt die Gleichheit.',
        'ist bedeutungslos.',
        'beweist die Gleichheit an anderen Stellen.',
      ),
    ],
    probe,
  ),
);
add(
  'SQ11',
  vertex('Markiere den höchsten Punkt von $-3x^2+12x-7$ durch quadratische Ergänzung.', -3, 2, 5, complete),
  T(
    'Warum ist Fios Scheitel der höchste Punkt?',
    [
      C(
        'Begründung',
        'Der negative Faktor macht den quadratischen Anteil höchstens null.',
        'Der lineare Koeffizient ist positiv.',
        'Quadrate sind immer negativ.',
      ),
    ],
    height,
  ),
);
add(
  'SQ12',
  rootTask('2(x-1)^2-8', [-1, 3], V(2, 1, -8)),
  rootTask('2(x-1)^2', [1], V(2, 1, 0)),
  rootTask('2(x-1)^2+2', [], V(2, 1, 2)),
  T(
    'Verschiebe $2(x-1)^2-8$ senkrecht bis zur ersten Berührung der Achse.',
    [
      N('Verschiebung nach oben', 8),
      C(
        'Was gilt dann?',
        'Die Scheitelhöhe ist null.',
        'Der Faktor ist null.',
        'Die Parabel öffnet sich nach unten.',
      ),
    ],
    roots,
  ),
);
add(
  'SQ13',
  normal(
    'Alle vier Seiten eines Gartens werden mit insgesamt $24$ m Zaun begrenzt. Stelle die Fläche in Abhängigkeit von einer Seitenlänge $x$ dar.',
    -1,
    12,
    0,
    area,
  ),
  T(
    'Bestimme das größte Rechteck mit Umfang $24$ m. Längen in Metern, Fläche in Quadratmetern.',
    [
      ...F('Seite $x$|Seite $y$|Fläche', 6, 6, 36),
      C('Zulässige Seitenlängen', '$0<x<12$', '$0<x<24$', '$x>12$'),
    ],
    complete,
  ),
);
add(
  'SQ14',
  T(
    'Pavos Modellbogen hat die Höhe $h(x)=-0{,}25(x-4)^2+4$ auf $0\\le x\\le 8$. Ein rechteckiges Boot ist $3$ m hoch und $4{,}5$ m breit. Rechne nur im Modell.',
    [
      ...F('Linker Rand bei Höhe $3$|Rechter Rand|Freie Breite', 2, 6, 4),
      C('Passt es mittig?', 'Nein, die freie Breite reicht nicht.', 'Ja, die Maximalhöhe genügt.'),
    ],
    'Setze die Höhe gleich drei. Berechne den Abstand zwischen beiden Schnittpunkten.',
    { after: { curves: [V(-0.25, 4, 4)], box: [4, 4.5, 3], range: [0, 8, 0, 5] } },
  ),
);
add(
  'SQ15',
  T(
    'Vergleiche $f(x)=-0{,}5(x-4)^2+8$ und $g(x)=-(x-4)^2+16$ zwischen $0$ und $8$.',
    [
      ...F(
        'Linke Nullstelle beider Kurven|Rechte Nullstelle|Maximum $f$|Maximum $g$|$f(6)$|$g(6)$',
        0,
        8,
        8,
        16,
        6,
        12,
      ),
      C('Zusammenhang', '$g=2f$', '$g=f+8$', '$g=f$'),
    ],
    'Vergleiche beide Scheitel und die jeweiligen Faktoren. Setze für die Nullstellen die Höhe null ein.',
    { after: { curves: [V(-0.5, 4, 8), V(-1, 4, 16)], range: [-1, 9, -2, 18] } },
  ),
);
add(
  'SQ16',
  own(
    'Mira behauptet, zwei Parabeln mit denselben beiden Nullstellen seien identisch. Widerlege das mit zwei verschiedenen Funktionen mit den Nullstellen $1$ und $3$.',
    [
      [1, 2, -1],
      [2, 2, -2],
    ],
    (a, d, e) => eq(d, 2) && eq(a + e, 0),
    'Die Achse liegt mittig. Setze eine Nullstelle ein und variiere den Faktor.',
  ),
  T(
    'Zeige, dass unterschiedliche Höhen in der Mitte ausreichen.',
    [
      C(
        'Ein einziges Gegenbeispiel …',
        'widerlegt eine Behauptung, die für alle Fälle gelten soll.',
        'liefert keinen gültigen Einwand.',
        'beweist, dass alle Kurven verschieden sind.',
      ),
    ],
    'Eine allgemeine Behauptung muss in jedem Einzelfall gelten.',
  ),
);
add(
  'SQ17',
  T(
    'Die Punkte $P(-2|3)$ und $Q(2|3)$ liegen auf $ax^2+bx+c$. Subtrahiere die beiden Gleichungen voneinander.',
    [N('Koeffizient $b$', 0), C('Welche Beziehung bleibt?', '$c=3-4a$', '$c=4a+3$', '$c=3-a$')],
    'An beiden Stellen sind Höhe und Quadrat gleich. Die linearen Terme haben entgegengesetzte Vorzeichen.',
  ),
  own(
    'Zeichne zwei Beispiele durch $(-2|3)$ und $(2|3)$.',
    [
      [1, 0, -1],
      [-1, 0, 7],
    ],
    (a, d, e) => eq(d, 0) && eq(4 * a + e, 3),
    'Setze einen Punkt ein und halte die Achse bei null.',
  ),
  normal(
    'Die Linie durch $(-2|3)$ und $(2|3)$ soll außerdem $f(0)=1$ erfüllen.',
    0.5,
    0,
    1,
    'Damit liegt der konstante Term fest. Setze den Punkt bei $x=2$ ein.',
  ),
);
add(
  'SQ18',
  own(
    'Entwirf zwei nach oben geöffnete Parabeln mit Scheitelhöhe $-4$ und Nullstellenabstand $4$.',
    [
      [1, 0, -4],
      [1, 3, -4],
    ],
    (a, d, e) => eq(a, 1) && eq(e, -4),
    'Die beiden Nullstellen liegen symmetrisch. Setze den halben Abstand für $x-d$ ein.',
  ),
  T(
    'Was bleibt für beide Baupläne gleich?',
    [
      N('Abstand der Nullstelle von der Achse', 2),
      N('Faktor $a$', 1),
      C(
        'Welcher Wert ist frei?',
        'Die waagerechte Lage des Scheitels.',
        'Die Scheitelhöhe.',
        'Der Streckfaktor.',
      ),
    ],
    'Eine Verschiebung parallel zum Boden ändert die Breite nicht.',
  ),
);

// Jede Lichtprobe enthält einen neuen, reproduzierbaren Datensatz.
function transfer(r, seed) {
  let a = 2 + (seed % 4),
    d = 2 + (seed % 5),
    e = 1 + (seed % 3);
  return [
    null,
    T(
      'Eine neue Schale folgt $f(x)=' + a + 'x^2$. Ergänze zwei Messpunkte ohne Vorlage.',
      [
        ...F('$f(-' + d + ')$|$f(' + (d + 1) + ')$', a * d * d, a * (d + 1) ** 2),
        C('Im Vergleich zur Normalparabel ist sie …', 'schmaler.', 'gleich breit.', 'breiter.'),
      ],
      square,
    ),
    T(
      'Ein neues Licht hat den Term $f(x)=-' + a + '(x+' + d + ')^2+' + e + '$.',
      [
        ...F('Scheitel · $x$|Scheitel · $y$|$f(0)$', -d, e, e - a * d * d),
        C('Extremum', 'Maximum', 'Minimum'),
      ],
      signRule,
    ),
    T(
      'Durch $S(' +
        d +
        '|' +
        e +
        ')$ und $P(' +
        (d + 2) +
        '|' +
        (e - 4 * a) +
        ')$ verläuft ein neuer Bogen. Der erste Punkt ist der Scheitel.',
      F('Faktor $a$|Höhe bei $x=' + (d + 1) + '$', -a, e - a),
      'Setze den weiteren Punkt in die Scheitelpunktform ein. Prüfe auch das Vorzeichen.',
    ),
    T(
      'Ein Bodenlicht folgt $f(x)=x^2-' +
        2 * d +
        'x+' +
        (d * d - 1) +
        '$. Bestimme den Scheitel und die beiden Nullstellen.',
      F('Scheitel · $x$|Scheitel · $y$|Linke Nullstelle|Rechte Nullstelle', d, -1, d - 1, d + 1),
      complete,
    ),
    T(
      'Ein neuer Brunnen folgt $h(x)=-(x-' +
        d +
        ')^2+' +
        (d * d + e) +
        '$ mit Höhen und Entfernungen in Metern.',
      F('Austrittshöhe|Höchste Stelle bei $x=$|Maximale Höhe', e, d, d * d + e),
      height,
    ),
    own(
      'Zeige, dass der Scheitel $S(-' +
        d +
        '|' +
        e +
        ')$ allein keinen Graphen festlegt. Entwurf A soll nach oben, Entwurf B nach unten öffnen.',
      [
        [1, -d, e],
        [-2, -d, e],
      ],
      (x, y, z, i) => eq(y, -d) && eq(z, e) && (i ? x < 0 : x > 0),
      'Nutze zwei verschiedene Vorzeichen und halte beide Scheitelkoordinaten fest.',
    ),
  ][r];
}
function grade(t, answers) {
  const vals = t.fields.map((f, i) => (f.options ? answers[i] : readNum(answers[i])));
  const bad = t.fields.map((f, i) =>
    f.anyChoice
      ? !f.options.includes(vals[i])
      : f.options
        ? vals[i] !== f.ans
        : !Number.isFinite(vals[i]) || !(f.test ? f.test(vals[i]) : eq(vals[i], f.ans)),
  );
  const missing = t.fields.some((f, i) => !String(answers[i] ?? '').trim());
  const invalid = t.fields.some((f, i) => !f.options && !Number.isFinite(vals[i]));
  const wrongCount = t.zeros && Number.isFinite(vals[0]) && bad[0];
  const reason = wrongCount
    ? 'Prüfe zuerst die Anzahl der verschiedenen Schnittpunkte. ' + roots
    : missing
      ? 'Fülle alle Felder aus und triff jede Auswahl.'
      : invalid
        ? 'Gib eine Zahl oder einen Bruch mit Nenner ungleich null ein.'
        : bad.some(Boolean)
          ? t.why
          : t.group?.(vals) || '';
  return { bad, reason, vals, invalid: invalid && !wrongCount, missing: missing && !wrongCount };
}

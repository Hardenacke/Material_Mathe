// Jede Rolle hat ein Handwerk, einen zweiten Arbeitsgang und ein tragbares Werkzeug.
// [Arbeitsplatz, zweite Tätigkeit, Werkzeug, zugehöriger Plan, Tätigkeit, Gang, Tätigkeit am Ziel, Alltagsdialog]
const occupations = {
  Venn: [
    'lamp',
    'wave',
    'lantern',
    'Q15-B',
    'Poliert die Festlaterne',
    'Trägt das Licht zum Platz',
    'Begrüßt die Gäste',
    'Wenn die Laterne richtig glänzt, sieht man auf dem Glas das ganze Dorf. Sogar dich!',
  ],
  Neri: [
    'map',
    'survey',
    'scroll',
    'Q01',
    'Zeichnet die Wege in ihre Karte',
    'Bringt die Karte zum Messpunkt',
    'Trägt die Messmarken ein',
    'Ich zeichne die Kurven am liebsten direkt am Weg. Dann weiß ich später noch, wo die Steine im Gras liegen.',
  ],
  Miko: [
    'garden',
    'water',
    'can',
    'Q02',
    'Pflegt die Waldblumen',
    'Holt Wasser für die Setzlinge',
    'Gießt junge Triebe',
    'In der flachen Schale baden morgens die Spatzen. Für die Farne fülle ich lieber die tiefere.',
  ],
  Lio: [
    'book',
    'write',
    'book',
    'Q01',
    'Blättert im Feldbuch',
    'Geht mit dem Feldbuch zum Pfad',
    'Notiert die Höhen der Steine',
    'Ich zeichne alles doppelt. Einmal so, wie ich es sehe, und einmal von der anderen Bachseite.',
  ],
  Fenn: [
    'wood',
    'measure',
    'ruler',
    'Q01',
    'Sägt eine Holzleiste zu',
    'Trägt den Zollstock zum Weg',
    'Misst die Abstände der Pfosten',
    'Vor jedem Schnitt messe ich zweimal. Der erste schiefe Pfosten steht übrigens noch hinter meiner Hütte.',
  ],
  Ilda: [
    'herb',
    'lens',
    'flower',
    'SQ01',
    'Presst Blüten fürs Herbarium',
    'Geht auf Blütensuche',
    'Betrachtet eine Blüte unter der Lupe',
    'Die Blüten sehen aus der Ferne alle gleich aus. Mit der Lupe finde ich die kleinsten Unterschiede.',
  ],
  Piko: [
    'pot',
    'polish',
    'pot',
    'SQ02',
    'Formt Ton an der Drehscheibe',
    'Trägt das Gefäß zum Trocknen',
    'Glättet den Schalenrand',
    'Der Ton merkt sofort, wenn ich zu hastig bin. Ich lasse die Schale noch eine Runde drehen.',
  ],
  Mara: [
    'clock',
    'lens',
    'gear',
    'Q03',
    'Stellt das Uhrwerk ein',
    'Bringt ein Zahnrad zum Prüfplatz',
    'Prüft die Zähne mit der Lupe',
    'Seit die Uhr richtig geht, kommen alle pünktlich. Bis auf mich. Ich höre ihr zu gern beim Ticken zu.',
  ],
  Suri: [
    'mirror',
    'signal',
    'mirror',
    'Q04',
    'Poliert den Spiegel',
    'Trägt den Handspiegel zum Kanal',
    'Lenkt einen Lichtstrahl um',
    'Wenn ich den Spiegel nur wenig kippe, wandert der Lichtfleck bis ans andere Ufer.',
  ],
  Taro: [
    'gear',
    'hammer',
    'spanner',
    'Q09',
    'Zieht die Zahnräder nach',
    'Bringt Werkzeug zum Modell',
    'Klopft einen Zapfen fest',
    'Hörst du das leise Klacken? Noch eine Viertelumdrehung, dann läuft das Rad wieder rund.',
  ],
  Juna: [
    'flags',
    'wave',
    'flag',
    'Q06',
    'Spannt bunte Wimpel',
    'Bringt die Fahne zum Festweg',
    'Gibt das Zeichen für die Probe',
    'Gelb für den Auftakt, Rot für das letzte Lied. Nur der Wind hält sich nie an die Reihenfolge.',
  ],
  Lumi: [
    'paper',
    'light',
    'lantern',
    'SQ04',
    'Faltet eine Papierlaterne',
    'Trägt die Laterne ans Ufer',
    'Macht eine Leuchtprobe',
    'Ich falte das Papier doppelt. So leuchtet die Laterne wie ein kleiner Mond.',
  ],
  Nox: [
    'theatre',
    'shadow',
    'star',
    'SQ05',
    'Spielt Schattentheater',
    'Holt die nächste Silhouette',
    'Probt einen Vogelschatten',
    'Meine Finger machen einen Vogel. Sobald ich näher an die Lampe gehe, wächst er zum Drachen.',
  ],
  Runa: [
    'train',
    'signal',
    'flag',
    'Q08',
    'Schickt einen Wagen auf die Strecke',
    'Geht zum Haltepunkt',
    'Gibt dem Prüfwagen freie Fahrt',
    'Der leere Wagen saust gern voraus. Für die Fahrt mit Kristallen brauche ich ein zweites Signal.',
  ],
  Ivo: [
    'track',
    'measure',
    'ruler',
    'Q09',
    'Befestigt Schienen auf Schwellen',
    'Läuft die Bahnstrecke ab',
    'Kontrolliert die Spurweite',
    'Meine erste Schiene war krumm. Jetzt messe ich immer von der gleichen Kante aus.',
  ],
  Enna: [
    'survey',
    'write',
    'book',
    'SQ07',
    'Peilt einen Kristall an',
    'Bringt die Messung zum Feldbuch',
    'Protokolliert die Messhöhe',
    'Der Kristall funkelt so hell, dass ich seinen Rand manchmal kaum erkenne. Ich schreibe die Unsicherheit dazu.',
  ],
  Kobi: [
    'model',
    'hammer',
    'hammer',
    'SQ08',
    'Baut einen Modellwagen',
    'Holt Ersatzteile',
    'Baut ein Rad an die Achse',
    'Zwei Zeichnungen, zwei Radgrößen. Bis wir wissen, welche stimmt, baue ich beide im Kleinen.',
  ],
  Elin: [
    'book',
    'write',
    'book',
    'Q12',
    'Blättert im Formenbuch',
    'Bringt ein Buch zum Lesepult',
    'Ergänzt das Register',
    'Zwischen diesen Seiten steckte ein Blatt von Taro. Die Zeichnung sieht ganz anders aus als der Term darunter.',
  ],
  Ada: [
    'tablet',
    'polish',
    'brush',
    'Q11',
    'Reinigt eine beschädigte Tafel',
    'Trägt den Pinsel zum nächsten Fund',
    'Legt eine Inschrift frei',
    'Unter dem Staub verstecken sich gern Minuszeichen. Bei diesem Blatt hätte ich fast eins übersehen.',
  ],
  Samir: [
    'map',
    'write',
    'scroll',
    'Q12',
    'Überträgt Werte auf ein Raster',
    'Trägt die Abschrift zum Archiv',
    'Beschriftet die Messreihe',
    'Ein winziger Tintenklecks, und aus einer Null wird eine Acht. Darum vergleiche ich jede Abschrift mit der Zeichnung.',
  ],
  Vela: [
    'prism',
    'light',
    'lantern',
    'Q13',
    'Richtet das Prisma aus',
    'Bringt eine Lampe zum Lichtfeld',
    'Erprobt die Bodenlichter',
    'Ich schiebe das Prisma langsam hin und her. Manchmal treffen sich zwei Lichter genau auf einem Stein.',
  ],
  Tilda: [
    'bind',
    'write',
    'book',
    'SQ10',
    'Bindet Seiten mit rotem Faden',
    'Bringt ein Buch zum Trocknen',
    'Schreibt den Titel auf den Einband',
    'Erst wenn der Leim trocken ist, schreibe ich den Titel auf den Rücken. Sonst kleben die Seiten an meinen Pfoten.',
  ],
  Fio: [
    'tiles',
    'lens',
    'gem',
    'SQ11',
    'Legt ein farbiges Mosaik',
    'Sucht einen passenden Stein',
    'Vergleicht die Glaskanten',
    'Den letzten Stein hebe ich immer bis zum Schluss auf. Einen kleinen Rest Licht muss man für die Mitte behalten.',
  ],
  Mava: [
    'cart',
    'measure',
    'ruler',
    'Q14-A',
    'Belädt einen Lieferwagen',
    'Prüft den Weg zur Durchfahrt',
    'Misst die Ladung an der Außenkante',
    'Der höchste Koffer darf nicht an den Rand. Dort wird der Tunnel zuerst niedrig.',
  ],
  Jori: [
    'hoop',
    'bounce',
    'ball',
    'Q14-B',
    'Übt Korbwürfe',
    'Wechselt mit dem Ball die Position',
    'Dribbelt vor dem nächsten Wurf',
    'Der Ball klingt auf jedem Pflasterstein anders. Ich suche mir zum Werfen immer denselben aus.',
  ],
  Brin: [
    'bridge',
    'hammer',
    'hammer',
    'Q14-C',
    'Fügt einen Brückenbogen zusammen',
    'Bringt Holz zum zweiten Ufer',
    'Sichert einen Brückenpfeiler',
    'Mein Modell passt in eine Pfote. Trotzdem muss ich die beiden Ufer genauso genau ausmessen wie beim großen Bogen.',
  ],
  Yara: [
    'fountain',
    'water',
    'can',
    'Q14-D',
    'Regelt den Wasserstrahl',
    'Füllt die Gießkanne am Brunnen',
    'Wässert die Blumen am Ufer',
    'Der Strahl soll die Blumen erreichen. Letzte Woche habe ich nur meine Flügel nass gemacht.',
  ],
  Sela: [
    'rabbit',
    'feed',
    'carrot',
    'Q14-E',
    'Füttert die Kaninchen',
    'Bringt eine Möhre zur Weide',
    'Lockt ein kleines Kaninchen an',
    'Sobald die Möhren rascheln, kommen alle angehoppelt. Nur Klee macht erst noch eine Runde um den Zaun.',
  ],
  Bente: [
    'garden',
    'harvest',
    'flower',
    'SQ13',
    'Pflegt das Gemüsebeet',
    'Geht zur nächsten Pflanzreihe',
    'Erntet reife Möhren',
    'Ich pflanze die Möhren in Reihen. Bei der Ernte kann ich dann gleich sehen, wie viel Platz noch übrig ist.',
  ],
  Pavo: [
    'boat',
    'polish',
    'boat',
    'SQ14',
    'Lässt ein Modellboot zu Wasser',
    'Trägt das Boot zum Anleger',
    'Glättet den Holzrumpf',
    'Für das Modellboot habe ich ein Blatt als Segel genommen. Jetzt kommt es auf eine Handbreit Platz an.',
  ],
  Orven: [
    'sky',
    'write',
    'scroll',
    'Q15-D',
    'Richtet das Fernrohr aus',
    'Geht mit einer Skizze zum Pult',
    'Notiert eine neue Vermutung',
    'Vorhin hielt ich einen Glühwürmchenschwarm für ein Sternbild. Jetzt prüfe ich lieber jede meiner Vermutungen.',
  ],
  Mira: [
    'stars',
    'lens',
    'star',
    'SQ16',
    'Verbindet Sterne auf der Karte',
    'Vergleicht zwei Himmelsausschnitte',
    'Sucht einen Gegenbeweis',
    'Ich habe zweimal dieselben Sterne verbunden und zwei verschiedene Bögen bekommen. Das Blatt kommt in meine Sammlung.',
  ],
  Aurel: [
    'prism',
    'signal',
    'gem',
    'SQ17',
    'Vergleicht zwei Projektionen',
    'Geht zum zweiten Projektor',
    'Richtet die Lichtpunkte aus',
    'Von hier sehen die Lichtpunkte deckungsgleich aus. Ein Schritt nach links verrät die zweite Kurve.',
  ],
};

// Koordinaten der beiden Halteplätze, Seite des Arbeitstisches, Startzeit in Sekunden.
const pathsThroughTown = [
  [
    [265, 315, 344, 307, -1, 1.9],
    [515, 306, 426, 307, 1, 1.9],
  ],
  [
    [358, 247, 326, 308, 1, 1.1],
    [518, 324, 580, 382, 1, 4.7],
    [205, 316, 248, 308, -1, 1.1],
    [196, 222, 266, 217, -1, 6.8],
    [561, 219, 491, 245, 1, 0.3],
    [145, 417, 243, 412, -1, 8.7],
  ],
  [
    [337, 254, 284, 316, 1, 4.2],
    [159, 314, 204, 316, -1, 4.2],
    [525, 319, 463, 353, 1, 0.8],
    [225, 219, 165, 233, 1, 6.3],
    [555, 222, 491, 224, 1, 2.4],
    [137, 410, 222, 407, -1, 9.3],
    [601, 414, 523, 421, 1, 3.8],
  ],
  [
    [344, 250, 284, 224, 1, 1.1],
    [522, 306, 473, 332, 1, 4.7],
    [310, 328, 394, 332, -1, 4.7],
    [179, 245, 146, 304, -1, 7.2],
    [565, 216, 490, 231, 1, 2.3],
    [180, 407, 281, 414, -1, 9.1],
  ],
  [
    [348, 257, 312, 300, 1, 0.3],
    [190, 294, 234, 300, -1, 0.3],
    [526, 315, 478, 357, 1, 5.1],
    [209, 212, 267, 219, -1, 8],
    [554, 218, 487, 230, 1, 1.6],
    [142, 405, 238, 411, -1, 4.1],
    [614, 412, 531, 414, 1, 7.2],
  ],
  [
    [226, 235, 268, 298, -1, 3.9],
    [485, 268, 562, 225, 1, 1.5],
    [399, 307, 346, 298, 1, 3.9],
    [139, 320, 186, 319, -1, 6.4],
    [630, 307, 568, 326, 1, 0.2],
    [134, 417, 182, 414, -1, 8.1],
    [637, 415, 564, 424, 1, 4.6],
    [285, 401, 248, 430, 1, 2.1],
    [489, 411, 450, 382, 1, 6.5],
    [370, 211, 313, 221, 1, 1.9],
  ],
  [
    [227, 241, 269, 304, -1, 1.5],
    [485, 278, 557, 235, 1, 5.4],
    [399, 313, 347, 304, 1, 1.5],
    [133, 320, 178, 327, -1, 6],
    [620, 326, 563, 330, 1, 0.1],
    [136, 420, 185, 416, -1, 8.6],
    [622, 412, 556, 421, 1, 4.3],
    [282, 400, 254, 429, 1, 2],
    [473, 414, 434, 381, 1, 6.4],
  ],
  [
    [212, 245, 285, 244, -1, 3.2],
    [558, 243, 484, 246, 1, 7],
    [239, 401, 259, 350, -1, 1.2],
    [514, 385, 470, 344, 1, 8.1],
    [117, 344, 180, 350, -1, 1.2],
    [626, 328, 572, 330, 1, 4.9],
    [371, 331, 377, 266, 1, 2.1],
  ],
];
// Ein verabredetes Treffen pro Ort. Die Partner teilen eine Pausenuhr.
const appointments = [
  [
    'Venn',
    'Neri',
    'lantern',
    'ein Festlicht',
    'Das ist für den ersten Wegweiser.',
    'Dann findet jeder den Weg zum Fest!',
  ],
  [
    'Neri',
    'Lio',
    'scroll',
    'eine Wegskizze',
    'Hier fehlt noch ein Stein.',
    'Ich messe drüben noch einmal nach.',
  ],
  ['Mara', 'Suri', 'gear', 'ein Zahnrad', 'Das ist das leiseste Rad.', 'Perfekt für den Spiegelmotor!'],
  ['Runa', 'Ivo', 'flag', 'die Signalfahne', 'Die Strecke ist frei.', 'Dann kann der Wagen los!'],
  [
    'Elin',
    'Ada',
    'book',
    'einen alten Band',
    'Ganz vorsichtig, die Seiten sind lose.',
    'Ich habe schon den Leim bereit.',
  ],
  [
    'Mava',
    'Brin',
    'scroll',
    'den Lieferplan',
    'Passt der Wagen unter den Bogen?',
    'Ich markiere dir die engste Stelle.',
  ],
  [
    'Elin',
    'Orven',
    'star',
    'eine Sternkarte',
    'Ich habe deine alte Skizze gefunden.',
    'Die Sterne stehen heute genau so!',
  ],
  [
    'Taro',
    'Sela',
    'scroll',
    'den Aufbauplan der Bühne',
    'Hier sitzt die Halterung.',
    'Bleibt die Sicht unten frei?',
  ],
];
const lifeClamp = (x) => Math.max(0, Math.min(1, x));
const workSmooth = (x) => x * x * (3 - 2 * x);
let villageTime = 0,
  sceneNumber = -1,
  focusName = '',
  hoverName = '';
function prepareVillage(i, old) {
  const same = i === sceneNumber;
  if (!same) villageTime = 0;
  sceneNumber = i;
  hoverName = focusName = '';
  const pair = appointments[i];
  stageActors.forEach((a, j) => {
    if (!occupations[a.name]) return;
    const [ax, ay, bx, by, side, offset] = pathsThroughTown[i][j];
    const previousActor = same && old.find((person) => person.name === a.name);
    const partner = pair.slice(0, 2).includes(a.name);
    const pace = partner ? 0 : (j * 7 + i * 3) % 5;
    const work = partner ? 4.1 : 3.3 + pace * 0.49;
    const trip = partner ? 1.95 : Math.hypot(ax - bx, ay - by) / (34 + pace * 3);
    const visit = partner ? 3.9 : 2.7 + ((j * 5 + i) % 4) * 0.43;
    Object.assign(a, {
      ax,
      ay,
      bx,
      by,
      side,
      offset,
      job: occupations[a.name],
      partner,
      work,
      trip,
      visit,
      period: work + visit + trip * 2,
      clock: previousActor ? previousActor.clock : offset,
      signal: 0,
      close: false,
      priorGreeting: -9,
      blinkDelay: 3.1 + ((j * 17) % 11) * 0.19,
      tint: '#' + actors[a.name].split(' ')[2],
      fur: '#' + actors[a.name].split(' ')[1],
    });
  });
  advanceVillage(0);
}
function advanceVillage(dt) {
  const pair = appointments[sceneNumber];
  if (!pair) return;
  const pausedPair = pair.slice(0, 2).some((n) => n === aim || n === focusName || n === hoverName);
  if (!save.still) villageTime += dt;
  for (let a of stageActors) {
    if (!a.job) continue;
    const called = aim === a.name || focusName === a.name;
    const wait = called || hoverName === a.name || (a.partner && pausedPair);
    if (!save.still && !wait) a.clock += dt * (1 + 0.09 * Math.sin(a.clock * 0.31));
    const t = save.still ? 1.3 : a.clock % a.period;
    let mode = 0,
      progress = t / a.work;
    if (t >= a.work + a.trip + a.visit) {
      mode = 3;
      progress = (t - a.work - a.trip - a.visit) / a.trip;
    } else if (t >= a.work + a.trip) {
      mode = 2;
      progress = (t - a.work - a.trip) / a.visit;
    } else if (t >= a.work) {
      mode = 1;
      progress = (t - a.work) / a.trip;
    }
    let travel = mode === 1 || mode === 3;
    let amount = mode === 0 ? 0 : mode === 2 ? 1 : workSmooth(mode === 1 ? progress : 1 - progress);
    a.x = a.ax + (a.bx - a.ax) * amount;
    a.y = a.ay + (a.by - a.ay) * amount;
    a.phase = mode;
    a.fraction = progress;
    a.called = called;
    a.wait = wait;
    a.atDesk = mode === 0 && !called;
    a.field = mode === 2 && !called;
    a.meeting = a.partner && mode === 2 && (save.still || Math.floor(a.clock / a.period) % 3 !== 2);
    a.walk = travel && !wait;
    a.completed = !!save.done[a.job[3]];
    a.time = save.still ? 1.8 : a.clock;
    const dx = (mode === 3 ? -1 : 1) * (a.bx - a.ax),
      dy = (mode === 3 ? -1 : 1) * (a.by - a.ay);
    const face = dx < 0 ? 2 : 3;
    a.sideNow = a.atDesk ? a.side : a.bx > a.ax ? 1 : -1;
    if (a.partner && a.field)
      a.sideNow = (a.bx < stageActors.find((z) => z.partner && z !== a).bx ? 1 : -1) * (a.meeting ? 1 : -1);
    a.facing = called
      ? save.x < a.x
        ? 2
        : 3
      : travel
        ? abs(dy) > abs(dx) * 1.25
          ? dy < 0
            ? 1
            : 0
          : face
        : a.sideNow === 1
          ? 3
          : 2;
    a.frame = a.walk ? Math.floor(Math.hypot(a.x - a.ax, a.y - a.ay) / 7) % 6 : 0;
    a.signal = save.still ? 0 : Math.max(0, a.signal - dt);
    const distance = Math.hypot(save.x - a.x, save.y - a.y);
    if (
      !save.still &&
      walked &&
      !wait &&
      !travel &&
      !a.field &&
      distance <= 82 &&
      !a.close &&
      villageTime - a.priorGreeting > 9
    ) {
      a.signal = 0.89;
      a.priorGreeting = villageTime;
    }
    if (distance < 82) a.close = true;
    else if (distance > 104) a.close = false;
    if (a.signal > 0 && !called && !travel && a.atDesk)
      a.facing = Math.abs(save.x - a.x) < 35 ? 0 : save.x < a.x ? 2 : 3;
    if (travel || a.field) a.signal = 0;
    a.blink = !save.still && !called && (a.time + 0.61 * a.ax) % a.blinkDelay < 0.17;
  }
}
function activity(a) {
  if (!a?.job) return 'Unterwegs';
  const pair = appointments[sceneNumber];
  if (a.signal > 0 && !a.called) return 'Winkt dir zu';
  if (a.meeting)
    return a.name === pair[0]
      ? 'Übergibt ' + pair[3] + ' an ' + pair[1]
      : 'Nimmt ' + pair[3] + ' von ' + pair[0] + ' entgegen';
  return a.phase === 3 ? 'Kehrt zum Arbeitsplatz zurück' : a.job[4 + a.phase];
}
function activityFor(name) {
  return activity(stageActors.find((z) => z.name === name));
}
function residents() {
  const here = stageActors.filter((a) => a.job);
  const rows = here
    .map((a) =>
      btn(
        portrait(a.name) +
          '<div><b>' +
          a.name +
          '</b><small>' +
          esc(activity(a)) +
          '</small></div>' +
          icon('pin'),
        'walk:' + a.name,
        'entry',
      ),
    )
    .join('');
  modal(
    'Gerade in ' + (sceneNumber === 7 ? 'Sternenwacht' : regions[save.r]),
    'Wer macht was?',
    rows,
    btn('Zur Welt', 'close', 'primary'),
  );
}
function turnToPlayer(name) {
  const a = stageActors.find((z) => z.name === name);
  if (!a?.job) return;
  focusName = name;
  a.signal = 1.1;
  advanceVillage(0);
  worldDirty = true;
}
function workChat(a) {
  if (!a?.job) return '';
  if (a.meeting) return pairWords(a);
  return a.job[7];
}

// Beim zweiten Treffen geht das Gespräch weiter. Gelöste Aufgaben ändern den Wortwechsel.
const smallTalk = [
  [
    'Q01',
    'Die Laterne ist bereit.',
    'Ich zeichne den Weg dazu.',
    'Der erste Pfad ist fertig!',
    'Dann kann das Licht ans Ufer.',
  ],
  [
    'Q01',
    'Kannst du die Schrift noch lesen?',
    'Nur die Höhen sind verwischt.',
    'Die Karte ist fertig, Lio!',
    'Beide Seiten passen zusammen.',
  ],
  [
    'Q04',
    'Die Uhr läuft. Siehst du den Bogen?',
    'Ja, im Fenster der Bäckerei!',
    'Alle sechs Tore stehen!',
    'Jetzt stimmen die Spiegelbilder.',
  ],
  [
    'Q09',
    'Wie weit sind die Schienen?',
    'Der Bogen fehlt noch.',
    'Hier ist die Fahne, Ivo!',
    'Freie Fahrt für die Gartenbahn!',
  ],
  [
    'Q12',
    'Vorsicht mit dem Papier.',
    'Ich habe noch Leim.',
    'Die Lücken sind gefüllt.',
    'Jetzt kann ich die Seiten binden.',
  ],
  [
    'Q14-C',
    'Hier sind die Maße.',
    'Ich prüfe die Durchfahrt.',
    'Beide Pläne passen zusammen.',
    'Jetzt erkenne ich deinen Nullpunkt!',
  ],
  [
    'Q15-D',
    'Wieder zwei Möglichkeiten?',
    'Ich prüfe meine Notizen.',
    'Alle Belege sind da.',
    'Ab damit in die Ausstellung!',
  ],
  [
    'Q14-E',
    'Der Rahmen ist fest.',
    'Wie breit ist die erste Reihe?',
    'Die Strebe sitzt jetzt hinten.',
    'Die Schnecke hat freie Sicht!',
  ],
];
function pairWords(a) {
  const pair = appointments[sceneNumber],
    options = smallTalk[sceneNumber];
  const first = a.name === pair[0],
    cycle = Math.floor(a.clock / a.period);
  if (sceneNumber === 2 && save.done.Q03 && !save.done.Q04)
    return first ? 'Der Bäcker winkt!' : 'Jetzt noch die Tore ausrichten.';
  if (cycle % 2 && !save.done[options[0]]) return pair[first ? 4 : 5];
  return options[(save.done[options[0]] ? 3 : 1) + (first ? 0 : 1)];
}
function overheard() {
  const box = $('chatter'),
    pair = appointments[sceneNumber];
  const a = stageActors.find((z) => z.name === pair[0]),
    b = stageActors.find((z) => z.name === pair[1]);
  const audible =
    !save.still &&
    a?.field &&
    b?.field &&
    !aim &&
    a.fraction > 0.025 &&
    a.fraction < 0.99 &&
    Math.floor(a.clock / a.period) % 3 !== 2 &&
    [a, b].some((z) => Math.abs((z.x + cam.x) * cam.s - world.clientWidth / 2) < world.clientWidth * 0.52);
  if (!audible) {
    box.hidden = true;
    return;
  }
  const who = a.fraction < 0.5 ? a : b,
    words = pairWords(who);
  if (box.dataset.words !== words) {
    box.dataset.words = words;
    box.innerHTML = portrait(who.name) + '<div><b>' + who.name + '</b><br>' + esc(words) + '</div>';
    blit(box.querySelector('canvas').getContext('2d'), who.name, 48, 114, 124);
  }
  box.hidden = false;
}

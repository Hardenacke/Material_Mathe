// Die Werkstätten des Schattentheaters. Die Kennziffer entspricht dem Szenenbuch.
const plays = [
  null,
  [
    'Fenn',
    'Eine Bühne auf Pfotenhöhe',
    'Holzbaukasten',
    'Auf Neris Plan steht ein Bankbein mitten auf der Bühne. Hier, nimm die vier Stücke aus meiner Kiste!',
    'Fülle den Boden um den Pfosten. Wähle ein Teil. Tippe auf das Feld, auf dem sein Punkt liegen soll. Tippe auf gelegtes Holz, um es wieder aufzunehmen.',
    'Lio',
    'Bei meiner Skizze passt die lange Leiste an den unteren Rand. Schau, wo neben dem Pfosten noch eine Ecke frei ist.',
    'Das hält! Lass die Teile lose. Kobi muss sie nachher in den Wagen kriegen.',
  ],
  [
    'Piko',
    'Ein Ruf für den Spatz',
    'Schalenruf',
    'Bei jedem Klopfen schaut der Kleine aus Mikos Schale. Das wär doch ein Zeichen für seinen Auftritt! Kannst du seinen Ruf zurückklopfen?',
    'Spiele die Zeichen von links nach rechts nach. Danach kannst du deinen eigenen Ruf aufnehmen.',
    'Miko',
    'Du hast alle Zeit der Welt. Die Feder klingt zweimal. Dazwischen liegt der Tropfen.',
    'Da sitzt er schon auf dem Rand! Ich male dir die Folge auf. Mit diesem Ruf kannst du ihn zur Sitzprobe holen.',
  ],
  [
    'Nox',
    'Wie fliegt ein Schatten?',
    'Schattenspatz',
    'Wenn ich den echten Spatz auf die Bühne setze, hüpft er ins Publikum. Ich habe ihn aus Pappe ausgeschnitten. Hilfst du mir, ihn fliegen zu lassen?',
    'Drehe die Gelenke. Der Vogel fliegt nach rechts, der Schwanz zeigt nach hinten. Der Flügel kann nach oben oder unten zeigen.',
    'Juna',
    'Schau auf meinen Wimpel rechts. Der Schnabel zeigt zum Wimpel, der Flügel nach oben oder unten.',
    'Das ist er! Sogar der freche Schnabel stimmt. Jetzt braucht er noch Licht von hinten.',
  ],
  [
    'Suri',
    'Drei Spiegel bis zur Leinwand',
    'Spiegelkasten',
    'Stelle ich Lumis Lampe hinter die Bühne, passt sie nicht mehr unter die Bank. Seitlich geht es. Kannst du das Licht um die Ecke schicken?',
    'Tippe die Spiegel an. Lenke den Strahl von der Lampe links bis auf die kleine Leinwand rechts unten.',
    'Lumi',
    'Oben am Rahmen ist Platz für den Lichtweg. Schick ihn erst hinauf, dann nach rechts und zuletzt hinunter.',
    'Jetzt reicht uns eine flache Kiste. Ich sichere die Spiegel für die Fahrt.',
  ],
  [
    'Kobi',
    'Vier Teile auf Rädern',
    'Bühnenwagen',
    'Bei mir wackelt der Kasten an jeder Kurve. Magst du mir einen ebenen Ladeboden legen? Die Räder müssen frei bleiben.',
    'Lege die vier Holzteile zwischen die Radkästen. Der Punkt am Teil zeigt, welches Feld du antippst.',
    'Ivo',
    'Die lange Leiste passt zwischen zwei Räder. Für die kurze ist ganz rechts auf der Mittelachse noch Platz.',
    'Nichts kippelt mehr. Runa kann den Wagen am Ladegleis abholen.',
  ],
  [
    'Runa',
    'Der Anschluss zum Archiv',
    'Fahrplan',
    'Tilda möchte beim Binden sehen, ob ihre Bilder in den Bühnenrahmen passen. Holst du den Bühnenwagen mit meiner kleinen Lok ab?',
    'Stelle beide Weichen und fahr los. Hole den Bühnenwagen am Ladegleis ab und bringe ihn zum Archiv.',
    'Ivo',
    'Vor der Brücke zweigt es zum Ladegleis ab. Nach der Brücke musst du noch zum Buch abbiegen.',
    'Tilda winkt schon am Bahnsteig. Den Fahrplan behältst du für die Fahrt zur Aufführung.',
  ],
  [
    'Tilda',
    'Vier lose Blätter',
    'Bühnenbuch',
    'Der Spatz hat mir seine Geschichte durchs Fenster gebracht. Blatt für Blatt. Gegen den Wind. In welcher Reihenfolge soll ich sie einnähen?',
    'Tippe die Seiten der Reihe nach an. Auf den Fluss folgen sofort die Sterne. Der Vogel fliegt vor der Flussszene los. Zuletzt kommt er heim.',
    'Samir',
    'Die Bilder am Anfang und am Ende kennst du. Nun schau, welche zwei Seiten ein Paar bilden.',
    'So, ein letzter Stich. Die Taschen für die Kulissen sind noch frei. Den Fluss kann Elin ergänzen, den Himmel bringen wir später mit.',
  ],
  [
    'Elin',
    'Ein Fluss aus Papier',
    'Flusskulisse',
    'Das alte Bild mit der Fähre hat einen Wasserschaden. Zum Glück habe ich die Ufer auf einzelne Stücke Transparentpapier abgepaust.',
    'Drehe die vier Stücke. Das Wasser soll vom linken Ufer oben durch alle vier Teile bis zum linken Ufer unten fließen.',
    'Ada',
    'Die beiden Enden liegen links. Am rechten Rand macht der Fluss eine Kehre. Fang dort an.',
    'Da ist Pavos Anleger! Steck das Bild ins Buch. Nimm es zum Fluss mit, damit wir die Überfahrt nachspielen können.',
  ],
  [
    'Pavo',
    'Eine Fähre für die Bühne',
    'Fährmodell',
    'Zur Probebank auf der Insel geht es nur übers Wasser. Lass uns die Ladung erst in meinem kleinen Boot verteilen.',
    'Wähle für jede Kiste eine Seite. Jede Kerbe steht für das gleiche Gewicht. Alle Plätze liegen gleich weit von der Mitte entfernt.',
    'Brin',
    'Was passiert, wenn der schwere Boden eine Seite für sich hat? Schau auf die Wasserlinie.',
    'So bringe ich alles trocken hinüber. Mein Modellboot darf in eurem Stück mitspielen.',
  ],
  [
    'Sela',
    'Die erste Reihe',
    'Sitzplan',
    'Klee macht den Platzanweiser. Bisher sitzen alle hinter seinen Ohren. Holst du den Spatz dazu? Wir probieren es zu viert.',
    'Rufe den Spatz. Setze dann von links nach rechts. Schnecke ganz links, Spatz direkt rechts von Klee, Glühwürmchen zwischen zwei Gästen.',
    'Bente',
    'Wenn Klee zu weit links sitzt, drängt er mit dem Spatz das Glühwürmchen an den Rand.',
    'Jetzt sieht sogar die Schnecke die ganze Leinwand. Für die leere Nachtseite brauchen wir ein Zeichen, das man von hier unten erkennt.',
  ],
  [
    'Mira',
    'Die Schleife am Himmel',
    'Sternpause',
    'Der Spatz sucht ein Sternbild wie die Schleife an der Bank. Durch mein Suchglas sehe ich sieben Sterne. Drehst du die Karte mit mir?',
    'Drehe die Karte und ändere ihre Größe, bis die beiden markierten Sterne in die passenden Ringe fallen. Achte auf Kreis und Raute.',
    'Orven',
    'Der Stern mit der Raute steht rechts unten. Vergleiche danach den Abstand der beiden Marken.',
    'Eine Schleife! Ich pause alle sieben Sterne ab. Aurel kann daraus ein großes Bild für die kleinste Zuschauerin machen.',
  ],
  [
    'Aurel',
    'Ein Weg aus Sternen',
    'Sternbild für die Leinwand',
    'Die Lichtspur meines Projektors ist in der Mitte abgerissen. Kannst du die ganze Schleife in einem Zug nachfahren?',
    'Tippe einen Stern an und folge den blassen Linien. Nutze jede Linie einmal und kehre zum Start zurück. Sterne darfst du öfter besuchen.',
    'Mira',
    'Die Mitte gehört zu beiden Hälften. Reise erst um den zweiten Flügel, bevor du den ersten schließt.',
    'Die Schleife leuchtet! Das Bild passt in die Tasche auf der Nachtseite. Jetzt findet der kleine Kerl auch im Dunkeln nach Hause.',
  ],
];
const playRegion = (i) => Math.ceil(i / 2);
const playHere = (name) => plays.findIndex((p, i) => p && p[0] === name && playRegion(i) === save.r);
const playAccess = (i) =>
  !!plays[i] &&
  save.intro &&
  (lesson ? playRegion(i) === lessonRegion : playRegion(i) <= save.lights.length + 1);
const minePlay = (i) => !!save.theater.gifts[i];
const theaterCall = () =>
  save.theater.song.length ? save.theater.song : minePlay(2) ? [0, 2, 1, 2] : [0, 1, 2];
const toneNames = ['Blatt', 'Tropfen', 'Feder'],
  instruments = ['♧', '◊', '♪'];
const seatNames = ['Schnecke', 'Glühwürmchen', 'Klee', 'Spatz'];
const sceneNames = ['Aufbruch', 'Fluss', 'Sterne', 'Heimkehr'];
const bowEdges = [
  [0, 1],
  [1, 3],
  [0, 2],
  [2, 3],
  [3, 4],
  [4, 6],
  [3, 5],
  [5, 6],
];
const woodShapes = [
  [
    [0, 0],
    [1, 0],
    [0, 1],
  ],
  [
    [0, 0],
    [1, 0],
    [0, 1],
  ],
  [
    [0, 0],
    [1, 0],
    [2, 0],
  ],
  [
    [0, 0],
    [1, 0],
  ],
];
const woodColors = ['#328883', '#8ca447', '#dc8640', '#a678a4'];
const woodNames = ['Winkel mit Blatt', 'Winkel mit Punkt', 'Lange Leiste', 'Kurze Leiste'];
function woodCoords(n, turn) {
  let pts = woodShapes[n];
  for (let i = 0; i < turn; i++) pts = pts.map(([x, y]) => [-y, x]);
  return pts;
}
function timber(w) {
  return {
    w,
    cells: Array.from({ length: 3 * w }, (_, i) =>
      (w === 4 ? i === 5 : [0, 4, 10, 14].includes(i)) ? -2 : -1,
    ),
    piece: 0,
    turns: [0, 0, 0, 0],
  };
}
function castPlay(i) {
  switch (i) {
    case 1:
    case 5:
      return timber(i === 1 ? 4 : 5);
    case 2:
    case 7:
    case 12:
      return { path: [] };
    case 3:
      return { rot: [1, 3, 1] };
    case 4:
      return { rot: [0, 0, 0], moth: false };
    case 6:
      return { route: [0, 0], ride: false };
    case 8:
      return { rot: [1, 2, 1, 3] };
    case 9:
      return { cargo: [0, 0, 0] };
    case 10:
      return { path: [], called: false };
    case 11:
      return { angle: 5, size: 0 };
  }
}
function shadowSolved(i, b) {
  switch (i) {
    case 1:
    case 5:
      return !b.cells.includes(-1);
    case 2:
      return b.path.join('') === '0212';
    case 3:
      return b.rot[0] === 0 && b.rot[1] === 0 && b.rot[2] % 2 === 0;
    case 4:
      return b.rot.join('') === '111';
    case 6:
      return b.ride && b.route.join('') === '11';
    case 7:
    case 10:
      return b.path.join('') === '0123';
    case 8:
      return b.rot.every((n) => n === 0);
    case 9:
      return b.cargo.every(Boolean) && !loadTilting(b);
    case 11:
      return b.angle === 0 && b.size === 1;
    case 12:
      return b.path.length === 9 && b.path[0] === b.path[8];
  }
}
const loadTilting = (b) => b.cargo.reduce((sum, c, j) => sum + c * (3 - j), 0);
const segment = (a, b) => bowEdges.findIndex(([x, y]) => x === Math.min(a, b) && y === Math.max(a, b));
const drawnEdges = (p) => p.slice(1).map((v, j) => segment(v, p[j]));
function moveWood(b, a) {
  if (a >= 20 && a < 24 && !b.cells.includes(a - 20)) b.piece = a - 20;
  else if (a === 24 && b.piece >= 0) b.turns[b.piece] = (b.turns[b.piece] + 1) % 4;
  else if (a >= 0 && a < b.cells.length) {
    const n = b.cells[a];
    if (n === -2) return b.w === 4 ? 'Da steht das Bein der Bank.' : 'Hier dreht sich ein Rad.';
    if (n >= 0) {
      b.cells = b.cells.map((v) => (v === n ? -1 : v));
      b.piece = n;
      return '';
    }
    if (b.piece < 0) return 'Wähle ein Stück aus der Kiste.';
    const idx = woodCoords(b.piece, b.turns[b.piece]).map(([x, y]) =>
      (a % b.w) + x >= 0 && (a % b.w) + x < b.w ? a + x + y * b.w : -1,
    );
    if (idx.some((t) => b.cells[t] !== -1))
      return 'Hier stößt die Kante an. Dreh das Teil oder versuche ein anderes Feld.';
    for (const t of idx) b.cells[t] = b.piece;
    b.piece = woodShapes.findIndex((_, j) => !b.cells.includes(j));
  } else return 'Wähle ein loses Stück.';
  return '';
}
function playStep(i, b, a) {
  if (!Number.isInteger(a) || a < 0 || a > 24) return 'Wähle ein Feld.';
  switch (i) {
    case 1:
    case 5:
      return moveWood(b, a);
    case 2:
      if (a > 2 || b.path.length === 4) return 'Der Ruf ist schon zu Ende.';
      b.path.push(a);
      break;
    case 3:
    case 4:
    case 8:
      if (a >= b.rot.length) return 'Drehe ein Teil.';
      b.rot[a] = (b.rot[a] + 1) % (i === 4 ? 2 : i === 8 && [0, 2].includes(a) ? 2 : 4);
      if (i === 4 && b.rot[0] && !b.rot[1]) b.moth = true;
      break;
    case 6:
      if (a === 2) b.ride = true;
      else if (a < 2) {
        b.route[a] = 1 - b.route[a];
        b.ride = false;
      } else return 'Wähle eine Weiche.';
      break;
    case 10:
      if (a === 4) {
        if (b.called) return 'Der Spatz ist schon da.';
        b.called = true;
        break;
      }
      if (!b.called) return 'Ruf erst den Spatz.';
    // Anschließend legen beide Spiele vier Karten von links nach rechts.
    case 7:
      if (a >= 4 || b.path.includes(a)) return 'Diese Karte liegt bereits.';
      b.path.push(a);
      break;
    case 9:
      if (a > 5) return 'Wähle ein Gepäckstück.';
      b.cargo[Math.floor(a / 2)] = a % 2 ? 1 : -1;
      break;
    case 11:
      if (a === 2) b.size = (b.size + 1) % 3;
      else if (a < 2) b.angle = (b.angle + (a ? 1 : 7)) % 8;
      else return 'Stelle die Karte ein.';
      break;
    case 12: {
      if (a >= 7) return 'Wähle einen Stern.';
      if (b.path.length) {
        const j = segment(b.path.at(-1), a);
        if (j === -1) return 'Von hier führt keine Linie zu diesem Stern.';
        if (drawnEdges(b.path).includes(j))
          return 'Diese Linie leuchtet schon. Du kannst einen Schritt zurückgehen.';
      }
      b.path.push(a);
      break;
    }
  }
  return '';
}
// Gespeichert werden nur Eingaben. Brett und gültige Lösungen werden daraus rekonstruiert.
function replayPlay(i, steps) {
  const b = castPlay(i);
  for (const a of steps) if (playStep(i, b, a)) return null;
  return b;
}
function emptyTheater() {
  return { drafts: {}, gifts: {}, song: [] };
}
function readTheater(raw) {
  let next = emptyTheater();
  for (let i = 1; i < plays.length; i++)
    if (playAccess(i)) {
      for (let k of ['drafts', 'gifts']) {
        const moves = raw?.[k]?.[i];
        if (!Array.isArray(moves) || !moves.length || moves.length > 512) continue;
        const b = replayPlay(i, moves);
        if (b && (k === 'drafts' || shadowSolved(i, b))) next[k][i] = moves.slice();
      }
    }
  if (
    next.gifts[2] &&
    Array.isArray(raw.song) &&
    raw.song.length <= 6 &&
    raw.song.every((x) => [0, 1, 2].includes(x))
  )
    next.song = raw.song.slice();
  return next;
}

const theaterWing = () => (minePlay(3) ? replayPlay(3, save.theater.gifts[3]).rot : [0, 0, 0]);
const theaterNames = [
  '',
  'Holz für die Bühne',
  'Ruf zur Vorstellung',
  'Figur fürs Schattenspiel',
  'Licht für die Leinwand',
  'Boden für die Fahrt',
  'Fahrt zum Archiv',
  'Vier Bilder für die Bühne',
  'Der Weg zum Anleger',
  'Überfahrt zur Probe',
  'Freie Sicht für alle',
  'Vorlage für die Nacht',
  'Lichtspur für den Heimweg',
];
function stageContext(i) {
  const own = minePlay;
  switch (i) {
    case 1:
      return own(5)
        ? 'Kobi hat dir seinen Wagen gezeigt? Hier kannst du den Boden auch unter der Bank ausprobieren.'
        : 'Unter der Festbank kann die Schnecke aus der ersten Reihe zusehen.';
    case 2:
      if (save.done.SQ02)
        return 'Siehst du das goldene Blatt auf der ersten Schale? Die hast du mit mir in der Töpferei gemacht.';
      return save.done.Q02
        ? 'Der kleine Badegast aus Mikos Schale ist wieder da.'
        : 'Miko hat den Spatz beim Baden in der Gießschale entdeckt.';
    case 3:
      return own(4)
        ? 'Suri hat den Spiegelkasten ausgerichtet. Probiere deine Figur im Licht aus.'
        : 'Nox hält die Gelenke mit kleinen Messingstiften zusammen.';
    case 4:
      return (
        (own(3) ? 'Dein Schattenspatz wartet vor der Leinwand.' : 'Nox hat eine Probefigur dagelassen.') +
        (save.done.SQ04 ? ' Deine Papierlaterne von Lumi passt genau links in die Halterung.' : '')
      );
    case 5:
      return own(1)
        ? 'Das sind deine beiden Winkel und die Leisten von Fenn. Diesmal liegen die Hindernisse außen.'
        : 'Fenn schickt uns immer einen Mustersatz mit. Ich leihe dir die Teile für die Probefahrt.';
    case 6:
      return own(5)
        ? 'Dein fertig beladener Wagen wartet bei Kobi.'
        : 'Kobi stellt für unsere Probe den Werkstattwagen aufs Ladegleis.';
    case 7:
      return own(6)
        ? 'Mit deiner Bahn ist die Bühne schon angekommen. Jetzt fehlt uns das Stück.'
        : 'Für die Leseprobe genügen uns die vier losen Bilder.';
    case 8:
      return own(7)
        ? 'Schlag dein Bühnenbuch auf der Flussseite auf.'
        : 'Meine Arbeitsmappe hat eine freie Tasche für die Flussseite.';
    case 9:
      return (
        (own(8)
          ? 'Den Anleger kennst du von deiner Flusskulisse. '
          : 'Wir nehmen meine Skizze vom Anleger. ') +
        (own(5) ? 'Lade den Boden aus deinem Wagen aus.' : 'Zum Üben nehme ich die drei Musterkisten.')
      );
    case 10:
      return own(2)
        ? 'Wenn du deinen Schalenruf spielst, kommt der Spatz bestimmt.'
        : 'Bei der letzten Probe hat Piko mir einen Ruf für den Spatz gezeigt.';
    case 11:
      return own(10)
        ? 'Die Schnecke sitzt ganz links. Von dort müssen beide Hälften der Schleife erkennbar sein.'
        : 'Von der ersten Reihe aus soll man beide Hälften der Schleife sehen.';
    case 12:
      return (
        (own(11)
          ? 'Lege deine Sternpause auf den Projektor. '
          : 'Mira hat eine Kopie ihrer Sternpause hinterlegt. ') +
        (own(4) ? 'Dein Spiegelkasten ist schon ausgerichtet.' : 'Wir nehmen meine Probierlampe.')
      );
  }
}
const theaterOrigins = [
  '',
  'Kobi braucht dieselben Teile am Wagen.',
  'Der Ruf holt den Spatz zu Sela und eröffnet das Stück.',
  'Suri beleuchtet deine Figur. Sie fliegt später durch alle vier Bilder.',
  'Der Kasten reist mit der Bühne. Aurel kann ihn für die Lichtspur nutzen.',
  'Runa nimmt den Wagen mit. Pavo lädt den Boden auf die Fähre.',
  'Die Bahn bringt den Wagen zu Tildas Lesepult.',
  'Elin ergänzt den Fluss. Bei der Aufführung blätterst du selbst um.',
  'Die Kulisse zeigt Pavos Anleger und den Fluss im zweiten Bild.',
  'Das Boot fährt im zweiten Bild über den Fluss.',
  'Die vier Gäste sitzen bei der Aufführung in dieser Reihenfolge.',
  'Aurel legt die Pause auf seinen Projektor.',
  'Im dritten Bild leuchtet der Weg nach Hause.',
];
function theaterInvite(name, r = save.r) {
  const i = playHere(name);
  if (i <= 0 || !playAccess(i) || r !== save.r) return '';
  return btn(
    icon(minePlay(i) ? 'yes' : 'star') +
      '<span><b>' +
      plays[i][1] +
      '</b><small>' +
      (minePlay(i) ? 'Im Koffer · ' + plays[i][2] : 'Schattentheater · ' + theaterNames[i]) +
      '</small></span>' +
      icon('next'),
    'act:' + i,
    'theaterInvite',
  );
}
function theaterBook() {
  const entries = plays
    .slice(1)
    .map((p, t) => {
      const i = t + 1,
        r = playRegion(i);
      if (lesson && r !== lessonRegion) return '';
      const known = playAccess(i),
        got = minePlay(i);
      return `<article class="playEntry ${got ? 'collected' : ''}"><div>${portrait(p[0])}<div><small>${p[0]} · ${regions[r]}</small><b>${got ? p[2] : p[1]}</b></div></div><p>${got ? theaterOrigins[i] : known ? theaterNames[i] : 'Auf der Reise zu entdecken'}</p>${known ? btn(got ? 'Ansehen' : save.theater.drafts[i]?.length ? 'Weitermachen' : r === save.r ? 'Mit ' + p[0] + ' spielen' : 'Zu ' + p[0], r === save.r || got ? 'act:' + i : 'meetPlay:' + i, got ? 'lite' : 'btn', got ? 'yes' : 'next') : ''}</article>`;
    })
    .join('');
  const caption = fest()
    ? 'Auf dem Festplatz ist alles bereit.'
    : 'Für jede fehlende Szene hat das Dorf eine Vorlage. Nur eigene Beiträge landen im Koffer.';
  modal(
    'Schattentheater · Freiwillig',
    'Dein Theaterkoffer',
    '<p>Der Spatz spielt für die Schnecke unter der Bank. Hilf mit, damit auch die kleinsten Gäste etwas sehen. ' +
      caption +
      '</p>' +
      '<div class="playList">' +
      entries +
      '</div>',
    btn('Zur Welt', 'close', 'lite') +
      btn(fest() ? 'Vorhang auf' : 'Stück proben', 'curtain:0', 'primary', 'play'),
    'close',
    true,
  );
}
function visitTheater(i) {
  if (!playAccess(i)) return;
  if (playRegion(i) !== save.r) travel(playRegion(i), true);
  walkTo(plays[i][0]);
}
function stageReply(i, b) {
  if (i === 2 && b.path.length === 4)
    return 'Der Spatz legt den Kopf schief. Vergleiche die beiden Reihen. Du kannst einen Ton zurücknehmen.';
  if (i === 3 && b.rot[0] === 0 && b.rot[1] === 0)
    return 'Kopf und Schwanz stimmen. Der Flügel braucht noch Schwung.';
  if (i === 4 && b.rot[0] && !b.rot[1])
    return 'Eine Motte! Sie hat sich ins Licht gesetzt. Der Weg zur Leinwand geht oben rechts weiter.';
  if (i === 6 && b.ride)
    return !b.route[0]
      ? 'Der Spatz sitzt ganz allein auf der Lok. Wo ist der Wagen?'
      : 'Die Lok steht in der Remise. Tilda wartet noch am Archiv.';
  if (i === 7 && b.path.length === 4)
    return b.path[0] !== 0
      ? 'Wie kommt der Spatz zum Fluss, wenn er noch gar nicht losgeflogen ist?'
      : b.path.at(-1) !== 3
        ? 'Der Spatz würde heute gern unter der Bank schlafen.'
        : 'Die Sterne spiegeln sich im Fluss. Die beiden Bilder gehören direkt hintereinander.';
  if (i === 9 && b.cargo.every(Boolean)) return 'Das Boot neigt sich. Verteile die Kisten noch einmal.';
  if (i === 10 && b.path.length === 4)
    return b.path[0] !== 0
      ? 'Die Schnecke braucht den linken Rand.'
      : b.path.indexOf(3) !== b.path.indexOf(2) + 1
        ? 'Klee hält den Platz rechts neben sich für den Spatz frei.'
        : 'Am Rand fühlt sich das Glühwürmchen unwohl.';
  if (i === 12 && b.path.length > 1 && b.path[0] === b.path.at(-1) && b.path.at(-1) !== 3)
    return 'Ein Flügel ist geschlossen. Geh bis zur Mitte zurück und besuche den anderen Flügel.';
  return '';
}
let activePlay = 0,
  withHint = false,
  recording = null;
function playStart(i) {
  if (!playAccess(i)) return;
  activePlay = i;
  withHint = false;
  recording = null;
  drawTheater();
}
function drawTheater(message = '', same = false) {
  const i = activePlay,
    p = plays[i],
    t = save.theater,
    steps = t.drafts[i] || [],
    b = replayPlay(i, steps);
  const solved = shadowSolved(i, b),
    who = withHint ? p[5] : p[0],
    text = withHint ? p[6] : solved ? theaterLine(i, b) : p[3];
  const help = solved
    ? ''
    : btn(withHint ? 'Zurück zu ' + p[0] : 'Tipp von ' + p[5], 'playHint', 'lite', 'tip');
  const partner = i % 2 ? i + 1 : i - 1;
  const reply = message || (!solved ? stageReply(i, b) : '');

  let extra = '';
  if (solved && i === 2)
    extra =
      recording === null
        ? btn('Eigenen Ruf erfinden', 'record', 'btn') + btn('Ruf abspielen', 'listen', 'lite')
        : btn('Ruf übernehmen', 'tune', 'primary') + btn('Verwerfen', 'discard', 'plain');
  const main = `<div class="playFlex"><div class="playStory"><div class="castLine">${portrait(who)}<div><b>${who}</b><p>${esc(text)}</p></div></div>
 ${solved ? '<div class="deliver">' + icon('yes') + ' Im Koffer · ' + p[2] + '</div><p>' + theaterOrigins[i] + '</p>' : '<p class="playContext">' + stageContext(i) + '</p><p>' + p[4] + '</p>'}
 ${help}${solved && !minePlay(partner) ? btn('Zu ' + plays[partner][0], 'meetPlay:' + partner, 'btn', 'next') : ''}</div>
 <div class="playWork">${recording === null ? shadowScreen(i, b) : '<p>Erfinde einen Ruf mit bis zu sechs Tönen.</p>' + soundBoard({ path: recording }, true)}
 <div class="playReply" role="status">${esc(reply)}</div><div class="handTools">${extra}${!solved || recording !== null ? btn('Rückgängig', 'rewind', 'lite') : ''}${recording === null ? btn(solved ? 'Neu spielen' : 'Von vorn', 'retryPlay', 'lite') : ''}</div></div></div>`;
  const scroll = same ? $('pane').querySelector('.content')?.scrollTop : 0;
  const prior = same ? document.activeElement?.dataset?.go : null;
  if (!same) {
    modal(
      regions[playRegion(i)] + ' · Schattentheater',
      p[1],
      main,
      btn('Theaterkoffer', 'theater', 'btn', 'book') + btn('Zur Welt', 'close', 'primary'),
      'close',
      true,
    );
    $('pane').classList.add('theaterPane');
  } else {
    const box = $('pane').querySelector('.content');
    box.innerHTML = main;
    paintExtras();
    if (prior)
      Array.from(box.querySelectorAll('button'))
        .find((v) => v.dataset.go === prior)
        ?.focus({ preventScroll: true });
    box.scrollTop = scroll || 0;
  }
}
function handleTheater(op, z) {
  if (op === 'act') return playStart(+z);
  if (op === 'meetPlay') return visitTheater(+z);
  if (op === 'theater') return theaterBook();
  if (op === 'curtain') return curtain(+z);
  if (op === 'listen') {
    const call = theaterCall();
    playCall(call);
    toast((save.sound ? 'Dein Ruf · ' : 'Ohne Ton · ') + call.map((n) => toneNames[n]).join(' · '));
    return;
  }
  const i = activePlay,
    t = save.theater;
  if (!playAccess(i) || !$('pane').classList.contains('theaterPane')) return;
  const steps = (t.drafts[i] ??= []);
  let msg = '';
  if (op === 'record') recording = [];
  if (op === 'tune') {
    if (!recording.length) return drawTheater('Tippe auf mindestens eine Schale.', true);
    t.song = recording.slice();
    recording = null;
    msg = 'Dein neuer Ruf ist im Koffer.';
    playCall(theaterCall());
  }
  if (op === 'discard') recording = null;
  if (op === 'rewind') (recording || steps).pop();
  if (op === 'retryPlay') {
    steps.length = 0;
    withHint = false;
  }
  if (op === 'playHint') withHint = !withHint;
  if (op === 'playMove') {
    const a = +z,
      b = replayPlay(i, steps);
    if (recording) {
      if (recording.length < 6) {
        recording.push(a);
        playCall([a]);
      } else msg = 'Dein Ruf ist voll. Du kannst einen Ton zurücknehmen.';
    } else if (shadowSolved(i, b)) {
      if (i === 2) playCall([a]);
      else msg = 'Das Bild ist im Koffer. Wähle „Neu spielen“ für einen weiteren Versuch.';
    } else if (steps.length >= 512) msg = 'Starte dieses Brett noch einmal mit „Von vorn“.';
    else {
      msg = playStep(i, b, a);
      if (!msg) {
        steps.push(a);
        if (i === 2) playCall([a]);
        if (i === 10 && a === 4) playCall(theaterCall());
        if (shadowSolved(i, b)) {
          t.gifts[i] = steps.slice();
          withHint = false;
          if (i !== 2) sfx('win');
        }
      }
    }
  }
  persist();
  drawTheater(msg, true);
}
function playCall(notes) {
  if (!save.sound) return;
  sfx(
    'call',
    notes.map((v) => [392, 523.25, 659.25][v]),
  );
}
function curtain(j) {
  if (!save.intro || j < 0 || j > 3) return;
  const name = fest() ? 'Lichterfest · Unter der Bank' : 'Probe · Unter der Bank';
  const line = [
    '„Merkt euch die rote Schleife!“, ruft der Spatz der ersten Reihe zu. „Ich hab sie damals fast vergessen.“ Dann fliegt sein Schatten los.',
    minePlay(9)
      ? '„Immer dem Boot nach!“ Leider fährt das Boot ans andere Ufer. Die Bank steht noch auf dieser Seite.'
      : 'Am Fluss biegt der Spatz nach links ab. „Hoppla. Da war ich doch eben schon!“',
    minePlay(12)
      ? 'Sieben Sterne! Der Spatz erkennt die Schleife von der Festbank. „Jetzt weiß ich, wohin!“'
      : 'Der Spatz schaut nach oben. Am Himmel funkelt es. Am Ufer glitzert die Schleife an der Bank.',
    '„Und, was hast du gesehen?“, fragt der Spatz. Die Schnecke lächelt. „Alles. Sogar, dass du einmal falsch abgebogen bist.“',
  ][j];
  const marks = [
    [1, 2, 3, 5, 6],
    [8, 9],
    [4, 11, 12],
    [7, 10],
  ][j].filter(minePlay);
  modal(
    name,
    sceneNames[j],
    '<div class="stageShow">' +
      performanceCut(j) +
      '</div><p class="narration">' +
      (j === 3 && grown().lit
        ? 'Die Schnecke sieht die ' +
          ['Schleife', 'Blüte', 'Welle'][grown().shape] +
          ' auf deiner Laterne. Sie rückt ein Stückchen näher. '
        : '') +
      line +
      '</p>' +
      (j === 0 ? toneStrip(theaterCall()) : '') +
      '<div class="small">' +
      (marks.length ? 'Aus deinem Koffer · ' + marks.map((i) => plays[i][2]).join(' · ') : 'Dorfvorlage') +
      '</div>',
    btn('Koffer', 'theater', 'lite', 'book') +
      (j ? btn('Zurück', 'curtain:' + (j - 1), 'lite') : btn('Ruf spielen', 'listen', 'lite')) +
      btn(
        j < 3 ? (minePlay(7) ? 'Umblättern' : 'Weiter') : 'Zugabe',
        'curtain:' + ((j + 1) % 4),
        'primary',
        'play',
      ),
    'close',
    true,
  );
  if (j === 0) playCall(theaterCall());
}

// Neue Texte bei späterer Rückkehr. Das Folgegeschenk kann bereits aus einer Probe stammen.
function theaterLine(i, b) {
  const follow = {
    1: [
      5,
      'Die vier Teile passen jetzt auch unter die Bank. Dass du Kobis Radkästen schon kennst, sieht man!',
    ],
    2: [10, 'Den Ruf kannst du bei Selas nächster Probe spielen. Der Spatz kennt seinen Platz ja schon.'],
    3: [4, 'Dein Spatz kann gleich in den Lichtkegel springen. Schau mal, wie sich sein Flügel abzeichnet.'],
    4: [5, 'Der flache Kasten passt wunderbar auf den Boden, den du bei Kobi gelegt hast.'],
    5: [6, 'Jetzt sitzt alles fest. Für die nächste Fahrt hast du ja schon Runas Fahrplan.'],
    6: [7, 'Den Fahrplan nimmst du mit. Am Ziel liegt dein fertiges Bühnenbuch bereit.'],
    7: [8, 'So, ein letzter Stich. Ich stecke deine Flusskulisse gleich hinter den Aufbruch.'],
    8: [9, 'Pavos Anleger! Da kannst du dein kleines Boot gleich wieder zu Wasser lassen.'],
    9: [
      10,
      'Du kennst die Plätze auf der Insel ja schon. Mein Modellboot darf jetzt im zweiten Bild mitspielen.',
    ],
    10: [
      11,
      'Die Schnecke sieht bis ganz nach oben. Sogar die beiden äußeren Sterne auf deiner Pause erkennt sie.',
    ],
    11: [
      12,
      'Deine Projektion stimmt mit dem Himmel überein. Behalte die Pause für die nächste Vorstellung.',
    ],
  }[i];
  if (i === 5 && !minePlay(1) && !minePlay(6))
    return 'So liegt das Holz fest. Den Mustersatz gebe ich zurück. Den Wagen mit dem passenden Boden kannst du bei Runa abholen.';
  if (follow && minePlay(follow[0])) return follow[1];
  if (i === 10 && minePlay(12)) return 'Selbst ganz links erkennt die Schnecke die ganze Sternenschleife.';
  if (i === 7 && minePlay(12))
    return 'Ein letzter Stich. Ich schiebe das fertige Sternbild gleich auf die Nachtseite.';
  if (i === 12 && !minePlay(7))
    return 'Die Schleife leuchtet! Ich lege dir das Bild für die Nachtseite in die Mappe.';
  return plays[i][7];
}
function benchScene() {
  if (!save.intro) return talk('Venn');
  if (fest()) return curtain(0);
  modal(
    'Sternenwacht · Die rote Schleife',
    'Was sieht die Schnecke?',
    exchange(
      ['Venn', 'Hock dich mal hier neben die Schnecke. Was siehst du vom Fest?'],
      ['Du', 'Den linken Stiefel von irgendwem.'],
      ['Venn', 'Genau. Letztes Jahr hat sie sich den rechten auch noch angesehen. Das war ihr ganzes Fest.'],
    ) +
      '<p class="playContext">Der Spatz zupft an der Schleife. Er will der Schnecke vorspielen, wie er damals im Dunkeln nach Hause fand.</p>',
    btn('Theaterkoffer', 'theater', 'btn') + btn('Stück proben', 'curtain:0', 'primary'),
  );
}
function smallStageTalk(name) {
  // Nur in der eigenen Region. Der große Festweg und die kleine Aufführung teilen sich das Dorf.
  const bits = [
    {},
    {
      Neri: [
        1,
        'Ich habe Fenn das Bankbein eingezeichnet.',
        'Die Aussparung in deinem Boden liegt genau auf meiner Markierung.',
      ],
      Miko: [
        2,
        'Der Spatz hört sogar beim Baden zu, wenn Piko die Schalen prüft.',
        'Seit eurem Konzert klopft er mit dem Schnabel gegen die Gießkanne.',
      ],
      Ilda: [
        1,
        'Die Schnecke wohnt unter meinen Blättern. Sie braucht einen Platz ganz vorn.',
        'Für den Weg zur ersten Reihe lege ich ein Farnblatt aus.',
      ],
    },
    {
      Juna: [
        3,
        'Ich halte den Wimpel dahin, wo Nox den Vogel hinfliegen lässt.',
        'Der Schnabel zeigt auf meinen Wimpel. Bereit für den Auftritt!',
      ],
      Lumi: [
        4,
        'Ich stelle meine Laterne seitlich auf. So bleibt Platz für die Figur.',
        'Suri lenkt das Licht jetzt genau auf die Leinwand.',
      ],
      Mara: [
        2,
        'Vor dem Theater lasse ich die Uhr nur einmal schlagen.',
        'Für deinen Schalenruf lasse ich die Glocken kurz schweigen.',
      ],
      Taro: [
        4,
        'Ich feile die Scharniere für den Spiegelkasten glatt.',
        'Jetzt kann ich die Scharniere am Kasten feststellen.',
      ],
    },
    {
      Ivo: [
        6,
        'Das Ladegleis führt direkt zum Archiv. Runa kennt die Weichen.',
        'Die Lok ist pünktlich. Den Fahrplan hänge ich am Gleis auf.',
      ],
      Enna: [
        5,
        'Kobi braucht noch das Maß zwischen den Radkästen.',
        'Dein Wagenboden bleibt auf der Messfahrt schön waagerecht.',
      ],
      Taro: [
        6,
        'Ich prüfe die Achsen für die nächste Fahrt.',
        'Auf dem Rückweg holen wir die Bühne zum Fest ab.',
      ],
    },
    {
      Ada: [
        8,
        'Wenn ich die Stücke aneinanderlege, stoßen zwei Ufer zusammen.',
        'Der Fluss ist wieder ganz. Jetzt kann ich die Blätter glätten.',
      ],
      Samir: [
        7,
        'Auf zwei Blättern ist dieselbe Welle. Die gehören zusammen.',
        'Ich habe die Reihenfolge aus deinem Bühnenbuch abgeschrieben.',
      ],
      Vela: [
        7,
        'Am Lesepult ist noch Platz für Tildas Buch.',
        'Die Leselampe steht. Du kannst dein Buch auch im Dunkeln umblättern.',
      ],
      Fio: [
        8,
        'Die Flussseite sieht fast aus wie meine Mosaike.',
        'Diese Kehre aus deiner Flussseite würde ich gern in Glas legen.',
      ],
    },
    {
      Mava: [
        9,
        'Bis zum Anleger nehme ich die Kisten mit. Pavo fährt dann weiter zur Insel.',
        'Deine Ladung hat das andere Ufer erreicht. Ich hole den Wagen zurück.',
      ],
      Brin: [
        9,
        'Die Brücke führt zum Festplatz. Für die Insel nimmst du die Fähre.',
        'Pavos Fähre liegt wieder gerade. Ich kann die Markierungen am Steg sehen.',
      ],
      Yara: [
        10,
        'Ich halte den Weg zur Probebank trocken.',
        'Gut, dass die Schnecke links sitzt. Da ist es schön schattig.',
      ],
      Jori: [
        10,
        'Zum Werfen räume ich das Feld neben der Probebank lieber frei.',
        'Für die Probe bleibt der Ball im Korb. Klee hat mich schon zweimal ermahnt.',
      ],
      Bente: [
        10,
        'Klee spitzt schon die Ohren. Hoffentlich sitzt keiner direkt dahinter.',
        'Von seinem neuen Platz aus sieht Klee sogar noch meinen Garten.',
      ],
    },
    {
      Orven: [
        11,
        'Mira vergleicht die beiden hellsten Sterne. Schau durchs Suchglas!',
        'Meine Notiz stimmt. Die beiden hellen Sterne gehören zur Schleife.',
      ],
      Venn: [
        12,
        'Ich habe die rote Schleife an der Bank festgebunden.',
        'Die Schleife im Himmel und die an der Bank sehen sich wirklich ähnlich.',
      ],
      Suri: [
        4,
        'Der Projektor wirft sein Licht auf die Leinwand für die Probe.',
        'Der flache Kasten von damals passt noch immer unter die Bank.',
      ],
      Vela: [
        12,
        'Die zweite Lampe bleibt aus. Dann sieht man Aurels Lichtspur besser.',
        'Die ganze Schleife bleibt bis zum letzten Stern sichtbar.',
      ],
    },
  ];
  const row = bits[save.r]?.[name];
  if (!row) return '';
  return (
    '<div class="playContext"><b>' + name + ' · Am Festweg</b><br>' + row[minePlay(row[0]) ? 2 : 1] + '</div>'
  );
}

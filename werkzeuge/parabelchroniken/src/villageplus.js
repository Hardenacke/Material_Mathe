// Der siebte Haken • optionale Geschichten neben der Hauptreise.
const houses = [
  null,
  {
    host: 'Fenn',
    guest: 'Lio',
    room: 'Fenns Sägemühle',
    place: 'Baumhaus',
    signal: 'Auf dem Balken',
    parts: ['Holme', 'Sprossen'],
    tool: 'Leiter',
    skill: 'Holzbau',
    keepsake: 'Lesebank',
    hello:
      'Als ich klein war, hat Opa mich immer zum Fenster da oben gehoben. Jetzt passe ich kaum noch durch. Ich würde trotzdem gern wissen, was er dort versteckt hat.',
    give: 'Ich säge dir die beiden Holme zu. Lio hat die Querhölzer schon sortiert. Such am Werktisch nach ihnen.',
    puzzle: 'Ich habe die Sprossen für die Leiter markiert. Welche Stücke gehören zwischen die langen Holme?',
    choices: [
      'Die beiden gebogenen Leisten',
      'Gleich lange, kurze Rundhölzer',
      'Ein einzelnes, breites Brett',
    ],
    correct: 1,
    help: 'Die Füße brauchen auf jeder Stufe gleich viel Platz. Stell dir vor, wie die Leiter von vorn aussieht.',
    gate: 'Eine Luke im Dach führt ins Baumhaus. Die unterste Stufe ist schon vor Jahren abgebrochen.',
    use: 'Die Leiter lehnt an der Luke. Oben im Staub entdeckst du eine eingeritzte Zeichnung von sieben Haken.',
    clue: 'An sechs Haken hängen Lampen. Am siebten lehnt eine kleine Leiter. In der Ecke steht in krakeliger Schrift „Für alle, die zu klein sind.“',
    answer:
      'Die Zeichnung ist von Opa! Ich dachte immer, die siebte Lampe wäre seine gewesen. Warum hat er dann so viele Namen dazugeschrieben?',
    present:
      'Die Bank ist aus dem letzten Stück von Opas Fensterbrett. Stell sie an einen Ort, an dem du gern liest.',
    fragment: 'Holzrahmen',
  },
  {
    host: 'Suri',
    guest: 'Lumi',
    room: 'Spiegelstube',
    place: 'Kammer im Uhrturm',
    signal: 'Hinter der Uhr',
    parts: ['Spiegelglas', 'Holzgriff'],
    tool: 'Handspiegel',
    skill: 'Licht lenken',
    keepsake: 'Papierleuchte',
    hello:
      'In der Uhr steckt ein winziger Schriftzug. Ich habe ihn lange für Kratzer gehalten. Heute hat er im Morgenlicht geglänzt.',
    give: 'Das Stück Spiegelglas ist geschliffen. Lumi legt die Griffe neben die Lampen. Such dir dort den passenden aus.',
    puzzle:
      'Das Glas soll im Rahmen fest sitzen. Welches Teil hält es am Rand, ohne die Fläche zu verdecken?',
    choices: ['Ein geschlossener Deckel', 'Ein Bündel Wimpel', 'Ein Griff mit schmaler Fassung'],
    correct: 2,
    help: 'Der Rand darf verdeckt sein. In der Mitte muss sich noch Licht spiegeln können.',
    gate: 'In der Turmkammer liegt die Inschrift auf der Rückseite des Uhrwerks. Durch den Spalt passt eine Pfote.',
    use: 'Im Handspiegel lässt sich die Gravur lesen. „Ein Licht soll bis unters letzte Blatt reichen.“',
    clue: 'Neben dem Satz siehst du einen Entwurf. Eine zweite, schräge Spiegelfläche schickt das Licht vom hohen Turm auf den Boden.',
    answer:
      'Aus der Höhe sah ich bisher nur den Platz. Jetzt weiß ich, wen ich auf dem Boden übersehen habe.',
    present: 'Lumi hat dir eine Lampe gefaltet. Am schönsten leuchtet sie nah am Fenster.',
    fragment: 'Spiegelplättchen',
  },
  {
    host: 'Runa',
    guest: 'Ivo',
    room: 'Lokschuppen',
    place: 'Verlassener Bahnsteig',
    signal: 'Das alte Stellwerk',
    parts: ['Kurbelarm', 'Vierkantnuss'],
    tool: 'Handkurbel',
    skill: 'Weichen bedienen',
    keepsake: 'Gartenbahn',
    hello:
      'Als die alte Linie stillgelegt wurde, hat niemand den letzten Wagen abgeholt. Im Fahrplan steht als Ziel nur „Festbank“.',
    give: 'Den Kurbelarm habe ich noch. Ivo hat die Aufsätze für das Stellwerk am Tisch ausgelegt.',
    puzzle: 'Der Zapfen am Stellwerk hat vier flache Seiten und vier rechte Winkel. Welcher Aufsatz greift?',
    choices: ['Eine quadratische Öffnung', 'Eine runde Öffnung', 'Eine dreieckige Öffnung'],
    correct: 0,
    help: 'Der Zapfen darf sich in der Öffnung nicht frei drehen. Die Form seiner Ecken ist entscheidend.',
    gate: 'Das mechanische Stellwerk hat keinen Griff mehr. Die Weiche zum stillgelegten Bahnsteig steht quer.',
    use: 'Mit der Kurbel schwenkt die Weiche um. Hinter wildem Thymian steht ein Wagen voller winziger Lampenbügel.',
    clue: 'An jeder Halterung steht ein anderer Ort. Im Frachtbuch sind sechs Absender, aber nur ein gemeinsamer Empfänger vermerkt.',
    answer:
      'Meine erste Schicht war auf dieser Strecke. Ich wusste gar nicht, dass die Werkstätten damals zusammen geliefert haben.',
    present: 'Eine kleine Lok für dich. Die Räder kannst du sogar vom Lesesessel aus beobachten.',
    fragment: 'Messingbügel',
  },
  {
    host: 'Tilda',
    guest: 'Ada',
    room: 'Buchbinderei',
    place: 'Kellerarchiv',
    signal: 'Das brüchige Foto',
    parts: ['Buchdeckel', 'Leinenband'],
    tool: 'Schutzmappe',
    skill: 'Papier bewahren',
    keepsake: 'Bücherregal',
    hello:
      'Unten im Magazin liegt ein altes Foto. Die Ecken rollen sich schon ein. Ich traue mich kaum, es ins Licht zu tragen.',
    give: 'Nimm diese beiden Deckel. Ada hat auf dem Tisch etwas gelassen, das die Deckel wie ein Scharnier verbindet.',
    puzzle:
      'Die Mappe muss sich öffnen und wieder schließen lassen. Was kann beide Deckel beweglich verbinden?',
    choices: ['Getrockneter Gips', 'Ein festes, biegsames Band', 'Ein dicker Glasstab'],
    correct: 1,
    help: 'Denk an den Rücken eines Buches. Er muss sich biegen lassen.',
    gate: 'Das Foto liegt lose im Kellerregal. Hebe es zwischen zwei Deckeln an, damit es auf dem Weg nach oben nicht knickt.',
    use: 'Du schiebst die Mappe unter den Abzug. Auf dem Bild steht das ganze Dorf bei einer fast fertigen Laterne.',
    clue: 'Auf der Rückseite steht „Eine Pfote baut den Rahmen, eine hält das Licht, eine zeigt, für wen es leuchtet.“ Das letzte Feld ist frei.',
    answer:
      'Als Kind dachte ich, da hätte jemand seinen Namen vergessen. Vielleicht wartet die Zeile auf die nächste Geschichte.',
    present: 'Ein Regal für deine eigenen Geschichten. Im unteren Fach ist noch Platz für neue Seiten.',
    fragment: 'Papier für den Schirm',
  },
  {
    host: 'Pavo',
    guest: 'Brin',
    room: 'Bootshaus',
    place: 'Schilfinsel',
    signal: 'Jenseits des Stegs',
    parts: ['Bootsrumpf', 'Ruderpaar'],
    tool: 'Ruderboot',
    skill: 'Rudern',
    keepsake: 'Seerosentopf',
    hello:
      'Auf der kleinen Insel im Schilf steht eine Bank. Mein Vater ist mit mir hingefahren, wenn mir der Festplatz zu laut war.',
    give: 'Mein Rumpf ist frisch abgedichtet. Brin hat am Tisch zwei Ruder für dich vorbereitet.',
    puzzle: 'Welche Ruder würdest du gleichzeitig links und rechts einsetzen, um möglichst gerade zu rudern?',
    choices: [
      'Ein Paddel und eine Stange',
      'Zwei sehr unterschiedlich lange Ruder',
      'Zwei gleich lange Ruder mit gleichen Blättern',
    ],
    correct: 2,
    help: 'Wenn beide Arme gleich ziehen, sollen beide Seiten auch gleich viel Wasser verdrängen.',
    gate: 'Der schmale Seitenarm führt bis zur Insel. Hier gibt es keine Brücke und der Grund ist tief.',
    use: 'Die Ruder streifen das Schilf. Unter der Inselbank hängt eine alte, leere Lampenfassung.',
    clue: 'In die Lehne ist eine Schnecke geritzt. Neben ihr zeigt ein kleiner Pfeil genau auf die Höhe der leeren Fassung.',
    answer:
      'Hier konnte man das ganze Fest sehen, selbst wenn man sich zurückgezogen hatte. Das wünsche ich mir auch dieses Jahr.',
    present:
      'Die Seerose hat einen eigenen Topf. Ihr größtes Blatt ist der Lieblingsplatz meines kleinen Froschs.',
    fragment: 'Tiefe Aufhängung',
  },
  {
    host: 'Mira',
    guest: 'Orven',
    room: 'Kuppelsaal',
    place: 'Sternenterrasse',
    signal: 'Ein Blick nach unten',
    parts: ['Sternscheibe', 'Drehstift'],
    tool: 'Sternsucher',
    skill: 'Sterne finden',
    keepsake: 'Fernrohr',
    hello:
      'Auf der ältesten Sternkarte steht „Wo die Schleife den Boden berührt“. Ich habe viel zu lange nur nach oben geschaut.',
    give: 'Hier ist die Sternscheibe. Orven hat die Teile für ihre Drehachse ausgelegt.',
    puzzle:
      'Die Scheibe soll beim Drehen mit ihrem Mittelpunkt an derselben Stelle bleiben. Welches Teil passt in die kleine Öffnung in der Mitte?',
    choices: ['Ein dünner Drehstift', 'Ein breiter Klebestreifen', 'Zwei Klammern am Rand'],
    correct: 0,
    help: 'Was hält den Mittelpunkt fest und lässt den Rand frei?',
    gate: 'Oben auf der Terrasse fehlt die drehbare Scheibe der Sternkarte. Richte sie an der Markierung aus.',
    use: 'Du hältst den Sternsucher über das Tal. Die Linie zwischen den beiden hellsten Sternen zeigt bis zur Festbank.',
    clue: 'Die siebte Laterne gehörte den Gästen unter der Bank. Bei jedem Fest schmückt eine andere Gruppe den Schirm.',
    answer:
      'Die kleinen Gäste bekommen wieder ihr Licht. Was sollen sie auf dem Schirm erkennen, wenn sie zu dir hinaufsehen?',
    present: 'Das kleine Fernrohr ist deins. Manchmal lohnt es sich, es auf die nächste Wiese zu richten.',
    fragment: 'Sternschablone',
  },
];
const country = [1, 2, 3, 4, 5, 6];
const villageUnlocked = (r) =>
  !!save.intro && (lesson ? r === lessonRegion : r >= 1 && r <= 6 && r <= save.lights.length + 1);
const homeColors = ['#f0a94f', '#74bfac', '#d77c90', '#8daaea'];
const dayNames = ['Morgen', 'Mittag', 'Abend', 'Nacht'],
  skyNames = ['Klar', 'Regen', 'Blätter', 'Nebel'];
const shadeNames = ['Honig', 'Minze', 'Himbeere', 'Himmelblau'];
const designNames = ['Schleife', 'Blüte', 'Welle'];
const furniture = [
  'Lesebank',
  'Papierleuchte',
  'Gartenbahn',
  'Bücherregal',
  'Seerosentopf',
  'Fernrohr',
  'Kissen',
  'Topffarn',
  'Truhe',
  'Schreibtisch',
  'Brunnen',
  'Gartenbrücke',
  'Kaninchenstall',
];
function newVillage() {
  return {
    met: [],
    entries: [],
    parts: [],
    built: [],
    found: [],
    thanks: [],
    cards: {},
    items: [],
    house: [-1, -1, -1, -1, 6, 7, -1, 8, -1, -1, -1, -1],
    pet: 0,
    day: 1,
    weather: 0,
    cycle: false,
    music: false,
    theme: 0,
    shape: 0,
    lit: false,
    arch: null,
    drawings: {},
    gardenModels: {},
    models: {},
    first: {},
  };
}
const grown = () => save.plus;
const hasPart = (r, n) => grown().parts.includes(r * 10 + n);
function grant(k, a) {
  if (!grown()[k].includes(a)) {
    grown()[k].push(a);
    persist();
    return true;
  }
  return false;
}
function greet(name) {
  if (occupations[name] && save.intro && stageActors.some((a) => a.name === name)) grant('met', name);
}
const found = (r) => grown().found.includes(r);
const furnishingOK = (k, v = grown()) =>
  k >= 0 && k < furniture.length && (k < 6 ? v.found.includes(k + 1) : k < 10 || v.items.includes(k));
function loadVillage(raw) {
  let v = newVillage();
  if (!raw || typeof raw !== 'object') return v;
  const take = (arr, f) => (Array.isArray(arr) ? [...new Set(arr.filter(f))] : []);
  const allow = (n) => country.includes(n) && villageUnlocked(n);
  for (const k of ['cycle', 'music']) v[k] = raw[k] === true;
  for (const [k, count] of Object.entries({ day: 4, weather: 4, theme: 4, shape: 3, pet: 3 }))
    if (Number.isInteger(raw[k]) && raw[k] >= 0 && raw[k] < count) v[k] = raw[k];
  const known = (x) => typeof x === 'string' && Object.hasOwn(occupations, x);
  v.met = take(raw.met, known);
  v.entries = take(raw.entries, allow);
  v.parts = take(
    raw.parts,
    (x) => Number.isInteger(x) && allow(Math.floor(x / 10)) && [0, 1].includes(x % 10),
  );
  v.built = take(raw.built, (r) => allow(r) && [0, 1].every((n) => v.parts.includes(10 * r + n)));
  v.found = take(raw.found, (r) => v.built.includes(r));
  v.thanks = take(raw.thanks, (x) => v.met.includes(x));
  for (const n of v.thanks) v.cards[n] = [0, 1, 2].includes(raw.cards?.[n]) ? raw.cards[n] : 0;

  v.lit = !!raw.lit && fest() && !lesson;
  if (fest() && !lesson && validArch(raw.arch)) v.arch = raw.arch.slice();
  for (const id of Object.keys(tasks)) {
    if (!included(story(id))) continue;
    const strokes = raw.drawings?.[id];
    if (Array.isArray(strokes) && strokes.length <= 60)
      v.drawings[id] = strokes.filter(
        (l) =>
          Array.isArray(l) &&
          l.length >= 3 &&
          l.length <= 301 &&
          l.length % 2 === 1 &&
          [0, 1, 2].includes(l[0]) &&
          l.slice(1).every((n, j) => Number.isInteger(n) && n >= 0 && n <= (j % 2 ? 360 : 640)),
      );
    const marks = raw.first?.[id];
    if (save.progress[id] && Array.isArray(marks))
      v.first[id] = tasks[id].map((t, j) =>
        save.progress[id].tries[j] && typeof marks[j] === 'boolean' ? marks[j] : null,
      );
  }
  for (const k of Object.keys(fieldScenes))
    if (
      fieldAllowed(k) &&
      Array.isArray(raw.models?.[k]) &&
      raw.models[k].length === fieldScenes[k].inputs.length &&
      raw.models[k].every(
        (x, j) => Number.isFinite(x) && x >= fieldScenes[k].inputs[j][1] && x <= fieldScenes[k].inputs[j][2],
      )
    )
      v.models[k] = raw.models[k].slice();
  for (const [key, form] of Object.entries(fieldScenes)) {
    if (form.reward === undefined || !fieldAllowed(key)) continue;
    const saved = raw.gardenModels?.[form.reward];
    if (
      Array.isArray(saved) &&
      form.inputs.length === saved.length &&
      form.inputs.every((b, j) => Number.isFinite(saved[j]) && saved[j] >= b[1] && saved[j] <= b[2]) &&
      assessField(key, saved).ok
    )
      v.gardenModels[form.reward] = saved.slice();
  }
  v.items = take(raw.items, (x) => [10, 11, 12].includes(x) && !!v.gardenModels[x]);
  if (Array.isArray(raw.house) && raw.house.length === 12)
    v.house = raw.house.map((x, j) =>
      Number.isInteger(x) && furnishingOK(x, v) && raw.house.indexOf(x) === j ? x : -1,
    );
  return v;
}
const feather = (title, body, go, ic = 'next') =>
  btn('<span><b>' + esc(title) + '</b><small>' + esc(body) + '</small></span>', go, 'vCard', ic);
const roomTitle = (r) => (r ? houses[r].room : 'Mein Haus');
const lockState = (r) =>
  found(r)
    ? 'Erinnerung gefunden'
    : grown().built.includes(r)
      ? 'Werkzeug einsetzen'
      : hasPart(r, 0) && hasPart(r, 1)
        ? 'Teile verbinden'
        : hasPart(r, 0)
          ? 'Am Tisch nachsehen'
          : hasPart(r, 1)
            ? 'Mit ' + houses[r].host + ' sprechen'
            : 'Eintreten';
function hostOffer(name) {
  let r = save.r;
  if (!villageUnlocked(r) || (houses[r]?.host !== name && houses[r]?.guest !== name)) return '';
  return feather(
    'Mit ' + name + ' zur Werkstatt',
    houses[r].room + ' · ' + lockState(r),
    'vRoom:' + r,
    'atelier',
  );
}
function roads() {
  const v = grown(),
    r = save.r,
    active = villageUnlocked(r) && r > 0;
  const guest = active ? houses[r].host : 'Venn';
  const start = active ? houses[r].room : 'Mein Haus';
  const where = active ? lockState(r) : 'Einrichten und im Garten bauen';
  const next = country.filter(villageUnlocked).find((i) => !found(i));
  modal(
    'Lumerin · ' + dayNames[v.day] + ' · ' + skyNames[v.weather],
    'Auf Entdeckungstour',
    '<div class="vWelcome">' +
      portrait(guest) +
      '<div><b>' +
      guest +
      '</b><p>' +
      esc(
        !save.intro
          ? 'Komm erst kurz zu mir ans Kurvenherz. Dann können wir aufbrechen.'
          : active
            ? found(r)
              ? houses[r].answer
              : houses[r].hello
            : 'Sechs Lichter weisen uns den Weg. Warum sind auf der alten Zeichnung sieben Haken zu sehen?',
      ) +
      '</p></div></div>' +
      '<div class="vGrid">' +
      (save.intro
        ? feather(start, where, 'vRoom:' + (active ? r : 0), 'atelier') +
          feather(
            'Der siebte Haken',
            lesson ? 'Eine Spur in deiner Region' : v.found.length + ' von sechs Erinnerungen',
            'vQuest',
            'star',
          ) +
          (active ? feather('Mein Haus', 'Möbel, Garten und Haustier', 'vRoom:0', 'atelier') : '') +
          feather('Rucksack', 'Material und Werkzeuge', 'vBag:' + (active ? r : next || 0), 'save') +
          feather('Freunde', 'Einander kennenlernen', 'vFriends', 'side') +
          feather('Feldversuche', 'Mit Kurven experimentieren', 'vLabs', 'chart') +
          feather('Schattentheater', 'Koffer und Aufführung', 'theater', 'play')
        : '') +
      feather(
        'Tageszeit, Wetter und Musik',
        dayNames[v.day] + ' · ' + skyNames[v.weather] + ' · Musik ' + (v.music ? 'an' : 'aus'),
        'vAir',
        'sun',
      ) +
      '</div>',
    btn('Zur Welt', 'close', 'primary'),
  );
}
function questBook() {
  const v = grown();
  modal(
    'Das Geheimnis der siebten Laterne',
    'Der siebte Haken',
    '<div class="vWelcome">' +
      portrait('Venn') +
      '<p>„Auf dem Plan sind sieben Haken, aber unser Kurvenherz trägt nur sechs Lichter. Frag in den Werkstätten nach. Vielleicht weiß noch jemand, wie das früher war.“</p></div>' +
      '<p class="small">' +
      (lesson
        ? 'Auf dieser Reise erkundest du deine Region. Das gemeinsame Finale gehört zur Hauptreise.'
        : 'Besuche die Werkstätten in deiner eigenen Reihenfolge. Die Lichter für die Reise erhältst du weiterhin durch deine Lichtproben.') +
      '</p>' +
      '<div class="vGrid">' +
      country
        .filter((r) => !lesson || r === lessonRegion)
        .map((r) => {
          const h = houses[r];
          return !villageUnlocked(r)
            ? '<div class="vCard vLock">' +
                icon('lock') +
                '<span><b>' +
                regions[r] +
                '</b><small>Erreichbar nach der vorigen Lichtprobe</small></span></div>'
            : feather(
                found(r) ? h.fragment : h.room,
                found(r) ? h.clue : regions[r] + ' · ' + lockState(r),
                'vVisit:' + r,
                found(r) ? 'yes' : 'pin',
              );
        })
        .join('') +
      '</div>',
    btn('Entdecken', 'vRoads', 'lite') +
      btn(v.lit ? 'Deine Laterne' : 'Laterne gestalten', 'vLantern', 'primary', 'star'),
    'vRoads',
    true,
  );
}
let bagSelection = [];
function openBag(r, clear = true, note = '') {
  const v = grown();
  if (clear) bagSelection = [];
  let buttons = v.parts
    .map((k) => {
      const i = Math.floor(k / 10),
        n = k % 10;
      return btn(
        toolArt(i, n) + houses[i].parts[n] + '<small>' + [houses[i].host, houses[i].guest][n] + '</small>',
        'vPart:' + r + ':' + k,
        bagSelection.includes(k) ? 'chosen vChip' : 'vChip btn',
      );
    })
    .join('');
  const hint = r && villageUnlocked(r) ? houses[r] : null;
  modal(
    'Werkbank · Rucksack',
    'Zwei Teile, ein Werkzeug',
    '<p>' +
      (hint
        ? hint.gate
        : 'Hol dir Material in einer Werkstatt. Die Bewohner zeigen dir, was sie daraus bauen würden.') +
      '</p>' +
      '<div class="vWrap">' +
      (buttons || '<span class="small">Deine Materialtasche ist noch leer.</span>') +
      '</div>' +
      '<div class="vNote" role="status">' +
      esc(note || 'Tippe zwei Materialien an und verbinde sie. Du kannst jede Kombination ausprobieren.') +
      '</div>' +
      '<div class="vWrap">' +
      btn('Verbinden', 'vJoin:' + r, 'primary') +
      (hint ? btn('Tipp von ' + hint.host, 'vRecipe:' + r, 'btn', 'tip') : '') +
      '</div>' +
      '<h3>Werkzeuge</h3><div class="vGrid">' +
      (v.built
        .map((i) =>
          btn(
            toolArt(i) +
              '<span><b>' +
              houses[i].tool +
              '</b><small>' +
              houses[i].skill +
              ' · ' +
              houses[i].place +
              '</small></span>',
            'vVisit:' + i,
            'vCard',
          ),
        )
        .join('') || '<p class="small">Fertige dein erstes Werkzeug an.</p>') +
      '</div>',
    btn('Entdecken', 'vRoads', 'lite') + (hint ? btn('Zur Werkstatt', 'vRoom:' + r, 'primary') : ''),
    hint ? 'vRoom:' + r : 'vRoads',
  );
}
function combineParts(r) {
  if (bagSelection.length !== 2) return openBag(r, false, 'Wähle zwei verschiedene Teile.');
  const i = Math.floor(bagSelection[0] / 10);
  if (bagSelection.some((n) => Math.floor(n / 10) !== i))
    return openBag(
      r,
      false,
      houses[i].host +
        ' schüttelt den Kopf. „Die Teile passen noch nicht zusammen. Schau, wer bei mir in der Werkstatt hilft.“',
    );
  const first = grant('built', i);
  if (first) sfx('win');
  openBag(
    i,
    true,
    first
      ? 'Fertig! ' + houses[i].tool + ' · Damit kannst du jetzt den Weg öffnen.'
      : 'Dieses Werkzeug hast du schon im Rucksack.',
  );
}
function workbench(r, action, z) {
  const h = houses[r];
  if (!h || !villageUnlocked(r)) return;
  const back = 'vRoom:' + r,
    leave = btn('Zur Werkstatt', back, 'lite');
  if (action === 'host') {
    greet(h.host);
    const took = grant('parts', r * 10);
    const words = found(r) ? h.answer : took ? h.hello : h.gate;
    modal(
      h.room,
      h.host,
      exchange(
        [h.host, words],
        ['Du', found(r) ? 'Und das Andenken für mein Haus?' : 'Kann ich dir helfen?'],
        [
          h.host,
          found(r)
            ? h.present
            : hasPart(r, 1)
              ? 'Du hast jetzt beide Teile. Probiere sie im Rucksack aus.'
              : h.give,
        ],
      ) +
        '<p class="vNote">' +
        (took ? 'Im Rucksack · ' + h.parts[0] : 'Du hast bereits · ' + h.parts[0]) +
        '</p>',
      leave + btn('Rucksack', 'vBag:' + r, 'btn') + btn('Am Tisch nachsehen', 'vDesk:' + r, 'primary'),
      back,
    );
    return;
  }
  if (action === 'desk' || action === 'pick') {
    greet(h.guest);
    let picked = action === 'pick',
      ok = picked && +z === h.correct;
    if (ok && grant('parts', r * 10 + 1)) sfx('ok');
    const have = hasPart(r, 1);
    modal(
      h.room,
      'Am Werktisch',
      speech(h.guest, have ? 'Das passt. Du kannst ' + h.parts[1] + ' mitnehmen.' : h.puzzle) +
        (have
          ? '<p class="vNote">Im Rucksack · ' + h.parts[1] + '</p>'
          : '<div class="vstack">' +
            h.choices.map((s, k) => btn(s, 'vPick:' + r + ':' + k, 'btn')).join('') +
            '</div>') +
        (picked && !ok ? '<p class="vNote">' + h.help + '</p>' : ''),
      leave +
        (have
          ? hasPart(r, 0)
            ? btn('Werkzeug bauen', 'vBag:' + r, 'primary')
            : btn('Zu ' + h.host, 'vHost:' + r, 'primary')
          : ''),
      back,
    );
    return;
  }
  if (action === 'gate' || action === 'use') {
    const v = grown();
    if (action === 'use' && +z === r && v.built.includes(r)) {
      const fresh = grant('found', r);
      if (fresh) sfx('win');
      openRoom(r, true);
      return;
    }
    modal(
      h.room,
      h.place,
      speech(h.host, h.gate) +
        (action === 'use' ? '<p class="vNote">' + h.help + '</p>' : '') +
        '<div class="vWrap">' +
        v.built
          .map((j) => btn(toolArt(j) + houses[j].tool + ' einsetzen', 'vUse:' + r + ':' + j, 'btn vChip'))
          .join('') +
        '</div>' +
        (!v.built.includes(r)
          ? '<p>Du brauchst ' + h.parts.join(' und ') + '. Frag ' + h.host + ' und sieh am Tisch nach.</p>'
          : ''),
      leave + btn('Rucksack', 'vBag:' + r, 'primary'),
      back,
    );
  }
}

// Ein Erinnerungsstück pro Person statt wiederholbarer Punkte.
const personalNotes = {
  Venn: 'Ich lege deine Karte zwischen die Seiten mit den alten Festreden. Da blättere ich besonders gern.',
  Neri: 'Die Karte kommt in meine Kartenrolle. Diesmal in die wasserdichte Hülle!',
  Miko: 'Mein erster Gast war heute schon im Wasser, bevor ich die Schale abstellen konnte.',
  Lio: 'Ich markiere mit deiner Karte die Seite, auf der ich den ersten Weg mit dir vermessen habe.',
  Fenn: 'Hier in der Werkstatt riecht es noch genauso nach Holz wie damals bei Opa.',
  Ilda: 'Ich lege ein Farnblatt dazu. Im Frühling weißt du dann noch, wie es heute aussah.',
  Piko: 'Mit dem Rand der Karte drücke ich ein Muster in den Ton. Das probiere ich morgen aus.',
  Mara: 'Heute lasse ich die Uhr einmal für uns beide schlagen.',
  Suri: 'Am Rand vom Spiegel ist ein Platz für deine Karte.',
  Taro: 'Die Zahnräder laufen wieder. Wir können uns endlich in Ruhe unterhalten.',
  Juna: 'Deine Karte kommt an die erste Wimpelleine.',
  Lumi: 'Wenn man die Karte vors Licht hält, sieht man sogar die Fasern.',
  Nox: 'Als Nächstes lerne ich, wie man deinen Schatten spielt.',
  Runa: 'Einen Platz in der Lok halte ich für dich frei.',
  Ivo: 'Auf meiner ersten Reise bin ich die ganze Strecke neben der Lok hergelaufen.',
  Enna: 'Mein Feldbuch steckt voller Messungen. Wie schön, dass jetzt auch eine Karte drin ist.',
  Kobi: 'Ich stelle sie neben meinen kleinsten Wagen.',
  Elin: 'Diese Seite bekommt im Register einen eigenen Eintrag.',
  Ada: 'Ich habe einen weichen Umschlag für deine Karte.',
  Samir: 'Meine Handschrift ist heute fast so ordentlich wie deine.',
  Vela: 'Am liebsten lese ich, wenn nur die Bodenlichter leuchten.',
  Tilda: 'Im nächsten Buch verwende ich sie als Lesezeichen.',
  Fio: 'Ich suche später Steine in diesen Farben.',
  Mava: 'Ich hänge die Karte in die Fahrerkabine.',
  Jori: 'Beim nächsten Spiel sitzt du in der ersten Reihe!',
  Brin: 'Wenn ich von der Brücke schaue, kann ich beide Ufer sehen. Das ist mein Lieblingsplatz.',
  Yara: 'Diesmal lege ich sie weit genug vom Wasser weg.',
  Sela: 'Die Karte stelle ich hoch. Klee hält Papier für Salat.',
  Bente: 'Ich presse die erste Möhrenblüte für dich.',
  Pavo: 'Ich nehme sie mit auf die nächste Fahrt zur Insel.',
  Orven: 'Das ist die erste Post seit Langem, in der niemand über Sterne streitet.',
  Mira: 'Wir finden bestimmt noch ein Sternbild für dich.',
  Aurel: 'Wenn die Vorstellung vorbei ist, zeige ich dir, wie man mit Licht malt.',
};
function bond(n) {
  const v = grown(),
    i = plays.findIndex((p) => p?.[0] === n),
    r = houses.findIndex((h) => h?.host === n || h?.guest === n);
  if (!v.met.includes(n)) return 0;
  const help =
    stories.some(
      (q) =>
        (q.npc === n && save.done[q.id]) ||
        q.hints.some(([who], j) => who === n && save.progress[q.id]?.help?.includes(j)),
    ) ||
    (r > 0 && found(r)) ||
    (i > 0 && minePlay(i)) ||
    (n === 'Venn' && save.intro);
  return (v.met.includes(n) ? 1 : 0) + (v.thanks.includes(n) ? 1 : 0) + (help ? 1 : 0);
}
function penPals(selected) {
  const v = grown(),
    names = Object.keys(occupations).filter((n) => groups[artIndex(save.r)].includes(n) || v.met.includes(n));
  const states = ['Noch nicht getroffen', 'Bekanntschaft', 'Vertrautheit', 'Freundschaft'];
  if (selected && v.met.includes(selected)) {
    const sent = v.thanks.includes(selected);
    modal(
      'Freunde · ' + states[bond(selected)],
      selected,
      speech(selected, sent ? personalNotes[selected] : occupations[selected][7]) +
        (sent
          ? '<p class="vNote">Deine Karte „' + designNames[v.cards[selected]] + '“ ist angekommen.</p>'
          : '<p>Wähle ein Motiv für eine kleine Dankeskarte. Die Post bleibt im Spiel.</p><div class="vWrap">' +
            designNames.map((s, i) => btn(motifIcon(i) + s, 'vSend:' + selected + ':' + i, 'btn')).join('') +
            '</div>') +
        '<p class="small">Besuche die Person, erlebt etwas zusammen und schicke eine persönliche Karte. Es gibt keinen Zeitdruck.</p>',
      btn('Alle Freunde', 'vFriends', 'lite') +
        (groups[artIndex(save.r)].includes(selected) ? btn('Besuchen', 'walk:' + selected, 'primary') : ''),
      'vFriends',
    );
    return;
  }
  modal(
    'Mein Dorf',
    'Freunde',
    '<p>Triff die Bewohner, hol dir Rat oder hilf bei ihren Projekten. Bereits besuchten Freunden kannst du eine Karte schicken.</p><div class="vGrid">' +
      names
        .map((n) =>
          btn(
            portrait(n) +
              '<span><b>' +
              n +
              '</b><small>' +
              states[bond(n)] +
              ' · ' +
              ('♥'.repeat(bond(n)) + '♡'.repeat(3 - bond(n))) +
              '</small></span>',
            v.met.includes(n) ? 'vFriend:' + n : 'walk:' + n,
            'vCard',
          ),
        )
        .join('') +
      '</div>',
    btn('Entdecken', 'vRoads', 'btn') + btn('Zur Welt', 'close', 'primary'),
    'vRoads',
    true,
  );
}
function motifIcon(i) {
  return cutSvg(
    60,
    40,
    cutRect(0, 0, 60, 40, 6, '#244848') + cutGroup(30, 20, 0.62, shadeMotif(i, '#ffd994')),
  );
}
function shadeMotif(i, c) {
  if (i === 0)
    return (
      cutPath('M0 0Q-40 -35 -32 0Q-40 35 0 0Q40 -35 32 0Q40 35 0 0M0 1L-14 23M0 1L14 23', 'none', c, 5) +
      dotCut(0, 0, 6, c)
    );
  if (i === 1)
    return (
      Array.from({ length: 6 }, (_, j) =>
        dotCut(Math.sin((j * Math.PI) / 3) * 16, Math.cos((j * Math.PI) / 3) * 16, 9, c),
      ).join('') + dotCut(0, 0, 9, '#e28b52')
    );
  return [0, 1, 2].map((n) => cutPath('M-34 ' + (n * 13 - 13) + 'q17 -14 34 0t34 0', 'none', c, 5)).join('');
}
function lampStory() {
  const v = grown(),
    ready = fest() && !lesson;
  const color = homeColors[v.theme];
  let rings = country
    .map((r, j) => {
      const x = 58 + j * 57,
        y = 54 + Math.abs(2.5 - j) * 22;
      return (
        cutPath('M' + x + ' 0V' + y, 'none', '#cca567', 2) +
        cutGroup(
          x,
          y,
          0.68,
          cutRect(-14, -16, 28, 35, 10, save.lights.includes(r) ? '#ffd88c' : '#38515b') +
            cutRect(-11, -17, 22, 6, 2, '#825234') +
            cutRect(-11, 14, 22, 6, 2, '#825234') +
            (found(r) ? dotCut(0, 0, 6, '#d66842') : ''),
        )
      );
    })
    .join('');
  const lantern = cutSvg(
    400,
    295,
    twinkles(400, 285) +
      rings +
      cutPath('M200 1V99', 'none', '#ecb965', 3) +
      (v.lit ? dotCut(200, 165, 122, color + '18') + dotCut(200, 165, 95, color + '33') : '') +
      cutRect(138, 101, 124, 134, 40, color) +
      cutRect(150, 106, 100, 124, 32, v.lit ? '#fff3be' : '#ffe6b0') +
      cutGroup(200, 168, 1.3, shadeMotif(v.shape, '#b36333')) +
      [99, 222]
        .map((y) => cutRect(146, y, 108, 14, 4, '#743b32') + cutRect(151, y + 3, 98, 4, 0, '#db9249'))
        .join('') +
      cutPath('M200 236V254L192 278H208L200 254', '#cd6542', '#f1ad6b', 2) +
      country
        .filter(found)
        .map((r) => dotCut(148 + 15 * r, 230, 4, '#fff6b8'))
        .join(''),
    'Deine Laterne mit dem Motiv ' + designNames[v.shape],
  );
  modal(
    ready ? 'Lichterfest · Sternenwacht' : 'Entwurf für das Fest',
    'Die siebte Laterne',
    '<div class="vSplit"><div class="plate lampArt">' +
      lantern +
      '</div><div>' +
      speech(
        'Venn',
        v.lit
          ? v.found.length === 6
            ? 'Sechs Orte haben etwas beigesteuert. Und von ganz unten grüßt die Schnecke. Jetzt ist auch ihre Reihe hell.'
            : 'Sie leuchtet bis zur Bank. Wir können den Schirm jederzeit mit weiteren Erinnerungen schmücken.'
          : ready
            ? 'Der siebte Haken ist frei. Such dir ein Motiv aus und lass uns die Laterne gemeinsam an die Bank hängen.'
            : 'Jeder Fund hinterlässt einen goldenen Punkt am Rahmen. Wenn alle sechs Wege leuchten, bringen wir die Laterne zur Bank.',
      ) +
      '<div class="vWrap">' +
      shadeNames
        .map((s, i) =>
          btn(
            '<i style="background:' + homeColors[i] + '"></i>' + s,
            'vShade:' + i,
            v.theme === i ? 'chosen' : 'btn',
          ),
        )
        .join('') +
      '</div>' +
      '<div class="vWrap">' +
      designNames.map((s, i) => btn(s, 'vShape:' + i, v.shape === i ? 'chosen' : 'btn')).join('') +
      '</div>' +
      (ready
        ? btn(v.arch ? 'Lichtbogen ändern' : 'Lichtbogen bauen', 'vArch', 'btn', 'chart') +
          (v.arch
            ? '<p class="small">Dein Bogen hängt im Schlussbild, sobald die Laterne leuchtet.</p>'
            : '<p class="small">Du kannst direkt die Laterne aufhängen oder mit Fenn noch einen Bogen für die Bühne bauen.</p>')
        : '') +
      '<p class="small">' +
      (v.found.length ? 'Von dir gefunden · ' + v.found.map((i) => houses[i].fragment).join(' · ') : '') +
      (v.found.length < 6 ? ' Das Dorf leiht dir alle fehlenden Teile.' : '') +
      '</p></div></div>',
    btn('Spuren', 'vQuest', 'lite') +
      (ready
        ? btn(
            v.lit ? 'Zur Vorstellung' : 'Licht entzünden',
            v.lit ? 'curtain:0' : 'vLight',
            'primary',
            'spark',
          )
        : '') +
      btn('Zur Welt', 'close', 'btn'),
    'close',
    true,
  );
}
function villageAction(op, z, y) {
  const v = grown(),
    r = Number(z);
  if (op === 'vRoads') return roads();
  if (op === 'vAir') return airPanel();
  if (op === 'vSound' || op === 'vWeather' || op === 'vDay' || op === 'vCycle') return setAir(op, r);
  if (op === 'vProfile') return skillPanel();
  if (op === 'vPrint') return window.print();
  if (op === 'vSketch') return openDrawing();
  if (op === 'vModel') return openField(z, y);
  if (op === 'vLabs') return fieldIndex();
  if (op === 'vFieldAct') return fieldAct(z);
  if (!save.intro) return;
  switch (op) {
    case 'vRoom':
      return openRoom(r);
    case 'vVisit':
      if (!villageUnlocked(r)) return;
      if (save.r !== r) travel(r, true);
      return openRoom(r);
    case 'vQuest':
      return questBook();
    case 'vLantern':
      return lampStory();
    case 'vArch':
      return archWorkshop();
    case 'vShade':
      v.theme = r;
      break;
    case 'vShape':
      v.shape = r;
      break;
    case 'vLight':
      if (!fest() || lesson) return;
      v.lit = true;
      worldDirty = true;
      sfx('win');
      break;
    case 'vHost':
    case 'vDesk':
    case 'vGate':
    case 'vPick':
    case 'vUse':
      return workbench(r, op.slice(1).toLowerCase(), y);
    case 'vRoomWalk':
      return roomWalk(r);
    case 'vGarden':
      return openRoom(0, true);
    case 'vBag':
      return openBag(r);
    case 'vJoin':
      return combineParts(r);
    case 'vPart':
      if (bagSelection.includes(+y)) bagSelection = bagSelection.filter((n) => n !== +y);
      else bagSelection = [...bagSelection, +y].slice(-2);
      return openBag(r, false);
    case 'vRecipe':
      return openBag(r, false, houses[r].parts.join(' und ') + ' ergeben das Werkzeug für diesen Ort.');
    case 'vFriend':
    case 'vFriends':
      return penPals(z);
    case 'vSend':
      if (v.met.includes(z)) {
        v.cards[z] = +y;
        grant('thanks', z);
        persist();
        sfx('ok');
        return penPals(z);
      }
      return;
    case 'vDecor':
      return editHouse(r);
    case 'vFurniture':
    case 'vSlot':
    case 'vPet':
      return moveDecor(op, r, +y);
    default:
      return;
  }
  persist();
  lampStory();
}

// Für das Schlussbild kann die Spielgruppe ihren eigenen Lichtbogen bauen.
function validArch(p) {
  if (!Array.isArray(p) || p.length !== 3 || !p.every(Number.isFinite)) return false;
  const [a, d, e] = p;
  return [4, 5, 6].includes(e) && d === 3 && a < 0 && [1, 5].every((x) => eq(a * (x - d) ** 2 + e, 2));
}
function archArt(p, work) {
  const [a, d, e] = p,
    X = (x) => 50 + 50 * x,
    Y = (y) => 310 - y * 42,
    F = (x) => a * (x - d) ** 2 + e,
    c = homeColors[grown().theme];
  let s = work ? cutRect(0, 0, 400, 350, 13, '#17374b') + twinkles(400, 310) : '';
  if (work) {
    for (let j = 0; j <= 6; j++) {
      s += cutPath('M' + X(j) + ' 24V310M50 ' + Y(j) + 'H352', 'none', '#9ad4db54', 1);
      s += cutText(X(j), 334, j) + cutText(29, Y(j) + 4, j);
    }
    s += cutPath('M50 20V310H366', 'none', '#ffe5b6', 2) + cutText(378, 313, 'x') + cutText(50, 16, 'y');
    s += cutPath('M100 310V226M300 226V310', 'none', '#b37648', 10);
    for (let x of [100, 300]) s += dotCut(x, 226, 11, '#ffb352') + dotCut(x, 226, 7, '#5d3141');
    s += '<svg x="0" y="0" width="400" height="312" overflow="hidden">';
  }
  const at = (x) => X(x) + ' ' + Y(F(x));
  s += cutPath(
    'M' + at(1) + 'Q200 ' + Y(2 * F(3) - (F(1) + F(5)) / 2) + ' ' + at(5),
    'none',
    '#ffdf89',
    work ? 3 : 5,
  );
  for (let j = 0; j < 7; j++) {
    const x = 1 + (j * 2) / 3,
      Xj = X(x),
      y = Y(F(x));
    s += dotCut(Xj, y, 5, '#fff4c4');
    if (!work || validArch(p)) {
      const big = j === 3;
      s += cutGroup(
        Xj,
        y,
        big ? 0.87 : 0.5,
        cutPath('M0 0V17', 'none', '#ffc553', 3) +
          cutRect(-14, 15, 28, 34, 11, big ? c : '#f9ba6f') +
          cutRect(-9, 18, 18, 28, 9, '#ffedab') +
          cutRect(-12, 13, 24, 5, 2, '#75412c') +
          cutRect(-12, 46, 24, 5, 2, '#75412c') +
          (big ? cutGroup(0, 32, 0.24, shadeMotif(grown().shape, '#9b4a32')) : ''),
      );
    }
  }
  if (work) s += '</svg>' + dotCut(X(d), Y(e), 12, '#8de6ca') + dotCut(X(d), Y(e), 6, '#204b4d');
  return s;
}
function archWorkshop() {
  if (!fest() || lesson) return;
  const v = grown(),
    p = [...(v.arch || [-0.25, 2, 4])];
  modal(
    'Lichterfest · Mit Fenn und Mira',
    'Ein Bogen aus Licht',
    '<div class="vSplit"><div><div id="archMap" role="img" aria-label="Bogen mit zwei Haken bei eins und fünf. Tippe auf das Raster, um den Scheitel zu versetzen."></div><div id="archTerm"></div></div><div>' +
      speech(
        'Fenn',
        'An den Pfosten sind zwei goldene Haken. Dazwischen soll deine Laterne frei über der Bühne hängen. Wie hoch baust du den Bogen?',
      ) +
      '<p>' +
      prose(
        'Triff beide Haken $(1|2)$ und $(5|2)$. Tippe für den Scheitel ins Raster. Seine Höhe darf 4, 5 oder 6 sein.',
      ) +
      '</p>' +
      [
        ['Faktor a', -1, -0.25, 0.25],
        ['Mitte d', 1, 5, 1],
        ['Höhe e', 4, 6, 1],
      ]
        .map(
          ([label, min, max, step], i) =>
            '<label class="vRange">' +
            label +
            '<output id="archValue' +
            i +
            '"></output><input type="range" min="' +
            min +
            '" max="' +
            max +
            '" step="' +
            step +
            '" value="' +
            p[i] +
            '" id="arch' +
            i +
            '"></label>',
        )
        .join('') +
      '<details><summary>Tipp von Mira</summary>' +
      speech(
        'Mira',
        'Die Haken sind gleich hoch. Wo muss die Symmetrieachse liegen? Überleg dann, wie weit der Bogen in zwei Schritten sinken muss.',
      ) +
      '</details><p class="vNote" role="status" id="archNote"></p></div></div>',
    btn('Zur Laterne', 'vLantern', 'btn') + btn('Bogen anbringen', 'vMount', 'primary', 'yes'),
    'vLantern',
    true,
  );
  function draw() {
    const [a, d, e] = p;
    for (let j = 0; j < 3; j++) {
      $('arch' + j).value = p[j];
      $('archValue' + j).innerHTML = math(fmt(p[j]));
    }
    $('archMap').innerHTML = cutSvg(400, 350, archArt(p, true));
    $('archTerm').innerHTML = math('h(x)=' + fmt(a) + '(x-' + fmt(d) + ')^2+' + e);
    $('archNote').textContent = validArch(p)
      ? 'Beide Haken sitzen. Du kannst deinen Bogen anbringen.'
      : 'Prüfe, wo dein Bogen die beiden Pfosten trifft.';
  }
  for (let j = 0; j < 3; j++)
    $('arch' + j).oninput = (ev) => {
      p[j] = Number(ev.target.value);
      draw();
    };
  $('archMap').onclick = (ev) => {
    const b = $('archMap').querySelector('svg').getBoundingClientRect();
    p[1] = Math.min(5, Math.max(1, Math.round(((ev.clientX - b.left) * 8) / b.width - 1)));
    p[2] = Math.min(6, Math.max(4, Math.round((310 - ((ev.clientY - b.top) * 350) / b.height) / 42)));
    draw();
  };
  $('pane').querySelector('[data-go="vMount"]').onclick = (ev) => {
    ev.stopPropagation();
    if (validArch(p)) {
      v.arch = p.slice();
      persist();
      sfx('win');
      lampStory();
      return;
    }
    $('archNote').textContent =
      p[1] !== 3
        ? 'Mira schaut von links nach rechts. „Die Haken liegen gleich hoch. Verschiebe zuerst den Scheitel.“'
        : p[0] * 4 + p[2] > 2
          ? 'Fenn streckt die Pfote. „Noch zu hoch! Lass den Bogen nach außen stärker fallen.“'
          : '„So rutscht er unter den Haken durch. Lass ihn flacher werden“, meint Fenn.';
  };
  draw();
}

// Pro Werkstatt zwei Bauteile und das daraus gebaute Werkzeug.
function toolArt(r, part = 2) {
  const line = (d, c = '#613627', w = 3) => cutPath(d, 'none', c, w);
  const fill = (d, c) => cutPath(d, c, '#582f28', 2);
  const gold = '#ffc765',
    oak = '#c9783d',
    teal = '#58b8ad',
    cream = '#ffedb5';
  const timber = (path, c = oak) => line(path, '#533024', 7) + line(path, c, 4);
  const parts = [
    [],
    [timber('M16 7V45M42 7V45'), timber('M17 11H41M17 21H41M17 31H41M17 41H41', gold)],
    [
      dotCut(29, 18, 16, '#63342b') +
        dotCut(29, 18, 13, '#9bdfdb') +
        line('M20 21L29 11M26 25L35 15', cream, 3),
      timber('M29 36V46') + line('M10 15Q9 37 29 37Q50 37 48 15', oak, 5),
    ],
    [
      timber('M14 34V14H44V28', gold) + timber('M39 28H50', teal),
      fill('M5 30L15 25L25 30V42L15 48L5 42Z', gold) + cutRect(10, 31, 10, 10, 1, '#472e30'),
    ],
    [
      fill('M9 10L32 5L49 11V45L30 40L9 45Z', cream) + line('M29 8V40', oak),
      line('M27 8V42', '#194249', 8) + line('M27 8V42', teal, 4),
    ],
    [
      fill('M3 23L26 30L55 23L46 39Q27 48 10 39Z', oak) + line('M14 36Q30 42 45 34', gold, 3),
      timber('M13 44L44 9M46 44L14 9', gold) + line('M14 9L21 17M44 9L37 17', oak, 7),
    ],
    [
      dotCut(29, 26, 23, '#783c32') +
        dotCut(29, 26, 21, '#234765') +
        line('M13 21L19 12L37 39L45 22L22 33', gold, 2) +
        [13, 19, 37, 45, 22].map((x, i) => dotCut(x, [21, 12, 39, 22, 33][i], 2.7, cream)).join(''),
      dotCut(29, 26, 8, '#57332f') + dotCut(29, 26, 6, gold) + dotCut(27, 24, 2, cream),
    ],
  ][r];
  return '<span class="vTool">' + cutSvg(58, 52, part === 2 ? parts.join('') : parts[part]) + '</span>';
}

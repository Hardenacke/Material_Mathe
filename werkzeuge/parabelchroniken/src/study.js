// Das Skizzenbuch ist ein privater Entwurf. Die Prüfungen lesen keine Striche.
function openDrawing() {
  const key = currentKey,
    q = story(key);
  if (!q) return;
  const strokes = (grown().drawings[key] ??= []);
  let active = null,
    shade = 0,
    penOnly = false,
    grid = true;
  modal(
    q.npc + ' · Skizzenbuch',
    q.name,
    '<div class="vProblem">' +
      prose(dataFor(key)[currentStep].text) +
      '</div><div class="vInk"><canvas id="pencil" width="1280" height="720" aria-label="Zeichenfläche für Stift und Finger"></canvas></div><div class="vWrap" id="inkTools">' +
      ['Tinte', 'Rot', 'Grün', 'Radieren', 'Rückgängig', 'Raster aus', 'Nur Stift']
        .map(
          (s, i) =>
            '<button data-ink="' + i + '" class="' + (i === 0 ? 'chosen' : 'btn') + '">' + s + '</button>',
        )
        .join('') +
      '</div><p class="small" id="inkCaption">Ein Blatt pro Auftrag. Deine Skizze wird lokal gespeichert und nicht bewertet.</p>',
    btn('Zur Aufgabe', 'workReturn', 'primary', 'back'),
    'workReturn',
    true,
  );
  const cv = $('pencil'),
    g = cv.getContext('2d');
  g.scale(2, 2);
  function draw() {
    g.clearRect(0, 0, 640, 360);
    g.fillStyle = '#fffcf2';
    g.fillRect(0, 0, 640, 360);
    if (grid) {
      for (let x = 0; x <= 640; x += 20)
        stroke2(g, x, 0, x, 360, x === 320 ? '#76a3b3' : '#d5e0dc', x === 320 ? 1.8 : 1);
      for (let y = 0; y <= 360; y += 20)
        stroke2(g, 0, y, 640, y, y === 180 ? '#76a3b3' : '#d5e0dc', y === 180 ? 1.8 : 1);
    }
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (let l of strokes) {
      g.beginPath();
      g.moveTo(l[1], l[2]);
      g.strokeStyle = ['#193b50', '#ae4339', '#197361'][l[0]];
      g.lineWidth = 2.4;
      if (l.length === 3) g.lineTo(l[1] + 0.1, l[2]);
      else for (let i = 3; i < l.length; i += 2) g.lineTo(l[i], l[i + 1]);
      g.stroke();
    }
  }
  draw();
  $('inkTools').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const i = +b.dataset.ink;
    if (i < 4) {
      shade = i;
      for (let el of $('inkTools').children) el.className = el === b ? 'chosen' : 'btn';
    }
    if (i === 4) {
      strokes.pop();
      persist();
      draw();
    }
    if (i === 5) {
      grid = !grid;
      b.textContent = grid ? 'Raster aus' : 'Raster an';
      draw();
    }
    if (i === 6) {
      penOnly = !penOnly;
      b.textContent = penOnly ? 'Stift und Finger' : 'Nur Stift';
      $('inkCaption').textContent = penOnly
        ? 'Nur der Stift zeichnet.'
        : 'Du kannst mit dem Finger oder Stift zeichnen.';
    }
  };
  function mark(e) {
    if (active !== e.pointerId) return;
    const b = cv.getBoundingClientRect(),
      x = Math.round(Math.max(0, Math.min(640, ((e.clientX - b.left) * 640) / b.width))),
      y = Math.round(Math.max(0, Math.min(360, ((e.clientY - b.top) * 360) / b.height)));
    if (shade === 3) {
      for (let j = strokes.length - 1; j >= 0; j--) {
        let a = strokes[j];
        if (a.some((u, k) => k % 2 && Math.hypot(u - x, a[k + 1] - y) < 13)) {
          strokes.splice(j, 1);
          break;
        }
      }
    } else {
      let l = strokes.at(-1);
      if (l.length >= 301) {
        if (strokes.length >= 60) return;
        strokes.push([shade, ...l.slice(-2)]);
        l = strokes.at(-1);
      }
      if (l.length === 1 || Math.hypot(l.at(-2) - x, l.at(-1) - y) > 1.3) l.push(x, y);
    }
    draw();
  }
  cv.addEventListener('pointerdown', (e) => {
    if (active !== null || (penOnly && e.pointerType !== 'pen')) return;
    e.preventDefault();
    if (shade !== 3 && strokes.length >= 60) {
      $('inkCaption').textContent = 'Blatt voll. Entferne einen Strich mit dem Radierer.';
      return;
    }
    active = e.pointerId;
    cv.setPointerCapture(active);
    if (shade !== 3) strokes.push([shade]);
    mark(e);
  });
  cv.addEventListener('pointermove', mark);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    cv.addEventListener(type, (e) => {
      if (e.pointerId === active) {
        if (type === 'pointerup') mark(e);
        active = null;
        persist();
      }
    });
}
function fieldLink(k, where = 'offer') {
  const a = fieldScenes[k];
  return fieldAllowed(k) ? btn(a.title, 'vModel:' + k + ':' + where, 'vTry btn', 'play') : '';
}
function errorCoach(k, t, g, n) {
  if (g.missing || g.invalid || !g.reason) return '';
  const [a, b, c] = g.vals;
  if (k === 'Q14-B' && g.bad[0] && eq(a, 3.65))
    return 'Jori wirft unterhalb des höchsten Punktes ab. Welche Höhe bekommst du direkt bei $x=0$?';
  if (k === 'Q14-D' && t.form !== 'v' && g.bad[1] && eq(b, 4))
    return 'Du hast die Stelle des Maximums gefunden. Gesucht ist seine Höhe. Setze die Stelle in den Term ein.';
  if (k === 'Q14-C' && t.form === 'v' && g.bad[0] && a > 0)
    return 'Ein Brückenbogen hat oben einen höchsten Punkt. Bei welchem Vorzeichen öffnet sich die Parabel nach unten?';
  if (k === 'Q14-E' && t.fields.length === 6 && eq(a + b, 24))
    return 'Du hast eine Tiefe und die Länge addiert. Gehe mit dem Finger um die Wiese. Welche Seite brauchst du zweimal?';
  if (t.form === 'v' && g.bad[1] && eq(b, -t.fields[1].ans) && b !== 0)
    return 'Setze deine Zahl für $x$ in die Klammer ein. Wird die Klammer null?';
  if (t.form === 'n' && g.bad[1] && eq(2 * b, t.fields[1].ans) && b !== 0)
    return 'Im Quadrat einer Summe tritt das gemischte Produkt zweimal auf. Schreibe beide Klammern nebeneinander.';
  if (n < 2 || !story(k)) return '';
  const r = story(k).r;
  return [
    '',
    'Zeichne zwei Punkte mit gleichem Abstand zur Achse. Was fällt dir bei ihren Höhen auf?',
    'Verändere gedanklich nur einen Parameter. Verschiebt sich die Kurve oder ändert sich ihre Form?',
    'Markiere zuerst, welche Koordinate du einsetzen kannst und welche du prüfen sollst.',
    'Vergleiche den ursprünglichen und den neuen Term bei $x=0$. Liefern sie dieselbe Höhe?',
    'Skizziere die Situation. Welchen Ort hast du als Ursprung gewählt? Welche Einheit braucht dein Ergebnis?',
    'Kannst du eine zweite Kurve finden, die ebenfalls zur Aussage passt? Prüfe, welche Angabe sie unterscheidet.',
  ][r];
}
function skillPanel() {
  const rows = country
    .map((r) => {
      const ids = unitList().filter((q) => q.r === r);
      if (!ids.length) return '';
      let total = 0,
        success = 0,
        firsts = 0,
        n = 0,
        visits = 0;
      for (const { id } of ids) {
        const p = save.progress[id];
        total += tasks[id].length;
        success += p?.cleared || 0;
        visits += p?.help.length || 0;
        for (const v of grown().first[id] || [])
          if (typeof v === 'boolean') {
            n++;
            if (v) firsts++;
          }
      }
      const todo = ids.find((q) => ready(q) && !save.done[q.id]),
        light = save.done['L' + r];
      const status = light
        ? 'Lichtprobe geschafft'
        : success === total
          ? 'Etappen geschafft'
          : success || n
            ? 'In Arbeit'
            : 'Noch offen';
      return (
        '<article class="vSkill"><div><b>' +
        topics[r - 1] +
        '</b><small>' +
        regions[r] +
        ' · ' +
        status +
        '</small></div><progress value="' +
        success +
        '" max="' +
        total +
        '"></progress><p>Etappen ' +
        success +
        ' / ' +
        total +
        ' · Beim ersten Versuch richtig ' +
        (n ? firsts + ' / ' + n : '–') +
        ' · Tippkontakte ' +
        visits +
        '</p><p>' +
        esc(comparison(r)) +
        '</p><div class="vWrap">' +
        (todo ? btn('Fortsetzen', 'visit:' + todo.id, 'btn', 'pin') : '') +
        btn('Neu üben', 'train:' + r, 'lite', 'chart') +
        '</div></article>'
      );
    })
    .join('');
  modal(
    'Lernbilanz · ' + esc(unitTitle()),
    'Dein Lernweg',
    '<p class="small">Die erste vollständige Eingabe pro Etappe zählt für die Erstversuche. Frühere Spielstände enthalten dafür teilweise keine Daten. Hilfen werden separat angezeigt. Die Werte sind keine Note.</p><div class="vProgress">' +
      rows +
      '</div>',
    btn('Zur Bilanz', 'stats', 'lite') + btn('Drucken / PDF', 'vPrint', 'primary', 'save'),
    'stats',
    true,
  );
  $('pane').classList.add('vReport');
}

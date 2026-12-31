// Das Gespräch läuft im vorhandenen Dialogfenster. Der Spieler spricht als sein gewähltes Tier.
const mainStory = [
  [
    'Venn',
    'Für das Lichterfest fehlen die Lichter. Hilf den Bewohnern bei ihren Aufgaben.',
  ],
  [
    'Neri',
    'Meine Karte ist beschädigt. Hilfst du mir, sie zu retten?',
  ],
  [
    'Mara',
    'Meine Uhr und die Lichtbögen brauchen neue Einstellungen.',
  ],
  [
    'Taro',
    'Unsere Kristallbahn muss noch vermessen werden.',
  ],
  [
    'Elin',
    'Im Archiv fehlen wichtige Angaben auf unseren Tafeln.',
  ],
  [
    'Sela',
    'Im Flusstal brauchen wir Hilfe bei den Bauplänen fürs Fest.',
  ],
  [
    'Orven',
    'Elin hat einen Fehler auf meiner Sternkarte entdeckt.',
  ],
];
const lampScenes = [
  null,
  [
    'Miko',
    'Für das Licht aus dem Wald fehlt noch eine kleine Schale.',
    'Kann ich eine von deinen alten Formen nehmen?',
    'Die Halterung ist kleiner. Bestimme für die neue Schale zwei Höhen und vergleiche ihre Breite mit der Normalparabel.',
    'Wenn die Schale passt, kann ich das erste Licht hineinstellen.',
    'Das Licht schimmert im Wasser. Siehst du, wie sich der ganze Bach in der kleinen Schale spiegelt?',
  ],
  [
    'Mara',
    'Die Uhr läuft. Jetzt soll ihr Licht den Weg zum Fest zeigen.',
    'Hast du dafür noch einen Spiegel?',
    'Ja, aber er hängt auf der anderen Seite des Kanals. Wo sitzt die Spitze des neuen Bogens und wo trifft er die senkrechte Achse?',
    'Ich halte den Spiegel fest. Lies mir die Einstellungen ab.',
    'Der Lichtbogen reicht über den Kanal! Von hier aus sehe ich schon die Schienen zwischen den Kristallen.',
  ],
  [
    'Ivo',
    'Für die letzte Fahrt fehlt ein kleiner Bogen am Gepäckwagen. Da soll die Laterne hängen.',
    'Welche Maße hast du schon?',
    'Die Spitze und eine Bohrung sind markiert. Ich brauche die Krümmung und die Höhe zwischen den beiden Stellen.',
    'Ich lege das Holz für die Halterung schon mal bereit.',
    'Die Laterne schaukelt kaum. Schau mal, im Gepäckfach steckt ein Umschlag mit Elins Namen!',
  ],
  [
    'Vela',
    'Vor dem Lesesaal fehlt noch das Licht, das uns heimleuchtet.',
    'Wo möchtest du es aufstellen?',
    'Der Bogen soll zwei Stellen am Boden markieren. Finde auch seinen Scheitel, damit ich das Prisma ausrichten kann.',
    'Zeig mir, wo ich die beiden Kreidestriche machen soll.',
    'Die Markierungen leuchten bis zur Tür. Im Flusstal sind die ersten Wagen unterwegs.',
  ],
  [
    'Yara',
    'Fürs Fest soll eine letzte Fontäne im Licht glitzern.',
    'Wie hoch müssen wir die Laterne hängen?',
    'Markiere mir, wo der Strahl austritt und wo er am höchsten steigt. Dann kann ich das Licht darüber hängen.',
    'Die Skizze beginnt an der Düse. Alle Maße sind in Metern.',
    'Sieh dir die Tropfen an! Wie kleine Sterne. Ob Orven sie von oben sehen kann?',
  ],
  [
    'Orven',
    'Für das letzte Licht habe ich nur einen Scheitel aufgeschrieben. Früher hätte ich einfach einen Bogen gezeichnet.',
    'Und heute?',
    'Heute will ich beide Möglichkeiten sehen. Zeig mir zwei Bögen, die von diesem Punkt aus in verschiedene Richtungen laufen.',
    'Die beiden Bilder sollen sich am selben Scheitel treffen.',
    'Jetzt sehe ich, wie viel in einer einzigen Angabe offenbleibt. Beide Bilder kommen mit zum Fest.',
  ],
];
const onward = [
  '',
  'Am Kanal wartet Mara mit einer Uhr, die zur falschen Seite leuchtet.',
  'In den Kristallgärten braucht Taro Hilfe bei der Probefahrt.',
  'Im Archiv der Formen wartet Elin auf die Zeichnung.',
  'Im Flusstal laufen die Vorbereitungen fürs Fest.',
  'Oben im Observatorium wartet Orven mit seinen alten Sternkarten.',
];
// Kurze, fachlich ausgerichtete Aufträge. Die ausführliche Geschichte bleibt abrufbar.
const shortBriefByQuest = {
  "Q01": "Meine Karte ist nass geworden. Berechne die fehlenden Höhen der Steine.",
  "Q02": "Ich brauche passende Wasserschalen. Vergleiche ihre Parabeln und entwirf eine schmale Form.",
  "Q03": "Meine Uhr leuchtet an die falsche Stelle. Bestimme die Einstellungen des Lichtbogens.",
  "Q04": "Die Markierungen für meine Tore fehlen. Bestimme ihre Lage und Form aus den Termen.",
  "Q05": "Die Werkstatt braucht neue Bögen. Übersetze die Bestellungen in die passende Scheitelpunktform.",
  "Q06": "Die Schilder unserer Lichtzeichen sind durcheinander. Ordne die Graphen ihren Termen zu.",
  "Q07": "Einige Kristalle melden falsche Höhen. Prüfe, welche Punkte auf der Schiene liegen.",
  "Q08": "Mein Förderkorb hält falsch. Bestimme seine Kurve aus einem Punkt und prüfe sie.",
  "Q09": "In der Bahn fehlt ein Stück Schiene. Bestimme und zeichne die passende Parabel.",
  "Q10": "Für die neuen Tafeln brauche ich die Normalform. Multipliziere die Klammern aus.",
  "Q11": "Auf den Tafeln fehlen die Scheitelpunkte. Bestimme sie durch quadratische Ergänzung.",
  "Q12": "Von einer Bahn sind nur die Messwerte erhalten. Bestimme ihren Term in beiden Formen.",
  "Q13": "Meine Bodenlichter fehlen. Berechne die Nullstellen der Lichtbögen.",
  "Q14-A": "Die Festlaternen müssen durch den Tunnel. Prüfe, ob der Wagen hindurchpasst.",
  "Q14-B": "War der Korbwurf ein Treffer? Untersuche die Flugbahn und ihre Aussagekraft.",
  "Q14-C": "Mava und ich haben verschiedene Nullpunkte gewählt. Vergleiche unsere Brückenpläne.",
  "Q14-D": "Unsere Bänder werden am Brunnen nass. Bestimme die Höhe der Fontäne.",
  "Q14-E": "Klee braucht mehr Platz. Finde mit dem vorhandenen Zaun das größte Gehege.",
  "Q15-A": "Orvens Stern ist falsch eingezeichnet. Überprüfe den Scheitelpunkt und die Höhe.",
  "Q15-B": "Orven hat Regeln für Parabeln notiert. Prüfe die Aussagen und begründe deine Entscheidung.",
  "Q15-C": "Für meine Ausstellung fehlen Bilder. Entwirf unterschiedliche Parabeln zu denselben Vorgaben.",
  "Q15-D": "Die alten Baupläne sind unvollständig. Prüfe, welche Angaben eine Parabel eindeutig bestimmen.",
  "SQ01": "Meine gepresste Blüte ist beschädigt. Ergänze ihren symmetrischen Bogen.",
  "SQ02": "Ich brauche Deckel für meine Schalen. Berechne die Öffnungsbreiten.",
  "SQ03": "Der Farnbogen muss zwischen zwei Markierungen passen. Finde passende Faktoren und Entwürfe.",
  "SQ04": "Die Laternen verdecken die Uhr. Verschiebe ihren Bogen, ohne die Form zu ändern.",
  "SQ05": "Mein Bühnenfuchs braucht zwei Spiegelbilder. Spiegle seine Bahn an den Achsen.",
  "SQ06": "Eine Lichtlinie soll ein Fenster treffen. Entwirf weitere Kurven mit gemeinsamem Scheitel.",
  "SQ07": "Ich habe ein Irrlicht entdeckt. Prüfe, welche Kristalle zu seiner Spur passen.",
  "SQ08": "Meine Baupläne widersprechen sich. Prüfe, ob beide Messpunkte zur selben Kurve passen.",
  "SQ09": "Mein Messgerät ist ungenau. Bestimme den Bereich möglicher Kurven.",
  "SQ10": "Im Buch steht eine falsche Umformung. Korrigiere und überprüfe sie.",
  "SQ11": "Der letzte Mosaikstein soll ganz nach oben. Bestimme und begründe den höchsten Punkt.",
  "SQ12": "Mein Daumenkino ist durcheinander. Vergleiche die Nullstellen und verschiebe den Bogen.",
  "SQ13": "Ich möchte möglichst viel Platz im Gemüsebeet. Berechne die größte eingezäunte Fläche.",
  "SQ14": "Mein Boot bleibt unter der Brücke stecken. Prüfe die freie Breite auf Dachhöhe.",
  "SQ15": "Zwei Wasserbögen treffen denselben Eimer. Vergleiche ihre Höhen an der Wäscheleine.",
  "SQ16": "Ich behaupte: Gleiche Nullstellen bedeuten gleiche Parabeln. Finde ein Gegenbeispiel.",
  "SQ17": "Mein Projektor zeichnet verschiedene Kurven durch dieselben Sterne. Finde die fehlende Angabe.",
  "SQ18": "Die Sternbilder verdecken sich. Entwirf zwei Kurven mit gleicher Scheitelhöhe und gleichem Nullstellenabstand."
};
function optionalText(label, body, className = "") {
  return body ? '<details class="quietDetails ' + className + '"><summary>' + esc(label) + '</summary><div>' + body + '</div></details>' : '';
}
function sayLine(name, text) {
  const mine = name === 'Du';
  const actor = mine ? save.avatar : name;
  return `<div class="turn${mine ? ' mine' : ''}">${portrait(actor)}<div class="bubble"><b>${esc(name)}</b><p>${prose(text)}</p></div></div>`;
}
function exchange(...lines) {
  return (
    '<div class="conversation">' + lines.map(([name, words]) => sayLine(name, words)).join('') + '</div>'
  );
}
function brief(q, progress) {
  const words = shortBriefByQuest[q.id];
  if (!progress) return exchange([q.npc, words]);
  const i = progress.cleared;
  if (i >= q.cues.length)
    return exchange([q.npc, 'Dein Plan ist fertig. Zeig mir das Ergebnis.']);
  return exchange([q.npc, 'Mach mit deiner Aufgabe weiter. Dein Entwurf ist gespeichert.']);
}
function questBackground(q) {
  return optionalText('Mehr zur Geschichte', '<p>' + prose(q.say) + ' ' + prose(q.reply) + '</p>');
}
function workLine(q, k, idx) {
  let actor, phrase;
  if (q) {
    actor = q.npc;
    phrase = q.cues[idx];
  } else if (k.startsWith('L')) {
    actor = lampScenes[+k[1]][0];
    phrase = lampScenes[+k[1]][4];
  } else return '';
  return optionalText('Hinweis von ' + actor, `<div class="workLine">${portrait(actor)}<div><b>${esc(actor)}</b> ${prose(phrase)}</div></div>`, 'stageHint');
}
// Zahlen aus den geprüften Entwürfen übernehmen. Niemals einen Eingabetext direkt als Formel einbetten.
function answerLine(q) {
  const p = save.progress[q.id];
  if (!save.done[q.id] || !p || p.cleared !== tasks[q.id].length) return '';
  const words = q.share.replace(/@(\d+)\.(\d+)@/g, (_, s, j) => {
    const str = p.drafts[s][j];
    const value = readNum(str);
    if (!Number.isFinite(value)) return '';
    // Die Schreibweise der geprüften Zahlen bewahren, auch bei sehr kleinen freien Faktoren.
    const parts = String(str)
      .split('/')
      .map((part) => {
        const digits = part
          .trim()
          .replace(/^[+−-]/, '')
          .replace(',', '.');
        if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(digits)) return '0';
        return digits.replace(/^\./, '0.').replace(/\.$/, '').replace('.', '{,}');
      });
    const sign = value < 0 ? '-' : '';
    if (parts.length === 2) return sign + '\\frac{' + parts[0] + '}{' + parts[1] + '}';
    return sign + parts[0];
  });
  return '<div class="resultSummary"><b>Dein Ergebnis</b><p>' + prose(words) + '</p></div>';
}
function afterQuest() {
  const [r, who, what] = nextStop();
  if (!who) return { message: 'Dein Ergebnis steht jetzt im Tagebuch.', label: 'Zur Lernbilanz' };
  if (who === 'Lichtprobe')
    return {
      message:
        'Nächster Schritt: Lichtprobe bei ' + lampScenes[r][0] + '.',
      label: 'Zur Lichtprobe',
    };
  if (!r) return { message: 'Auf dem Festplatz kannst du alle wiedersehen.', label: 'Zum Festplatz' };
  const next = stories.find((q) => q.r === r && q.npc === who && q.name === what);
  return { message: 'Nächstes Ziel: ' + who + ' · ' + (next?.name || what) + '.', label: 'Zu ' + who };
}
function lanternOpening(r) {
  const [who, problem] = lampScenes[r];
  return exchange([who, problem]) + '<p class="small">Löse die Lichtprobe, um den Ort abzuschließen.</p>';
}
function villageGreeting(name) {
  if (!save.r && fest())
    return {
      Neri: 'Schau mal, die erste Karte hängt neben dem Kurvenherz. Der kleine Wasserfleck ist noch da.',
      Mara: 'Pünktlich zum Fest. Ich habe zur Sicherheit zweimal auf die Uhr geschaut.',
      Taro: 'Der letzte Wagen ist da. Alle sind ausgestiegen. Nur Ivo fährt noch eine Runde.',
      Elin: 'Ich habe die Entwürfe im Archiv abgelegt. Die schönsten hängen heute hier.',
      Sela: minePlay(10)
        ? 'Klee sitzt auf seinem Platz. Mit den Ohren hat er mir noch zugewinkt.'
        : 'Klee wartet bei der Festbank. Magst du mit uns das Schattenspiel ansehen?',
      Orven: 'Das Fernrohr bleibt heute im Schrank. Die schönsten Lichter sind hier unten.',
    }[name];
  if (!save.r && name === 'Venn')
    return save.lights.length
      ? 'Ich sehe die Lichter schon von meiner Werkbank aus. Welchen Ort besuchst du als Nächstes?'
      : 'Neri ist mit der Karte zum Bach gegangen. Schau doch mal nach ihr.';
  return '';
}

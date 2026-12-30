// Das Gespräch läuft im vorhandenen Dialogfenster. Der Spieler spricht als sein gewähltes Tier.
const mainStory = [
  [
    'Venn',
    'Siehst du die dunklen Steine im Kurvenherz? Jedes Jahr schicken uns sechs Orte ein Licht. Dieses Mal fehlt sogar der Wegweiser am Bach.',
  ],
  [
    'Neri',
    'Die ersten Gäste stehen schon am Bach und drehen die Karte in alle Richtungen. Halt mir bitte kurz das Papier fest.',
  ],
  [
    'Mara',
    'Die Uhr schlägt gleich. Schau zum Kanal, wenn es so weit ist. Siehst du den Lichtbogen? Der sollte eigentlich ganz woanders sein.',
  ],
  [
    'Taro',
    'Da bist du ja! Steig lieber noch nicht ein. Bei der letzten Probefahrt bin ich zwischen zwei Kristallen stecken geblieben.',
  ],
  [
    'Elin',
    'Im Gepäckfach der Bahn lag eine alte Zeichnung. Ich habe dieselbe Kurve in einem Buch gefunden. Seltsam, wie verschieden die Formeln aussehen.',
  ],
  [
    'Sela',
    'Willkommen im Flusstal! Alle bereiten das Fest vor. Du kannst erst am Hof vorbeischauen oder drüben am Fluss anfangen.',
  ],
  [
    'Orven',
    'Ich wollte euch meine alten Sternkarten zeigen. Aber Elin hat auf der ersten Seite schon einen Fehler entdeckt. Gehst du mit ihr der Sache nach?',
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
  if (!progress) return exchange([q.npc, q.say], ['Du', q.ask], [q.npc, q.reply]);
  const i = progress.cleared;
  if (i >= q.cues.length)
    return exchange(
      ['Du', 'Ich bin fertig. Hast du kurz Zeit?'],
      [q.npc, 'Na klar! Zeig mir, was du herausgefunden hast.'],
    );
  const draft = progress.drafts[i]?.some((s) => String(s ?? '').trim());
  const back = progress.help.length && q.hints[progress.help.at(-1)][0];
  const me = back
    ? back + ' hat mir einen Tipp gegeben. Lass uns weitermachen.'
    : draft
      ? 'Ich hatte schon angefangen. Wo waren wir stehen geblieben?'
      : 'Ich bin wieder da. Was fehlt uns noch?';
  return exchange(['Du', me], [q.npc, q.cues[i]]);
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
  return `<div class="workLine">${portrait(actor)}<div><b>${esc(actor)}</b> ${prose(phrase)}</div></div>`;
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
  return exchange(['Du', words], [q.npc, q.finish]);
}
function afterQuest() {
  const [r, who, what] = nextStop();
  if (!who) return { message: 'Dein Ergebnis steht jetzt im Tagebuch.', label: 'Zur Lernbilanz' };
  if (who === 'Lichtprobe')
    return {
      message:
        'Das Licht für Sternenwacht ist fast bereit. ' +
        lampScenes[r][0] +
        ' braucht dich noch für die Lichtprobe.',
      label: 'Zur Lichtprobe',
    };
  if (!r) return { message: 'Auf dem Festplatz kannst du alle wiedersehen.', label: 'Zum Festplatz' };
  const next = stories.find((q) => q.r === r && q.npc === who && q.name === what);
  return { message: next?.lead || 'Dein nächstes Ziel ist „' + what + '“.', label: 'Zu ' + who };
}
function lanternOpening(r) {
  const [who, problem, ask, reply] = lampScenes[r];
  return exchange([who, problem], ['Du', ask], [who, reply]);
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

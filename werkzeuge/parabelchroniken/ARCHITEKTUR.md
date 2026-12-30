# Parabelchroniken – Spielarchitektur

**Zielplattform**  
Die fertige `parabelchroniken.html` enthält das gesamte Spiel für ein statisches Hosting wie GitHub Pages. Alle Entscheidungen über Bewegung, Aufträge, Rückmeldung und Speicherung fallen im Browser. Der Aufbau setzt weder einen Spielserver noch Konten voraus.

## Vier überarbeitete Entwicklungsschritte

Die Fassung verbindet das Lichterfest der sechs Regionen mit einem zweiten Fest für die kleinsten Gäste. Die vier Schritte sind in der HTML-Datei umgesetzt. Die letzte Spalte nennt die Beobachtung, an der sich der jeweilige Schritt bei einem Spieltest prüfen lässt.

| Schritt | Entscheidung für das Spiel | Beobachtbares Ergebnis |
|---|---|---|
| 1 · Neugier wecken | Schon bei Venn zwischen dem Spatz und Neris Karte wählen. Sechs Werkstätten, zwei passende Bauteile pro Ort und ein Rucksack führen zu sechs Fundorten. | Wer den ersten Auftrag unterbricht, kann mit Fenn die Leiter bauen, im Baumhaus die Zeichnung entdecken und mit unveränderten Eingaben zu Neri zurückkehren. |
| 2 · Bindung ans Dorf aufbauen | 33 persönliche Kartenantworten, ein Haus mit Garten, drei mögliche Haustiere und Erinnerungsstücke ergänzen die Arbeit der Figuren. Die Tageszeit kann laufen oder feststehen. | Nach erneutem Öffnen sind Karte, Besuch, Möbel und Tier noch vorhanden. Kein Wetter sperrt einen Weg. Bei ausgeschalteter Musik bleiben alle Spiele lösbar. |
| 3 · Vermutungen untersuchen | Fünf offene Feldversuche stehen neben den geprüften Aufträgen. Das Skizzenbuch bleibt beim Auftrag. Rückmeldungen berücksichtigen typische Fehler, etwa beim Vorzeichen von $d$. | Die Gruppe kann einen Wurf von zwei Seiten prüfen, die Wirkung eines Parameters vorhersagen und danach mit neuen Werten rechnen. Das Ändern eines Reglers schließt keine Etappe ab. |
| 4 · Entscheidungen auf die Bühne bringen | Die sechs Lichtproben schalten das Fest frei. Die siebte Laterne und der selbst konstruierte Bogen ergänzen das Schattenspiel. Eine Zugabe zeigt spätere Änderungen. | Eine Gruppe kann das Fest mit den Dorfvorlagen erreichen. Eine zweite erkennt Farbe und Motiv ihrer Laterne und die eigene Bogenhöhe in „Heimkehr“ wieder. |

**Wichtigster Prüfpunkt für den Unterricht.** Eine Person beschreibt vor dem Versuch eine Vermutung. Eine zweite verändert genau eine Einstellung. Anschließend begründen beide eine Entscheidung mit einem Term, einer Skizze oder einem Zahlenpaar. Ein späterer Aufgabenwechsel zeigt, ob die Begründung auch mit veränderten Werten trägt. Die mitgelieferten Browserprüfungen kontrollieren die Spiellogik. Hinweise zum Unterrichtsversuch stehen in `UNTERRICHT.md`.

### Wie die Teile zusammenspielen

```mermaid
flowchart TD
    A["Venn begrüßen"] --> B["Neris Karte retten"]
    A --> C["Dem Spatz folgen"]
    B --> D["Aufträge bearbeiten"]
    C --> E["Bühne vorbereiten"]
    C --> F["Werkstätten besuchen"]
    B --> F
    F --> G["Andenken aufstellen"]
    F --> H["Laterne gestalten"]
    D --> I["Sechs Lichtproben bestehen"]
    D --> J["Feldversuche ausprobieren"]
    J --> G
    J --> D
    I --> K["Lichterfest eröffnen"]
    K --> L["Vorhang öffnen"]
    K --> M["Optionalen Lichtbogen bauen"]
    E -.-> L
    H -.-> L
    M -.-> L
```

Die gestrichelten Pfeile markieren freiwillige Beiträge. Nach beiden Einstiegen sind Aufträge, Werkstätten und Theater über die Welt erreichbar. Neue Regionen folgen dem bisherigen mathematischen Lernweg. Unterrichtslinks öffnen die gewählte Region oder Mission direkt und verwenden einen eigenen Spielstand.

### Fachliche Regeln der Feldversuche

| Versuch | Modell und Erfolgskriterium | Was sich damit untersuchen lässt |
|---|---|---|
| Steine im Bach | $f(x)=a(x-d)^2+e$ mit $f(-2)=f(2)=3$ | Gleich hohe Punkte bestimmen die Achse. Mehr als eine Parabel erfüllt die Bedingungen. |
| Freier Wurf | $h(x)=a(x-d)^2+2-ad^2$ startet bei $2$. Am Korb muss die Höhe um weniger als $0{,}035$ m von $3$ m abweichen und der seitliche Versatz weniger als $0{,}12$ m betragen. | Die Sicht von der Seite enthält keine Information über den seitlichen Versatz. Die Toleranzen gehören zum vereinfachten Spielmodell. |
| Brücke am Nebenarm | Für Spannweite $s$ und Höhe $H$ liegt der Ursprung zunächst in der Mitte. Es gilt $h(x)=H-4Hx^2/s^2$. Für die beiden oberen Ecken des Boots muss $h(2)>3$ gelten. | Ein Wechsel des Ursprungs um $s/2$ verändert die Koordinaten und den Funktionsterm. Die tatsächliche Durchfahrtshöhe bleibt erhalten. |
| Brunnen | Für den Wasserstrahl muss $h(3)>4$ gelten. Die rechte Nullstelle darf höchstens $0{,}22$ m von $7$ m abweichen. | Eine Hindernishöhe und ein Auftreffpunkt verlangen zwei verschiedene Rechnungen. |
| Mehr Platz für Klee | $A(x)=x(20-2x)$ mit $A(x)\geq48$. Maximale Fläche $50$ Quadratmeter bei $x=5$ m. | Ein erreichter Mindestwert lässt noch Spielraum zum Optimieren. |

**Lichtbogen im Schlussbild.** `validArch` akzeptiert genau die drei Höhen $4$, $5$ und $6$ für den Scheitel über $x=3$. Beide Auflagen müssen bei $(1\mid 2)$ und $(5\mid 2)$ liegen. Die Zeichnung verwendet dieselbe Gleichung wie die Prüfung. Das vierte Bühnenbild übernimmt den zuletzt angebrachten Bogen und die aktuelle Farbe der entzündeten Laterne. Ein gebogener Träger mit sieben Lampen ist eine gestaltbare Zugabe. Die sechste Lichtprobe bleibt der letzte verpflichtende Schritt.

### Speicherstand, Rückmeldung und Bedienung

- `save.plus` fasst Begegnungen, Karten, Fundstücke, Raumgestaltung, Umwelt, Modellversuche, Laterne, Skizzen und Erstversuche zusammen. Ältere Stände erhalten verlässliche Standardwerte. Fehlende frühere Erstversuche erscheinen als Strich. Das Spiel prüft beim Import Teile, Baufolge, Freigaben, Modellwerte und Zeichnungsgrenzen.
- Ein Schalter erlaubt den Wechsel zwischen vier Tagesphasen nach jeweils drei Minuten aktiver Weltzeit. Gespräche und Werkstätten pausieren die Uhr. Wetter, Musik und Signaltöne lassen sich unabhängig wählen. Acht Melodien entstehen lokal im Browser.
- Räume lassen sich per Fingertipp begehen. Schaltflächen führen direkt zu Figur, Tisch und Tür. Auf der Tastatur bewegen die Pfeiltasten die Figur bei fokussierter Raumansicht. Die Spielfigur lässt sich in der Außenwelt weiterhin per Steuerkreuz, Joystick, Tipp oder Tastatur bewegen.
- Das Skizzenbuch hält pro Auftrag bis zu 60 Striche zu je 150 Punkten fest. Es gibt drei Farben, Raster, Rücknahme, einen Radierer für ganze Striche und einen Modus für Stifteingabe. Dieser setzt voraus, dass der Browser die Eingabe als Stift meldet. Freie Skizzen und Notizen werden nicht automatisch ausgewertet.
- Die Lernbilanz unterscheidet bearbeitete Etappen, erste vollständige und lesbare Eingaben, aufgerufene Hilfen und den Vergleich der beiden Proben. Ein Einzellink hat keine regionale Lichtprobe. `Drucken / PDF` öffnet für die Übersicht den Druckdialog des Browsers. Den ausführlichen Textbericht und die Spielstandsdatei gibt es weiterhin getrennt.
- `tests/plus.py` und `tests/plus.js` prüfen Werkstätten, fehlerhafte Kombinationen, Karten, Dekoration, Lösungen der Modellversuche, Lichtbogen, Unterrichtsauswahl, Übernahme von Spielständen, Zeichnen und Druckausgabe. Die Reihenfolge der Besuche wird umgekehrt. Bei der Auswertung bleiben Theater und Rechenfortschritt unverändert.



## Was aus dem Konzept ins Spiel übernommen wurde

Ausgangspunkt ist die fünfte Dateiversion von `JRPG_Konzept_Parabelchroniken_Klasse_9.md`. Im Zentrum stehen sechs Lichter für Sternenwacht. Die sechs Regionen enthalten 22 Hauptmissionen mit 89 Etappen und 18 Nebenquests mit 36 Etappen. Sechs Lichtproben erhöhen die Zahl der geprüften Etappen auf 131. Zu jeder Mission gehören zwei andere Figuren mit eigenen Hinweisen. Alle 40 Missionskennungen, die Tippbeziehungen und die Freigabereihenfolge bleiben erhalten. Die Dialoge wurden für kurze Spielszenen umgeschrieben.

| Entscheidung im Entwurf | Umsetzung in der HTML-Fassung |
|---|---|
| Begehbare Welt mit eigenem Tiercharakter | Fuchs, Otter, Hase oder Frosch mit vier Laufrichtungen, verfolgter Kamera, räumlichen Grenzen und Zielpunkten für Gespräche |
| Retrogestaltung „Lumerin 64“ | Pixelgrafiken vor vorgezeichneten Dioramen, Größenstaffelung, Schatten, Lichter und Sortierung nach Fußpunkt |
| Cozy-Spiel ohne Zeitdruck | Keine Lebenspunkte, kein Countdown, wiederholbare Aufgaben, sammelbare Andenken, drei freischaltbare Begegnungen und ein gemeinsames Fest |
| Mathematische Tätigkeit verändert die Welt | Aufträge erzeugen etwa den Steinpfad, einen fahrenden Wagen oder eine Fontäne. Im Kurvenherz lassen sich die eigenen zwölf Entwürfe aus Q15-C betrachten. |
| Selbstständiges Lernen | Die Lernenden setzen Punkte, berechnen Größen, bauen Terme, wählen Begründungen und konstruieren Beispiele. Tipps können im Dialog oder über den Fußweg zur Figur abgerufen werden. |
| Einsatz einzelner Unterrichtsphasen | Direkteinstieg über eine Missionskennung oder Region mit eigenem Speicherbereich, lokaler Bericht und freie Übungsvarianten |

## Komponenten

| Datei | Aufgabe und Schnittstelle |
|---|---|
| `src/index.tpl` und `src/style.css` | Spielrahmen, responsive Dialoge, Touchziele, Kontrast und Schriftgrößen |
| `src/story.js` | Daten der Aufträge einschließlich Gebiet, Abhängigkeiten, Rolle, Erzähltext, Tipps und Andenken |
| `src/actors.js` | Pixelzeichnungen, Laufrichtungen, Animation und Zwischenspeicher für alle 37 Figuren |
| `src/tasks.js` | Felder, Musterfälle, konstruktive Prüfregeln, Rückmeldungen und Aufgabenvarianten |
| `src/theater.js` | Szenen, Werkstätten, Rätselregeln, Hinweise, Gespräche bei Rückkehr, Koffer und Aufführung |
| `src/paper.js` | Interaktive Scherenschnitte, Bretter, Lichtwege, Bühnenbilder und Entwürfe als eingebettete SVG-Grafik |
| `src/theater.css` | Responsive Anordnung der Figuren und Spielflächen, reduzierte Bewegung und Berührungsflächen |
| `src/souvenirs.js` | Feste Zuordnung aller 40 Andenken zu ihren Aufträgen, Festbank, Spatz und Schnecke |
| `src/villageplus.js` | Werkstattgeschichten, Rezepte und Gegenstände, Freundschaften, Laterne, Prüfung und Darstellung des Lichtbogens |
| `src/rooms.js` | Begehbare Innenräume und Fundorte, Tageslicht im Fenster, Haus, Garten, Haustiere, Platzierung und Tippflächen |
| `src/air.js` | Umgebungslicht, Zeit, Wetter, regionale Melodien und Ruhe im Hintergrund |
| `src/field.js` | Fünf offene Modellversuche mit eigener Prüfung, Ansichten und speicherbaren Gartenmodellen |
| `src/study.js` | Skizzenbuch, fehlerbezogene Denkanstöße und Druckansicht der Lernbilanz |
| `src/plus.css` | Raumansichten, Werkzeugkarten, Regler, Zeichenfläche und Seitenlayout zum Drucken |
| `src/core.js` | Spielstand, Wiederherstellung, mathematische Darstellung, Dialoge, Bedienhilfen und Exporte |
| `src/plot.js` | Koordinatentransformationen, Funktionsgraphen, Messpunkte und Eingabe per Touch |
| `src/life.js` | Berufe, Arbeitsgänge, Treffpunkte, Übergaben, kurze Gespräche und Reaktionen auf die Spielfigur |
| `src/craft.js` | Zeichnet Werkstätten, Geräte, tragbare Werkzeuge, Handbewegungen, Wurfbahn, Wasserspuren und die Übergabe zwischen zwei Figuren. |
| `src/world.js` | Kamera, begehbare Flächen, Bewegung, Interaktion und sichtbare Projektergebnisse |
| `src/controls.js` | Steuerkreuz, Joystick, Aktionstaste, Seitenwechsel, Abbruch von Gesten und Anpassung an die Bildschirmtastatur |
| `src/dialogue.js` | Gesprächsverlauf, Rückkehr zur offenen Etappe, Ergebnis im Dialog, Lichtproben und Festgespräche |
| `src/app.js` | Start, Tagebuch, Werkbank, Lernbilanz, Unterrichtslinks, Atelier und Parabellabor |
| `build.py` | Bündelt alle Komponenten mit KaTeX, Schriften und Bildern in einer Datei |

## Wie aus einer Begegnung ein Auftrag wird

Die Figuren arbeiten an Vorbereitungen für das Lichterfest. Die Spielfigur fragt nach, bevor die mathematische Aufgabe erscheint. Die kurzen Wechsel sind vorab geschrieben. Das gewählte Tier erscheint mit seinem eigenen Porträt. Alle Gesprächszeilen einer Szene stehen in einem gemeinsamen Fenster. Ein Tipp auf die konkrete Handlung öffnet die Werkbank.

| Moment | Beispiel aus dem Kieselwald | Verhalten im Spiel |
|---|---|---|
| Anlass | Der Wind hat Neris Karte in den Bach geweht. | `say` eröffnet die Szene mit einem Problem aus dem Alltag der Figur. |
| Rückfrage | Die Spielfigur fragt, was auf dem Blatt noch zu erkennen ist. | `ask` und `reply` trennen die bekannten Größen von den fehlenden Angaben. |
| Entscheidung | „Karte retten“ öffnet die Wertetabelle. | `action` ist der Text der Schaltfläche. Aufschieben und der freiwillige Probelauf bleiben möglich. |
| Rechnen | Neri braucht erst die Höhen, dann die Kreuze im Plan und schließlich einen weiteren Stein. | Pro Etappe enthält `cues` einen kurzen Satz. Aufgabe, Eingabefelder und Prüfkriterien liegen in `tasks.js`. |
| Hilfe | Lio vergleicht Steinpaare. Fenn erklärt, wann verdoppelt wird. | Jeder Eintrag in `hints` enthält Name, Thema, Hinweis und passende Rückfrage. Die Lernenden wählen ein Thema und können zur Person gehen. |
| Rückkehr | Nach einem Gespräch erinnert die Spielfigur an die zuletzt neu befragte Person. | `brief` liest Bearbeitungsstand, Entwurf und besuchte Hilfen aus. Eine fertige, noch offene Abgabe führt zum Ergebnis. |
| Übergabe | Die Spielfigur nennt die berechnete Höhe. Neri hängt ihre gerettete Karte unter Glas. | `share` und `finish` erscheinen erst nach vollständiger Prüfung und Abgabe. Beide stehen anschließend im Tagebuch. |
| Übergang | Am anderen Ufer badet ein Spatz in Mikos Gießwasser. | `lead` kündigt den nächsten offenen Hauptauftrag an. `nextStop` berücksichtigt die Reihenfolge der Bearbeitung, Unterrichtslinks und Lichtproben. |

**Eigene Entwürfe.** Der Platzhalter `@4.2@` in einem Ergebnistext verweist auf das dritte Feld der fünften Etappe. Beide Indizes beginnen bei null. Das Spiel liest die bestätigte Zahl aus dem Entwurf ein und stellt sie mit KaTeX dar. Dadurch können etwa zwei Lernende bei Miko unterschiedliche Vorfaktoren wählen und im jeweiligen Abschlussgespräch ihren eigenen Wert sehen. Nur numerische Felder dürfen als Platzhalter dienen. Auswahlantworten werden inhaltlich zusammengefasst.

**Erzählbogen.** Venn eröffnet die Reise am dunklen Kurvenherz. Jede der sechs Lichtproben hat einen eigenen Anlass, vom Einsatz einer kleineren Schale bis zum letzten Bild für das Observatorium. Zum Lichterfest greift Neri die Geschichte der nassen Karte wieder auf. Die sechs Begleitfiguren am Festplatz erinnern an einzelne Begegnungen. Auch wer einen Unterrichtslink direkt öffnet, erhält die Ausgangslage des gewählten Auftrags.

## Steuerung auf dem iPad

**Menü → Steuerung** bietet drei Betriebsarten. Standardmäßig liegt das Steuerkreuz links und die Aktionstaste rechts. Wer lieber mit dem rechten Daumen läuft, kann die Seiten vertauschen. Die Einstellung gilt für die Hauptreise und die Unterrichtslinks desselben Browserprofils. Sie bleibt unter `lumerin-touch-v1` vom Spielstand getrennt. Beim Import eines Spielstands behält das Zielgerät seine Steuerung.

| Eingabe | Verhalten in der Welt |
|---|---|
| Steuerkreuz | Ein kurzer Druck macht einen Schritt. Halten bewegt die Figur. Beim Ziehen unterscheiden acht Richtungsbereiche gerade und diagonale Wege. Die aktive Richtung leuchtet auf. |
| Joystick | Die Richtung folgt der Lage des Fingers. Kleine Auslenkungen drosseln die Geschwindigkeit. In der Mitte steht die Figur still. |
| Nur tippen | Steuerkreuz, Joystick und Aktionstaste verschwinden. Tippziele in der Welt, Menü und Zielfeld bleiben erreichbar. |
| Aktionstaste | Die nächste erreichbare Figur erhält eine Umrandung. Die Taste zeigt ihren Namen und hält sie beim Drücken an. Ohne Gesprächsziel öffnet sich die Personenliste. An einer Lichtprobe erscheint „Prüfen“. |
| Zielfeld | Die vorhandene Navigation führt zum nächsten Auftrag. Bei einer offenen Aufgabe lässt sich der Entwurf weiterbearbeiten. |

**Berührungen.** Die Steuerung unterscheidet die Finger anhand ihrer `pointerId`. Das Steuerelement bindet die Berührung bei Bewegungen über den Rand hinaus mit `setPointerCapture`. Drückt der zweite Daumen die Aktionstaste, stoppt die Spielfigur und hält den Gesprächspartner fest. Erst das Loslassen im Bereich der Taste öffnet den Dialog. Ein Abbruch der Geste, ein Wechsel der Ausrichtung oder das Verlassen der Seite beendet die Bewegung. Bei einem geöffneten Dialog ist die Spielwelt inaktiv.

**Bildaufteilung.** Die Kamera berücksichtigt die Höhe der Steuerelemente und den unteren Sicherheitsabstand des Geräts. Nur der dekorative Rand der Kulisse wird bei Bedarf unter die Tasten verlängert. Die Laufwege und Weltkoordinaten bleiben erhalten. Im Hochformat folgt der Ausschnitt der Spielfigur. Namen und Arbeitsplätze sind weiterhin antippbar.

**Werkbank.** Beim Bearbeiten eines Feldes reagiert das Dialogfenster auf Größenänderungen des sichtbaren Browserbereichs über `visualViewport`. Ein verdecktes Eingabefeld wird in den sichtbaren Bereich gescrollt. Die Zifferntastatur wird über `inputmode` angefordert. Vorzeichen und Bruchstrich sind zusätzlich als eigene Schaltflächen verfügbar. Ein Wechsel der Ausrichtung baut den Auftrag nicht neu auf. Entwürfe und die Prüfung der Antworten bleiben davon unabhängig.

## Ablauf und Freigabe

```mermaid
flowchart TD
  A[Auftrag annehmen] --> B[Entwurf bearbeiten]
  B --> C{Prüfung}
  B --> H[Hinweis erfragen]
  H --> B
  C -->|unvollständig| B
  C -->|Fehler| D[Rückmeldung]
  D --> B
  C -->|richtig| E{Letzte Etappe?}
  E -->|nein| B
  E -->|ja| F[Plan abgeben]
  F --> G{Region vollständig?}
  G -->|nein| I[Weitere Aufträge]
  I --> A
  G -->|ja| J[Lichtprobe]
  J -->|erneut versuchen| J
  J -->|gelöst| K[Licht entzünden]
```

Ein Auftrag bleibt offen, bis alle Etappen bestanden und der Plan abgegeben sind. Der Code prüft beim Abgeben noch einmal alle Antworten. In der Kampagne prüft die Lichtprobe nach den Hauptaufträgen, ob die Methode mit veränderten Zahlen funktioniert. Das sechste Licht öffnet den Festplatz. Nebenquests bleiben freiwillig, auch nach dem Finale.

**Beispiel Q01.** Am Rand von Neris nasser Karte ist der Term $f(x)=2x^2$ erhalten geblieben. Die Lernenden berechnen sieben Höhen. Die bestätigte Tabelle steht beim anschließenden Setzen der Kreuze zur Verfügung. Beim dritten Schritt wird eine zusätzliche Höhe verlangt und die Symmetrie begründet. Erst die Abgabe legt den Weg in den Wald. Lio gibt einen Beobachtungstipp und Fenn erinnert an die Rechenreihenfolge.

## Rechenprüfung und Ergebnisdarstellung

- `readNum` liest Dezimalkomma, Dezimalpunkt, Vorzeichen und einfache Brüche. Division durch null und unvollständige Eingaben bleiben gesperrt. Die numerische Gleichheitsprüfung nutzt eine absolute Toleranz von $10^{-8}$.
- Der Termbau verwendet Koeffizientenfelder der geforderten Form. Die Vorschau zeigt unmittelbar den aufgebauten Term. Die Eingabe ist auf die jeweilige Aufgabe zugeschnitten. Ein allgemeines Computeralgebrasystem ist nicht enthalten.
- Bei Q14-C wird der gewählte Ursprung zusammen mit dem Term geprüft. Q14-E akzeptiert eigene, unterschiedliche und zulässige Zaunaufteilungen. Bei Q15-C werden die Konstruktionen anhand ihrer Eigenschaften und der Verschiedenheit geprüft.
- Für die Zeichnungen arbeitet ein separates Canvas mit beschrifteter Skala. Kreuze können durch Antippen oder Zahleneingabe gesetzt werden. Im freien Labor sind $a$, $d$ und $e$ veränderlich. Auch der Sonderfall $a=0$ wird erklärt.
- Die Einstiegsprobe erfasst vor der ersten Mission auf Wunsch das Vorwissen. Die erste vollständige Antwort der späteren Lichtprobe bleibt trotz weiterer Versuche erhalten. Ein Vergleich zeigt, ob die jeweilige Aufgabe sofort gelang. Freie Rechenwege werden nicht maschinell benotet.

## Grafik und Bewegung

„64-Bit“ bezeichnet hier den gewünschten Retrolook. Die gewählte 2,5D-Variante verwendet eine feste Blickrichtung. Das Spiel wechselt über die Karte zwischen begehbaren Orten. Es enthält keine frei drehbare 3D-Geometrie. Sternenwacht vor und während des Festes sowie sechs Regionen ergeben acht Kulissen.

Die Laufzeit erzeugt pro Figur aus den Regeln in `actors.js` einen Bildbogen von $288\times256$ Pixeln. Die vier Zeilen stellen den Blick nach vorn, hinten, links und rechts dar. Jede Reihe hat sechs Bilder zu $48\times64$ Pixeln mit dem Fußpunkt $(24\mid60)$. Die im Paket enthaltenen 37 transparenten PNG-Bögen sind Exporte derselben Zeichenregeln und einzeln wiederverwendbar. Die HTML-Datei braucht beim Spielen keine dieser externen PNG-Dateien.

Die Welt nutzt ein internes Raster von $768\times512$. Die Kamera passt den Ausschnitt an das Seitenverhältnis an. Die Figur bewegt sich zeitabhängig und trifft beim automatischen Gehen auf einen Punkt neben der angesprochenen Person. Namen und Interaktionsflächen liegen als bedienbare Elemente über der Szene. Ein Dialog unterbricht die Bewegung. Die Optionen für reduzierte Bewegung und größere Schrift bleiben lokal erhalten.

## Der Alltag in Lumerin

Die 33 Bewohner teilen sich 54 Wege in acht Kulissen. Manche Figuren sind an verschiedenen Orten anzutreffen. Die Arbeitsplätze bleiben an ihrer Position, wenn sich die Figur entfernt. Im Kieselwald steht etwa das Feldbuch auf Lios Pult, während die Maus mit Neri die Wegskizze vergleicht.

### So funktioniert eine Arbeitsschicht

1. **Arbeiten.** Die Figur wendet sich ihrem Werkzeug zu. Handbewegung und bearbeitetes Objekt laufen zusammen. Wenn Piko die Hände hebt, wächst die Tonwand auf seiner Drehscheibe.
2. **Losgehen.** Die Figur nimmt einen passenden Gegenstand mit. Blickrichtung und Laufbilder folgen dem Weg. Die Figuren starten zeitversetzt und wechseln ihre Geschwindigkeit leicht.
3. **Zweiter Arbeitsgang oder Treffen.** Die Figuren messen, sammeln, prüfen oder helfen einander. Verabredete Figuren teilen sich die Zeit für die Übergabe. Auf zwei Begegnungen folgt ein Durchgang mit eigener Arbeit.
4. **Rückkehr.** Die Figur geht zum Tisch zurück. Dort zeigt ein kleines Häkchen den Abschluss des zugehörigen Plans an. Bei einzelnen Arbeiten ändert sich auch das Ergebnis, etwa die fertige Wegkarte oder Pikos glasierte Schale.

Die Abläufe wiederholen sich frei von Fristen. Sie rücken die Figuren hinter den Aufgaben in den Mittelpunkt. Keine dieser Animationen löst eine Aufgabe oder gibt ein Licht frei. Bei einer Rückkehr aus einer anderen Region beginnt das örtliche Geschehen wieder mit den festgelegten Zeitversätzen. Die mathematischen Ergebnisse bleiben gespeichert.

### Rollen und Arbeitsgänge

| Figur | Am Arbeitsplatz | Am zweiten Ort | Zugehöriger Plan |
|---|---|---|---|
| Venn | Poliert die Festlaterne | Begrüßt die Gäste | Q15-B |
| Neri | Zeichnet die Wege in ihre Karte | Trägt die Messmarken ein | Q01 |
| Miko | Pflegt die Waldblumen | Gießt junge Triebe | Q02 |
| Lio | Blättert im Feldbuch | Notiert die Höhen der Steine | Q01 |
| Fenn | Sägt eine Holzleiste zu | Misst die Abstände der Pfosten | Q01 |
| Ilda | Presst Blüten fürs Herbarium | Betrachtet eine Blüte unter der Lupe | SQ01 |
| Piko | Formt Ton an der Drehscheibe | Glättet den Schalenrand | SQ02 |
| Mara | Stellt das Uhrwerk ein | Prüft die Zähne mit der Lupe | Q03 |
| Suri | Poliert den Spiegel | Lenkt einen Lichtstrahl um | Q04 |
| Taro | Zieht die Zahnräder nach | Klopft einen Zapfen fest | Q09 |
| Juna | Spannt bunte Wimpel | Gibt das Zeichen für die Probe | Q06 |
| Lumi | Faltet eine Papierlaterne | Macht eine Leuchtprobe | SQ04 |
| Nox | Spielt Schattentheater | Probt einen Vogelschatten | SQ05 |
| Runa | Schickt einen Wagen auf die Strecke | Gibt dem Prüfwagen freie Fahrt | Q08 |
| Ivo | Befestigt Schienen auf Schwellen | Kontrolliert die Spurweite | Q09 |
| Enna | Peilt einen Kristall an | Protokolliert die Messhöhe | SQ07 |
| Kobi | Baut einen Modellwagen | Baut ein Rad an die Achse | SQ08 |
| Elin | Blättert im Formenbuch | Ergänzt das Register | Q12 |
| Ada | Reinigt eine beschädigte Tafel | Legt eine Inschrift frei | Q11 |
| Samir | Überträgt Werte auf ein Raster | Beschriftet die Messreihe | Q12 |
| Vela | Richtet das Prisma aus | Erprobt die Bodenlichter | Q13 |
| Tilda | Bindet Seiten mit rotem Faden | Schreibt den Titel auf den Einband | SQ10 |
| Fio | Legt ein farbiges Mosaik | Vergleicht die Glaskanten | SQ11 |
| Mava | Belädt einen Lieferwagen | Misst die Ladung an der Außenkante | Q14-A |
| Jori | Übt Korbwürfe | Dribbelt vor dem nächsten Wurf | Q14-B |
| Brin | Fügt einen Brückenbogen zusammen | Sichert einen Brückenpfeiler | Q14-C |
| Yara | Regelt den Wasserstrahl | Wässert die Blumen am Ufer | Q14-D |
| Sela | Füttert die Kaninchen | Lockt ein kleines Kaninchen an | Q14-E |
| Bente | Pflegt das Gemüsebeet | Erntet reife Möhren | SQ13 |
| Pavo | Lässt ein Modellboot zu Wasser | Glättet den Holzrumpf | SQ14 |
| Orven | Richtet das Fernrohr aus | Notiert eine neue Vermutung | Q15-D |
| Mira | Verbindet Sterne auf der Karte | Sucht einen Gegenbeweis | SQ16 |
| Aurel | Vergleicht zwei Projektionen | Richtet die Lichtpunkte aus | SQ17 |

### Begegnungen

| Ort | Figuren | Übergabe |
|---|---|---|
| Sternenwacht | Venn und Neri | Ein Licht für den ersten Wegweiser |
| Kieselwald | Neri und Lio | Eine Skizze des Steinpfads |
| Spiegelstadt | Mara und Suri | Ein Zahnrad für den Spiegelmotor |
| Kristallgärten | Runa und Ivo | Eine Signalfahne für die Bahn |
| Archiv der Formen | Elin und Ada | Ein alter Band mit losen Seiten |
| Flusstal | Mava und Brin | Der Lieferplan für den Brückenweg |
| Observatorium | Elin und Orven | Eine wiedergefundene Sternkarte |
| Lichterfest | Taro und Sela | Ein Aufbauplan mit freier Sicht auf die Bühne |

Die kleinen Begegnungen laufen während der Erkundung. Die jeweils zwei gesprochenen Zeilen erscheinen bei genügend Bildschirmhöhe mit einem Porträt. Nach der passenden Quest wechselt der Wortlaut. Die drei längeren Kapitelbegegnungen im Tagebuch bleiben eigenständig abrufbar.

### Ansprechbarkeit und Bedienung

Ein Tipp auf eine Figur, ihren Namen oder ihren Arbeitsplatz setzt ein Ziel bei der Person. Sie unterbricht ihren Weg, dreht sich zur Spielfigur und wartet. Bei einem Treffen hält auch die zugehörige Übergabe an. Das Öffnen eines Dialogs oder einer Aufgabe pausiert die Szene. Sobald der Weg abgebrochen oder das Gespräch beendet wird, läuft die Tätigkeit weiter.

Über **Tagebuch → Wer macht was?** werden alle anwesenden Personen mit der jeweiligen Tätigkeit zum Zeitpunkt des Öffnens aufgelistet. Ein Antippen führt direkt zur Person. Über **Menü → Bewegung reduzieren** bleiben die Bewohner an ihren Arbeitsplätzen ansprechbar. Das Spiel speichert keine Arbeitszeiten. Bestehende Spielstände bleiben verwendbar.

## Speicherung und Unterrichtslinks

`localStorage` hält den Stand für das Browserprofil der aufgerufenen Website. Der Schlüssel `lumerin-v1` erhält bei einem Unterrichtslink ein Suffix für Region oder Quest. Ändert sich die Auswahl, entstehen getrennte Fortschritte. Dieselbe Auswahl teilt sich auf derselben Webherkunft ihren Stand. Sicherungsdateien enthalten die Auswahl, die Spielfigur, Position, Zufallsstartwert, Eingaben, bestätigte Schritte, Erstversuche, Tippkontakte, Notizen und Atelierauswahl. Der Import prüft das Format, die Auswahl, die Freigaben und bestätigte Antworten erneut.

Der Bericht ist freiwillig und bleibt bis zur Weitergabe auf dem Gerät. Die App hat kein zentrales Dashboard. Personen mit Zugriff auf Quelltext oder Browserspeicher können Lösungen einsehen und Daten verändern. Deshalb empfiehlt sich die Lernbilanz als Gesprächsgrundlage. Eine unabhängige spätere Aufgabe ist nötig, um dauerhaften Lernerfolg zu beurteilen.

## Erweitern

Für eine neue Mission die Kennung, Figuren, Voraussetzungen, Gespräche und je eine Dialogzeile pro Etappe in `story.js` eintragen, unter derselben Kennung die Etappen in `tasks.js` anlegen und die Gruppen in `world.js` prüfen. Neue Figuren erhalten einen Eintrag in `actors.js` sowie einen Beruf und je Ort einen passenden Weg in `life.js`. Neue Gerätemotive können in `craft.js` ergänzt werden. Anschließend die Zielzahlen in Bilanz und Tests aktualisieren. `python3 build.py` erzeugt die neue HTML-Datei. `python3 tests/all.py` testet sie anschließend in einem verschachtelten HTTP-Pfad.

## Das Fest unter der Bank

Das Szenenbuch `Lumerin_Items_und_Raetsel.md` legt für jedes der zwölf Bühnenrätsel die Rollen, den Gegenstand und den nächsten Einsatz fest. Der Schattenspatz ist die Spielfigur des Stücks. Der echte Spatz sitzt mit der Schnecke im Publikum. Die sechs Lichter bleiben die Voraussetzung für das große Fest.

### Szenen und Datenfluss

- `plays` in `src/theater.js` hält Auftraggeber, Titel, Geschenk, Einstieg, Spielregel, Tippfigur, Tipp und Abschlusssatz zusammen. Je zwei fortlaufende Szenen gehören zu einer Region. `playAccess` prüft die regionale Freigabe und den aktuellen Unterrichtslink.
- `playHere` und `theaterInvite` ergänzen ein Gespräch um die passende Werkstatt. `stageContext` bezieht frühere Beiträge und vorhandene Andenken ein. `theaterLine` reagiert auf die umgekehrte Reihenfolge. `smallStageTalk` ergänzt bei anderen Bewohnern kurze Beobachtungen aus ihrem Arbeitsbereich.
- `castPlay` baut ein frisches Brett auf. `playStep` prüft einen einzelnen Handgriff. `shadowSolved` bewertet den aktuellen Zustand unabhängig von einer vorgegebenen Zugfolge. Die beiden Holzbretter teilen sich Geometrie, Drehung und Kollisionsprüfung. Die Reihenfolge der gerichteten Klicks auf der Sternkarte erzeugt eine Spur aus ungerichteten Kanten.
- `performanceCut` zeichnet die vier Bilder aus den verfügbaren Beiträgen. Jedes Bild hat eine Grundfassung. Die Reihenfolge der gezeichneten Sternsegmente, Flügelstellung, Holzbelegung und eigene Tonfolge stammen aus dem jeweiligen Spielstand.
- `keepsakeArt` ordnet jeder Kennung aus `stories` ein Motiv zu. `showKeepsake` nutzt diese Zuordnung im Atelier und in der Welt. Die Beispielobjekte der Landschaft bleiben davon unabhängig.

### Spielstand und Unterricht

Der optionale Bereich `save.theater` ergänzt die bisherige Speicherstruktur. `drafts` enthält pro Szene die akzeptierten Handgriffe des offenen Versuchs, `gifts` die letzte vollständige Lösung. `song` speichert nach dem Übernehmen bis zu sechs Tonkennungen. Vorläufige Tonaufnahmen bleiben bis zum Übernehmen flüchtig. Bei jedem Import rekonstruiert `readTheater` die Bretter und prüft Lösungen erneut. Bei einer Sicherung ohne diesen Bereich entsteht ein leerer Koffer. Die normalen Speicherbereiche der Hauptreise und der Unterrichtslinks bleiben getrennt.

Pro Brett werden höchstens 512 gültige Handgriffe pro Versuch angenommen. Bei Erreichen der Grenze bleiben Rücknahme und lokaler Neustart möglich. `Rückgängig` verändert den laufenden Entwurf. `Von vorn` beziehungsweise `Neu spielen` leert diesen Entwurf und erhält eine bereits übernommene Lösung. Ein späterer Erfolg ersetzt die gespeicherte Fassung.

Die Oberfläche unterstützt einzelne Tipps auf Form, Zielfeld oder Richtung. Die normale Bewegung pausiert bei offenem Fenster. Klänge sind entbehrlich. Der Schalter für reduzierte Bewegung belässt die Sternspur vollständig sichtbar.

### Prüfung

`tests/theater.py` und `tests/theater.js` gehören zum Gesamtlauf `python tests/all.py`. Die Tests lösen die Szenen in beiden Richtungen, prüfen alle sechs Regionseinstiege, übernehmen eine eigene Tonfolge und kontrollieren die Trennung von Entwurf, Sammlung und mathematischem Fortschritt. Der zusätzliche Touchpfad umfasst den Weg über Venn zu Fenn, den Wechsel zu Piko, das Neuladen der Seite und einen Einstieg über den Einzelauftrag SQ17.

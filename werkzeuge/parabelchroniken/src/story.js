// Dialoge nach Anlass, Rückfrage und Entscheidung. @Etappe.Feld@ verweist auf eine bestätigte Zahl (ab null).
const stories = [
  {
    id: 'Q01',
    name: 'Der Pfad am Bach',
    r: 1,
    npc: 'Neri',
    side: false,
    deps: [],
    loot: 'Miniaturpfad aus Holz',
    say: 'Halt mal die Ecke fest, bitte! Ein Windstoß, und meine erste Karte fürs Lichterfest landet im Bach.',
    ask: 'Kannst du noch erkennen, wo die Steine liegen?',
    reply:
      'Die Stellen schon. Aber die Zahlen für die Höhen sind verwischt. Schau, hier am Rand steht noch $f(x)=2x^2$. Können wir damit die Karte retten?',
    action: 'Karte retten',
    cues: [
      'Auf der Karte steht $x$ für die Stelle am Bach und $f(x)$ für die Höhe im Plan.',
      'Die Zahlen sind wieder da! Wo genau setze ich die Kreuze auf der Karte?',
      'Am linken Rand ist noch Platz für einen Stein. Kann ich den Weg von der anderen Seite abpausen?',
    ],
    hints: [
      [
        'Lio',
        'Steinpaare',
        'Ich habe die Steine markiert, die gleich weit von der Mitte weg sind. Probier mal $-2$ und $2$ aus. Was passiert mit dem Minus, wenn du quadrierst?',
        'Lio, warum sind manche Steine in deinem Feldbuch gleichfarbig?',
      ],
      [
        'Fenn',
        'Reihenfolge beim Rechnen',
        'In der Werkstatt lege ich zwei gleich große Quadrate nebeneinander. Bei $2x^2$ verdoppelst du auch erst nach dem Quadrieren.',
        'Fenn, verdopple ich zuerst die Zahl oder erst das Quadrat?',
      ],
    ],
    share:
      'Ich habe die Karte in der Mitte gefaltet. Die Steine liegen genau aufeinander. Für den nächsten Stein links bekomme ich die Höhe $@2.0@$.',
    finish:
      'Die Steine führen wieder bis ans andere Ufer! Ich hänge die Karte ans Geländer. Diesmal unter Glas.',
    lead: 'Neri kniet am Bach und versucht, ihre nasse Karte zu retten.',
  },
  {
    id: 'Q02',
    name: 'Die vier Wasserschalen',
    r: 1,
    npc: 'Miko',
    side: false,
    deps: ['Q01'],
    loot: 'Kleine Wasserschale',
    say: 'Da badet schon wieder ein Spatz im Gießwasser! Ich möchte ihm eine flache Schale hinstellen. Die schmale brauche ich für meine Setzlinge.',
    ask: 'Und dafür hast du vier Schalen gezeichnet?',
    reply:
      'Eine Form steht sogar auf dem Kopf. Hilfst du mir, die Umrisse zu vergleichen? Für die schmale Lücke zwischen den Töpfen brauche ich noch einen eigenen Entwurf.',
    action: 'Formen vergleichen',
    cues: [
      'Das hier ist die Form, in der der Spatz gerade sitzt. Ich nehme sie zum Vergleich.',
      'Für die Setzlinge dachte ich an diesen Rand. Wie sieht er von der Seite aus?',
      'Wie viel Platz würde die dritte Schale auf der Fensterbank brauchen?',
      'Dieser Zettel lag verkehrt herum in der Kiste. Zeichne die Form so, wie sie dasteht.',
      'Leg die vier Umrisse übereinander. Welche Form könnte ich für die schmale Lücke noch verändern?',
    ],
    hints: [
      [
        'Lio',
        'Umrisse vergleichen',
        'Ich halte einen Halm neben jede Zeichnung, immer im gleichen Abstand von der Mitte. Welcher Rand liegt dann am weitesten vom Scheitel entfernt?',
        'Wie kann ich die Breite der Schalen vergleichen, wenn sie unterschiedlich geformt sind?',
      ],
      [
        'Neri',
        'Öffnung und Breite',
        'Ich spiegle die Zeichnung an der waagerechten Achse. Die Öffnung wechselt die Richtung, die Breite bleibt. Was verändert sich dabei an $a$?',
        'Wie kann ich eine Schale umdrehen, ohne ihre Breite zu verändern?',
      ],
    ],
    share:
      'Die Formen $f$ und $i$ sind gleich breit. Für die Lücke habe ich eine noch schmalere Schale mit $a=@4.2@$ gezeichnet.',
    finish:
      'Da ist er ja wieder! Ich stelle die flache Schale auf den Baumstumpf. Mal sehen, ob er diesmal mein Gießwasser in Ruhe lässt.',
    lead: 'Vom anderen Ufer hörst du ein Platschen. Ein Spatz badet in Mikos Gießwasser.',
  },
  {
    id: 'Q03',
    name: 'Die Uhr am Spiegelplatz',
    r: 2,
    npc: 'Mara',
    side: false,
    deps: ['Q02'],
    loot: 'Tischuhr',
    say: 'Hörst du das Ticken? Die Uhr geht auf die Sekunde genau. Trotzdem leuchtet der Bogen zur vollen Stunde mitten in die Bäckerei.',
    ask: 'Wo sollte das Licht denn hin?',
    reply:
      'Genau über das Zifferblatt. Ich brauche die Mitte, die Höhe und die Form des Bogens. An der senkrechten Linie im Plan kann ich die Einstellung kontrollieren.',
    action: 'Uhr einstellen',
    cues: ['Die Mitte regle ich am großen Rad. Am kleinen stelle ich ein, wie eng der Bogen wird.'],
    hints: [
      [
        'Suri',
        'Mitte des Bogens',
        'Auf meinem Spiegel ziehe ich die Achse durch den Scheitel. Für welchen Wert von $x$ verschwindet die Klammer der Uhrkurve?',
        'Wie finde ich auf Maras Plan die Mitte des Lichtbogens?',
      ],
      [
        'Neri',
        'Marke an der Achse',
        'Die senkrechte Linie auf Maras Plan ist die $y$-Achse. Welche Zahl musst du dort für $x$ einsetzen?',
        'Wie kontrolliert Mara die Uhr an der senkrechten Linie?',
      ],
    ],
    share: 'Die Mitte liegt bei $x=@0.0@$. Der höchste Punkt liegt auf Höhe $@0.1@$.',
    finish:
      'Da! Jetzt leuchtet die Uhr. Und der Bäcker hat endlich seine Ruhe. Er hat schon zweimal zurückgewinkt.',
    lead: 'Vom Kanal her schlägt die Uhr. Mara winkt dir vom Zifferblatt aus zu.',
  },
  {
    id: 'Q04',
    name: 'Die versetzten Tore',
    r: 2,
    npc: 'Suri',
    side: false,
    deps: ['Q02'],
    loot: 'Spiegelkompass',
    say: 'Ich habe die Spiegel blank poliert. Jetzt sehe ich jedes Tor zweimal, aber die Kreidestriche für die Halterungen sind weg.',
    ask: 'Weißt du noch, wie die Tore vorher standen?',
    reply:
      'Die Formeln kleben hinten auf den Spiegeln. Wenn wir für jedes Tor Form und Lage herauslesen, kann ich die Halterungen wieder festziehen.',
    action: 'Tore ausrichten',
    cues: [
      'Die erste Halterung kann ich nur nach oben und unten schieben.',
      'Das zweite Tor sitzt am Kai. Dieselbe Schiene, eine andere Höhe.',
      'Ab hier laufen die Halterungen quer über die Wand.',
      'Dieses Tor gehört ans andere Ende der Wand. Welche Einstellung passt?',
      'Bei diesem Rahmen kann ich zusätzlich die Breite ändern.',
      'Der letzte Spiegel hängt unter dem Steg. Achte auch darauf, wie herum der Bogen steht.',
      'Juna fragt, warum ich den Ersatzrahmen auf diese Seite schiebe. Wie erkläre ich ihr das?',
    ],
    hints: [
      [
        'Mara',
        'Lage der Mitte',
        'Bei meiner Uhr verschiebe ich zuerst die Mitte. Such den Wert, bei dem die Klammer null wird. Wie weit liegt er vom Ursprung entfernt?',
        'Wie lese ich aus der Formel ab, wo Suri das Tor befestigen muss?',
      ],
      [
        'Juna',
        'Form des Tores',
        'Ich hefte die Wimpel an den Scheitel. Schau zuerst nach der Höhe, dann nach der Seite. Das Vorzeichen vor dem Quadrat verrät dir, wie herum der Bogen hängt.',
        'Juna, woran würdest du erkennen, wie herum ein Tor hängt?',
      ],
    ],
    share: 'Die Markierungen sind zurück. Bei $(x+3)^2$ liegt die Mitte links. Dort wird die Klammer null.',
    finish:
      'Endlich laufen die Gäste unter den Bögen durch. Gestern sind sie noch ihrem Spiegelbild hinterhergelaufen.',
    lead: 'Suri sucht zwischen den Spiegeln nach den alten Kreidemarken.',
  },
  {
    id: 'Q05',
    name: 'Die Bogenwerkstatt',
    r: 2,
    npc: 'Taro',
    side: false,
    deps: ['Q03', 'Q04'],
    loot: 'Eigener Miniaturbogen',
    say: 'Kannst du die Zettel kurz festhalten? Mir rutschen die Bestellzettel in die Zahnräder. Jeder hier will einen anderen Lichtbogen.',
    ask: 'Kann die Maschine die Skizzen lesen?',
    reply:
      'Leider liest sie nur drei Zahlen. Auf den Zetteln steht in Worten, wie sich die Bögen verändern sollen. Übersetzt du das für mich?',
    action: 'Bögen entwerfen',
    cues: [
      'Die erste Bestellung ist für das Fenster im Turm.',
      'Der nächste Rahmen kommt neben die Ladentür.',
      'Hier ist das Fenster besonders schmal. Der Rahmen beginnt weiter unten.',
      'Endlich eine Skizze mit eingezeichnetem Scheitel! Welche Werte stelle ich ein?',
      'Das wird der Eingang zum Fest. Lies mir die Einstellungen in Ruhe vor.',
    ],
    hints: [
      [
        'Suri',
        'Die drei Regler',
        'Bei meinem Spiegelrahmen steht $a(x-d)^2+e$ auf der Rückseite. Welche Angaben auf dem Zettel beschreiben die Lage des Scheitels?',
        'Was gehört an welchen Regler von Taros Maschine?',
      ],
      [
        'Mara',
        'Einstellung prüfen',
        'Ich teste die Einstellung, bevor ich den Hebel umlege. Setz den gewünschten $x$-Wert des Scheitels ein. Wird die Klammer wirklich null?',
        'Wie kann ich schnell prüfen, ob der Rahmen an der richtigen Stelle sitzt?',
      ],
    ],
    share:
      'Hier sind die Einstellungen für alle fünf Bögen. Beim letzten sitzt der Scheitel bei $S(@4.1@|@4.2@)$.',
    finish:
      'Das war das letzte Rattern. Jetzt schnurrt sie! Einen der kleinen Bögen habe ich extra für dich gebogen.',
    lead: 'Aus der Werkstatt fliegt dir ein Bestellzettel entgegen. Taro greift schon nach dem nächsten.',
  },
  {
    id: 'Q06',
    name: 'Das Fest der Spiegel',
    r: 2,
    npc: 'Juna',
    side: false,
    deps: ['Q03', 'Q04'],
    loot: 'Spiegelstadt-Postkarte',
    say: 'Ein Windstoß, und alle Namensschilder lagen im Kanal. Jetzt hängen hier fünf Lichtzeichen und ich weiß nicht mehr, welches wie heißt.',
    ask: 'Sind die Formeln noch lesbar?',
    reply:
      'Zum Glück ja. Hilfst du mir, jedes Schild wieder aufzuhängen? An manchen Stellen leuchten gleich mehrere Linien übereinander.',
    action: 'Tafeln zuordnen',
    cues: [
      'Die erste Linie leuchtet schon. Welches Schild gehört dazu?',
      'Schau dir jetzt die hervorgehobene Linie B an. Ich halte die übrigen Schilder hoch.',
      'Bei C liegen die Linien dicht beieinander. Wohin gehört das Schild?',
      'D erkenne ich am besten vom Wasser aus. Welche Tafel soll ich nehmen?',
      'Ein Lichtzeichen fehlt noch. Prüfen wir zur Sicherheit auch dessen Merkmale.',
      'Jetzt fehlen die Bänder. Alle Zeichen mit demselben Scheitel bekommen dieselbe Farbe.',
    ],
    hints: [
      [
        'Suri',
        'Tafeln ausschließen',
        'Ich decke erst einmal alles bis auf den Scheitel ab. Welche Tafeln kannst du allein wegen seiner Lage ausschließen?',
        'Wie halte ich die Lichtzeichen auseinander, wenn sie sich überlagern?',
      ],
      [
        'Neri',
        'Ähnliche Zeichen',
        'Wenn zwei Linien in derselben Mitte beginnen, gehe ich auf der Karte ein Kästchen zur Seite. Wie weit und in welche Richtung geht jede Linie?',
        'Was mache ich, wenn mehrere Zeichen denselben Scheitel haben?',
      ],
    ],
    share:
      'A, C, D und E treffen sich am selben Scheitel. Jetzt hat jedes Zeichen wieder seine eigene Tafel.',
    finish:
      'Hier vom Steg aus sieht das aus wie eine einzige große Blüte. Gut, dass du so genau hingeschaut hast.',
    lead: 'Juna fischt die letzten Schilder aus dem Kanal. Die Schrift ist noch zu erkennen.',
  },
  {
    id: 'Q07',
    name: 'Die leuchtenden Messpunkte',
    r: 3,
    npc: 'Taro',
    side: false,
    deps: ['Q05', 'Q06'],
    loot: 'Kristalllicht',
    say: 'Stopp, den Wagen lasse ich noch nicht los. Die Kristalle blinken zwar, aber gestern hat einer mitten im Blumenbeet geleuchtet.',
    ask: 'Kann ein Kristall am falschen Ort leuchten?',
    reply:
      'Leider ja. Die Schiene hat einen festen Verlauf. Vergleich die gemeldeten Höhen damit, bevor ich die Kristalle festschraube.',
    action: 'Signale prüfen',
    cues: [
      'Ich halte den Wagen hier fest. Stimmt die Meldung von A?',
      'B blinkt gleich hinter der Kurve. Passt die Höhe?',
      'Schau mal auf das Schild bei C. Da stehen zwei Koordinaten.',
      'D liegt auf der anderen Seite der Bahn. Was soll das Messgerät dort anzeigen?',
      'Hier ist die Meldung von E. Kann die Marke bleiben?',
      'Am Ende hat sich das Schild gelöst. Welche Höhe schreibe ich darauf?',
    ],
    hints: [
      [
        'Runa',
        'Höhe berechnen',
        'An meinem Messpult stelle ich zuerst die waagerechte Position ein. Was sagt der Term für diese Stelle voraus?',
        'Wie kann ich feststellen, ob ein Kristall wirklich an Taros Schiene sitzt?',
      ],
      [
        'Ivo',
        'Meldungen vergleichen',
        'Auf meinem Klemmbrett gibt es zwei Spalten. Links steht die berechnete Höhe, rechts die Meldung. In welchen Zeilen passt beides zusammen?',
        'Wie behältst du bei den ganzen Messwerten den Überblick?',
      ],
    ],
    share: 'Die Meldungen sind geprüft. Auf das letzte Schild bei $x=4$ gehört die Höhe $@5.0@$.',
    finish: 'Jetzt leuchten nur die Marken an der Schiene. Und das Blumenbeet gehört wieder den Hummeln.',
    lead: 'An der Gartenbahn flattert eine rote Fahne. Taro hält den Wagen an.',
  },
  {
    id: 'Q08',
    name: 'Die Förderkurve der Werkstatt',
    r: 3,
    npc: 'Runa',
    side: false,
    deps: ['Q05', 'Q06'],
    loot: 'Modellförderkorb',
    say: 'Mein Förderkorb bringt die Schrauben zu Ivo. Seit gestern schüttet er sie eine Etage zu früh aus.',
    ask: 'Hast du noch die alte Einstellung?',
    reply:
      'Nur den Abdruck vom Anschlag am Holz. Die Bahn muss durch diesen Punkt laufen. Am zweiten Anschlag können wir prüfen, ob sie wieder passt.',
    action: 'Korb einstellen',
    cues: ['Der erste Anschlag ist mit P markiert. Bei Q soll der Korb seine Ladung abgeben.'],
    hints: [
      [
        'Taro',
        'Erster Anschlag',
        'Der Abdruck verrät dir den Abstand und die Höhe. Setz beides in $f(x)=ax^2$ ein. Welche Zahl steht dann neben $a$?',
        'Wie kann ich aus dem Abdruck auf Runas Bahn die Einstellung bestimmen?',
      ],
      [
        'Ivo',
        'Zweiter Anschlag',
        'Ich würde zuerst den Faktor aus dem ersten Anschlag bestimmen. Dann rechne ich mit genau diesem Faktor am anderen Anschlag nach.',
        'Wie prüfe ich nach dem Einstellen, ob der Korb beide Anschläge erreicht?',
      ],
    ],
    share: 'Mit $a=@0.1@$ erreicht der Korb bei $x=-2$ die Höhe $@0.2@$. Das passt zum zweiten Anschlag.',
    finish:
      'Hörst du das Klappern? Die Schrauben liegen in Ivos Kiste. Heute krieche ich einmal nicht unter die Werkbank.',
    lead: 'Unter Runas Förderkorb kullern Schrauben über die Dielen.',
  },
  {
    id: 'Q09',
    name: 'Die Kristallbahn',
    r: 3,
    npc: 'Ivo',
    side: false,
    deps: ['Q07', 'Q08'],
    loot: 'Miniaturwagen',
    say: 'Zwischen den Kristallen fehlt noch ein Stück Schiene. Hier ist die tiefste Stelle. Da hinten siehst du die letzte feste Schwelle.',
    ask: 'Reicht die tiefste Stelle, um die Schiene zu biegen?',
    reply:
      'Ich kann sie flach oder steil biegen. Nur eine Form trifft auch die Schwelle. Zeichnest du mir die Kurve für die Werkbank?',
    action: 'Schienen planen',
    cues: [
      'Die tiefste Stelle und die feste Schwelle sind im Plan eingekreist.',
      'Übertrage die Linie auf meine Schablone. An jedem Kreuz befestige ich eine Klemme.',
      'Runa will wissen, warum ich mir die Mühe mit der zweiten Markierung gemacht habe.',
    ],
    hints: [
      [
        'Neri',
        'Scheitel eintragen',
        'Ich setze zuerst den Scheitel in $a(x-d)^2+e$ ein. Welche beiden Lücken auf der Karte kannst du damit schon füllen?',
        'Wie komme ich von Ivos zwei Markierungen zur Form der Schiene?',
      ],
      [
        'Taro',
        'Schwelle verwenden',
        'Nimm jetzt die Schwelle. Wenn du ihre beiden Koordinaten einsetzt, bleibt eine Unbekannte übrig. Wie bekommst du sie allein auf eine Seite?',
        'Was mache ich mit der festen Schwelle, wenn der Scheitel schon feststeht?',
      ],
    ],
    share:
      'Der Scheitel gibt die Lage vor. Erst mit der Schwelle weiß ich, wie stark ich die Schiene biegen muss.',
    finish:
      'Sie sitzt! Darf ich dir etwas verraten? Die erste Runde fahre ich immer selbst. Diesmal kannst du mitkommen.',
    lead: 'Ivo kniet an einer Lücke im Gleis. Die letzte Schwelle sitzt schon fest.',
  },
  {
    id: 'Q10',
    name: 'Die wandelbaren Tafeln',
    r: 4,
    npc: 'Elin',
    side: false,
    deps: ['Q09'],
    loot: 'Formenbuch',
    say: 'Sieh dir das an. Im alten Buch steht die Bahn mit Klammern. Unser Setzkasten hat aber nur Fächer für $x^2$, für $x$ und für die Zahl am Ende.',
    ask: 'Und die neuen Tafeln müssen in diesen Kasten passen?',
    reply:
      'Genau. Lass uns die Klammern auflösen. Wer später die Bahn nachbaut, soll in beiden Büchern dieselbe Kurve finden.',
    action: 'Tafeln beschriften',
    cues: [
      'Auf der ersten Tafel ist nur eine Klammer zu sehen.',
      'Hier steht hinter der Klammer noch etwas. In welches Fach kommt das?',
      'Diese Tafel hat einen Vorfaktor. Ich halte dir die Fächer frei.',
      'Bei der nächsten Tafel ist das Minus vor der Klammer fast verblasst.',
      'Hier hat jemand mit einer halben Einheit gerechnet. Ich stelle die kleinen Lettern bereit.',
      'Die letzte Tafel gehört zum großen Lesepult. Ein Bruch ist auch dabei.',
      'Ada möchte die Fächer beschriften. Was lässt sich direkt an den Buchstaben erkennen?',
    ],
    hints: [
      [
        'Ada',
        'Quadrat auslegen',
        'Ich lege das Quadrat mit Mosaiksteinen aus. Zwischen den beiden Quadraten liegen zwei Rechtecke. Wo findest du sie in $(u+v)^2$ wieder?',
        'Wie übertrage ich Elins Formeln in die Fächer des Setzkastens?',
      ],
      [
        'Samir',
        'Vorfaktor verteilen',
        'Auf meinem Schreibtisch bekommt jeder Teil der Klammer seinen Anteil am Vorfaktor. Sortiere erst danach nach Potenzen von $x$.',
        'Was wird aus der Zahl vor der Klammer, wenn ich alles ausmultipliziere?',
      ],
    ],
    share:
      'Jede Tafel ist einsortiert. An der Zahl im letzten Fach kannst du gleich die Höhe bei $x=0$ ablesen.',
    finish:
      'Endlich passen die alten Pläne in den neuen Kasten. Für den ersten habe ich gestern eine ganze Schublade gebraucht!',
    lead: 'Elin legt eine alte Zeichnung neben eine frisch gedruckte Tafel.',
  },
  {
    id: 'Q11',
    name: 'Der verborgene Scheitel',
    r: 4,
    npc: 'Ada',
    side: false,
    deps: ['Q10'],
    loot: 'Scheitelprisma',
    say: 'Vorsicht, die Tinte ist noch feucht. Ich habe die alten Tafeln gereinigt und dabei die kleinen Sterne an den höchsten und tiefsten Punkten abgewischt.',
    ask: 'Kannst du die Sterne aus den Formeln zurückholen?',
    reply:
      'Ja, wenn wir die Terme als Quadrate schreiben. Die Höhe bei $x=0$ steht noch am Rand. Damit können wir unsere Arbeit prüfen.',
    action: 'Marken ergänzen',
    cues: [
      'Die erste Tafel kommt ans Fenster. Wohin gehört ihr Stern?',
      'Die zweite Markierung ist gleich mit abgegangen. Hilfst du mir noch einmal?',
      'Auf dieser Tafel steht ein Faktor vor dem Quadrat. Was ändert sich dadurch?',
      'Hier beginnt die Formel mit einem Minus.',
      'Für diese Tafel brauche ich noch den Kontrollwert am Rand.',
      'Das ist der letzte Stern. Dann können wir die Tafeln wieder aufstellen.',
    ],
    hints: [
      [
        'Elin',
        'Quadrat ergänzen',
        'Ich klammere bei den Gliedern mit $x$ zuerst den Vorfaktor aus. Welche Zahl musst du dann halbieren, damit die binomische Formel passt?',
        'Wie finde ich auf Adas Tafeln die Stelle für den Stern?',
      ],
      [
        'Samir',
        'Rückprobe',
        'Legst du im Flächenmodell etwas dazu, musst du es wieder ausgleichen. Denk an den Faktor vor der Klammer. Stimmt am Ende die Höhe bei $x=0$?',
        'Wie verhindere ich, dass ich beim Ergänzen die Kurve verändere?',
      ],
    ],
    share:
      'Die Sterne sitzen wieder. Beim letzten Bogen markiert der Stern den höchsten Punkt bei $S(@5.1@|@5.2@)$.',
    finish: 'Im schrägen Licht sieht man die alten Abdrücke noch. Deine Sterne liegen genau darauf!',
    lead: 'Ada hält eine Tafel ins Licht. An manchen Stellen glänzen noch goldene Ränder.',
  },
  {
    id: 'Q12',
    name: 'Das unvollständige Archivblatt',
    r: 4,
    npc: 'Samir',
    side: false,
    deps: ['Q11'],
    loot: 'Flusstal-Postkarte',
    say: 'Zwischen zwei Buchseiten lag dieser Streifen. Nur eine Reihe von Messwerten, ohne Überschrift. Irgendwoher kenne ich diese Bahn.',
    ask: 'Kannst du aus den Werten wieder eine Kurve zeichnen?',
    reply:
      'Das Raster habe ich schon. Such mit mir die Mitte und die Form der Bahn. Für das Archiv brauchen wir die Formel in beiden Schreibweisen.',
    action: 'Blatt ergänzen',
    cues: [
      'Die Zahlen stehen noch in der richtigen Reihenfolge. Wo spiegelt sich die Reihe?',
      'Für den Setzkasten brauche ich dieselbe Bahn noch ohne Klammer.',
    ],
    hints: [
      [
        'Neri',
        'Mitte finden',
        'Ich verbinde auf meinem Raster die gleich hohen Punkte. Liegen die Mittelpunkte dieser Strecken auf derselben senkrechten Linie?',
        'Wie finde ich die verschwundene Formel zu Samirs Messreihe?',
      ],
      [
        'Ada',
        'Krümmung bestimmen',
        'Wenn du den Scheitel kennst, setz ihn in die Scheitelpunktform ein. Welcher weitere Punkt verrät dir, wie stark die Bahn gebogen ist?',
        'Wie finde ich heraus, wie eng die Bahn um die Kurve läuft?',
      ],
    ],
    share: 'Beide Schreibweisen ergeben dieselben Höhen. Der tiefste Punkt liegt bei $S(@0.1@|@0.2@)$.',
    finish:
      'Jetzt weiß ich, woher mir das bekannt vorkam. Der Streifen gehört zur Kristallbahn! Ich lege ihn zurück zu den Werkstattplänen.',
    lead: 'Beim Umblättern ist Samir ein schmaler Papierstreifen entgegengeflattert.',
  },
  {
    id: 'Q13',
    name: 'Die fünf Bodenlichter',
    r: 4,
    npc: 'Vela',
    side: false,
    deps: ['Q11'],
    loot: 'Bodenlicht-Dekoration',
    say: 'Ich habe den Projektor eingeschaltet und wollte jeden Lichtfleck am Boden mit Kreide umranden. Bei manchen Bildern sehe ich gar keinen.',
    ask: 'Vielleicht liegt es am Prisma?',
    reply:
      'Das dachte ich auch. Aber vielleicht erreicht der Bogen den Boden gar nicht. Prüf für jedes Bild, wo ich einen Kreis zeichnen muss.',
    action: 'Lichter markieren',
    cues: [
      'Die Kreide liegt bereit. Wo soll ich beim ersten Bild markieren?',
      'Gleiches Glas, anderes Bild. Jetzt ist der Bogen versetzt.',
      'Etwas weiter rechts liegt das dritte Bild. Wie viele verschiedene Stellen sind es hier?',
      'Ich habe die nächste Scheibe umgedreht. Wo trifft ihr Licht den Boden?',
      'Das letzte Bild ist ziemlich dunkel. Fehlt hier wirklich eine Markierung?',
    ],
    hints: [
      [
        'Neri',
        'Lichtflecken abschätzen',
        'Ich zeichne den Scheitel und einen kleinen Pfeil für die Öffnung. Kann der Bogen von dort aus überhaupt bis zur Bodenlinie kommen?',
        'Woran erkenne ich, wie viele Lichtflecken am Boden zu sehen sein müssten?',
      ],
      [
        'Elin',
        'Bodenpunkte berechnen',
        'Im Formenbuch ist der Boden die Linie $y=0$. Stell das Quadrat frei und schau dir die Zahl auf der anderen Seite an, bevor du die Wurzel ziehst.',
        'Wie rechne ich die Stellen aus, an denen das Licht den Boden trifft?',
      ],
    ],
    share:
      'Jetzt weiß ich, wann du die Kreide brauchst. Ein Bogen kann den Boden zweimal schneiden, ihn nur berühren oder ganz verfehlen.',
    finish:
      'Ich hätte fast das ganze Prisma auseinandergenommen. Jetzt kommt die Kreide in die Tasche und der Schraubenzieher zurück in die Schublade.',
    lead: 'Vor Velas Projektor liegen Kreidestücke. Auf dem Boden fehlen einige Lichtpunkte.',
  },
  {
    id: 'Q14-A',
    name: 'Die Tunnelroute',
    r: 5,
    npc: 'Mava',
    side: false,
    deps: ['Q12', 'Q13'],
    loot: 'Modellfahrzeug',
    say: 'Die Festlaternen sind schon verladen. Auf dem Modell sieht der Tunnel riesig aus. Aber schau dir mal die oberen Ecken vom Wagen an.',
    ask: 'Wie viel Platz bleibt da, wenn du ein Stück zur Seite fährst?',
    reply:
      'Genau das wüsste ich gern. Schieb den Wagen im Plan einmal durch die Mitte und einmal ein Stück nach rechts. Wo wird es eng?',
    action: 'Fahrt prüfen',
    cues: [
      'Ich richte die Mitte des Wagens an der Mittellinie im Modell aus.',
      'Jetzt schiebe ich den Wagen ein Stück nach rechts. Was passiert an der äußeren Ecke?',
    ],
    hints: [
      [
        'Brin',
        'Ecken einzeichnen',
        'Ich schneide den Wagen als Rechteck aus Papier aus. Wo liegen seine beiden oberen Ecken, wenn du das Rechteck verschiebst?',
        'Wo muss ich nachmessen, damit Mavas Wagen unter dem Bogen durchpasst?',
      ],
      [
        'Taro',
        'Engste Stelle',
        'Der Tunnel ist außen niedriger als in der Mitte. Welcher Ecke bleibt am wenigsten Platz? Vergleich die Höhe genau dort mit dem Wagen.',
        'Taro, an welcher Ecke wird es für den Wagen zuerst eng?',
      ],
    ],
    share:
      'Im Modell passt der Wagen mittig durch. Weiter rechts ist der Tunnel an der äußeren Ecke nur $@1.1@\\,\\mathrm{m}$ hoch.',
    finish:
      'Dann zeichne ich die Mitte auf der Modellstraße ein. Für die echte Fahrt lasse ich die Durchfahrt noch einmal vor Ort prüfen.',
    lead: 'Mava hat die Festlaternen eingeladen. Auf der Strecke liegt ein niedriger Tunnel.',
  },
  {
    id: 'Q14-B',
    name: 'Der Korbwurf auf dem Dorfplatz',
    r: 5,
    npc: 'Jori',
    side: false,
    deps: ['Q12', 'Q13'],
    loot: 'Miniaturkorb',
    say: 'Hast du den Wurf gesehen? Vom Brunnen aus sah es aus, als wäre der Ball genau durch die Mitte geflogen. Von hier sah es ganz anders aus.',
    ask: 'Hast du die Flugbahn noch?',
    reply:
      'Yara hat sie von der Seite aufgezeichnet. Kannst du prüfen, wie hoch der Ball an der Stelle des Korbs fliegt und was wir aus der Zeichnung wirklich ablesen können?',
    action: 'Wurf nachzeichnen',
    cues: ['Die Aufnahme beginnt beim Abwurf. Auf dem Bild habe ich die Mitte des Korbs eingekreist.'],
    hints: [
      [
        'Yara',
        'Abwurf und Spitze',
        'Beim Wasserstrahl ist der Austritt da, wo ich anfange zu messen. Wo liegt bei Joris Wurf $x=0$? Und wo erreicht der Ball seine größte Höhe?',
        'Was kann ich an Joris Wurf von der Seite erkennen?',
      ],
      [
        'Neri',
        'Grenzen des Modells',
        'Ich markiere den Korb auf der Seitenansicht. Setz seine Entfernung in den Term ein. Welche Richtung fehlt auf so einer flachen Zeichnung?',
        'Kann ich auf dem Bild wirklich erkennen, ob der Ball im Korb landet?',
      ],
    ],
    share:
      'Von der Seite passt es. Bei $x=5$ liegt die Ballmitte auf $@0.3@\\,\\mathrm{m}$. Ob der Ball seitlich vorbeifliegt, bleibt offen.',
    finish:
      'Dann stell dich beim nächsten Wurf ruhig neben den Korb. Diesmal brauche ich jemanden, der von vorn zuschaut!',
    lead: 'Ein Ball springt über das Pflaster. Jori schaut fragend zum Brunnen hinüber.',
  },
  {
    id: 'Q14-C',
    name: 'Die Brücke über den Silberfluss',
    r: 5,
    npc: 'Brin',
    side: false,
    deps: ['Q12', 'Q13'],
    loot: 'Brückenmodell',
    say: 'Mava misst vom linken Ufer aus. Ich habe die Mitte der Brücke als Nullpunkt genommen. Jetzt passen unsere Zahlen nicht zusammen.',
    ask: 'Habt ihr denn denselben Bogen vermessen?',
    reply:
      'Hoffentlich! Bau die Kurve zuerst in deinem eigenen Plan. Dann messen wir von beiden Stellen aus und vergleichen die Höhen.',
    action: 'Pläne abgleichen',
    cues: [
      'Zeig mir zuerst, von wo aus du messen würdest.',
      'Lege das Maßband für die Kontrolle an der Brückenmitte an.',
      'Jetzt braucht Mava ihre Kopie. Sie zählt vom linken Ufer aus.',
    ],
    hints: [
      [
        'Mava',
        'Ursprung wählen',
        'Ich markiere beide Ufer und die Mitte, bevor ich Zahlen eintrage. Wo sind die beiden Enden, wenn dein Nullpunkt in der Mitte liegt? Und wo, wenn er links liegt?',
        'Wie vergleiche ich die Brückenpläne, wenn der Nullpunkt wechselt?',
      ],
      [
        'Taro',
        'Bogenende nutzen',
        'Mit der Spitze kannst du schon den Scheitel eintragen. An einem der beiden Enden kennst du noch eine Höhe. Wie hilft sie dir beim Vorfaktor?',
        'Ich kenne die Spitze. Wie hilft mir jetzt das Ufer weiter?',
      ],
    ],
    share:
      'Der Bogen bleibt gleich. Vom linken Ende aus liegt seine Spitze bei $x=@2.1@$. Auf deinem Plan liegt sie direkt über dem Ursprung.',
    finish:
      'Dann dürfen beide Pläne an die Wand. Ich male eine kleine Fahne an jeden Nullpunkt. Das erspart uns morgen dieselbe Diskussion.',
    lead: 'Brin und Mava haben die gleiche Brücke vermessen. Ihre Pläne sehen verschieden aus.',
  },
  {
    id: 'Q14-D',
    name: 'Die Fontäne am Brunnenplatz',
    r: 5,
    npc: 'Yara',
    side: false,
    deps: ['Q12', 'Q13'],
    loot: 'Kleine Springbrunnen-Figur',
    say: 'Die Kinder wollen die bunten Bänder über den Brunnen spannen. Beim Probelauf kam eins klatschnass wieder runter.',
    ask: 'Wie hoch spritzt das Wasser denn?',
    reply:
      'Genau das fehlt auf meinem Plan. Such die höchste Stelle und schau auch dort nach, wo das hintere Band hängen soll.',
    action: 'Fontäne vermessen',
    cues: [
      'Für die obere Leine brauche ich eine Formel, an der ich die Spitze direkt erkenne.',
      'Das hintere Band hängt $6\\,\\mathrm{m}$ vom Ausgangspunkt entfernt. Wie hoch reicht das Wasser dort?',
    ],
    hints: [
      [
        'Elin',
        'Höchste Stelle',
        'In der Scheitelpunktform siehst du die Spitze sofort. Ich würde bei den Termen mit $x$ den Vorfaktor ausklammern und dann zum Quadrat ergänzen.',
        'Wie finde ich die höchste Stelle von Yaras Wasserstrahl?',
      ],
      [
        'Jori',
        'Höhe am Band',
        'Beim Werfen prüfe ich die Höhe genau an der Stelle, die mich interessiert. Welche Entfernung vom Anfang gehört zu welchem Band?',
        'Wie prüfe ich, ob der Strahl das hintere Band erwischt?',
      ],
    ],
    share:
      'Der Strahl steigt bis auf $@1.1@\\,\\mathrm{m}$. Am hinteren Band bei $x=6$ sind es noch $@1.3@\\,\\mathrm{m}$.',
    finish:
      'Dann hänge ich die Bänder mit etwas Abstand darüber. Das nasse bekommt einen Ehrenplatz in der Sonne.',
    lead: 'Yara zieht ein tropfnasses Band aus dem Brunnen.',
  },
  {
    id: 'Q14-E',
    name: 'Der Tierhof am Waldrand',
    r: 5,
    npc: 'Sela',
    side: false,
    deps: ['Q12', 'Q13'],
    loot: 'Kleine Kaninchenfigur',
    say: 'Klee hat gerade meinen letzten Pflock ausgegraben. Vielleicht hat er recht. Das Gehege ist lang wie ein Flur und kaum breit genug zum Hoppeln.',
    ask: 'Können wir den Zaun anders aufstellen?',
    reply:
      'Die Hauswand hilft uns auf einer Seite. Mehr Zaun habe ich leider nicht. Probier ein paar Formen aus und finde heraus, wo Klee am meisten Platz hat.',
    action: 'Gehege abstecken',
    cues: [
      'Ich lege den Zaun erst einmal lose aus. Wie viel Fläche bekommt Klee jeweils?',
      'Jetzt steckst du die Pflöcke. Such dir zwei neue Abstände aus.',
      'Wir könnten den ganzen Nachmittag umstecken. Geht das auch mit einer einzigen Formel?',
      'Klee hat sich schon einen Platz ausgesucht. Wo setzen wir die Pflöcke endgültig?',
    ],
    hints: [
      [
        'Taro',
        'Zaun aufteilen',
        'Ich rolle den Zaun an der Hauswand los und höre an der Hauswand wieder auf. Welche Strecke muss ich dabei zweimal zurücklegen?',
        'Wie finde ich bei gleicher Zaunlänge die größte Wiese für Klee?',
      ],
      [
        'Neri',
        'Fläche berechnen',
        'Auf meiner Karte ist die Fläche Tiefe mal Länge. Was bleibt von der Zaunrolle für die lange Seite übrig? Schreib die Fläche mit nur einer Unbekannten.',
        'Wie hängt die Fläche davon ab, wo wir die Pflöcke setzen?',
      ],
    ],
    share:
      'Wir stecken $@3.0@\\,\\mathrm{m}$ Tiefe und $@3.1@\\,\\mathrm{m}$ entlang der Wand ab. So hat Klee $@3.2@\\,\\mathrm{m}^2$ zum Hoppeln.',
    finish: 'Schau, er dreht schon die erste Runde! Den letzten Pflock bewache ich diesmal selbst.',
    lead: 'Sela hat schon wieder einen Pflock weniger. Klee sitzt direkt daneben.',
  },
  {
    id: 'Q15-A',
    name: 'Ein vertauschter Scheitelpunkt',
    r: 6,
    npc: 'Elin',
    side: false,
    deps: ['Q14-A', 'Q14-B', 'Q14-C', 'Q14-D', 'Q14-E'],
    loot: 'Scheitelbild',
    say: 'Orven hat den hellsten Stern auf dieser Karte markiert. Wenn ich die Kurve darüberlege, sitzt der Stern auf der falschen Seite.',
    ask: 'Vielleicht hältst du die Karte verkehrt herum?',
    reply:
      'Das wäre mir fast lieber. Hier sind sein Term und seine Markierung. Prüf bitte, wo der Scheitel liegt und was an Orvens Stelle passiert.',
    action: 'Stern prüfen',
    cues: ['Setz Orvens Markierung einmal auf die Probe, bevor ich sie wegradiere.'],
    hints: [
      [
        'Neri',
        'Scheitel finden',
        'Ich suche auf der Karte die Stelle, an der der quadratische Teil am kleinsten ist. Was muss dazu in der Klammer stehen?',
        'Wie kann ich Orvens eingezeichneten Scheitel überprüfen?',
      ],
      [
        'Vela',
        'Orvens Angabe prüfen',
        'Schalte den Projektor gedanklich auf Orvens Markierung. Welche Höhe bekommst du, wenn du seinen vorgeschlagenen $x$-Wert einsetzt?',
        'Wie kann ich Orvens Markierung direkt testen?',
      ],
    ],
    share: 'Bei $x=3$ komme ich auf $@0.2@$. Der Scheitel selbst liegt bei $S(@0.0@|@0.1@)$.',
    finish:
      'Jetzt passt die Karte zum Himmel. Ich gebe Orven den Radiergummi. Er sagt immer, das sei sein wichtigstes Forschungsgerät.',
    lead: 'Elin hält Orvens Sternkarte gegen den Himmel. Ein Stern fällt aus der Reihe.',
  },
  {
    id: 'Q15-B',
    name: 'Orvens sieben Notizzettel',
    r: 6,
    npc: 'Venn',
    side: false,
    deps: ['Q15-A'],
    loot: 'Notizbuch',
    say: 'Orven möchte seine alten Notizzettel ausstellen. Auf einem steht am Rand „Gilt immer!“. Daneben hat er ein winziges Fragezeichen gemalt.',
    ask: 'Und was machen wir mit dem Fragezeichen?',
    reply:
      'Wir nehmen es ernst. Prüfst du jeden Satz und erklärst mir, warum er stimmt oder wann er falsch ist? Eine falsche Vermutung darf bleiben, wenn wir sie erklären können.',
    action: 'Zettel prüfen',
    cues: [
      'Der erste Zettel hing am Spiegel. Ist die Aussage in jedem Fall richtig?',
      'Diesen Satz hat Orven neben ein Bild vom Bodenlicht geschrieben.',
      'Was bedeutet das Vorzeichen auf diesem Zettel?',
      'Dieser Zettel lag zwischen zwei fast gleichen Zeichnungen.',
      'Der nächste Zettel lag neben einer Skizze der Normalparabel.',
      'Das erinnert mich an Elins Setzkasten. Was steckt im letzten Fach?',
      'Ein Satz ist noch übrig. Dann können wir die Beschriftungen aufhängen.',
    ],
    hints: [
      [
        'Elin',
        'Gegenbeispiele',
        'Wenn jemand „immer“ sagt, blättere ich im Formenbuch nach einer Ausnahme. Findest du auch nur eine einzige, die wirklich dagegen spricht?',
        'Wie kann ich entscheiden, ob Orvens Behauptungen immer stimmen?',
      ],
      [
        'Suri',
        'Kurven vergleichen',
        'Stell dir zwei Kurven im Spiegel vor. Was genau behauptet der Zettel über sie? Ändere nur ein Merkmal und schau, ob die Behauptung standhält.',
        'Wie könnte ich Orvens Satz an zwei Zeichnungen prüfen?',
      ],
    ],
    share:
      'Ich habe zu jedem Zettel eine Begründung gelegt. Bei den falschen sieht man jetzt, woran die Behauptung scheitert.',
    finish:
      'Das kleine Fragezeichen bleibt an der Wand. Es ist mein Lieblingsstück in der ganzen Ausstellung.',
    lead: 'Venn hat Orvens Zettel auf dem Tisch ausgebreitet. Auf einem steht ein kleines Fragezeichen.',
  },
  {
    id: 'Q15-C',
    name: 'Das freie Kurvenatelier',
    r: 6,
    npc: 'Elin',
    side: false,
    deps: ['Q15-A'],
    loot: 'Persönlich erzeugte Kurvenkarte',
    say: 'Die schönsten Rahmen im Observatorium sind noch leer. Ich möchte zeigen, wie unterschiedlich zwei Ideen aussehen können, die auf denselben Wunsch antworten.',
    ask: 'Was wünschen sich die Leute denn?',
    reply:
      'Hier sind vier Briefe. Für jeden brauchen wir drei verschiedene Kurven. Du entscheidest, wie sie aussehen, solange jeder Wunsch erfüllt ist.',
    action: 'Bilder entwerfen',
    cues: [
      'Im ersten Brief ist ein Scheitel eingezeichnet. Dort sollen sich alle Bilder treffen.',
      'Vela möchte für die zweite Reihe Bilder ohne einen einzigen Bodenpunkt.',
      'Mara wünscht sich, dass alle Bögen ihrer Reihe gleich hoch aufragen.',
      'Im letzten Brief steckt ein Stern. Jede Linie soll genau durch ihn hindurchlaufen.',
    ],
    hints: [
      [
        'Neri',
        'Freie Parameter',
        'Ich unterstreiche im Brief, was feststeht. Welchen Teil von $a(x-d)^2+e$ kannst du noch verändern, ohne den Wunsch zu verletzen?',
        'Wie baue ich verschiedene Kurven, die alle denselben Wunsch erfüllen?',
      ],
      [
        'Taro',
        'Entwürfe prüfen',
        'Ich lege die Entwürfe übereinander. Prüfe erst jeden einzeln. Dann vergleiche die Parameter. Hast du wirklich verschiedene Kurven gezeichnet?',
        'Woran erkenne ich, dass meine Bilder wirklich verschieden sind?',
      ],
    ],
    share:
      'Alle Rahmen sind gefüllt. In der letzten Reihe treffen sich die Kurven im selben Punkt, obwohl jede anders verläuft.',
    finish:
      'Die Rahmen hängen! Ich habe unter jedem Bild Platz für deinen Namen gelassen. Welches würdest du mit nach Hause nehmen?',
    lead: 'Im Atelier legt Elin vier Wunschbriefe neben die leeren Rahmen.',
  },
  {
    id: 'Q15-D',
    name: 'Das fehlende Wissen',
    r: 6,
    npc: 'Venn',
    side: false,
    deps: ['Q15-A'],
    loot: 'Ausstellungsrahmen',
    say: 'Hinter den Bilderrahmen steckten vergilbte Notizen. Orven meint, daraus könnten wir alle verschwundenen Bilder wiederherstellen.',
    ask: 'Und wenn zu einem Zettel mehrere Bilder passen?',
    reply:
      'Dann hängen wir sie nebeneinander. Prüfe auch, ob manche Angaben einander widersprechen. Für den letzten Rahmen brauche ich zwei echte Entwürfe.',
    action: 'Spuren prüfen',
    cues: [
      'Am ersten Rahmen steht nur eine einzige Angabe. Was lässt sich damit rekonstruieren?',
      'Für den nächsten Rahmen kennen wir noch den Vorfaktor.',
      'Hier ist ein zusätzlicher Punkt markiert. Hilft uns seine Lage?',
      'Auf dem vierten Blatt sind nur noch zwei Punkte zu erkennen.',
      'Hier zeigt ein Pfeil, wie herum der Bogen steht.',
      'Auf diesem Blatt sind drei Markierungen erhalten geblieben.',
      'Der letzte Zettel wirkt merkwürdig. Lassen sich die Angaben überhaupt vereinbaren?',
      'Für die Folien brauchen wir jetzt zwei echte Beispiele durch dieselben Markierungen.',
    ],
    hints: [
      [
        'Elin',
        'Angaben sortieren',
        'In meinem Buch hat jede Parabel drei Parameter. Welche sind durch die Angaben schon festgelegt? Bleibt einer frei oder schließen sich zwei Bedingungen aus?',
        'Wie erkenne ich, ob Orvens Angaben genau ein Bild festlegen?',
      ],
      [
        'Taro',
        'Zwei Entwürfe bauen',
        'Wenn zwei Bilder möglich sein sollen, versuch sie wirklich zu bauen. Lass einen Punkt fest und ändere die Krümmung. Erreichst du auch den zweiten Punkt?',
        'Wie mache ich sichtbar, dass die Angaben mehrere Bilder zulassen?',
      ],
    ],
    share:
      'Zu manchen Zetteln passt nur ein Bild, zu anderen gar keins. Für den letzten Rahmen habe ich zwei verschiedene Kurven durch dieselben Punkte.',
    finish:
      'Ich hänge die beiden auf durchsichtige Folien. Jetzt kann jeder selbst sehen, wo sie sich treffen und wo sie auseinanderlaufen.',
    lead: 'Venn sucht die Zeichnungen zu den letzten Rahmen. Es sind nur noch Notizen da.',
  },
  {
    id: 'SQ01',
    name: 'Ildas symmetrisches Blütenbuch',
    r: 1,
    npc: 'Ilda',
    side: true,
    deps: ['Q01'],
    loot: 'Blütenblatt',
    say: 'Psst, mach das Buch ganz langsam auf. Eine Seite der gepressten Blüte ist beim Trocknen zerbröselt.',
    ask: 'Kannst du die erhaltene Hälfte durchpausen?',
    reply:
      'Die Hälfte schon. Aber von der Spitze ist nur dieser eine Punkt übrig. Hilfst du mir, den ganzen Bogen ins Blütenbuch zu zeichnen?',
    action: 'Blüte ergänzen',
    cues: [
      'Der kleine Punkt auf dem Papier gehört noch zur alten Blüte.',
      'Ich halte das Seidenpapier fest. Zeichne den ganzen Bogen ein.',
    ],
    hints: [
      [
        'Fenn',
        'Blatt falten',
        'Ich würde das Blatt an der Mitte falten. Welche Stelle liegt genau gegenüber von $x=2$? Was passiert beim Quadrieren?',
        'Wie ergänze ich die fehlende Hälfte von Ildas Blüte?',
      ],
      [
        'Lio',
        'Punkt einsetzen',
        'Neben der Blüte steht ein Messpunkt. Seine erste Zahl gehört an die Stelle von $x$, die zweite ist die Höhe. Was bleibt dann noch unbekannt?',
        'Lio, wie benutze ich den Punkt, den Ilda noch erkennen kann?',
      ],
    ],
    share: 'Mit $a=@0.0@$ läuft die Linie durch den erhaltenen Punkt. Die andere Seite passt genau dazu.',
    finish:
      'Ich lege ein Stück Seidenpapier darüber. So kann man die echte Blüte und deine Linien gleichzeitig sehen.',
  },
  {
    id: 'SQ02',
    name: 'Pikos Töpferei',
    r: 1,
    npc: 'Piko',
    side: true,
    deps: ['Q02'],
    loot: 'Tonschale',
    say: 'Komm lieber einen Schritt zurück. Meine Drehscheibe spritzt! Ich brauche Deckel für die beiden Schalen, aber der Ton ist noch ganz weich.',
    ask: 'Wie messen wir sie, ohne eine Delle hineinzudrücken?',
    reply:
      'Auf dem Papier. Ich kenne die beiden Querschnitte und weiß, auf welcher Höhe der Rand sitzt. Wie breit muss jeder Deckel werden?',
    action: 'Ränder messen',
    cues: ['Die Deckel liegen beide auf derselben Höhe auf. Ich brauche jeweils die ganze Öffnung.'],
    hints: [
      [
        'Neri',
        'Randhöhe',
        'Auf meinem Plan ziehe ich eine waagerechte Linie in Randhöhe. Wo trifft sie jede Schale auf der linken und auf der rechten Seite?',
        'Wie messe ich Pikos Schalen, ohne den Ton zu berühren?',
      ],
      [
        'Fenn',
        'Öffnung messen',
        'Ich messe vom linken Ende meiner Leiste bis zum rechten. Wenn die linke Markierung negativ ist, was bedeutet das für die Differenz?',
        'Ich habe die beiden Ränder gefunden. Wie messe ich jetzt die Breite?',
      ],
    ],
    share:
      'Die erste Öffnung ist $@0.2@$ Einheiten breit und die zweite $@0.5@$. Ich habe beide Ränder markiert.',
    finish:
      'Die Deckel liegen schon zum Trocknen aus. Du hast heute zwei Schalen vor meinen Fingerabdrücken gerettet.',
  },
  {
    id: 'SQ03',
    name: 'Ildas Farnbogen',
    r: 1,
    npc: 'Ilda',
    side: true,
    deps: ['Q02'],
    loot: 'Farnschablone',
    say: 'Mein Farn soll als Bogen um die Buchseite wachsen. Hier sitzt aber schon ein Käfer aus Goldpapier, und da oben ist die Klammer.',
    ask: 'Wo darf die Linie denn entlanglaufen?',
    reply:
      'Am Käfer muss sie unter der Marke bleiben oder sie berühren. An der Klammer soll sie die obere Marke erreichen oder übertreffen. Zeichnest du mir zwei Möglichkeiten?',
    action: 'Farnbogen planen',
    cues: [
      'Die erste Marke sitzt beim Käfer, die zweite an der Klammer.',
      'Such dir innerhalb der Grenzen zwei Formen für die Buchseiten aus.',
    ],
    hints: [
      [
        'Lio',
        'Grenzen berechnen',
        'In meinem Feldbuch mache ich für jede Marke eine eigene Zeile. Setze zuerst $x=2$ und danach $x=4$ in die Regel ein. Welche Grenze ergibt sich jeweils für $a$?',
        'Welche Formen passen zwischen Käfer und Klammer?',
      ],
      [
        'Neri',
        'Bereiche vergleichen',
        'Leg beide erlaubten Bereiche aufeinander. Wo haben sie ein gemeinsames Stück? Achte darauf, ob der Farn die Marken berühren darf.',
        'Wie halte ich beide Bedingungen für den Farn gleichzeitig ein?',
      ],
    ],
    share: 'Beide Bögen passen. Ich habe die Faktoren $@1.0@$ und $@1.3@$ gewählt.',
    finish:
      'Ich behalte beide! Der eine Farn kommt auf die Vorderseite. Der andere lugt hinten aus dem Buch heraus.',
  },
  {
    id: 'SQ04',
    name: 'Lumis wandernde Laternen',
    r: 2,
    npc: 'Lumi',
    side: true,
    deps: ['Q04'],
    loot: 'Papierlaterne',
    say: 'Ups. Meine Laternen hängen genau vor Maras Uhr. Jetzt weiß nur noch die Taube auf dem Dach, wie spät es ist.',
    ask: 'Können wir die ganze Kette verschieben?',
    reply:
      'Ja, links unter dem Fenster ist Platz. Der Bogen soll dabei seine Form behalten. Wo muss ich den neuen Haken einzeichnen?',
    action: 'Laternen versetzen',
    cues: ['Ich halte die Kette gespannt. Markiere für mich, wo sie jetzt hängen soll.'],
    hints: [
      [
        'Mara',
        'Scheitel verschieben',
        'Ich suche auf dem alten Plan zuerst den Scheitel. Gehe von dort die bestellten Schritte nach links und nach unten.',
        'Welche Einstellung muss ich an Lumis Laternenkette ändern?',
      ],
      [
        'Suri',
        'Form erhalten',
        'Beim Verschieben bleibt der Spiegel gleich gebogen. Welcher Parameter steht für die Form? Wie schreibst du die neue Lage in die Klammer?',
        'Wie verhindere ich, dass sich der Bogen beim Verschieben verzieht?',
      ],
    ],
    share: 'Die Form bleibt. Der Scheitel wandert zu $S(@0.1@|@0.2@)$.',
    finish:
      'Jetzt sehe ich den Minutenzeiger wieder. Und die Taube sieht aus, als hätte sie einen kleinen Heiligenschein.',
  },
  {
    id: 'SQ05',
    name: 'Nox und die zwei Schatten',
    r: 2,
    npc: 'Nox',
    side: true,
    deps: ['Q05', 'Q06'],
    loot: 'Schattenbild',
    say: 'Ich probe gerade das Schattenspiel. Mein Fuchs soll erst von der anderen Seite kommen und sich später im Wasser sehen.',
    ask: 'Hast du dafür zwei verschiedene Figuren?',
    reply:
      'Nur diese eine Schablone. Ich brauche zwei Spiegelbilder vom selben Original. Zeichnest du mir die beiden Bewegungsbahnen?',
    action: 'Schatten werfen',
    cues: [
      'Zuerst soll der Fuchs von der anderen Bühnenseite auftauchen.',
      'Für die Wasserszene nehme ich wieder die allererste Schablone.',
    ],
    hints: [
      [
        'Suri',
        'Spiegel an der Wand',
        'Stell meinen Spiegel senkrecht auf. Ein Punkt behält seine Höhe. Wie verändert sich dann die waagerechte Koordinate seines Spiegelbilds?',
        'Wie unterscheide ich die beiden Spiegelbilder für Nox?',
      ],
      [
        'Neri',
        'Spiegel im Wasser',
        'Für das Wasser lege ich die Spiegelkante auf die $x$-Achse. Welche Teile des ganzen Funktionswerts ändern dabei ihr Vorzeichen?',
        'Wie zeichne ich das Spiegelbild im Wasser?',
      ],
    ],
    share:
      'Beim ersten Bild wechselt die Seite. Beim zweiten kehren sich die Höhen um. Beide gehen vom Original aus.',
    finish:
      'Jetzt läuft der Fuchs am Ufer entlang und sein Schatten läuft mit. Dafür reicht wirklich eine einzige Figur!',
  },
  {
    id: 'SQ06',
    name: 'Lumis Lichtfamilie',
    r: 2,
    npc: 'Lumi',
    side: true,
    deps: ['Q09', 'Q06'],
    loot: 'Lichtfamilie',
    say: 'Meine Papierlaternen hängen an einem gemeinsamen Ring. Eine soll durch das kleine Fenster leuchten. Die anderen dürfen darüber und darunter tanzen.',
    ask: 'Wo genau sitzt das Fenster?',
    reply:
      'Ich habe die Stelle auf der Skizze mit P markiert. Such erst die Linie durchs Fenster und dann zwei weitere Bögen, die sich am Ring treffen.',
    action: 'Lichter auffächern',
    cues: [
      'Die Mitte des Fensters ist mit P markiert. Den anderen Rand prüfen wir bei $x=0$.',
      'Das Fenster leuchtet. Jetzt fehlen die beiden freien Linien am Ring.',
    ],
    hints: [
      [
        'Taro',
        'Fenster treffen',
        'Ich würde die Fensterkoordinaten in die Formel einsetzen. Welchen Faktor muss die Kurve haben, damit sie an genau dieser Stelle ankommt?',
        'Welche Einstellung lenkt Lumis Licht durchs Fenster?',
      ],
      [
        'Mara',
        'Öffnung ändern',
        'Stell dir den Ring als Scheitel vor. Welche beiden Parameter bleiben fest? Wie lenkst du mit dem übrigen Faktor das Licht nach oben oder unten?',
        'Wie bleiben die Lichter am Ring, wenn sie in verschiedene Richtungen gehen?',
      ],
    ],
    share:
      'Der erste Bogen trifft das Fenster. Für die beiden anderen habe ich $a=@1.0@$ und $a=@1.3@$ gewählt.',
    finish: 'Guck mal, an der Wand sieht es aus, als würde der Ring Flügel bekommen!',
  },
  {
    id: 'SQ07',
    name: 'Ennas Irrlicht',
    r: 3,
    npc: 'Enna',
    side: true,
    deps: ['Q07'],
    loot: 'Kristallkompass',
    say: 'Das kleine Irrlicht war wieder da! Ich habe vier Kristalle blinken sehen, aber im Fernglas spiegelt sich manchmal das Fenster.',
    ask: 'Woran erkennst du eine echte Spur?',
    reply:
      'Ich kenne die Flugbahn. Für jede Markierung können wir prüfen, ob das Licht dort vorbeigekommen sein könnte.',
    action: 'Spuren prüfen',
    cues: [
      'A war das erste Licht, das ich im Fernglas gesehen habe.',
      'Das zweite habe ich links vom ersten entdeckt. Passt B auch zur Spur?',
      'Bei C habe ich die Linse noch einmal scharf gestellt.',
      'Ganz am Rand war noch ein Leuchten. Prüf bitte auch D.',
    ],
    hints: [
      [
        'Runa',
        'Flugbahn berechnen',
        'Mein Messgerät zeigt für jede waagerechte Stelle eine Höhe. Was sagt der Term an der Stelle des Kristalls?',
        'Wie prüfe ich die Spuren, die Enna beobachtet hat?',
      ],
      [
        'Ivo',
        'Spur kontrollieren',
        'Ich schreibe die berechnete Höhe direkt neben die zweite Zahl des Punkts. Nur wenn beide gleich sind, liegt die Marke auf der Bahn.',
        'Wann kann ich eine Markierung von Ennas Liste streichen?',
      ],
    ],
    share:
      'A und C passen zur Flugbahn. Bei B und D stimmen die gemeldeten Höhen nicht mit der Kurve überein.',
    finish:
      'Dann nehme ich morgen nur die beiden passenden Stellen ins Visier. Und ich mache das Fenster auf!',
  },
  {
    id: 'SQ08',
    name: 'Kobis widersprüchliche Baupläne',
    r: 3,
    npc: 'Kobi',
    side: true,
    deps: ['Q08'],
    loot: 'Prüfbuch',
    say: 'Ich habe zwei Messzettel für denselben Wagen. Wenn ich nach dem einen baue, passt das Rad beim anderen nicht unter die Schiene.',
    ask: 'Von wem stammen die Zettel?',
    reply:
      'Das ist ja das Problem. Beide tragen meinen Stempel. Prüfst du jeden für sich und sagst mir, ob ich schon bauen kann?',
    action: 'Pläne vergleichen',
    cues: [
      'Lass uns die beiden Zettel getrennt lesen und die Einstellungen danach tauschen.',
      'Ich habe den Leim schon in der Hand. Was rätst du mir?',
    ],
    hints: [
      [
        'Taro',
        'Zettel einzeln lesen',
        'Ich würde erst einen Zettel abdecken. Setz den anderen Punkt in die Formel ein. Dann tausch die Zettel und rechne noch einmal von vorn.',
        'Wie finde ich heraus, ob Kobis beide Messungen zusammenpassen?',
      ],
      [
        'Ivo',
        'Messungen gegenprüfen',
        'Prüf jede Einstellung am jeweils anderen Punkt. Falls etwas nicht passt, was weißt du dann wirklich über die beiden Messungen?',
        'Wie prüfe ich, ob wir mit einem der beiden Pläne weiterbauen können?',
      ],
    ],
    share:
      'Ich bekomme einmal $a=@0.0@$ und einmal $a=@0.1@$. Die Pläne passen nicht zusammen. Wir sollten noch einmal messen.',
    finish:
      'Ich lasse die Leimflasche zu und hole den Zollstock. Diesmal schreibe ich die Uhrzeit gleich dazu.',
  },
  {
    id: 'SQ09',
    name: 'Ennas Messfenster',
    r: 3,
    npc: 'Enna',
    side: true,
    deps: ['Q09'],
    loot: 'Kristallfenster',
    say: 'Die Anzeige im Fernglas zittert. Ich kann die Höhe nur zwischen diesen beiden Strichen ablesen.',
    ask: 'Können wir trotzdem etwas über die Kurve sagen?',
    reply:
      'Der Scheitel steht fest. Such die beiden äußersten Kurven, die noch zur Messung passen. Eine dazwischen würde ich auch gern sehen.',
    action: 'Messbereich finden',
    cues: ['Die festen Striche im Messfenster zeigen die Grenzen. Dazwischen zittert der Zeiger.'],
    hints: [
      [
        'Neri',
        'Messfenster eintragen',
        'Auf der Karte zeichne ich an der Messstelle einen kurzen senkrechten Strich. Seine Enden sind die kleinste und die größte mögliche Höhe.',
        'Wie rechne ich mit einer Höhe, die Enna nur ungefähr kennt?',
      ],
      [
        'Taro',
        'Grenzfälle testen',
        'Ich würde beide Grenzhöhen einzeln einsetzen. Probiere dann einen Faktor zwischen deinen Ergebnissen. Wo landet seine Höhe?',
        'Wie komme ich von den beiden Grenzen zu einem Beispiel dazwischen?',
      ],
    ],
    share:
      'Die Faktoren reichen von $@0.0@$ bis $@0.1@$. Auch mein Beispiel mit $a=@0.2@$ liegt dazwischen.',
    finish:
      'Dann male ich den ganzen Bereich auf die Scheibe. So kann jeder sehen, wie genau mein Fernglas wirklich ist.',
  },
  {
    id: 'SQ10',
    name: 'Tildas Tintenklecks',
    r: 4,
    npc: 'Tilda',
    side: true,
    deps: ['Q10'],
    loot: 'Rechenbuch',
    say: 'Halt den roten Faden fest, bitte. Ich wollte gerade das Buch zunähen, da ist mir dieser Tintenklecks aufgefallen.',
    ask: 'Hat er etwas Wichtiges verdeckt?',
    reply:
      'Links kann ich alles lesen. Rechts sieht die Zeile verdächtig kurz aus. Kannst du sie wiederherstellen und mir zeigen, woran man den Fehler erkennt?',
    action: 'Zeile retten',
    cues: [
      'Schreib die Zeile so auf, wie sie vor dem Klecks ausgesehen haben muss.',
      'Ich will die alte Lesart einmal nachprüfen, bevor ich die Seite neu schreibe.',
    ],
    hints: [
      [
        'Ada',
        'Fehlender Term',
        'Wenn ich das Quadrat als Fläche lege, brauche ich auch die beiden schmalen Rechtecke. Welcher Term entsteht aus ihnen?',
        'Wie kann ich Tilda zeigen, was unter der Tinte fehlt?',
      ],
      [
        'Samir',
        'Zeile prüfen',
        'Ich würde die alte Zeile an einer Stelle prüfen, an der $x$ nicht null ist. Was bedeutet es für das Gleichheitszeichen, wenn zwei verschiedene Zahlen herauskommen?',
        'Wie kann ich zeigen, dass die alte Zeile wirklich falsch ist?',
      ],
    ],
    share:
      'Bei $x=1$ ergibt die linke Seite $@1.0@$, die alte rechte Seite $@1.1@$. Der Klecks hat den Term mit $x$ verdeckt.',
    finish:
      'Jetzt passt die Zeile bis auf den letzten Buchstaben. Und den Fleck auf dem Einband erkläre ich einfach zur Verzierung.',
  },
  {
    id: 'SQ11',
    name: 'Fios Mosaikscheitel',
    r: 4,
    npc: 'Fio',
    side: true,
    deps: ['Q11'],
    loot: 'Glasmosaik',
    say: 'Hier, der letzte goldene Stein. Er gehört ganz nach oben ins Mosaik. Ich traue mich noch nicht, ihn festzukleben.',
    ask: 'Siehst du von der Leiter aus die Spitze?',
    reply:
      'Von da oben sieht alles gleich hoch aus. Auf der Rückseite steht noch die Formel. Kannst du damit die höchste Stelle finden und mir erklären, warum sie die höchste ist?',
    action: 'Goldstein setzen',
    cues: [
      'Der höchste Stein soll die Sonne einfangen. Wo setze ich ihn hin?',
      'Von der Leiter aus kann ich das schlecht sehen. Warum ist kein anderer Punkt höher?',
    ],
    hints: [
      [
        'Elin',
        'Scheitel freilegen',
        'Ich würde zuerst den Faktor vor $x^2$ aus den beiden Gliedern mit $x$ ausklammern. Welches Quadrat kannst du danach ergänzen?',
        'Wie bestimme ich den Platz für Fios goldenen Stein?',
      ],
      [
        'Ada',
        'Größte Höhe begründen',
        'Ein Quadrat kann nicht negativ werden. Was macht der Faktor davor mit seinem Wert? Wann ist der ganze Ausdruck am größten?',
        'Woran erkenne ich, dass der Goldstein wirklich ganz oben liegt?',
      ],
    ],
    share: 'Der Stein gehört nach $S(@0.1@|@0.2@)$. Von dort geht es auf beiden Seiten nach unten.',
    finish:
      'Wenn die Sonne durchs Fenster fällt, landet sein Glanz genau auf der Buchseite. Jetzt darf der Kleber trocknen.',
  },
  {
    id: 'SQ12',
    name: 'Tildas drei Schnittpunkt-Seiten',
    r: 4,
    npc: 'Tilda',
    side: true,
    deps: ['Q13'],
    loot: 'Kurvenfächer',
    say: 'Ich binde ein kleines Daumenkino. Beim Blättern soll ein Bogen langsam vom Boden abheben. Jetzt liegen die Seiten durcheinander.',
    ask: 'Gibt es ein Bild, auf dem er den Boden gerade noch berührt?',
    reply:
      'Das müssen wir finden! Prüf die Bodenpunkte der drei Bilder und sag mir, wie weit ich den ersten Bogen bis zur Berührung anheben muss.',
    action: 'Seiten ordnen',
    cues: [
      'Ich halte das erste Blatt an die Bodenlinie.',
      'Jetzt schiebe ich das zweite Blatt darüber.',
      'Hier ist noch ein drittes. Wie viele Bodenpunkte hat es?',
      'Wie weit muss ich das erste Bild anheben, bis der Bogen den Boden gerade berührt?',
    ],
    hints: [
      [
        'Vela',
        'Bodenpunkte zählen',
        'Ich stelle das Prisma auf Bodenhöhe ein. Welche Stellen der Kurve haben den Funktionswert null? Zähle eine Berührung nur einmal.',
        'Wie finde ich das Bild, auf dem Tildas Bogen den Boden gerade berührt?',
      ],
      [
        'Elin',
        'Bogen anheben',
        'Wenn ich die ganze Seite nach oben schiebe, wandert der Scheitel mit. Auf welcher Höhe muss er liegen, damit der Bogen den Boden gerade berührt?',
        'Wie verschiebe ich den Bogen bis zur ersten Berührung?',
      ],
    ],
    share:
      'Im mittleren Bild berührt der Bogen den Boden. Vom ersten Bild aus geht es dafür $@3.0@$ Einheiten aufwärts.',
    finish:
      'Probier es mal mit dem Daumen. Erst steht er da, dann hüpft er. Ich binde das Buch gleich so zusammen.',
  },
  {
    id: 'SQ13',
    name: 'Bentes Gartenecke',
    r: 5,
    npc: 'Bente',
    side: true,
    deps: ['Q14-E'],
    loot: 'Gemüsebeet',
    say: 'Sela hat mir eine Rolle Zaun besorgt. Ich wollte ihren Plan fürs Gehege nehmen, aber mein Beet steht mitten auf der Wiese.',
    ask: 'Da fehlt dir die Hauswand, oder?',
    reply:
      'Genau. Hier muss der Zaun einmal ganz herum. Mit welchen Seitenlängen bleibt mir am meisten Platz für die Möhren?',
    action: 'Beet abstecken',
    cues: [
      'Ich möchte verschiedene Beetbreiten ausprobieren. Eine Formel würde mir einiges an Arbeit ersparen.',
      'Welches Rechteck stecken wir mit den vier Pflöcken ab?',
    ],
    hints: [
      [
        'Sela',
        'Zaunlänge aufteilen',
        'Bei mir übernimmt die Hauswand eine Seite. Geh einmal um Bentes Beet und zähle, wie oft du jede Seitenlänge brauchst.',
        'Was ändert sich an Bentes Zaun, wenn keine Wand mithilft?',
      ],
      [
        'Taro',
        'Größtes Beet',
        'Drücke die zweite Seitenlänge durch die erste aus. Wenn du beide multiplizierst, bekommst du die Fläche. Was verrät dir der Scheitel?',
        'Wie prüfe ich, ob noch ein größeres Beet möglich wäre?',
      ],
    ],
    share:
      'Bei $@1.0@\\,\\mathrm{m}$ Länge und $@1.1@\\,\\mathrm{m}$ Breite bleiben $@1.2@\\,\\mathrm{m}^2$ Beetfläche. Mehr gibt die Rolle nicht her.',
    finish:
      'Ich ziehe gleich die ersten Saatrillen. Die äußerste Reihe reserviere ich für Klee. Sonst buddelt er mir alle aus.',
  },
  {
    id: 'SQ14',
    name: 'Pavos Miniaturhafen',
    r: 5,
    npc: 'Pavo',
    side: true,
    deps: ['Q14-C', 'Q14-A'],
    loot: 'Holzboot',
    say: 'Im Modell bleibt mein Boot unterm Bogen stecken. Dabei ist das Dach doch niedriger als die Spitze des Bogens!',
    ask: 'Was ist mit den beiden oberen Ecken der Kabine?',
    reply: 'Genau da klemmt es. Miss bitte auf Höhe des Kabinendachs, wie breit die Öffnung wirklich ist.',
    action: 'Boot vermessen',
    cues: ['Im Modell reicht die Kabine bis zur vollen Höhe des Boots. Prüfe beide Ecken auf dieser Höhe.'],
    hints: [
      [
        'Brin',
        'Freie Breite',
        'Leg das Lineal waagerecht auf die Höhe des Dachs. Wo schneidet es die beiden Seiten des Bogens?',
        'Wo muss ich die Durchfahrt für Pavos Boot messen?',
      ],
      [
        'Mava',
        'Ecken vergleichen',
        'Ich prüfe beim Wagen immer die Ecken. Bestimme erst den Abstand zwischen den Schnittpunkten. Reicht er für die ganze Breite des Boots?',
        'Die Spitze ist hoch genug. Wie prüfe ich, ob das ganze Boot durchpasst?',
      ],
    ],
    share:
      'In Dachhöhe sind nur $@0.2@\\,\\mathrm{m}$ frei. Die Kabine ist breiter, selbst wenn ich das Boot genau in der Mitte ausrichte.',
    finish: 'Dann baue ich die Kabine schmaler. Zum Glück habe ich das Dach noch nicht festgeklebt.',
  },
  {
    id: 'SQ15',
    name: 'Bentes zwei Wasserbögen',
    r: 5,
    npc: 'Bente',
    side: true,
    deps: ['Q14-D', 'Q13'],
    loot: 'Gartenbrunnen',
    say: 'Beide Düsen treffen genau denselben Eimer. Trotzdem ist die Wäsche an der Leine nass geworden, als ich die Düse gewechselt habe.',
    ask: 'Fliegt das Wasser unterwegs unterschiedlich hoch?',
    reply:
      'Das vermute ich. Vergleich die beiden Bögen, besonders an der Wäscheleine. Dann weiß ich, welche Düse ich beim Wäscheaufhängen nehmen kann.',
    action: 'Strahlen vergleichen',
    cues: ['Die Wäscheleine liegt im Plan bei $x=6$. Dort interessieren mich beide Höhen.'],
    hints: [
      [
        'Yara',
        'Höhen berechnen',
        'Bei meinem Brunnen messe ich am höchsten Punkt und an der Leine getrennt. Wo kannst du die eine Höhe ablesen und wo musst du einsetzen?',
        'Wie vergleiche ich die beiden Strahlen über Bentes Beet?',
      ],
      [
        'Neri',
        'Strahlen vergleichen',
        'Ich zeichne beide Wege auf dieselbe Karte. Stimmen Anfang und Ende überein? Wie hängen die Werte dazwischen zusammen?',
        'Wieso kann das Wasser denselben Eimer treffen und trotzdem die Leine erwischen?',
      ],
    ],
    share:
      'An der Leine bei $x=6$ liegen die Höhen bei $@0.4@$ und $@0.5@$. Der zweite Strahl ist unterwegs doppelt so hoch.',
    finish:
      'Dann nehme ich zum Gießen die erste Düse. Die zweite hebe ich fürs Brunnenfest auf. Da darf es ruhig spritzen.',
  },
  {
    id: 'SQ16',
    name: 'Miras Gegenbeispiel-Sammlung',
    r: 6,
    npc: 'Mira',
    side: true,
    deps: ['Q15-B'],
    loot: 'Sternkarte',
    say: 'Ich habe eine Wette mit Orven laufen. Ich behaupte, zwei Parabeln mit denselben beiden Nullstellen müssen genau gleich aussehen.',
    ask: 'Und du willst, dass ich dir das Gegenteil zeige?',
    reply:
      'Unbedingt! Wenn ich verliere, muss ich für Orven die Sterne zählen. Durch sein großes Fernrohr! Bau mir zwei verschiedene Kurven mit denselben Nullstellen.',
    action: 'Gegenbeispiel bauen',
    cues: [
      'Auf diese beiden Stellen haben wir uns für die Wette geeinigt.',
      'Wie erkläre ich Orven, warum dieses eine Kurvenpaar schon reicht?',
    ],
    hints: [
      [
        'Elin',
        'Nullstellen erhalten',
        'Ich habe mal alle Höhen einer Kurve mit demselben Faktor ungleich null multipliziert. Was passiert dabei an den Stellen, an denen die Höhe null war?',
        'Wie finde ich zwei unterschiedliche Parabeln mit denselben Nullstellen?',
      ],
      [
        'Taro',
        'Unterschied zeigen',
        'Ich halte das Lineal in die Mitte zwischen die Nullstellen. Wenn die Höhen dort verschieden sind, können die beiden Kurven dann dieselbe sein?',
        'Wo sieht Orven am besten, dass ich zwei verschiedene Kurven gebaut habe?',
      ],
    ],
    share:
      'In der Mitte liegen die Höhen bei $@0.2@$ und $@0.5@$. Die Nullstellen stimmen trotzdem überein. Das widerlegt deine Behauptung.',
    finish:
      'Verloren! Endlich. Wenn du heute Abend hochkommst, zeige ich dir die Ringe um den hellsten Planeten.',
  },
  {
    id: 'SQ17',
    name: 'Aurels zwei Sterne',
    r: 6,
    npc: 'Aurel',
    side: true,
    deps: ['Q15-D'],
    loot: 'Doppelprojektor',
    say: 'Jedes Mal, wenn ich den Projektor einschalte, zieht er eine andere Linie durch dieselben beiden Sterne.',
    ask: 'Und welche Linie wolltest du eigentlich zeigen?',
    reply:
      'Die vom letzten Fest. Auf der alten Karte sind erst einmal nur die beiden Sterne zu sehen. Finden wir heraus, was uns noch fehlt?',
    action: 'Sterne verbinden',
    cues: [
      'Ich habe beide Sterne markiert. Schau, welche Bedingungen sie an die Formel stellen.',
      'Zeig mir zwei mögliche Linien, die der Projektor zeichnen könnte.',
      'Warte, unter dem Rahmen steckt noch ein Zettel! Darauf steht die Höhe in der Mitte.',
    ],
    hints: [
      [
        'Elin',
        'Gleichungen vergleichen',
        'Ich setze beide Sterne in $ax^2+bx+c$ ein und schreibe die Zeilen untereinander. Welche Teile fallen beim Subtrahieren weg?',
        'Welche Information fehlt Aurel, um die alte Linie wiederzufinden?',
      ],
      [
        'Neri',
        'Mitte der Sternkarte',
        'Beide Sterne liegen gleich hoch und gleich weit von der senkrechten Achse entfernt. Wo muss die Mitte liegen? Was verrät dir später die Höhe bei $x=0$?',
        'Was kann ich schon über die Mitte zwischen den beiden Sternen sagen?',
      ],
    ],
    share:
      'Mit dem Wert aus der Mitte ist es eindeutig. Der Projektor braucht $a=@2.0@$, $b=@2.1@$ und $c=@2.2@$.',
    finish: 'Da ist sie! Als Kind habe ich mich immer auf die Zehenspitzen gestellt, um sie zu berühren.',
  },
  {
    id: 'SQ18',
    name: 'Miras Sternenatelier',
    r: 6,
    npc: 'Mira',
    side: true,
    deps: ['Q15-C', 'Q15-D'],
    loot: 'Sternenbild',
    say: 'Hier oben fehlen noch zwei Sternbilder. Für beide habe ich dieselbe Schablone, aber übereinander sieht man nur eins.',
    ask: 'Welche Abstände müssen wir beibehalten?',
    reply:
      'Beide sollen gleich tief hängen. Auch der Abstand zwischen den Bodenpunkten ist fest. Zeig mir zwei verschiedene Plätze und sag mir, was gleich bleibt.',
    action: 'Sterne anordnen',
    cues: [
      'Hier ist das Maß für die Schablone. Such zwei Plätze am Himmel aus.',
      'Welche Maße kann ich direkt auf die Schablone schreiben?',
    ],
    hints: [
      [
        'Neri',
        'Abstand halbieren',
        'Die beiden Bodenpunkte liegen auf verschiedenen Seiten der Achse. Wie groß ist der Abstand eines einzelnen Punkts zur Mitte?',
        'Wie halte ich den Abstand zwischen Miras Bodenpunkten fest?',
      ],
      [
        'Orven',
        'Faktor bestimmen',
        'Am Messring setze ich die Höhe null in $a(x-d)^2-4$ ein. Wie kannst du den Abstand zur Mitte nutzen, ohne ihre Lage schon festzulegen?',
        'Lässt sich die Form der Schablone bestimmen, bevor wir den Platz aussuchen?',
      ],
    ],
    share:
      'Ich habe die Achsen auf $x=@0.1@$ und $x=@0.4@$ gelegt. Die Tiefe und der Abstand der Bodenpunkte bleiben gleich.',
    finish:
      'Jetzt sehe ich beide. Wenn sie sich im Glas spiegeln, sieht es aus wie ein ganzer Schwarm kleiner Monde.',
  },
];

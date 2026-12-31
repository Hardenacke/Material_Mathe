# Prüfprotokoll der HTML-Fassung

## Überarbeitung der Dialoge · 31.12.2026

Die 40 Auftrags-Einleitungen wurden von insgesamt 1999 auf 462 Wörter verkürzt (rund 77 Prozent). Die Zählung umfasst die vormals direkt sichtbaren Sprechtexte `say`, `ask` und `reply` sowie die neuen Kurztexte. Die Aufgaben, Bedingungen, Lösungsfelder und fachlichen Hilfen wurden erhalten. Bei Q01 stehen nun die Bedeutungen von $x$ und $f(x)$ unmittelbar im Arbeitsauftrag.

| Prüffall | Beobachtung |
|---|---|
| Auftrag und Hilfe | 40 Auftragsfenster mit je einer sichtbaren Aussage, 80 Hilfen und 125 Questetappen im Chromium-Test bei 1080 × 810 und 390 × 844. Hintergrund und Etappenhinweise lassen sich öffnen und schließen. |
| Fachlicher Gesamtablauf | 131 Etappen mit 437 Feldern, 22 Hauptaufträge, 18 Nebenquests und sechs Lichtproben automatisiert durchlaufen. Alle 56 dynamischen Ergebnisverweise und alternative Eingaben geprüft. |
| Aufgabenansicht | Die Aufgabe und Eingaben stehen vor ergänzenden Hinweisen. Aufgabenansicht in Hoch- und Querformat visuell geprüft. |
| Unterricht | Einzelaufträge und Regionen abgeschlossen, Lernbilanz und getrennte Spielstände getestet. |
| Freiwillige Aktivitäten | Alle zwölf Theaterstücke in unterschiedlicher Reihenfolge, die sechs regionalen Szenen, Touch im Theater, sämtliche sechs Werkstatträume, Modell- und Zeichenfunktionen sowie der direkte Aufruf von Regionen und Aufgaben erfolgreich geprüft. |
| Spielstand | Daten und Prüfregeln mit der vorherigen HTML-Version verglichen. Ein Otter-Spielstand mit angefangenem Graphen, Tipp und Notiz ließ sich importieren und fortsetzen. |
| Tablet | Chromium und WebKit mit emuliertem iPad-Profil geprüft. Nach einem zunächst abgebrochenen WebKit-Durchlauf bestand die Wiederholung der Tabletprüfungen. Auch Q01 mit Tippwechsel und erhaltenem Eingabewert in WebKit getestet. |

Die gekürzten Dialoge und das aufklappbare Zusatzmaterial wurden im Browser geprüft. Eine Unterrichtserprobung und eine Prüfung auf einem echten Schul-iPad stehen weiterhin aus.

## Protokoll der vorherigen Entwicklungsfassung

Die vollständige Testsuite lief mit Playwright und Chromium 131. Die Tabletprüfungen, die Touchpfade im Theater und die Bedienung der neuen Werkstätten liefen zusätzlich in WebKit mit einem emulierten iPad-Profil. Die letzte vollständige Prüfung stellte die fertige `index.html` allein in einem temporären Verzeichnis unter `/Material_Mathe/spiele/parabelchroniken/index.html` bereit. Das Verzeichnis enthielt keine weiteren Dateien. Die Prüfungen zur Übernahme des früheren Spielstands und zur Gestaltung der Laterne verwendeten auch lokale Datei-URLs.

| Prüfung | Beobachtung |
|---|---|
| Start und Fortsetzung | Figur wählen, Venn aufsuchen, ersten Auftrag annehmen, leere und falsche Werte abweisen, Tipp lesen, Entwurf wieder aufrufen, Seite neu laden und an der erreichten Etappe fortsetzen |
| Bewegung und Touch | Pfeiltaste, Bodensteuerung, Weg zu einer Tippfigur, sieben per Touch gesetzte Kreuze und 208 simulierte Wege zu Bewohnern aus vier Startpositionen |
| Tabletsteuerung | In Chromium und WebKit wurden das Steuerkreuz, ein kurzer Schritt, die Personenliste, das Gespräch mit Venn, der Wechsel zu einem rechts platzierten Joystick, der Modus „Nur tippen“ und das Speichern nach einem Neuladen geprüft. |
| Zwei Finger und Abbruch | Chromium simulierte gleichzeitige Kontakte auf Pfeil und Aktionstaste sowie einen diagonalen Weg mit anschließendem Abbruch. Nach Abbruch, Dialog und Drehung blieb die Figur stehen. |
| Sichtfläche | Bedienelemente in beiden Browsern bei 744 × 1133, 768 × 954, 810 × 1080, 1024 × 660, 1080 × 810, 1194 × 834 und 1366 × 1024 CSS-Pixeln vermessen. Zielfeld, Bewegung und Aktion blieben getrennt. Am unteren Rand der Welt lagen die Füße oberhalb der Steuerung. |
| Aufgaben auf dem Tablet | Vorzeichen und Bruchstrich per Fingertipp eingefügt, Entwurf bei Wechsel auf 1080 × 440 CSS-Pixel erhalten, Wertetabelle geprüft und Graph geöffnet. Die kleinere Fläche simuliert den Platzbedarf der Tastatur. |
| Gespräche | `tests/dialogue.py` prüft bei 1080 × 810 und 390 × 844 die 40 Auftragsgespräche, 80 verschiedenen Hilfefragen, 125 Etappentexte, sechs Lichtproben und das Finale. Porträts aller vier Spieltiere, Rückkehr, gesperrte vorzeitige Ergebnisse, Tagebuch und horizontaler Platzbedarf werden kontrolliert. |
| Zahlen im Dialog | 56 Verweise auf numerische Felder geprüft. Als alternative Eingaben wurden bei Miko $7/2$, bei Enna $1{,}375$ und für Miras Sternbilder die Achsen $x=-7$ und $x=2$ verwendet. Die KaTeX-Ausgabe blieb beim Wiederöffnen des Ergebnisses erhalten. |
| Bisherige iPad-Fassung | Separater WebKit-Vergleich mit dem Vorgänger. Bei allen 40 Aufträgen blieben Eingabefelder, Referenzantworten, Optionen, Freigaben und Figurenzuordnungen gleich. Spielstand mit Otter, begonnener Zeichnung, Fenns Hinweis und eigener Notiz übernommen. Außerdem Q14-E als Einzelauftrag mit zwei eigenen Zaunaufteilungen bis zur Rückmeldung von Sela bearbeitet. |
| Schattentheater | Zwölf Szenen in normaler und umgekehrter Reihenfolge über die Dialoge gespielt. Alle zwölf Geschenke bleiben beim erneuten Versuch gespeichert. Ungültige Eingaben, fehlerhafte importierte Lösungen, fehlende Vorgeschichte, Rücknahme, eigener Ruf und alle vier Bühnenbilder geprüft. |
| Unterricht und Koffer | Direkteinstiege in die sechs Regionen bieten je zwei Bühnenrätsel. Der Einzelauftrag SQ17 erlaubt die Projektion mit der Kopie von Miras Karte. Ein Bühnenrätsel löst weder einen Auftrag noch eine Lichtprobe aus. |
| Berührungen in der Theaterszene | Chromium und WebKit mit Touchsimulation. Dem Spatz zu Fenn folgen, den Holzboden legen, Ansicht drehen, Pikos Ruf nachspielen, beide Beiträge nach Neuladen öffnen und in einem eigenen Unterrichtsstand das Sternbild zeichnen. |
| Hauptreise | 22 Hauptmissionen abgeschlossen, danach sechs Lichter und das Fest ohne erledigte Nebenquests erreicht |
| Vertiefungen | Anschließend alle 18 weiteren Missionen abgegeben. Das Öffnen der drei Begegnungen, des Ateliers und der Kurvengalerie funktionierte. |
| Prüffelder | In jedem Durchlauf 131 Etappen und 437 Antwortfelder einschließlich Auswahlgruppen. Leere Eingaben und ungültige Antworten blockierten den Fortschritt. |
| Hinweise | Für alle 40 Aufträge die Trennung von Auftraggeber und beiden Tippfiguren, ihre Ortszuordnung und alle 80 Hinweistexte geprüft. Abschluss mit null, einem oder zwei besuchten Tippkontakten. |
| Fachfälle | Brüche und Dezimalkomma, keine oder doppelte Nullstelle, identische Entwürfe, verschiedene Brückenursprünge und alternative Zaunkombinationen geprüft. 67 Startwerte pro Lichtprobe getestet. |
| Vorwissen und Transfer | Eine Reise mit freiwilligen Einstiegsproben und eine ohne. Richtige und fehlerhafte Einstiege wurden beim Wiederherstellen korrekt unterschieden. Leere Versuche zählten nicht. |
| Spielstand und Bericht | Datei gesichert, in einem zweiten Browserkontext geladen, Teilfortschritt erhalten, Bericht als Textdatei gelesen. Nachträglich verfälschte erste Antwort führte beim Import zum Verlust der unberechtigten Freigaben. |
| Unterricht | Linkgenerator, Einzelmission Q14-A, Nebenquest SQ06, Regionen 4 bis 6, ungültige Auswahl und Trennung von der Hauptreise geprüft. |
| Darstellung | Kampagne mit 1024 × 768 und 390 × 844 CSS-Pixeln. Kein horizontaler Überlauf der gemessenen Inhaltsbereiche. Hochformat mit 820 × 1180 bei der Unterrichtsauswahl. |
| Dorfalltag | 33 Rollen auf 54 Wegen in acht Kulissen. Pro Kulisse wurden 2 000 Zeitschritte zu je 0,05 Sekunden simuliert. Jede Figur durchläuft alle vier Arbeitsphasen und nutzt alle sechs Laufbilder. |
| Ansprechen | Auf Hin- und Rückweg je einmal angehalten, angesprochen und wieder in den Arbeitsablauf entlassen. 108 erfolgreiche Unterbrechungen. Lios Arbeitsplatz führt auch bei abwesender Figur zur Hilfe für Q01. |
| Begegnungen und Ruhemodus | In allen acht Szenen erschienen die Begegnungsdialoge und die Liste der Bewohner. Unter reduzierter Bewegung blieben Standorte und Animationsphasen fest. Die Prüfung kontrolliert zusätzlich, dass die Arbeitsabläufe keinen Lösungsfortschritt erzeugen. |
| Sechs Werkstätten | Vorwärts und rückwärts durch alle sechs Orte. Falsche Antwort, unpassende Kombination und falsches Werkzeug getestet. Je sechs Entdeckungen, Werkzeuge, Karten und Wohnobjekte korrekt vermerkt. |
| Erkundung und Arbeit | 33 persönliche Kartenantworten vorhanden. Abgleich der gespeicherten Aufgaben, Lichter und Bühnenbeiträge vor und nach den optionalen Abstechern. Keine der optionalen Werkstattaktionen veränderte den Stand der Mathematikaufträge. |
| Feldversuche | Bei allen fünf Modellen den ersten Entwurf und je einen erfolgreichen Versuch geprüft. Perspektive im Wurf und Ursprung an der Brücke gewechselt. Drei Modelle in den Garten gestellt und aus einem gesicherten Spielstand wiederhergestellt. |
| Laterne und Bogen | Fehlerhafter Bogen abgewiesen. Zwei gültige Entwürfe nacheinander übernommen, Blüte als Motiv gewählt und Schlussbild auf eigene Konstruktion geprüft. Separat alle 60 Kombinationen der drei Regler geprüft. Genau die drei vorgesehenen Bögen passten. |
| Zeichnen und Bedienen | In Chromium und WebKit mit Touchsimulation eine Skizze begonnen, Fingereingabe im Stiftmodus unterdrückt, Linie mit Maus gezogen und rückgängig gemacht. Nach dem Wechsel in den Versuch blieb der Wert im Aufgabenfeld. Anschließend die Leiter gebaut und den Spielstand neu geladen. |
| Speicherstand der Vorgängerfassung | Die 40 Aufträge, Texte der Rechenaufgaben, Felder, Lösungsvorgaben, Figuren, Voraussetzungen und Tipps mit der bisherigen HTML-Datei abgeglichen. Otter, erster abgeschlossener Schritt, offener Punktentwurf, Notiz, Tippkontakt und Theaterbeitrag aus deren Datenformat übernommen. |
| Lernweg | Unvollständige Eingabe ignoriert, falschen Erstversuch nach Korrektur behalten. In Chromium eine einseitige A4-Ausgabe erzeugt und Überschrift, erste und letzte Region sowie ausgeblendete Bedienfelder anhand des PDF-Texts geprüft. |
| Zeit, Wetter, Musik | Zeit im Dialog pausiert, danach Tagesphase gewechselt, alle vier Wetterzustände aufgerufen und die Musik per Fingertipp ein- und ausgeschaltet. Lautstärke und Klangqualität auf einem echten Tablet bleiben zu erproben. |
| Neue Unterrichtspfade | Erkundung in den Regionen 4 und 5 und in den Einzelaufträgen Q01 und Q14-E geprüft. Jeweils nur die örtliche Werkstatt, passende Modelle und keine gemeinsame Schlussfeier. |
| Netzwerk | Beim aufgezeichneten Spieldurchlauf über HTTP wurde nur die HTML-Datei angefordert. Keine fehlgeschlagenen Ressourcen oder unbehandelten JavaScript-Fehler im Gesamtlauf. |

Die automatisierten Durchläufe verwenden für den langen Lösungsweg Referenzeingaben aus den Aufgabendaten und rufen auch interne Funktionen auf. Ergänzende Testfälle prüfen abweichende Eingaben. Die vollständige Reise wurde nicht durch eine Schulklasse gespielt. Die Browserprofile und simulierten Berührungen erlauben keine Aussage über das Verhalten einer echten iPad-Tastatur oder die Ergonomie auf einem Schulgerät. Ein Lernzuwachs ist damit ebenfalls nicht nachgewiesen.

## Reproduzieren

Im Ordner `werkzeuge/parabelchroniken` mit Python 3 und Playwright ausführen.

```bash
python3 build.py
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/all.py
```

Mit der Umgebungsvariable `CHROMIUM` kann der Pfad eines vorhandenen Chromium-Browsers angegeben werden. Wenn `WEBKIT` auf die Startdatei einer installierten Playwright-WebKit-Version verweist, laufen die Berührungsprüfungen in `tests/tablet.py`, `tests/theater.py` und `tests/plus.py` zusätzlich dort. Die Auswertung des PDF-Texts erfolgt, falls `pdftotext` verfügbar ist. Der Vergleich mit der Vorgängerdatei und die vollständige Aufzählung aller Lichtbögen waren zusätzliche Einzelprüfungen. Einzelne Skripte nutzen ohne `GAME_URL` die lokale Datei. Die optionalen Bildschirmaufnahmen der Tests liegen im temporären Verzeichnis. `tests/atlas.py` exportiert die animierbaren Bildbögen aus den Figurendaten.

Mit `PREVIOUS_GAME` als URL oder `file:`-Adresse einer früheren HTML-Fassung prüft die Suite auch, ob ein Spielstand daraus übernommen und fortgesetzt werden kann.

## Vor dem ersten Unterricht auf den Schulgeräten

1. Pages-Link auf einem iPad in Safari öffnen. Einen Richtungspfeil halten und beim Laufen die Aktionstaste mit dem zweiten Daumen drücken. Anschließend beide Ausrichtungen mit eingeblendeter Bildschirmtastatur testen.
2. In Q01 einen negativen x-Wert einsetzen, die Hilfe von Lio aufrufen, dann einen Punkt per Touch setzen. Prüfen, ob ein Wechsel der Ausrichtung den Entwurf erhält.
3. Eine JSON-Sicherung und den Textbericht in der Dateien-App sichern. Den JSON-Stand mit derselben Unterrichtsauswahl wieder öffnen.
4. Im Skizzenbuch mit Apple Pencil und Finger schreiben. Die Stifterkennung testen und den Druckdialog der Lernübersicht prüfen.
5. Eine kleine Lerngruppe den ersten Auftrag bearbeiten lassen. Zeitbedarf, Verständlichkeit der Tipps und Strategien bei Fehlversuchen beobachten.

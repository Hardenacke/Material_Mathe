# Wortwolke für Mathematik

[Wortwolke öffnen](../../Wortwolke.html) · [Werkzeuge](../../../index.html#/werkzeuge)

Die Klasse sammelt Begriffe an einem gemeinsamen Gerät. Die Lehrkraft kann die Sammlung in einem zweiten Fenster auf die Tafel bringen, Begriffe gruppieren, ein Netz zeichnen und vier Spiele starten. Das Applet überträgt keine Beiträge an GitHub. Eine Sitzung ist lokal im jeweiligen Browser gespeichert. Auch die Lehrkraftansicht ist auf diesem Gerät frei zugänglich. Bei geteilten Geräten die Ergebnisse bei Bedarf als JSON sichern und die Sitzung anschließend löschen.

## Einsatz im Lernpfad

Ein Themenlink wie [Parabeln](../../Wortwolke.html?thema=parabeln) füllt die Frage aus. Mit dem Häkchen unter der Vorlage startet die Sammlung mit den vorbereiteten Wörtern. Ohne Häkchen bleibt die Sammlung leer. Bei einer offenen Sitzung kann die Lehrkraft abbrechen, exportieren oder das Ersetzen bestätigen. Die Tafel wird aus der laufenden Sitzung über „Tafel öffnen“ gestartet. Derselbe Link auf anderen Geräten erzeugt keine gemeinsame Sitzung.


## Aufbau und Pflege

- [Wortwolke.html](../../Wortwolke.html) ist der einzige neue Katalogeintrag unter „Werkzeuge“. Beim Seitenaufbau ergänzt das Portal die Navigation zurück zur vorherigen Auswahl. Der Direktlink führt über „Zu den Werkzeugen“ zur Sammlung.
- Der Katalog liest den Titel aus dem Dateinamen. Die Dateien in diesem Ordner werden zusammen mit dem Applet veröffentlicht und bleiben in der Materialliste ausgeblendet.
- `labor.css` enthält die responsiven Stile, `icons.js` die Symbole. Schriften werden lokal geladen. Die Lizenztexte liegen in `LIZENZEN.txt`.
- `logik.js` verwaltet Begriffe, Gruppen, Netz, Spiele und Ansichten. `labor.js` verbindet Bedienung, lokalen Speicher, Import und Export sowie das Tafelfenster.
- [themen.json](themen.json) enthält die Vorlagen. Für ein neues Thema einen Eintrag mit eindeutiger `id` (Kleinbuchstaben, Ziffern, Bindestrich), `titel` (max. 24 Zeichen), `frage` (max. 160 Zeichen) und `begriffe` (1 bis 100 verschiedene Begriffe mit jeweils höchstens 40 Zeichen) ergänzen. Der Link endet auf `?thema=ID`. Eigene Fragen funktionieren auch ohne Vorlagendatei.

## Lokaler Test

Im Stammverzeichnis von `Material_Mathe` mit Python 3.12 und Node.js 24 ausführen.

```sh
python werkzeuge/build_site.py
python werkzeuge/site_pruefen.py
python werkzeuge/struktur_pruefen.py
python -m http.server 8000 --directory _site
```

1. Unter [Werkzeuge](http://localhost:8000/#/werkzeuge) nach „Wortwolke“ suchen. Das Applet öffnen und über „Zurück zur Materialauswahl“ zur gefilterten Auswahl zurückkehren.
2. Den [Direktlink zu Brüchen](http://localhost:8000/tools/Wortwolke.html?thema=brueche) öffnen. Zunächst ist nur die Frage vorgegeben. Bei Bedarf die vorbereiteten Begriffe wählen und die Sitzung starten.
3. Das Tafelfenster öffnen und kontrollieren, dass erst freigegebene Beiträge erscheinen. Die Sammlung exportieren und wieder einlesen.
4. Zum Aktualisieren einer Vorlage nur `themen.json` bearbeiten. Der vorhandene GitHub-Pages-Workflow baut die Website bei einem Push auf `main` neu. Die generierten Dateien `data.json` und `_site/` werden vom Build verwaltet.

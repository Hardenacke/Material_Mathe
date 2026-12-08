# Werkzeuge

- `python ordner_anlegen.py` – fehlende Themenordner und `.gitkeep` anlegen.
- `python struktur_pruefen.py` – Sollstruktur prüfen.
- `python katalog.py` – `data.json` aus vorhandenen Materialien erzeugen.
- `python build_site.py` – komplette GitHub-Pages-Ausgabe nach `_site/` bauen.
- `python site_pruefen.py` – gebaute Seite und Materialpfade prüfen.
- `python lokal.py` – lokale Vorschau mit automatischem Neubau unter `http://127.0.0.1:8000/`.

Der Website-Build aktualisiert `_site` direkt aus den Quelldateien.
Er schreibt nur neue oder geänderte Ausgaben und entfernt Dateien,
die in der neuen Ausgabe fehlen. Unveränderte Dateien bleiben am selben Platz.
Bei vorübergehenden Windows-Dateisperren wiederholt der Build das Entfernen
veralteter Ausgaben bis zu fünfmal. Bleibt eine Sperre bestehen, meldet er
den betroffenen Pfad.
Die lokale Vorschau liefert `_site` direkt aus, ohne den Ordner als
Arbeitsverzeichnis festzuhalten.

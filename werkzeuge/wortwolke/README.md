# Sitzungserver für die Wortwolke

Der Worker und die Web-App werden getrennt veröffentlicht. GitHub Pages liefert die Oberfläche. Cloudflare Workers mit Durable Objects verwaltet die Sitzungen und prüft bei jedem API-Aufruf die Zugriffsrechte.

## 1. Lokal testen

Node.js 24 reicht für den lokalen Test (ohne Cloudflare-Konto). Im Stammverzeichnis von Material_Mathe ausführen.

```sh
node --test werkzeuge/wortwolke/api.test.mjs
```

Danach ein zufälliges Testpasswort setzen und den lokalen Testserver starten.

**PowerShell**

```powershell
$env:TEACHER_SECRET = (& node -e "console.log(require('node:crypto').randomBytes(24).toString('hex'))").Trim()
Write-Host $env:TEACHER_SECRET
node werkzeuge/wortwolke/local-server.mjs
```

**Bash**

```bash
export TEACHER_SECRET="$(node -e "console.log(require('node:crypto').randomBytes(24).toString('hex'))")"
printf '%s\n' "$TEACHER_SECRET"
node werkzeuge/wortwolke/local-server.mjs
```

[Lehrkraftansicht lokal öffnen](http://127.0.0.1:8787/Material_Mathe/tools/Wortwolke.html)

[Teilnahme lokal öffnen](http://127.0.0.1:8787/Material_Mathe/tools/assets/wortwolke/beitreten.html)

Der lokale Testserver ersetzt nur zum Testen den Cloudflare-Speicher durch Arbeitsspeicher. Er setzt die API-Adresse automatisch auf die lokale Adresse. Öffne die Lernendenansicht zum Testen in einem separaten Browserprofil, Inkognito-Fenster oder Tab. Beende den Server mit Strg+C. Alle Testdaten sind dann weg. Dieser HTTP-Server ist absichtlich auf Loopback beschränkt und kein Produktivserver.

## 2. Cloudflare einmalig einrichten

Voraussetzung ist ein Cloudflare-Konto, für das Workers und Durable Objects eingerichtet sind. Prüfe vor dem Unterricht die für die Schule zulässigen Vertragsbedingungen, Datenverarbeitung und die aktuellen Nutzungslimits des Kontos. Es werden keine Kosten oder Kontoeinstellungen automatisch geändert.

Im Terminal von Material_Mathe:

```sh
cd werkzeuge/wortwolke
npx wrangler login
npx wrangler deploy
npx wrangler secret put TEACHER_SECRET
```

Bei der letzten Eingabe ein langes, zufällig erzeugtes Passwort verwenden (z. B. 48 Hex-Zeichen, mindestens 20 ASCII-Zeichen). Das Passwort ausschließlich der Lehrkraft mitteilen. Keine echten Passwörter in Dateien, Konsolenausgaben, GitHub oder die öffentliche Konfiguration kopieren. Der Worker lehnt die Erstellung von Sitzungen ab, solange kein ausreichend langes Secret eingerichtet ist.

Der Deploy-Befehl zeigt die HTTPS-Adresse deines Workers an. Diese Adresse in `tools/assets/wortwolke/config.js` eintragen, beispielsweise:

```js
globalThis.WortwolkeConfig={apiBase:'https://DEIN-WORKER.DEINE-SUBDOMAIN.workers.dev'}
```

Das ist ein Platzhalter. Verwende die tatsächlich zugewiesene Adresse. Keine Pfade oder Zugangsschlüssel anhängen. Bis eine gültige API-Adresse eingetragen ist, ist der gemeinsame Modus in der Oberfläche deaktiviert.

In `wrangler.toml` ist der vorhandene GitHub-Pages-Ursprung `https://hardenacke.github.io` zugelassen. Bei einem eigenen Domainnamen diesen Wert entsprechend anpassen und den Worker neu bereitstellen. Browser-CORS ist eine zusätzliche Schranke. Die Berechtigung selbst wird anhand der Sitzungsschlüssel serverseitig kontrolliert, auch bei direkten HTTP-Anfragen außerhalb eines Browsers.

Offizielle Dokumentation:
- [Wrangler – Konfiguration und Durable Objects](https://developers.cloudflare.com/workers/wrangler/configuration/)
- [Workers – Secrets](https://developers.cloudflare.com/workers/configuration/secrets/)
- [SQLite-Speicher und Alarme](https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/)

## 3. Mit GitHub Pages veröffentlichen

Build und Prüfungen im Stammverzeichnis ausführen.

```sh
python werkzeuge/build_site.py
python werkzeuge/site_pruefen.py
python werkzeuge/struktur_pruefen.py
```

Erst nach Prüfung und Freigabe durch die Lehrkraft:

```sh
git add -- tools/Wortwolke.html tools/assets/wortwolke/ werkzeuge/wortwolke/ _site/tools/Wortwolke.html _site/tools/assets/wortwolke/
git commit -m "Wortwolke mit geschütztem Mehrgeräte-Modus und Beitrittscode"
git push origin main
```

Der vorhandene Pages-Workflow erzeugt die Website automatisch. `_site/` und `data.json` nicht manuell bearbeiten. Die Worker-Dateien bleiben im Ordner `werkzeuge/`, den der Build von der Veröffentlichungsstruktur ausschließt.

## Berechtigungen und Lebensdauer

- Sitzungen werden nur mit dem serverseitigen Lehrkraft-Secret erstellt. Der Server erzeugt einen zufälligen achtstelligen Einladungscode (32 mögliche Zeichen je Stelle) und eine zufällige 256-Bit-Lehrkraft-Berechtigung.
- Beim Beitritt erhalten Lernende einen eigenen zufälligen 256-Bit-Zugangsschlüssel. Die Sitzungsschlüssel werden serverseitig nur als SHA-256-Prüfwerte gespeichert; die Browser halten ihre jeweiligen Schlüssel im Sitzungsspeicher des Tabs.
- Der QR-Code und der kopierte Link führen ausschließlich zur Eingabemaske ohne Code oder Zugangsschlüssel. Ein Einladungscode ist kein Lehrkraft-Zugang. Die API enthält bewusst keinen öffentlichen Tafelendpunkt. Der Lernendenendpunkt gibt nur die eigene Frage, Eingabegrenze, Sammlungsstatus und die eigenen Beiträge zurück. Lehrkraftaktionen benötigen immer den Lehrkraftschlüssel der konkreten Sitzung. Falsche oder fremde Schlüssel werden zurückgewiesen.
- Das Tafelfenster überträgt freigegebene Daten ausschließlich vom Lehrkraftfenster über `postMessage` mit Prüfung des Ursprungs und Fensterbezugs. Ein direkt geöffneter Tafellink liefert keinen Sitzungsinhalt. Das Tafelfenster selbst benötigt keinen Lehrkraftschlüssel.
- Der Code ist bis zum Beenden bzw. Löschen und höchstens acht Stunden ab Erstellung verwendbar. Nach Ablauf löscht der Durable Object Alarm die aktive Sitzung. Auch jeder Zugriff prüft die Ablaufzeit; ein abgelaufener Datensatz wird nicht ausgeliefert. Im Cloudflare-Speicher können entsprechend dem Anbieter Wiederherstellungsdaten länger vorhanden sein; kläre das vor dem Einsatz.
- Es gibt bis zu 80 Teilnahmezugänge und bis zu 1.200 Einreichungen pro Sitzung. Das individuelle Beitragslimit hängt am Teilnahmezugang. Der Mehrgeräte-Modus hat drei rückgängig machbare Lehrkraftänderungen; neue Beiträge setzen den Verlauf zurück, um keine fremden Eingaben rückgängig zu machen.
- Eine Sitzung enthält keine angeforderten Namen, E-Mail-Adressen oder Schulaccounts. Im Freitext können trotzdem personenbezogene Angaben vorkommen. Weise auf neutrale Begriffe hin und nutze die Moderation. Cloudflare verarbeitet technisch notwendige Verbindungsdaten. Eine schulische Datenschutzprüfung steht vor dem produktiven Einsatz noch aus.
- Die Einladung ist weitergebbar. Wer einen gültigen Code kennt, kann grundsätzlich beitreten, bis die Sitzung beendet oder voll ist. Ohne Identitätsprüfung gibt es keine garantierte Begrenzung auf genau eine Teilnahme pro Person.
- Den Lehrkraftbrowser nicht an Lernende weitergeben. Ein bereits entsperrtes Lehrkraftgerät ist kein geschütztes Lernendengerät. Das ist insbesondere beim erhaltenen Einzelplatzmodus relevant.
- Beim Schließen des Lehrkraft-Tabs kann der individuelle Lehrkraftzugang verloren gehen. Aktualisieren im gleichen Tab ist möglich; exportiere die Ergebnisse vor dem Schließen.

## Prüfumfang

Die API-Tests laufen mit derselben Worker-Logik und prüfen ungültige Passwörter, fremde Sitzungsschlüssel, unzulässige Lehrkraft-/Tafelzugriffe, getrennte Beiträge, parallele Einreichung, Beitragslimit, Moderation, Pause, Rückgängig/Wiederholen, Gruppen, Netz, Spiele, Sitzungsende, Löschung sowie Ablauf.

Für den Browsertest eine Sitzung am lokalen Server starten, mit einem zweiten Browserprofil beitreten und einen Beitrag senden. Einladungsdialog, Moderation, Tafelfenster, Wiederladen und Löschen der Sitzung prüfen. Nach der Bereitstellung mit zwei Geräten auch den Beitrittslink und den Scan des QR-Codes prüfen.

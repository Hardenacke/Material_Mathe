# Sitzungsserver für die Wortwolke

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

[Teilnahme lokal öffnen](http://127.0.0.1:8787/Material_Mathe/tools/Wortwolke_Mitmachen.html)

Der lokale Testserver ersetzt nur zum Testen den Cloudflare-Speicher durch Arbeitsspeicher. Er setzt die API-Adresse automatisch auf die lokale Adresse. Öffne die Lernendenansicht zum Testen in einem separaten Browserprofil, Inkognito-Fenster oder Tab. Beende den Server mit Strg+C. Alle Testdaten sind dann weg. Dieser HTTP-Server ist absichtlich auf Loopback beschränkt und kein Produktivserver.

## 2. Cloudflare einmalig einrichten

### Schnellstart

1. Erstelle ein [Cloudflare-Konto](https://dash.cloudflare.com/sign-up) und öffne dort Workers & Pages. Für erste Tests ist der Workers-Free-Tarif mit SQLite-basierten Durable Objects geeignet. Kläre vor dem Unterricht die für die Schule zulässigen Vertragsbedingungen und Datenverarbeitung. Der kostenlose Tarif ist begrenzt; mehrere Klassen mit Aktualisierungen alle zwei Sekunden können die Tageslimits erreichen.
2. Öffne Material_Mathe in einem interaktiven Terminal, etwa in VS Code. Verwende [Node.js ab Version 24](https://nodejs.org/).
3. Öffne in VS Code das Terminal und führe aus:

```sh
node werkzeuge/wortwolke/cloudflare-einrichten.mjs
```

Das Skript prüft zuerst die Dateien und startet die lokalen Tests. Anschließend:

- Bestätige die Cloudflare-Anmeldung mit **JA**. Wrangler 4 wird bei Bedarf über npm heruntergeladen. Melde dich im Browser an und erlaube den Zugriff.
- Prüfe das angezeigte Cloudflare-Konto und bestätige mit **JA** die Bereitstellung des Workers `material-mathe-wortwolke`. Bei mehreren Konten kann Wrangler eine weitere Auswahl verlangen. Die bereits vorbereitete SQLite-Konfiguration wird dabei verwendet.
- Wenn noch kein gültiges Lehrkraft-Secret hinterlegt ist, gib ein neues Passwort verdeckt ein und wiederhole es. Verwende 20–128 sichtbare ASCII-Zeichen ohne Leerzeichen (z. B. ein zufälliges 48-stelliges Hex-Passwort aus deinem Passwortmanager). Speichere es sicher. Bei einer erneuten Einrichtung bleibt ein bereits eingerichtetes Passwort unverändert; du gibst es nur zum Test ein.
- Das Skript ermittelt die öffentliche Adresse aus der strukturierten Wrangler-Ausgabe. Wenn die automatische Erkennung nicht eindeutig ist, kopiere die beim Deploy angezeigte Worker-Adresse in die Eingabemaske.
- Das Skript prüft CORS, den echten Beitritt zweier getrennter Lernendenzugänge, Beiträge, Moderation, Zugriffsschutz und die Löschung der Testsitzung. **Erst nach erfolgreichem Test** schreibt es die öffentliche Adresse nach `tools/assets/wortwolke/config.js`. Es speichert kein Passwort in Projektdateien und veröffentlicht nichts auf GitHub.
- Danach folgen der GitHub-Pages-Build und die Veröffentlichung nach Abschnitt 3.

Für einen rein lokalen Vorabtest ohne Cloudflare-Anmeldung, ohne npm-Download und ohne Änderungen:

```sh
node werkzeuge/wortwolke/cloudflare-einrichten.mjs --check
```

### Manuelle Alternative und Fehlerbehebung

Im Stammverzeichnis Material_Mathe:

```sh
cd werkzeuge/wortwolke
npx wrangler@4 login
npx wrangler@4 whoami
npx wrangler@4 deploy --strict
npx wrangler@4 secret put TEACHER_SECRET
```

Der letzte Befehl legt ein neues Secret an oder ändert ein vorhandenes Passwort. Verwende ihn deshalb nur für die erstmalige Einrichtung oder eine beabsichtigte Änderung. Keine echten Passwörter in Dateien, GitHub oder die öffentliche Konfiguration kopieren.

Der Deploy-Befehl zeigt die HTTPS-Adresse deines Workers an. Diese Adresse in `tools/assets/wortwolke/config.js` eintragen, beispielsweise:

```js
globalThis.WortwolkeConfig={apiBase:'https://material-mathe-wortwolke.DEIN-KONTO.workers.dev'}
```

Verwende die tatsächlich zugewiesene Adresse ohne weiteren Pfad. Die Seite `<Worker-Adresse>/api/sessions/status` muss bei erfolgreicher Einrichtung den Status `{"ready":true,"service":"wortwolke"}` zurückgeben. Die Statusantwort allein ersetzt nicht den vollständigen Beitrittstest.

- **Anmeldung schlägt fehl:** Prüfe den Internetzugang, die npm-Installation und das angemeldete Cloudflare-Konto. Falls der Browser nicht automatisch geöffnet wird, öffne die von Wrangler im Terminal angezeigte Anmeldeadresse.
- **Kein Worker erreichbar:** Prüfe im Cloudflare-Dashboard unter Workers & Pages, ob der Worker zur richtigen Adresse veröffentlicht wurde. Die App verwendet eine öffentliche API mit eigener Rollenprüfung; ein vorgeschalteter Cloudflare-Access-Login darf nicht den Lernendenzugang blockieren.
- **Verbindung/CORS schlägt fehl:** In `wrangler.toml` ist der erlaubte Ursprung `https://hardenacke.github.io` bereits gesetzt. Dieser darf nicht den Repository-Pfad enthalten. Bei einer anderen Domain ist die Konfiguration bewusst anzupassen und der Worker neu bereitzustellen. Browser-CORS ersetzt nicht die serverseitige Berechtigungsprüfung.
- **Passwort falsch oder vergessen:** Das Skript überschreibt ein vorhandenes Secret nicht. Falls du es bewusst zurücksetzen möchtest, führe im Worker-Ordner `npx wrangler@4 secret put TEACHER_SECRET` aus und wiederhole die Einrichtung mit dem neuen Passwort.
- **Einrichtung nach dem Deploy abgebrochen:** Der Worker kann im Cloudflare-Konto bereits existieren. Führe das Skript erneut aus und verwende dein bisheriges Passwort. Die öffentliche Website-Konfiguration bleibt bei einem fehlgeschlagenen Sitzungstest unverändert. Die Testsitzung wird soweit möglich gelöscht; andernfalls läuft sie spätestens nach acht Stunden ab.

Offizielle Dokumentation:
- [Wrangler – Anmeldung](https://developers.cloudflare.com/workers/wrangler/commands/general/#login)
- [Wrangler – Deployment](https://developers.cloudflare.com/workers/wrangler/commands/workers/#deploy)
- [Wrangler – strukturierte Ausgabe](https://developers.cloudflare.com/workers/wrangler/system-environment-variables/#example-output-file)
- [Workers – Secrets](https://developers.cloudflare.com/workers/configuration/secrets/)
- [Durable Objects – Nutzungslimits und Preise](https://developers.cloudflare.com/durable-objects/platform/pricing/)

## 3. Mit GitHub Pages veröffentlichen

Build und Prüfungen im Stammverzeichnis ausführen.

```sh
python werkzeuge/build_site.py
python werkzeuge/site_pruefen.py
python werkzeuge/struktur_pruefen.py
```

Erst nach Prüfung und Freigabe durch die Lehrkraft:

```sh
git add -- tools/Wortwolke_Mitmachen.html tools/assets/wortwolke/ werkzeuge/wortwolke/ werkzeuge/katalog.py data.json _site/data.json _site/tools/Wortwolke_Mitmachen.html _site/tools/assets/wortwolke/
git commit -m "Wortwolke mit Cloudflare-Einrichtung und Schülerzugang"
git push origin main
```

Der vorhandene Pages-Workflow erzeugt die Website automatisch. `_site/` und `data.json` nicht manuell bearbeiten. Die Worker-Dateien bleiben im Ordner `werkzeuge/`, den der Build von der Veröffentlichungsstruktur ausschließt.

## 4. Zugriff vor dem ersten Unterricht überprüfen

Nach dem Pages-Deploy müssen beide Adressen erreichbar sein:

- Lehrkraft: https://hardenacke.github.io/Material_Mathe/tools/Wortwolke.html
- Lernende: https://hardenacke.github.io/Material_Mathe/tools/Wortwolke_Mitmachen.html

Im Portal erscheinen beide unter „Werkzeuge“. Der bisherige Schülerlink funktioniert weiterhin.

Starte den automatisierten Integrationstest aus dem Stammverzeichnis. Du wirst nach dem bereits hinterlegten Lehrkraftpasswort gefragt und kannst es verdeckt eingeben; es wird nicht gespeichert. Alternativ unterstützt der Test die lokale Prozessvariable `TEACHER_SECRET`.

```sh
node werkzeuge/wortwolke/check-live.mjs
```

Der Test prüft die veröffentlichten Seiten, die API-Konfiguration, den zugelassenen Pages-Ursprung, die Einrichtung des Servers, den Beitritt zweier Lernender mit getrennten Schlüsseln, Beiträge, Moderation und Rollenrechte. Er legt eine isolierte Testsitzung an und löscht sie am Ende, auch nach einem Fehler, soweit der Server erreichbar bleibt. Die Version hat den Test mit `--local` gegen den lokalen Server (Port 8787) bestanden. Der Produktivtest benötigt eine tatsächlich eingerichtete Worker-Adresse und das passende Secret.

**Abnahme im Schulnetz:** Öffne auf dem Tafelgerät „Gemeinsame Sitzung“, prüfe die Verbindung und starte. Scanne den sichtbaren QR-Code mit einem separaten iPad. Gib dort den Beitrittscode ein, sende einen Testbegriff und gib ihn in der Lehrkraftansicht frei. Wechsle zur Tafelansicht und beende und lösche anschließend die Testsitzung. Bei einem Verbindungsfehler prüfe zunächst Worker-Adresse, CORS-Einstellung und Internetzugang beider Geräte. Erst nach dieser Prüfung ist der Zugang für den produktiven Unterricht einsatzbereit.

## Berechtigungen und Lebensdauer

- Sitzungen werden nur mit dem serverseitigen Lehrkraft-Secret erstellt. Der Server erzeugt einen zufälligen achtstelligen Einladungscode (32 mögliche Zeichen je Stelle) und eine zufällige 256-Bit-Lehrkraft-Berechtigung.
- Beim Beitritt erhalten Lernende einen eigenen zufälligen 256-Bit-Zugangsschlüssel. Die Sitzungsschlüssel werden serverseitig nur als SHA-256-Prüfwerte gespeichert; die Browser halten ihre jeweiligen Schlüssel im Sitzungsspeicher des Tabs.
- Der QR-Code und der kopierte Link führen ausschließlich zur Eingabemaske ohne Code oder Zugangsschlüssel. Ein Einladungscode ist kein Lehrkraft-Zugang. Die API enthält bewusst keinen öffentlichen Tafelendpunkt. Der Lernendenendpunkt gibt nur die eigene Frage, Eingabegrenze, Sammlungsstatus und die eigenen Beiträge zurück. Lehrkraftaktionen benötigen immer den Lehrkraftschlüssel der konkreten Sitzung. Falsche oder fremde Schlüssel werden zurückgewiesen.
- Das Tafelfenster erhält freigegebene Daten und nur im Einladungsmodus den öffentlichen Beitrittscode über `postMessage` vom Lehrkraftfenster, mit Prüfung des Ursprungs und Fensterbezugs. Es erhält keine Lehrkraftdaten, Moderationsliste oder Berechtigungsschlüssel. Ein direkt geöffneter Tafellink liefert keinen Sitzungsinhalt. Das Tafelfenster selbst benötigt keinen Lehrkraftschlüssel.
- Der Code ist bis zum Beenden bzw. Löschen und höchstens acht Stunden ab Erstellung verwendbar. Nach Ablauf löscht der Durable Object Alarm die aktive Sitzung. Auch jeder Zugriff prüft die Ablaufzeit; ein abgelaufener Datensatz wird nicht ausgeliefert. Im Cloudflare-Speicher können entsprechend dem Anbieter Wiederherstellungsdaten länger vorhanden sein; kläre das vor dem Einsatz.
- Es gibt bis zu 80 Teilnahmezugänge und bis zu 1.200 Einreichungen pro Sitzung. Das individuelle Beitragslimit hängt am Teilnahmezugang. Der Mehrgeräte-Modus hat drei rückgängig machbare Lehrkraftänderungen; neue Beiträge setzen den Verlauf zurück, um keine fremden Eingaben rückgängig zu machen.
- Eine Sitzung enthält keine angeforderten Namen, E-Mail-Adressen oder Schulaccounts. Im Freitext können trotzdem personenbezogene Angaben vorkommen. Weise auf neutrale Begriffe hin und nutze die Moderation. Cloudflare verarbeitet technisch notwendige Verbindungsdaten. Eine schulische Datenschutzprüfung steht vor dem produktiven Einsatz noch aus.
- Die Einladung ist weitergebbar. Wer einen gültigen Code kennt, kann grundsätzlich beitreten, bis die Sitzung beendet oder voll ist. Ohne Identitätsprüfung gibt es keine garantierte Begrenzung auf genau eine Teilnahme pro Person.
- Den Lehrkraftbrowser nicht an Lernende weitergeben. Ein bereits entsperrtes Lehrkraftgerät ist kein geschütztes Lernendengerät. Das ist insbesondere beim erhaltenen Einzelplatzmodus relevant.
- Beim Schließen des Lehrkraft-Tabs kann der individuelle Lehrkraftzugang verloren gehen. Aktualisieren im gleichen Tab ist möglich; exportiere die Ergebnisse vor dem Schließen.

## Prüfumfang

Die API-Tests laufen mit derselben Worker-Logik und prüfen ungültige Passwörter, fremde Sitzungsschlüssel, unzulässige Lehrkraft-/Tafelzugriffe, getrennte Beiträge, parallele Einreichung, Beitragslimit, Moderation, Pause, Rückgängig/Wiederholen, Gruppen, Netz, Spiele, Sitzungsende, Löschung sowie Ablauf.

Zusätzlich wurden 34 Browserkontrollen mit dem lokalen Sitzungserver durchgeführt, unter anderem Start, Beitreten, getrennte Rollen, Freigabe, Rückmeldung, Pause, vier Bildschirmbreiten, Wiederladen und Löschung. Ein echtes zweites Tafelfenster wurde geöffnet, aktualisiert und nach der Löschung zurückgesetzt. Cloudflare wurde nicht produktiv bereitgestellt; vor dem Unterricht ist ein Test mit dem tatsächlich bereitgestellten Worker auf zwei getrennten Geräten erforderlich.

Ergänzung QR-Einladung: 29 weitere Browserkontrollen ohne Fehler (Einladungsleiste und vergrößerter Dialog bei 320, 390, 768, 1024 und 1366 px, Codeeingabe, Beitritt, Rollenprüfung und Wiederladen). Ein unabhängiger QR-Decoder hat bei drei verschiedenen Basisadressen und vier Bildgrößen jeweils exakt die vorgesehene Lernendenadresse erkannt. Ein Scan mit realer iPad-Kamera ist noch zu prüfen.

Neue Tafeleinladung und separater Portalzugang: 40 Browserkontrollen (ohne Fehler) einschließlich Projektionsmaßen von 320 × 568 bis 1920 × 1080, Beitrittsfehlern, Moderation und Rechteprüfung. Die Tafeleinladung wurde zusätzlich in einem echten zweiten Tafelfenster mit einem separaten Lernendentab getestet; sie bleibt bei der Moderation sichtbar, wechselt auf Wunsch zur Ergebnisanzeige und wird bei Löschung zurückgesetzt. Vier API-Tests bestanden, darunter 32 gleichzeitig beitretende Lernende mit getrennten Beiträgen. 15 unabhängige QR-Decodierungen für die neue Zieladresse bestanden. Der Katalogfilter aus Material_Mathe erkennt genau die zwei Applet-Einträge; der vollständige Repo-Build muss im Stammrepository ausgeführt werden. Der neue Integrationstest lief gegen den lokalen Server erfolgreich. Die Bereitstellung im eigenen Cloudflare-Konto und die Abnahme auf einem echten iPad stehen aus.

Einrichtungsautomatisierung: 14 lokale Tests (4 API-Tests und 10 Einrichtungstests) bestanden, darunter strukturierte Wrangler-Auswertung, erstmalige Einrichtung, Wiederholung ohne Secret-Änderung, Abbruch bei falschem Passwort, CORS-Fehler, fehlgeschlagener Sitzungstest und Bereinigung. Der überarbeitete Live-Abnahmetest lief gegen den lokalen HTTP-Server vollständig erfolgreich. Die verdeckte Passworteingabe wurde in einem interaktiven Terminal geprüft. Die echte Wrangler-Bereitstellung im Cloudflare-Konto konnte ohne Cloudflare-Konto/Anmeldung nicht durchgeführt werden; das Skript ist dafür vorbereitet.
Der gesamte interaktive Einrichtungsablauf (Anmelde- und Deploy-CLI sowie Worker-Antworten simuliert, keine Internetanfragen) wurde zusätzlich in einem separaten Testverzeichnis ausgeführt. Die Testadresse wurde erst nach erfolgreich geprüftem Sitzungsablauf in die dortige config.js geschrieben; das Auslieferungspaket enthält weder diese Testadresse noch ein Passwort.

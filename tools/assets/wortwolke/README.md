# Wortwolke für Mathematik

[Wortwolke öffnen](../../Wortwolke.html) · [Lernendenzugang](beitreten.html) · [Werkzeuge](../../../index.html#/werkzeuge)

## Im Unterricht

### Gemeinsame Sitzung

Für gemeinsame Sitzungen muss der Sitzungserver eingerichtet und seine Adresse in `config.js` eingetragen sein.

1. Öffne die Wortwolke auf deinem Lehrkraftgerät. Wähle **Gemeinsame Sitzung** und gib das Lehrkraft-Passwort ein.
2. Formuliere deine Frage oder wähle eine Mathe-Vorlage. Lege fest, wie viele Begriffe jede Person senden darf und ob du die Beiträge zuerst prüfst.
3. Starte die Sitzung. In der Lehrkraftansicht erscheinen der QR-Code und der achtstellige Beitrittscode nebeneinander. Tippe auf den QR-Code oder „Einladen“, um beide groß anzuzeigen.
4. Die Lernenden scannen den QR-Code oder öffnen den kopierten Link zum Lernendenzugang. Beide führen zur leeren Eingabemaske. Die Lernenden geben den Beitrittscode selbst ein. Sie brauchen kein Konto.
5. Die Lernenden sehen die Frage, ihr Eingabefeld und den Status ihrer eigenen Beiträge. Sie können weder die gemeinsame Wortwolke abrufen noch Beiträge anderer Personen lesen oder freigeben. Du entscheidest, wann du die freigegebenen Beiträge auf der Tafel zeigst.
6. Über **Tafel öffnen** öffnest du ein zusätzliches Fenster. Öffne dieses auf deinem Lehrkraftgerät. Teile bei einer Bildschirmübertragung nur das Tafelfenster. Der Code und die Moderation bleiben in der Lehrkraftansicht.
7. Beende die Sitzung, exportiere bei Bedarf die Ergebnisse und lösche sie. Ohne manuelle Löschung läuft die Sitzung nach acht Stunden ab.

Die Anzahl „beigetreten“ zählt ausgegebene Teilnahmezugänge, keine aktuell verbundenen Geräte. Die Aktualisierung erfolgt etwa alle zwei Sekunden, sofern die Verbindung besteht. Das persönliche Limit gilt je Teilnahmezugang; ohne Login können neue Browserprofile oder Geräte nicht zuverlässig derselben Person zugeordnet werden.

### Ein Gerät

Ohne Sitzungserver kannst du wie bisher lokal arbeiten. Die Gruppe benutzt dann ein gemeinsames Gerät. Die lokale Lehrkraftansicht, die Lernendenansicht und die Tafel sind auf dem gemeinsamen Gerät frei umschaltbar. Dieser Modus ist **nicht geeignet**, wenn Lernende eigenständig am Lehrkraftgerät arbeiten und die Lehrkraftansicht vor ihnen geschützt bleiben soll.

### Themenlinks

[Parabeln](../../Wortwolke.html?thema=parabeln) füllt die Frage aus. Nur mit dem Häkchen unter der Vorlage startet die Sammlung mit vorgegebenen Wörtern. Die Vorlage bietet keinen Zugang zu einer bestehenden Sitzung.

## Aufbau und Pflege

- [Wortwolke.html](../../Wortwolke.html) ist der Katalogeintrag für dieses Applet unter „Werkzeuge“. Beim Site-Build ergänzt das Portal die Navigation zurück zur vorherigen Auswahl.
- [beitreten.html](beitreten.html) ist der eigenständige Lernendenzugang. Er enthält keine Lehrkraft- oder Tafelbedienung.
- Die technischen Dateien liegen unter `tools/assets/wortwolke/` und erscheinen nicht als eigene Materialien.
- `logik.js` verwaltet Begriffe, Gruppen, Netz, Spiele und Ansichten. `labor.js` verwaltet die Lehrkraftoberfläche. `online.js` verbindet beide Geräteansichten mit dem Server. `beitreten.js` ist die Lernendenoberfläche.
- [themen.json](themen.json) enthält die acht Vorlagen. Für ein neues Thema einen Eintrag mit eindeutiger `id` (Kleinbuchstaben, Ziffern, Bindestrich), `titel` (max. 24 Zeichen), `frage` (max. 160 Zeichen) und `begriffe` (1 bis 100 verschiedene Begriffe mit höchstens 40 Zeichen) ergänzen. Der Link endet auf `?thema=ID`.
- Schriftarten und Symbole werden lokal geladen. Die Lizenztexte liegen in `LIZENZEN.txt`.
- `config.js` enthält ausschließlich die öffentliche URL des Sitzungservers.
- Das Backend liegt unter `werkzeuge/wortwolke/`. Dieser Ordner gehört nicht in die GitHub-Pages-Ausgabe. Siehe die dortige README für Einrichtung, Tests, Berechtigungsmodell und Datenschutz.

Die vorhandene Site-Architektur bleibt unverändert. `data.json` und `_site/` werden vom Build verwaltet.

Der QR-Code wird lokal mit `qr-code.js` aus der Adresse des Lernendenzugangs erzeugt. Er enthält weder Sitzungscode noch Lehrkraftdaten. Die Bibliothek und Lizenz sind lokal enthalten (siehe `QR-LIZENZ.txt`).

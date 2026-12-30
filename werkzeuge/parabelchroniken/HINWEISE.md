# Grafiken, Schriften und Bibliotheken

Die Spielidee und die Zuordnung der Missionen gehen auf das bereitgestellte Konzept „Parabelchroniken – Lichter für Lumerin“ zurück. Die Dialoge wurden für die spielbare Ausgabe bearbeitet. Das Spiel verwendet eigenständige Tierfiguren und Orte.

| Bestandteil | Herkunft und Verwendung |
|---|---|
| `assets/abend.png` und `assets/regionen-1.png` sowie `assets/regionen-2.png` | Für diese Fassung generierte Bildvorlagen für Titel und Kulissen. Die WebP-Fassungen sind für den Einbau in die Einzeldatei komprimiert. |
| `assets/figuren/*.png` | 37 einzelne Bildbögen aus den Pixelzeichenregeln in `src/actors.js`. Die Übersicht `assets/figuren.png` zeigt alle vier Avatare und die 33 Bewohner. |
| `assets/Kieselwald.png`, `Dialog.png`, `Saegemuehle.png`, `Freier_Wurf.png`, `Lichtbogen.png` und `Heimkehr.png` | Bildschirmaufnahmen der HTML-Fassung aus vorbereiteten Spielsituationen |
| Klänge und Symbole | Die App erzeugt kurze Klangfolgen im Browser. Werkzeuge, Arbeitsstationen, kleine Tiere, Symbole und Lichtpunkte werden aus lokalem Code gezeichnet. |
| KaTeX 0.16.22 | Lokales JavaScript, CSS und WOFF2-Schriften. Die MIT-Lizenz liegt unter `vendor/katex/LICENSE`. |
| Lora und Nunito Sans | Lokale lateinische WOFF2-Dateien. Die SIL Open Font License 1.1 liegt jeweils unter `vendor/fonts/lora/LICENSE` und `vendor/fonts/nunito-sans/LICENSE`. |

Der Build übernimmt die beigelegten Lizenztexte auch in die HTML-Datei. Python und Playwright dienen der Erstellung und Prüfung und werden für das Spielen nicht benötigt. Das Paket enthält keine Schülerdaten oder echten Spielstände.

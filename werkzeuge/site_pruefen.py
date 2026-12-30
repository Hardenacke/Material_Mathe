#!/usr/bin/env python3
from pathlib import Path
import json, sys
from katalog import UNPUBLISHED_MATERIAL_URLS
ROOT = Path(__file__).resolve().parents[1]
errors=[]
for f in [
    "index.html", "style.css", "script.js", "data.json",
    "_site/index.html", "_site/data.json"
]:
    if not (ROOT/f).exists(): errors.append(f"Fehlt: {f}")
data = json.loads((ROOT/"data.json").read_text(encoding="utf-8")) if (ROOT/"data.json").exists() else {}
s = data.get("statistik",{})
expected={"bereiche":9,"inhaltsfelder":33,"themen":105}
for k,v in expected.items():
    if s.get(k)!=v: errors.append(f"{k}: erwartet {v}, gefunden {s.get(k)}")
if s.get("materialien",0) < 33: errors.append("Weniger als 33 sichtbare Materialien; Wiederholungs-PPTs fehlen möglicherweise.")
if (ROOT/"lernspiele").exists() and s.get("lernspiele",0) < 1: errors.append("Lernspiele vorhanden, aber nicht im Katalog sichtbar.")
if any((ROOT/area.get("id","")/"unterstuetzung").exists() for area in data.get("bereiche",[])) and s.get("unterstuetzung",0) < 1: errors.append("Unterstützungsdateien vorhanden, aber nicht im Katalog sichtbar.")
if any((ROOT/area.get("id","")/"zusatzaufgaben").exists() for area in data.get("bereiche",[])) and s.get("zusatzaufgaben",0) < 1: errors.append("Zusatzaufgaben vorhanden, aber nicht im Katalog sichtbar.")
if (ROOT/"methoden").exists() and not (ROOT/"_site"/"methoden").exists(): errors.append("Methodenordner fehlt in _site.")
if (ROOT/"methoden").exists() and s.get("methodenmaterialien",0) < 1: errors.append("Methodenordner vorhanden, aber keine Methodenmaterialien im Katalog sichtbar.")
if (ROOT/"wettkaempfe").exists():
    for name in ["index.html", "app.js", "style.css", "config.js", "vendor/katex/katex.min.js", "vendor/katex/katex.min.css"]:
        if not (ROOT/"_site/wettkaempfe"/name).is_file(): errors.append(f"Wettbewerbsportal unvollständig: {name}")
    for private in [".local", "werkzeuge", "backend", "node_modules", "fragenpools"]:
        if (ROOT/"_site"/private).exists() or (ROOT/"_site/wettkaempfe"/private).exists():
            errors.append(f"Private oder technische Backend-Ablage in _site: {private}")
    for pattern in [".dev.vars", "*-codes.csv", "quadratische-funktionen-9-demo.json"]:
        if any((ROOT/"_site").rglob(pattern)): errors.append(f"Private Wettbewerbsdatei in _site: {pattern}")
if any(path.is_dir() for path in (ROOT/"_site").rglob("ergebnisse")):
    errors.append("Wettbewerbsergebnisse gehören ins GitHub-Archiv, nicht in _site.")
if (ROOT/"werkzeuge/adaptive_lernpfade").exists():
    for name in ["index.html", "admin.html"]:
        if not (ROOT/"_site/gemeinsam/adaptive-lernpfade"/name).is_file():
            errors.append(f"Adaptive Lernpfade unvollständig: {name}")
    for private in ["worker", "src", "tests", "node_modules", ".dev.vars", "wrangler.toml"]:
        if (ROOT/"_site/gemeinsam/adaptive-lernpfade"/private).exists():
            errors.append(f"Backend-Datei bei öffentlichen Lernpfaden: {private}")

for url in sorted(UNPUBLISHED_MATERIAL_URLS):
    if (ROOT / "_site" / url).exists():
        errors.append(f"Von der Veröffentlichung ausgeschlossene Datei in _site: {url}")

def check_material(mat):
    if not (ROOT/mat["url"]).exists(): errors.append(f"Materialpfad fehlt: {mat['url']}")
    if (ROOT/"_site").exists() and not (ROOT/"_site"/mat["url"]).exists(): errors.append(f"Materialpfad fehlt in _site: {mat['url']}")

for area in data.get("bereiche",[]):
    for mat in area.get("unterstuetzung",[]):
        check_material(mat)
    for mat in area.get("zusatzaufgaben",[]):
        check_material(mat)
    for field in area.get("inhaltsfelder",[]):
        for mat in field.get("materialien",[]):
            check_material(mat)
        for topic in field.get("themen",[]):
            for mat in topic.get("materialien",[]):
                check_material(mat)
for stage in data.get("methoden",{}).get("stufen",[]):
    for mat in stage.get("materialien",[]):
        check_material(mat)
    for topic in stage.get("themen",[]):
        for mat in topic.get("materialien",[]):
            check_material(mat)
for mat in data.get("werkzeuge", {}).get("materialien", []):
    check_material(mat)
if (ROOT/"tools").exists() and s.get("werkzeuge", 0) < 1:
    errors.append("Werkzeuge vorhanden, aber nicht im Katalog sichtbar.")
if errors:
    print("SITE-PRÜFUNG FEHLGESCHLAGEN")
    for e in errors: print("-",e)
    sys.exit(1)
print(f"SITE-PRÜFUNG OK: {s.get('bereiche')} Bereiche, {s.get('inhaltsfelder')} Inhaltsfelder, {s.get('themen')} Themen, {s.get('materialien')} Materialien.")

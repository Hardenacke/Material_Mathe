#!/usr/bin/env python3
"""Baut die veröffentlichbare GitHub-Pages-Ausgabe nach _site/."""
from __future__ import annotations
from pathlib import Path
import filecmp, json, os, re, shutil, stat, subprocess, sys, time

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "_site"
sys.path.insert(0, str(ROOT / "werkzeuge"))
from katalog import UNPUBLISHED_MATERIAL_URLS, write_catalog  # noqa: E402

STRUCT = json.loads((ROOT / "struktur.json").read_text(encoding="utf-8"))
EXCLUDE_DIRS = {"privat", "entwuerfe", "ergebnisse", ".git", ".github", "_site", "__pycache__", "tests", "werkzeuge"}


def source_entries(directory: Path) -> dict[str, Path]:
    return {path.name: path for path in directory.iterdir()
            if path.name not in EXCLUDE_DIRS and path.name != ".DS_Store"
            and path.relative_to(ROOT).as_posix() not in UNPUBLISHED_MATERIAL_URLS}


class OutputLockedError(RuntimeError):
    """Die erzeugte Ausgabe lässt sich gerade nicht vollständig bereinigen."""


def remove_readonly(func, path: str, exc_info):
    error = exc_info[1]
    if not isinstance(error, PermissionError) or func not in {os.unlink, os.remove, os.rmdir}:
        raise error
    os.chmod(path, stat.S_IREAD | stat.S_IWRITE)
    func(path)


def remove_output_entry(path: Path):
    # Ein noch geöffneter Datei-Handle oder OneDrive kann das Löschen kurz sperren.
    delays = (0.1, 0.2, 0.4, 0.8, 1.6)
    for attempt in range(len(delays) + 1):
        try:
            if path.is_symlink():
                path.unlink()
            elif path.is_junction():
                path.rmdir()
            elif path.is_dir():
                if not path.resolve().is_relative_to(OUT.resolve()):
                    raise ValueError(f"Unzulässiger Löschpfad außerhalb von _site: {path}")
                shutil.rmtree(path, onerror=remove_readonly)
            else:
                try:
                    path.unlink()
                except PermissionError:
                    os.chmod(path, stat.S_IREAD | stat.S_IWRITE)
                    path.unlink()
            return
        except FileNotFoundError:
            if not path.exists() and not path.is_symlink():
                return
            # Verschwindet nur eine Unterdatei, muss der verbleibende Inhalt
            # trotzdem bereinigt werden, bevor der Build fortgesetzt wird.
            if attempt == len(delays):
                raise
        except OSError as exc:
            if not isinstance(exc, PermissionError) and getattr(exc, "winerror", None) not in {5, 32, 33, 145}:
                raise
            if attempt == len(delays):
                blocked = exc.filename or str(path)
                raise OutputLockedError(
                    f"Datei oder Ordner weiterhin gesperrt: {blocked}\n"
                    "Geöffnete Dateien und Explorer-Vorschauen in _site schließen; "
                    "bei laufender OneDrive-Synchronisierung kurz warten oder sie pausieren. "
                    "Danach den Build erneut starten."
                ) from exc
            time.sleep(delays[attempt])


def publish_output(incoming: dict[str, Path | None]):
    if OUT.is_symlink() or OUT.is_junction() or OUT.resolve() != ROOT.resolve() / "_site":
        raise ValueError(f"Unzulässiger Ausgabeordner: {OUT}")
    sync_directory(incoming, OUT)


def sync_directory(incoming: dict[str, Path | None], target: Path):
    target.mkdir(exist_ok=True)
    # Veraltete Namen zuerst entfernen, auch bei einer Änderung der Großschreibung.
    for existing in target.iterdir():
        source = incoming.get(existing.name)
        if (existing.name not in incoming or existing.is_symlink() or existing.is_junction()
                or existing.is_dir() != (source is not None and source.is_dir())):
            remove_output_entry(existing)

    for name, source in incoming.items():
        destination = target / name
        if source is not None and source.is_dir():
            sync_directory(source_entries(source), destination)
        else:
            update_output_file(source, destination)


def material_navigation(source: Path, destination: Path) -> bytes | None:
    if destination == OUT / "index.html" or source.suffix.lower() not in {".html", ".htm"}:
        return None
    content = source.read_text(encoding="utf-8")
    if "data-sammlung-navigation" in content:
        return None
    relative_script = os.path.relpath(OUT / "material-navigation.js", destination.parent).replace(os.sep, "/")
    script = f'<script src="{relative_script}" defer data-sammlung-navigation></script>'
    closing_body = list(re.finditer(r"</body\s*>", content, flags=re.IGNORECASE))
    position = closing_body[-1].start() if closing_body else len(content)
    return (content[:position] + script + "\n" + content[position:]).replace("\n", os.linesep).encode("utf-8")


def update_output_file(source: Path | None, destination: Path):
    content = b"" if source is None else material_navigation(source, destination)
    if destination.is_file():
        unchanged = (filecmp.cmp(source, destination, shallow=False) if content is None
                     else destination.read_bytes() == content)
        if unchanged:
            return
        mode = destination.stat().st_mode
        if not mode & stat.S_IWRITE:
            destination.chmod(mode | stat.S_IWRITE)
    if content is None:
        shutil.copy2(source, destination)
    else:
        destination.write_bytes(content)


def main():
    subprocess.run(["node", str(ROOT / "werkzeuge/adaptive_lernpfade/scripts/build.mjs")],
                   cwd=ROOT, check=True)
    subprocess.run([
        sys.executable, str(ROOT / "werkzeuge/formenwechsel/build.py"),
        "--output", str(ROOT / "klasse-9/02-funktionen/01-quadratische-funktionen/scheitelpunkt-trainer.html"),
    ], cwd=ROOT, check=True)
    subprocess.run([sys.executable, str(ROOT / "werkzeuge/parabelchroniken/build.py")],
                   cwd=ROOT, check=True)
    data = write_catalog(ROOT / "data.json")
    files = ["index.html", "style.css", "script.js", "material-navigation.js", "favicon.svg", "data.json"]
    folders = [area["id"] for area in STRUCT["bereiche"]]
    folders.extend(["methoden", "tools", "lernspiele", "wettkaempfe", "gemeinsam", "dokumentation"])
    incoming = {name: ROOT / name for name in files + [name for name in folders if (ROOT / name).is_dir()]}
    incoming[".nojekyll"] = None
    publish_output(incoming)
    s = data["statistik"]
    print(f'SITE BUILD OK: _site mit {s["materialien"]} sichtbaren Materialien.')


if __name__ == "__main__":
    try:
        main()
    except OutputLockedError as exc:
        print(f"SITE BUILD FEHLGESCHLAGEN: {exc}", file=sys.stderr)
        sys.exit(1)

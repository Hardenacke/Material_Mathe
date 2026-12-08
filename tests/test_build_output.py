"""Prüft die Veröffentlichung der Ausgabe und den Umgang mit Dateisperren."""
import importlib.util
import os
from pathlib import Path
import stat
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("build_output", ROOT / "werkzeuge/build_site.py")
build_site = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build_site)


class BuildOutputTests(unittest.TestCase):
    def test_only_new_and_changed_files_are_copied(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output = root / "_site"
            source = root / "source"
            (output / "kurs").mkdir(parents=True)
            (source / "kurs").mkdir(parents=True)
            stable = output / "kurs/stabil.js"
            stable.write_text("Gleicher Inhalt", encoding="utf-8")
            (source / "kurs/stabil.js").write_bytes(stable.read_bytes())
            stable_before = stable.stat()
            changed = output / "kurs/aktuell.js"
            changed.write_text("Alt", encoding="utf-8")
            changed.chmod(stat.S_IREAD)
            (source / "kurs/aktuell.js").write_text("Neu", encoding="utf-8")
            (source / "kurs/neu.html").write_text("Neue Datei", encoding="utf-8")
            outdated = output / "kurs/veraltet.html"
            outdated.write_text("Veraltet", encoding="utf-8")

            with (
                patch.object(build_site, "ROOT", root),
                patch.object(build_site, "OUT", output),
                patch.object(build_site, "remove_output_entry", wraps=build_site.remove_output_entry) as remove,
            ):
                build_site.publish_output(build_site.source_entries(source))
                remove.assert_called_once_with(outdated)

            self.assertEqual(stable.stat().st_ino, stable_before.st_ino)
            self.assertEqual(stable.stat().st_mtime_ns, stable_before.st_mtime_ns)
            self.assertEqual(changed.read_text(encoding="utf-8"), "Neu")
            self.assertTrue((output / "kurs/neu.html").is_file())
            self.assertFalse(outdated.exists())

    def test_cleanup_keeps_output_working_directory_and_removes_readonly_files(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output = root / "_site"
            nested = output / "kurs"
            nested.mkdir(parents=True)
            readonly = nested / "alt.html"
            readonly.write_text("Veraltete Ausgabe", encoding="utf-8")
            readonly.chmod(stat.S_IREAD)
            (output / "alt.json").write_text("{}", encoding="utf-8")
            source = root / "index.html"
            source.write_text("Quelle behalten", encoding="utf-8")
            previous = Path.cwd()
            try:
                os.chdir(output)
                with patch.object(build_site, "ROOT", root), patch.object(build_site, "OUT", output):
                    build_site.publish_output({})
                self.assertEqual(Path.cwd(), output)
                self.assertEqual(list(output.iterdir()), [])
                self.assertEqual(source.read_text(encoding="utf-8"), "Quelle behalten")
            finally:
                os.chdir(previous)

    def test_transient_lock_is_retried_and_stale_content_is_removed(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output = root / "_site"
            nested = output / "kurs"
            nested.mkdir(parents=True)
            (nested / "alt.html").write_text("Veraltet", encoding="utf-8")
            original = build_site.shutil.rmtree
            locked = True

            def briefly_locked(path, **kwargs):
                nonlocal locked
                if locked:
                    locked = False
                    raise PermissionError(13, "Datei in Benutzung", str(nested / "alt.html"))
                return original(path, **kwargs)

            with patch.object(build_site, "ROOT", root), patch.object(build_site, "OUT", output), \
                    patch.object(build_site.shutil, "rmtree", side_effect=briefly_locked), \
                    patch.object(build_site.time, "sleep"):
                build_site.publish_output({})
            self.assertTrue(output.is_dir())
            self.assertEqual(list(output.iterdir()), [])

    def test_persistent_lock_aborts_with_the_blocked_path(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            output = root / "_site"
            nested = output / "kurs"
            nested.mkdir(parents=True)
            locked = nested / "gesperrt.html"
            locked.write_text("Gesperrt", encoding="utf-8")
            error = PermissionError(13, "Datei in Benutzung", str(locked))
            with patch.object(build_site, "ROOT", root), patch.object(build_site, "OUT", output), \
                    patch.object(build_site.shutil, "rmtree", side_effect=error), \
                    patch.object(build_site.time, "sleep"):
                with self.assertRaisesRegex(build_site.OutputLockedError, "gesperrt.html"):
                    build_site.publish_output({})
            self.assertEqual(locked.read_text(encoding="utf-8"), "Gesperrt")

    def test_cleanup_refuses_a_source_directory_as_output(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / "index.html"
            source.write_text("Quelle behalten", encoding="utf-8")
            with patch.object(build_site, "ROOT", root), patch.object(build_site, "OUT", root):
                with self.assertRaisesRegex(ValueError, "Unzulässiger Ausgabeordner"):
                    build_site.publish_output({})
            self.assertEqual(source.read_text(encoding="utf-8"), "Quelle behalten")


if __name__ == "__main__":
    unittest.main()

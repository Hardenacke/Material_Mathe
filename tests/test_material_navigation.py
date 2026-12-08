import importlib.util
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("build_site", ROOT / "werkzeuge/build_site.py")
build_site = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build_site)


class MaterialNavigationBuildTests(unittest.TestCase):
    def test_navigation_is_added_to_generated_materials_and_followup_pages(self):
        with tempfile.TemporaryDirectory(prefix=".navigation-test-", dir=ROOT) as directory:
            root = Path(directory)
            output = root / "_site"
            source = "<!doctype html><html><body><h1>Aufgabe</h1></body></html>"
            (root / "index.html").write_text(source, encoding="utf-8")
            course = root / "kurs/thema"
            course.mkdir(parents=True)
            (course / "aufgabe.html").write_text(source, encoding="utf-8")
            (course / "uebersicht.htm").write_text(source.replace("</body>", "</BODY>"), encoding="utf-8")
            (course / "script.js").write_text("const text = '</body>';", encoding="utf-8")
            page = output / "kurs/thema/aufgabe.html"
            with patch.object(build_site, "ROOT", root), patch.object(build_site, "OUT", output):
                incoming = {name: root / name for name in ("index.html", "kurs")}
                build_site.publish_output(incoming)
                once = page.read_text(encoding="utf-8")
                before = page.stat().st_mtime_ns
                build_site.publish_output(incoming)
            self.assertEqual(page.stat().st_mtime_ns, before)
            self.assertIn('src="../../material-navigation.js" defer data-sammlung-navigation', once)
            self.assertLess(once.index("data-sammlung-navigation"), once.index("</body>"))
            self.assertEqual(page.read_text(encoding="utf-8"), once)
            self.assertIn("data-sammlung-navigation", page.with_name("uebersicht.htm").read_text(encoding="utf-8"))
            self.assertEqual((output / "index.html").read_text(encoding="utf-8"), source)
            self.assertEqual(page.with_name("script.js").read_text(encoding="utf-8"), "const text = '</body>';")


if __name__ == "__main__":
    unittest.main()

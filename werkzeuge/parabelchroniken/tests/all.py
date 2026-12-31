"""Serve only the single-file build under a nested path, then run all browser checks."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import threading

from smoke import MATERIAL_PATH, MATERIAL_FILE

ROOT = Path(__file__).resolve().parents[1]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        if len(args) > 1 and str(args[1]).startswith(('4', '5')):
            super().log_message(fmt, *args)

with tempfile.TemporaryDirectory() as tmp:
    path = (Path('Material_Mathe') / MATERIAL_PATH).as_posix()
    target = Path(tmp) / path
    target.parent.mkdir(parents=True)
    shutil.copyfile(MATERIAL_FILE, target)
    serve = functools.partial(Handler, directory=tmp)
    server = ThreadingHTTPServer(('127.0.0.1', 0), serve)
    worker = threading.Thread(target=server.serve_forever, daemon=True)
    worker.start()
    try:
        environment = dict(os.environ, PYTHONUTF8='1', GAME_URL=f'http://127.0.0.1:{server.server_port}/{path}')
        tests = ['smoke.py', 'play.py', 'campaign.py', 'lessons.py', 'village.py', 'tablet.py', 'dialogue.py', 'theater.py', 'plus.py']
        if environment.get('PREVIOUS_GAME'):
            tests.append('migration.py')
        for test in tests:
            print(test, flush=True)
            subprocess.run([sys.executable, str(ROOT / 'tests' / test)], cwd=ROOT, env=environment, check=True)
    finally:
        server.shutdown()
        server.server_close()
        worker.join()
print('Alle Browserprüfungen erfolgreich.')

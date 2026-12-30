from playwright.sync_api import sync_playwright
from pathlib import Path
from tempfile import gettempdir
import os,json
MATERIAL_PATH = Path('klasse-9/02-funktionen/01-quadratische-funktionen/parabelchroniken.html')
MATERIAL_FILE = Path(__file__).resolve().parents[3] / MATERIAL_PATH
base=os.environ.get('GAME_URL',MATERIAL_FILE.as_uri())
def browser(pw):
 return pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--disable-gpu','--no-sandbox'])
if __name__=='__main__':
 with sync_playwright() as pw:
  b=browser(pw); page=b.new_page(viewport={'width':1100,'height':750},has_touch=True);page.set_default_timeout(4500)
  errors=[]
  page.on('pageerror',lambda e: errors.append(str(e)))
  page.on('requestfailed',lambda r:errors.append(str(r.failure)))
  page.goto(base)
  def snap(k):
   page.wait_for_timeout(250);page.screenshot(path=Path(gettempdir()) / f'lumerin-{k}.png')
  def tap(k):
   page.locator('[data-go="'+k+'"]:not([inert] *):visible').first.tap()
  page.wait_for_timeout(500);print(errors)
  snap('start')
  tap('choose');snap('choose');tap('begin');snap('first')
  tap('close');snap('village');tap('goal');page.wait_for_timeout(1200);tap('intro');page.wait_for_timeout(1500);snap('woods')
  tap('accept:Q01');snap('q1')
  tap('grade');assert page.locator('#response').is_visible()
  page.fill('#f0','-18');tap('tips');tap('tip:Q01:0');snap('tip');tap('work:Q01')
  assert page.input_value('#f0')=='-18'
  for i,s in enumerate([-18,8,2,0,2,8,18]):page.fill('#f'+str(i),str(s))
  tap('grade');assert page.evaluate('prog("Q01").cleared')==0
  page.fill('#f0','18');tap('grade');tap('next');snap('graph1')
  page.set_viewport_size({'width':390,'height':844});snap('graphphone')
  tap('close');snap('worldphone');tap('map');snap('mapphone')
  page.reload();tap('resume');tap('goal');page.wait_for_timeout(1200);tap('accept:Q01');assert page.evaluate('currentStep')==1
  print('Errors',errors);assert not errors
  b.close()

"""Play the stage games in both orders. Exercise the ordinary save importer and region isolation."""
from smoke import browser, base, sync_playwright, Path
import os
with sync_playwright() as pw:
 b=browser(pw)
 errors=[]
 def tab(engine,w,h,url=base):
  p=engine.new_page(has_touch=True,is_mobile=True,viewport=dict(width=w,height=h))
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(url)
  p.set_default_timeout(6500)
  p.evaluate("document.fonts.ready")
  return p
 script=Path('tests/theater.js').read_text()
 for w,h in [(1080,810),(390,844)]:
  p=tab(b,w,h)
  p.evaluate(Path('tests/campaign.js').read_text())
  print(w,p.evaluate(script,dict(reverse=w==390)),flush=True)
  p.close()
 for n in range(1,7):
  p=tab(b,810,1080,base+'?region='+str(n))
  p.evaluate('start()')
  print(n,p.evaluate(script,dict(reverse=True)),flush=True)
  p.close()
 def thumbs(engine):
  p=tab(engine,1080,810)
  def touch(a):p.locator('[data-go="'+a+'"]:visible').first.tap()
  touch('choose');touch('begin');touch('littleGuest');touch('act:1')
  for a in [0,2,8,24,7]:touch('playMove:'+str(a))
  assert p.evaluate("minePlay(1)&&!save.done.Q01&&!save.lights.length")
  touch('theater');touch('act:2')
  p.set_viewport_size(dict(width=810,height=1080))
  for a in [0,2,1,2]:touch('playMove:'+str(a))
  assert p.evaluate('minePlay(2)')
  p.reload();touch('resume');touch('book');touch('theater')
  assert p.evaluate('minePlay(1)&&minePlay(2)')
  p.close()
  p=tab(engine,810,1080,base+'?quest=SQ17')
  touch('choose');touch('begin')
  p.evaluate('theaterBook()');touch('act:12')
  for a in [0,1,3,4,6,5,3,2,0]:touch('playMove:'+str(a))
  assert p.evaluate('minePlay(12)&&!minePlay(11)&&!save.done.SQ17')
  p.close()
  print(engine.browser_type.name,'stage touch OK',flush=True)
 thumbs(b)
 b.close()
 if os.environ.get('WEBKIT'):
  w=pw.webkit.launch(executable_path=os.environ['WEBKIT'])
  thumbs(w)
  w.close()
 assert not errors,errors

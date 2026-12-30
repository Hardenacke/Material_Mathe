"""Explore the workshops and verify that play, drawings and course progression stay independent."""
from smoke import browser, base, sync_playwright, Path
import os, tempfile, subprocess, shutil

def new_page(b,w,h,url=base):
    page=b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True,locale="de-DE")
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(url)
    page.set_default_timeout(9000)
    page.evaluate("document.fonts.ready")
    return page

def fingers(b):
    p=new_page(b,1080,810)
    ev=p.evaluate
    def tap(k):
        p.locator('[data-go="'+k+'"]:not([inert] *):visible').first.tap()
    for k in ['choose','begin','intro','accept:Q01','grade']:
        tap(k)
    assert ev('!grown().first.Q01')
    for j,value in enumerate([-18,8,2,0,2,8,18]):
        p.fill('#f'+str(j),str(value))
    tap("grade")
    assert ev('grown().first.Q01[0]===false')
    tap('vSketch')
    cv=p.locator('#pencil')
    cv.tap()
    p.locator('[data-ink="6"]').tap()
    cv.tap()
    assert ev('grown().drawings.Q01.length===1')
    p.locator('[data-ink="6"]').tap()
    rect=cv.bounding_box()
    p.mouse.move(rect['x']+40,rect['y']+100)
    p.mouse.down()
    p.mouse.move(rect['x']+120,rect['y']+50,steps=6)
    p.mouse.up()
    assert ev('grown().drawings.Q01.length===2&&grown().drawings.Q01[1].length>=5')
    p.locator('[data-ink="4"]').tap()
    tap('workReturn')
    tap('vModel:Q01:work')
    tap('vFieldAct:run')
    p.set_viewport_size(dict(width=810,height=1080))
    tap('workReturn')
    assert p.input_value('#f0')=='-18'
    p.fill('#f0','18')
    tap('grade')
    assert ev('grown().first.Q01[0]===false&&prog("Q01").cleared===1')
    tap('close')
    for w in [390,744,768,810,1080]:
        p.set_viewport_size(dict(width=w,height=810))
        p.wait_for_timeout(140)
        assert ev("""()=>{const r=document.querySelector('.hudnav').getBoundingClientRect();
           return r.right<=innerWidth+.5 && r.left>document.querySelector('.place').getBoundingClientRect().right
           && (innerWidth<730 || [...document.querySelectorAll('.hudnav button span')].every(b=>b.offsetWidth>0))}"""),w
    for k in ['vRoads','vRoom:1','vRoomWalk:0','vDesk:1','vPick:1:1','vBag:1','vPart:1:10','vPart:1:11','vJoin:1','vRoom:1','vRoomWalk:2','vUse:1:1','vDecor:0','vFurniture:0:0','vSlot:0:0','vRoom:0','vRoads','vAir','vSound']:
        tap(k)
    if ev("typeof (window.AudioContext || window.webkitAudioContext) === 'function'"):
        assert ev('grown().music&&!!musicGain')
        tap('vSound')
    else:
        assert ev('!grown().music&&!musicGain')
        assert 'Musik ist in diesem Browser nicht verfügbar.' in p.inner_text('#notice')
    tap('close')
    p.reload();tap('resume')
    assert ev('found(1)&&grown().house[0]===0&&grown().drawings.Q01.length===1&&grown().first.Q01[0]===false&&!save.done.Q01&&!save.lights.length')
    tap('settings');tap('stats');tap('vProfile')
    assert '0 / 1' in p.inner_text('.vSkill:first-child')
    p.close()
    print(b.browser_type.name,'touch, drawing, settings, workshop, first attempt and reload OK',flush=True)

errors=[]
with sync_playwright() as pw:
    b=browser(pw)
    script=Path('tests/plus.js').read_text()
    for w in [1080,390]:
        p=new_page(b,w,810)
        p.evaluate(Path('tests/campaign.js').read_text())
        print(w,p.evaluate(script,dict(reverse=w==390)),flush=True)
        if w==1080:
            with tempfile.TemporaryDirectory() as tmp:
                report=Path(tmp)/'report.pdf'
                p.pdf(path=report,prefer_css_page_size=True)
                if shutil.which('pdftotext'):
                    words=subprocess.check_output(['pdftotext',report,'-']).decode()
                    assert 'Dein Lernweg' in words and 'Kieselwald' in words and 'Observatorium' in words and 'Fortsetzen' not in words,words
                    print('A4 report pages',words.count('\f'),flush=True)
        p.close()
    for suffix in ['?region=5','?quest=Q14-E','?quest=Q01','?region=4']:
        p=new_page(b,810,1080,base+suffix)
        p.evaluate('start()')
        print(suffix,p.evaluate(script,dict(reverse=True)),flush=True)
        p.close()
    fingers(b)
    b.close()
    if os.environ.get('WEBKIT'):
        w=pw.webkit.launch(executable_path=os.environ['WEBKIT'])
        fingers(w)
        w.close()
assert not errors,errors[:6]

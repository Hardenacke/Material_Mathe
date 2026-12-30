"""Input, walking, hints, file transfer, lab and scene checks."""
from smoke import browser, base, sync_playwright, Path
from tempfile import TemporaryDirectory
import json

with sync_playwright() as pw, TemporaryDirectory() as tmp:
    b = browser(pw)
    page = b.new_page(viewport={'width':1024, 'height':768}, has_touch=True, device_scale_factor=1.5)
    page.set_default_timeout(6500)
    errors, requests = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('requestfailed', lambda r: errors.append(r.url[:90]))
    page.on('request', lambda r: requests.append(r.url[:100]))
    page.goto(base)
    ev = page.evaluate

    def tap(key):
        page.locator('[data-go="'+key+'"]:not([inert] *):visible').first.tap()

    def photo(key):
        page.wait_for_timeout(225)
        page.screenshot(path=Path(tmp) / f'{key}.png', scale="css")

    tap('practice')
    tap('lab')
    ev("for(let [s,v] of [['a',.5],['d',2],['e',1]]){$('slide'+s).value=v;$('slide'+s).dispatchEvent(new Event('input'))}")
    assert 'Geschafft' in page.inner_text('#labInfo')
    photo('Lab')
    tap('newLab')
    tap('practice')
    tap('train:2')
    probe = ev('dataFor("P2")[0].text')
    ev('''() => {
        let t=dataFor(currentKey)[0],p=progressOf();
        p.drafts[0]=t.fields.map(f=>String(f.ans));check()
    }''')
    tap('submit')
    tap('train:2')
    assert probe!=ev('dataFor("P2")[0].text')
    assert ev('!save.started&&Object.keys(save.progress).length===0')
    page.keyboard.press('Escape')
    page.keyboard.press('Escape')
    tap('choose')
    tap('pick:Hase')
    tap('begin')
    tap('close')
    assert ev('save.avatar')=='Hase'
    start=ev('save.x')
    page.keyboard.down('ArrowLeft')
    page.wait_for_timeout(450)
    page.keyboard.up('ArrowLeft')
    assert ev('save.x')<start-12
    page.touchscreen.tap(600,485)
    page.wait_for_timeout(1200)
    assert ev('save.x')>start
    tap('walk:Venn')
    tap('intro')
    tap('accept:Q01')
    page.fill('#f0','9')
    tap('tips')
    tap('seek:Q01:0')
    tap('work:Q01')
    assert page.input_value('#f0')=='9'
    assert ev('prog("Q01").help.length===1')
    for j,x in enumerate([18,8,2,0,2,8,18]):
        page.fill('#f'+str(j),str(x))
    tap('grade')
    tap('next')
    photo('Graph')
    # Place crosses at all seven points with touch.
    area=page.locator('#plot').bounding_box()
    w,h=ev("[$('plot').clientWidth,$('plot').clientHeight]")
    for j,x in enumerate(range(-3,4)):
        y=2*x*x
        page.touchscreen.tap(round(area['x']+1+35+(x+4)*(w-55)/8),
                             round(area['y']+1+h-24-(y+2)*(h-44)/22))
        assert page.input_value('#f'+str(j))==str(y), j
    tap('grade')
    tap('next')
    page.fill('#f0','32')
    tap('select:1:0')
    tap('grade')
    tap('submit')
    assert ev('save.done.Q01')
    tap('close')
    tap('settings')
    with page.expect_download() as e:
        tap('export')
    f=Path(tmp)/'test.json'
    e.value.save_as(f)
    assert json.loads(f.read_text())['done']['Q01']
    tap('stats')
    with page.expect_download() as e:
        tap('report')
    out=Path(tmp)/'report.txt'
    e.value.save_as(out)
    report = out.read_text(encoding='utf-8')
    assert 'Der Pfad am Bach' in report and 'Lio' in report
    ev('save=fresh();persist();title()')
    page.set_input_files('#importer',f)
    page.wait_for_function('save.done.Q01===true')
    assert ev('save.avatar==="Hase"')
    # Check every path from each of the four corners, including narrow corners.
    print('Walks',ev('''() => {
        let count=0;save.lights=[1,2,3,4,5,6];
        for(let r=0;r<=6;r++){
            enter(r);
            for(let a of stageActors)for(let [x,y] of [[104,452],[664,452],[170,201],[598,201]]){
                save.x=x;save.y=y;walkTo(a.name);
                for(let z=0;z<150&&moveTo;z++)tickPlayer(.05);
                if(moveTo||!validPos(save.x,save.y)||$('veil').hidden)throw Error('walk '+a.name);
                dismiss();count++
            }
        }
        return count
    }'''))
    print('Requests',requests,'Errors',errors)
    assert not errors and not [u for u in requests if not u.startswith(('blob:', 'data:', base[:100]))]
    b.close()

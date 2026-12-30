"""iPad viewport, real tap events, two fingers, pointer reset, settings and a maths checkpoint."""
from smoke import base, browser, sync_playwright
import os

LANDSCAPE = dict(width=1080, height=810)
PORTRAIT = dict(width=810, height=1080)

def verify(pw, engine, name):
    profile = pw.devices['iPad (gen 7)']
    p = engine.new_page(user_agent=profile['user_agent'], locale='de-DE', viewport=LANDSCAPE,
                        has_touch=True, is_mobile=True, device_scale_factor=1)
    p.set_default_timeout(6500)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(base)
    ev, loc = p.evaluate, p.locator
    def tap(key):
        loc('[data-go="'+key+'"]:not([inert] *):visible').first.tap()
    def point(selector, ident=1):
        a = loc(selector).bounding_box()
        return dict(x=round(a['x']+a['width']/2), y=round(a['y']+a['height']/2), id=ident)
    def layout(side):
        p.wait_for_timeout(150)
        assert ev('''() => {
            const rect=id=>document.querySelector(id).getBoundingClientRect();
            const r=['#hand','.goal','#contextAction'].map(rect).sort((a,b)=>a.left-b.left);
            return r[0].right < r[1].left && r[1].right < r[2].left &&
              r.every(v=>v.bottom<=innerHeight+0.5 && v.left>=0 && v.right<=innerWidth+0.5) &&
              rect('#hand').width>=145 && rect('#contextAction').width>=96 &&
              [...document.querySelectorAll('.dirKey:not([hidden])')].every(b=>!b.offsetWidth || b.offsetWidth>=44)
        }'''), (name, p.viewport_size)
        assert (point('#hand')['x']<point('#contextAction')['x']) == (side=='left')
    def at_venn():
        ev('save.still=true;save.x=317;save.y=317;advanceVillage(0);paintWorld(0)')
        assert loc('#contextAction').inner_text()=='Venn'
    def released():
        assert ev('!movement&&!press&&!joy[0]&&!joy[1]&&!moveTo&&!held.size')
        old=ev('[save.x, save.y]')
        p.wait_for_timeout(160)
        assert ev('[save.x,save.y]')==old

    tap('choose'); tap('begin'); tap('close')
    layout('left')
    for w,h in [(1024,660),(768,954),(744,1133),(1194,834),(1366,1024),(1080,810)]:
        p.set_viewport_size(dict(width=w,height=h))
        layout('left')
        assert loc('.hudnav button span').last.is_visible()
        assert ev("document.querySelector('.hudnav').getBoundingClientRect().right<=innerWidth")
        assert ev("""() => {
            const start=[save.x,save.y];
            let room=true;
            for (const x of [104,384,664]){
                save.x=x; save.y=453; fit();
                room &&= (save.y+cam.y)*cam.s <= hand.getBoundingClientRect().top-5
            }
            [save.x,save.y]=start;
            paintWorld(0);
            return room
        }""")
    ev('save.still=true;advanceVillage(0);paintWorld(0)')
    before=ev('save.x')
    loc('[data-dir="right"]').tap()
    assert ev('save.x')>before+5
    released()
    assert loc('#contextAction').inner_text()=='Personen'
    loc('#contextAction').tap()
    assert loc('#pane h2').inner_text()=='Wer macht was?'
    tap('close')
    at_venn()
    loc('#contextAction').tap()
    assert loc('#pane [data-go="intro"]').is_visible()
    tap('close')
    print(name, 'Tap, person list and direct dialogue OK', flush=True)
    if name=='Chromium':
        cdp=p.context.new_cdp_session(p)
        def fingers(event, *points):
            cdp.send('Input.dispatchTouchEvent', dict(type='touch'+event,touchPoints=list(points)))
        ev('save.x=375;save.y=380;paintWorld(0)')
        right=point('[data-dir="right"]')
        fingers('Start',right)
        p.wait_for_function('save.x>385')
        fingers('Move',dict(right,y=right['y']-46))
        p.wait_for_function('save.y<371 && save.x>385')
        assert loc('.dirKey.lit').count()==2
        fingers('Cancel'); released()
        at_venn()
        first=point('[data-dir="left"]'); second=point('#contextAction',2)
        fingers('Start',first)
        p.wait_for_function('save.x<314')
        fingers('Start',first,second)
        assert ev('!!press&&!movement')
        fingers('End',first); fingers('End')
        assert loc('#pane [data-go="intro"]').is_visible()
        tap('close'); released()
        cdp.detach()
        print('Two-finger action, diagonal movement and touch cancellation OK', flush=True)

    up=point('[data-dir="up"]')
    p.mouse.move(up['x'],up['y']);p.mouse.down()
    p.wait_for_function('!!movement && joy[1] < 0')
    p.set_viewport_size(PORTRAIT)
    p.wait_for_function('!movement')
    p.mouse.up()
    released();layout('left')
    tap('settings');tap('controls');tap('hand:1');tap('control:stick');tap('close')
    layout('right')
    center=point('#stick')
    p.mouse.move(center['x'],center['y']);p.mouse.down()
    p.mouse.move(center['x']+20,center['y'])
    assert ev('joy[0]>0 && joy[0]<0.7')
    start=ev('save.x')
    p.mouse.move(center['x']+54,center['y'])
    p.wait_for_function('save.x>'+str(start+8))
    p.mouse.up();released()
    p.reload();tap('resume');layout('right')
    assert ev("touchPrefs.mode==='stick'&&touchPrefs.mirror")
    tap('settings');tap('controls');tap('control:tap');tap('close')
    assert loc('#hand').is_hidden() and loc('#contextAction').is_hidden()
    tap('settings');tap('controls');tap('control:pad');tap('hand:0');tap('close')
    layout('left')
    print(name, 'Orientation, joystick, tap mode and persistence OK', flush=True)

    ev("save.intro=true;enter(1);startWork('Q01')")
    assert loc('#hand').is_hidden() and loc('#contextAction').is_hidden()
    loc('#f0').tap()
    p.fill('#f0','9')
    tap('minus')
    assert p.input_value('#f0')=='-9'
    tap('slash')
    assert p.input_value('#f0')=='-9/'
    p.fill('#f0','18')
    p.set_viewport_size(dict(width=1080,height=440))
    p.wait_for_timeout(200)
    assert p.input_value('#f0')=='18'
    assert ev("document.querySelector('#pane .barfoot').getBoundingClientRect().bottom<=innerHeight+1")
    for j,value in enumerate([18,8,2,0,2,8,18]):
        p.fill('#f'+str(j),str(value))
    p.set_viewport_size(LANDSCAPE)
    tap('grade');tap('next')
    assert loc('#plot').is_visible()
    tap('close');layout('left')
    assert not errors,errors
    print(name, 'Reduced viewport, inputs and graph OK', flush=True)
    p.close()

with sync_playwright() as pw:
    engines=[('Chromium', browser(pw))]
    if os.environ.get('WEBKIT'):
        engines.append(('WebKit',pw.webkit.launch(executable_path=os.environ['WEBKIT'])))
    for title,b in engines:
        verify(pw,b,title)
        b.close()

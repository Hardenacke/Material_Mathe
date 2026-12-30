"""Check isolated lessons, URL builder, progress and cross-device restore."""
from smoke import browser, base, sync_playwright
from json import loads

with sync_playwright() as pw:
    b = browser(pw)
    page = b.new_page(viewport={'width': 820, 'height': 1180}, has_touch=True)
    page.set_default_timeout(10000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(base)
    page.evaluate("lessonLinks()")
    page.select_option('#unitPick','quest=Q14-A')
    dest = page.input_value('#unitURL')
    assert dest == base+'?quest=Q14-A'
    page.locator('[data-go="openUnit"]').click()
    page.wait_for_url(dest)
    page.locator('[data-go="choose"]').click()
    page.locator('[data-go="begin"]').click()
    page.locator('[data-go="accept:Q14-A"]').click()
    assert page.evaluate('save.r===5 && save.lights.length===0')
    page.fill('#f0','5')
    page.fill('#f1','1,5')
    page.fill('#f2','71/16')
    page.locator('[data-go="grade"]').click()
    assert page.evaluate('prog("Q14-A").cleared===1')
    page.evaluate("settings()")
    with page.expect_download() as e:
        page.locator('#pane [data-go="export"]').click()
    f=e.value.path()
    second=b.new_page()
    second.on('pageerror', lambda e: errors.append(str(e)))
    second.goto(dest)
    assert second.evaluate("!save.started")
    second.set_input_files('#importer',f)
    second.wait_for_function('save.started')
    assert second.evaluate('prog("Q14-A").cleared===1')
    second.close()
    solve = '''() => {
        let keys=unitList().map(q=>q.id);
        for(let q of unitList()){
            if(!ready(q))throw Error('locked '+q.id);
            finish(q.id)
        }
        if(course)finish('L'+course);
        function finish(k){
            startWork(k);
            while(currentStep<dataFor(k).length){
                let t=dataFor(k)[currentStep];
                prog(k).drafts[currentStep]=t.fields.map(f=>String(f.ans));
                check();
                if(prog(k).cleared!==currentStep+1)throw Error('work '+k);
                if(currentStep+1===dataFor(k).length)break;
                route('next')
            }
            submit();
            if(!save.done[k])throw Error('submit '+k)
        }
        stats();
        restore(JSON.stringify(save));
        if(!keys.every(k=>save.done[k])||fest()||!report().includes('Unterricht'))throw Error('state');
        if(nextStop()[1])throw Error('next');
        return Object.keys(save.done)
    }'''
    assert page.evaluate(solve)==['Q14-A']
    for key in ['quest=SQ06','region=4','region=5','region=6']:
        page.goto(base+'?'+key)
        page.evaluate('start()')
        print(key, page.evaluate(solve))
    page.goto(base+'?quest=not_valid')
    assert page.evaluate('!lesson&&!save.started')
    page.goto(base)
    assert page.evaluate('!lesson&&!save.started')
    print("Errors",errors)
    assert not errors
    b.close()

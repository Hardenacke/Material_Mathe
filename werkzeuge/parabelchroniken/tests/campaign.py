from smoke import browser, base, sync_playwright, Path
with sync_playwright() as pw:
    b=browser(pw)
    page=b.new_page(viewport={'width':1024,'height':768},has_touch=True)
    errs=[]
    page.on('pageerror',lambda e: errs.append(str(e)))
    page.on('requestfailed',lambda r: errs.append(r.url[:60]))
    page.goto(base)
    for w,h in [(1024,768),(390,844)]:
        page.set_viewport_size(dict(width=w,height=h))
        print(w,page.evaluate(Path('tests/campaign.js').read_text()),flush=True)
        page.reload()
        page.evaluate('resume()')
        assert page.evaluate('fest() && completed(true)===18')
    print("Errors",errs)
    assert not errs
    b.close()

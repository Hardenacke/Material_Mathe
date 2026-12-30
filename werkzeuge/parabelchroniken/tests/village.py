from smoke import browser, base, sync_playwright, Path
with sync_playwright() as pw:
    b=browser(pw)
    page=b.new_page(viewport={'width':1024,'height':768},has_touch=True)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(base)
    print(page.evaluate(Path('tests/village.js').read_text()),flush=True)
    assert not errors, errors
    b.close()

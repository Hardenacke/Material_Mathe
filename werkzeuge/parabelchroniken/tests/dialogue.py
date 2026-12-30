"""Verify portraits, help, dialogue branches, choice-dependent text and formula rendering."""
from smoke import browser, base, sync_playwright, Path
with sync_playwright() as pw:
    b=browser(pw)
    errors=[]
    for w,h in [(1080,810),(390,844)]:
        page=b.new_page(viewport=dict(width=w,height=h),has_touch=True)
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(base)
        page.evaluate('document.fonts.ready')
        print(w,page.evaluate(Path('tests/dialogue.js').read_text()),flush=True)
        page.close()
    assert not errors,errors
    b.close()

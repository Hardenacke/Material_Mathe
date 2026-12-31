"""Verify progress from the previous HTML build and unchanged task data; pass PREVIOUS_GAME."""
from smoke import browser, base, sync_playwright, Path
import os

with sync_playwright() as pw:
    b=browser(pw)
    p=b.new_page(viewport=dict(width=810,height=1080),has_touch=True)
    err=[]
    p.on('pageerror',lambda e:err.append(str(e)))
    p.goto(os.environ['PREVIOUS_GAME'])
    extract="""() => JSON.stringify(stories.map(q=>[q.id,q.r,q.npc,q.deps,q.hints,tasks[q.id].map(t=>[t.fields.map(f=>[f.label,f.ans,f.options,String(f.test)]),String(t.group),String(t.why),t.plot,t.after])]))"""
    data=p.evaluate(extract)
    previous=p.evaluate("""() => {
        selectedAvatar='Otter';start();save.intro=true;enter(1);startWork('Q01');
        prog('Q01').drafts[0]=['18','8','2','0','2','8','18'];
        check();route('next');prog('Q01').drafts[1]=['18','8'];prog('Q01').note='Mein Weg';showTip('Q01',1,'world');
        return JSON.stringify(save)
    }""")
    p.goto(base)
    assert data==p.evaluate(extract)
    p.evaluate('raw=>{restore(raw);resume();talk("Neri")}',previous)
    assert 'Dein Entwurf ist gespeichert.' in p.inner_text('.conversation')
    p.locator('[data-go="accept:Q01"]').tap()
    assert p.input_value('#f1')=='8' and p.input_value('#notes')=='Mein Weg' and p.evaluate('currentStep===1')
    assert p.evaluate('!save.done.Q01&&prog("Q01").cleared===1&&save.avatar==="Otter"&&prog("Q01").help.includes(1)')
    p.locator('.stageHint summary').tap()
    assert p.locator('.stageHint .workLine').is_visible()
    p.locator('.stageHint summary').tap()
    assert not p.locator('.stageHint .workLine').is_visible()
    assert not err,err
    print('Previous save restored; fields, solutions, figures, hints, quest dependencies and validation rules unchanged.')
    b.close()

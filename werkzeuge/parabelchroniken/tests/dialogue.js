() => {
  const assert = (ok, text) => {
    if (!ok) throw Error(text);
  };
  let values = 0,
    questions = 0,
    stages = 0;
  const set = new Set();
  const readScene = (code, n) => {
    const panel = $('pane'),
      c = panel.querySelector('.content');
    assert(panel.querySelectorAll('.turn').length === n, code + ' speakers');
    assert(!panel.querySelector('.mine'), code + ' redundant scripted player statement');
    assert([...panel.querySelectorAll('details.quietDetails')].every((d) => !d.open), code + ' extra text open');
    assert(
      !panel.querySelector('.katex-error') && !/undefined|NaN|@\d+\.\d+@/.test(panel.innerText),
      code + ' invalid text',
    );
    assert(c.scrollWidth <= c.clientWidth + 3, code + ' overflow');
  };
  for (const [j, q] of stories.entries()) {
    const k = q.id;
    save = fresh();
    save.intro = save.started = true;
    save.avatar = avatars[j % 4];
    save.still = true;
    save.lights = Array.from({ length: q.r - 1 }, (_, i) => i + 1);
    for (const other of stories) if (other.r < q.r || q.deps.includes(other.id)) save.done[other.id] = true;
    resume();
    enter(q.r);
    assert(ready(q) && q.cues.length === tasks[k].length, k + ' script length');
    for (const line of [q.say, q.ask, q.reply, q.share, q.finish, ...q.cues, ...q.hints.flat()]) {
      const chunks = line.split('$');
      assert(
        chunks.length % 2 === 1 && chunks.every((text, i) => i % 2 || !text.includes('@')),
        k + ' math delimiter',
      );
    }
    for (const [, s, i] of q.share.matchAll(/@(\d+)\.(\d+)@/g)) {
      const f = tasks[k][s]?.fields[i];
      assert(f && !f.options && Number.isFinite(f.ans), k + ' value reference');
      values++;
    }
    offer(q);
    readScene(k, 1);
    const briefWords = shortBriefByQuest[k].split(/\s+/).length;
    assert(briefWords <= 19, k + ' brief too long: ' + briefWords);
    assert($('pane').innerText.includes(shortBriefByQuest[k]), k + ' missing task purpose');
    const background = [...$('pane').querySelectorAll('details')].find((d) => d.querySelector('summary')?.innerText === 'Mehr zur Geschichte');
    assert(background && !background.open && background.textContent.includes(q.ask) === false, k + ' optional story');
    background.querySelector('summary').click();
    assert(background.open && background.innerText.includes(q.say.split('$')[0].trim().slice(0, 30)), k + ' story unavailable');
    background.querySelector('summary').click();
    assert(!answerLine(q) && !save.progress[k] && !save.done[k], k + ' premature answer');
    assert(
      $('pane')
        .querySelector('[data-go="accept:' + k + '"]')
        .innerText.trim() === 'Aufgabe starten',
      k + ' action',
    );
    route('accept:' + k);
    const p = prog(k);
    p.drafts[0] = ['7/3'];
    for (const [i, [who, topic, words, ask]] of q.hints.entries()) {
      assert(!set.has(ask), k + ' repeated question');
      set.add(ask);
      tipMenu();
      assert($('pane').innerText.includes(topic), k + ' missing subject');
      route('tip:' + k + ':' + i);
      readScene(k + ' ' + who, 1);
      assert($('pane').querySelector('.turn:not(.mine) canvas').dataset.npc === who, k + ' helper');
      route('work:' + k);
      assert(!p.cleared && !save.done[k] && p.drafts[0][0] === '7/3', k + ' hint progress');
      questions++;
    }
    offer(q);
    readScene(k + ' resume', 1);
    assert($('pane').innerText.includes('Dein Entwurf ist gespeichert.'), k + ' return');
    route('accept:' + k);
    for (const [i, t] of tasks[k].entries()) {
      const pane = $('pane');
      assert(pane.querySelector('.taskInstruction')?.innerText.trim(), k + ' task missing');
      const stageHint = pane.querySelector('details.stageHint');
      assert(stageHint && !stageHint.open && stageHint.querySelector('.workLine canvas').dataset.npc === q.npc, k + ' cue');
      assert(pane.querySelector('.taskInstruction').compareDocumentPosition(stageHint) & Node.DOCUMENT_POSITION_FOLLOWING, k + ' task not first');
      stageHint.querySelector('summary').click();
      assert(stageHint.open, k + ' hint cannot open');
      stageHint.querySelector('summary').click();
      p.drafts[i] = t.fields.map((f) => String(f.ans));
      if (k === 'Q02' && i === 4) p.drafts[i][2] = '7/2';
      if (k === 'SQ09') p.drafts[i][2] = '1,375';
      if (k === 'SQ18' && i === 0) p.drafts[i] = ['1', '-7', '-4', '1', '2', '-4'];
      check();
      assert(p.cleared === i + 1, k + ' correct input');
      stages++;
      if (i + 1 < tasks[k].length) route('next');
    }
    assert(!answerLine(q), k + ' early handover');
    submit();
    readScene(k + ' result', 0);
    assert($('pane').querySelector('.resultSummary'), k + ' summarized results');
    const reply = () =>
      Array.from($('pane').querySelectorAll('.resultSummary annotation'), (v) => v.textContent).join('|');
    if (k === 'Q02') assert(reply().includes('\\frac{7}{2}'), reply());
    if (k === 'SQ09') assert(reply().includes('1{,}375'), reply());
    if (k === 'SQ18') assert(reply() === 'x=-7|x=2', reply());
    const old = reply();
    review(k);
    assert(reply() === old, k + ' review');
  }
  save = fresh();
  save.started = save.intro = true;
  resume();
  for (let r = 1; r <= 6; r++) {
    enter(r);
    for (const q of mandatory(r)) save.done[q.id] = true;
    openCheck(r);
    readScene('L' + r, 1);
    assert(!save.progress['L' + r], 'light unlocked');
    route('work:L' + r);
    assert(!$('pane').querySelector('.stageHint').open && $('pane').querySelector('.workLine canvas').dataset.npc === lampScenes[r][0], 'lamp cue');
    save.lights.push(r);
  }
  enter(0);
  finale();
  readScene('finale', 1);
  for (const name of groups[7].filter((n) => n !== 'Venn'))
    assert(villageGreeting(name), 'epilogue ' + name);
  return { missions: stories.length, questions, stages, values };
};

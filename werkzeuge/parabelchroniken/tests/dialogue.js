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
    assert(panel.querySelector('.mine .portrait').dataset.npc === save.avatar, code + ' wrong avatar');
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
    readScene(k, 3);
    assert(!answerLine(q) && !save.progress[k] && !save.done[k], k + ' premature answer');
    assert(
      $('pane')
        .querySelector('[data-go="accept:' + k + '"]')
        .innerText.trim() === q.action,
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
      readScene(k + ' ' + who, 2);
      assert($('pane').querySelector('.turn:not(.mine) canvas').dataset.npc === who, k + ' helper');
      route('work:' + k);
      assert(!p.cleared && !save.done[k] && p.drafts[0][0] === '7/3', k + ' hint progress');
      questions++;
    }
    offer(q);
    readScene(k + ' resume', 2);
    assert($('pane').querySelector('.mine').innerText.includes(q.hints[1][0]), k + ' return');
    route('accept:' + k);
    for (const [i, t] of tasks[k].entries()) {
      assert($('pane').querySelector('.workLine canvas').dataset.npc === q.npc, k + ' cue');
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
    readScene(k + ' result', 2);
    const reply = () =>
      Array.from($('pane').querySelectorAll('.mine annotation'), (v) => v.textContent).join('|');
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
    readScene('L' + r, 3);
    assert(!save.progress['L' + r], 'light unlocked');
    route('work:L' + r);
    assert($('pane').querySelector('.workLine canvas').dataset.npc === lampScenes[r][0], 'lamp speaker');
    save.lights.push(r);
  }
  enter(0);
  finale();
  readScene('finale', 3);
  for (const name of groups[7].filter((n) => n !== 'Venn'))
    assert(villageGreeting(name), 'epilogue ' + name);
  return { missions: stories.length, questions, stages, values };
};

() => {
  const assert = (val, msg) => {
    if (!val) throw Error(msg);
  };
  const overflow = new Set(),
    hints = new Set();
  let steps = 0,
    controls = 0;
  const verify = (k, i) => {
    const el = document.querySelector('.content');
    if (el && el.scrollWidth > el.clientWidth + 3) overflow.add(k + ' #' + (i + 1));
    assert(!$('pane').innerText.includes('undefined'), k + ' undefined');
  };
  const solve = (k) => {
    const q = story(k);
    if (q) {
      assert(ready(q), k + ' prerequisites');
      assert(groups[q.r].includes(q.npc), k + ' NPC');
      assert(
        q.hints.length === 2 && new Set([q.npc, ...q.hints.map((h) => h[0])]).size === 3,
        k + ' tip roster',
      );
      offer(q);
      verify(k, -1);
    }
    startWork(k);
    assert(currentKey === k, k + ' cannot enter');
    if (q) {
      q.hints.forEach(([who, loc, words], i) => {
        assert(groups[q.r].includes(who) && tipFor(who)?.id === k, k + ' ' + who);
        hints.add(k + i);
        prose(words);
        if (stories.indexOf(q) % 3 > i) {
          showTip(k, i, 'world');
          startWork(k);
        }
      });
    }
    const p = prog(k),
      ts = dataFor(k);
    ts.forEach((t, i) => {
      let tag = k + ' #' + i;
      assert(currentStep === i, tag + ' transition');
      verify(k, i);
      check();
      submit();
      assert(!p.cleared || p.cleared === i, tag + ' blank');
      assert(!save.done[k], tag + ' premature completion');
      const a = t.fields.map((f) => String(f.ans));
      assert(!grade(t, a).reason, tag + ' reference ' + grade(t, a).reason + ' ' + a.join(','));
      assert(grade(t, []).reason, tag + ' empty answers');
      const wrong = t.fields.map((f) => (f.options ? f.options[1] : '0/0'));
      assert(grade(t, wrong).reason, tag + ' rejects invalid answers');
      t.fields.forEach((f, j) => {
        controls++;
        if (f.options) {
          for (let o of f.options) prose(o);
          let b = document.querySelector('[data-go="select:' + j + ':0"]');
          assert(b, tag + ' choice');
          b.click();
        } else {
          let el = $('f' + j);
          assert(el, tag + ' field');
          el.value = a[j].replace('.', ',');
          el.dispatchEvent(new Event('input', { bubbles: true }));
        }
      });
      check();
      assert(p.cleared === i + 1, tag + ' UI check ' + $('response').innerText);
      verify(k, i);
      if (i + 1 < ts.length) route('next');
      steps++;
    });
    submit();
    assert(save.done[k], k + ' finish');
    verify(k, -1);
    review(k);
    verify(k, -1);
    dismiss();
  };
  save = fresh();
  save.intro = true;
  save.started = true;
  resume();
  startWork('Q15-A');
  assert(!save.progress['Q15-A'], 'unlocked final chapter');
  for (let r = 1; r < 7; r++) {
    enter(r);
    assert(!lightsReady(r), 'premature light');
    let list = mandatory(r);
    if (r === 5) list.reverse();
    if (innerWidth > 700) {
      const id = list[0].id;
      offer(list[0]);
      route('before:' + id);
      assert(currentKey === 'B' + r, 'entry test');
      check();
      assert(!save.samples['B' + r], 'blank baseline');
      let t = dataFor(currentKey)[0],
        p = progressOf();
      p.drafts[0] = t.fields.map((f) => String(f.ans));
      if (r % 2) p.drafts[0][0] = '0';
      check();
      assert(!canBegin(r) && !save.progress[id] && !save.done[id], 'baseline granted progress');
      assert(firstTry('B' + r) === (r % 2 ? 'noch nicht gelöst' : 'gelöst'), 'baseline result');
    }
    for (let q of list) solve(q.id);
    assert(lightsReady(r), 'missing light');
    solve('L' + r);
  }
  assert(fest() && completed(false) === 22 && completed(true) === 0, 'campaign');
  gallery();
  verify('gallery', 0);
  for (let q of stories.filter((q) => q.side)) {
    enter(q.r);
    solve(q.id);
  }
  const raw = JSON.stringify(save);
  restore(raw);
  assert(
    fest() && completed(false) === 22 && completed(true) === 18,
    'restore ' + JSON.stringify(save.done),
  );
  assert(!report().includes('undefined'), 'report');
  for (let r = 1; r <= 6; r++) {
    assert(firstTry('L' + r) === 'gelöst', 'transfer restore');
    assert(
      firstTry('B' + r) === (innerWidth <= 700 ? '–' : r % 2 ? 'noch nicht gelöst' : 'gelöst'),
      'entry restore',
    );
  }
  for (let id of [1, 2, 3]) {
    episode(id);
    verify('episode', id);
  }
  assert(!grade(tasks['Q14-C'][0], ['-1/50', '20', '8', 'Linkes Ende']).reason, 'bridge origin');
  assert(grade(tasks['Q14-C'][0], ['-1/50', '20', '8', 'Mitte']).reason, 'wrong origin');
  assert(!grade(tasks['Q14-E'][1], [1.5, 21, 31.5, 8, 8, 64]).reason, 'different fence');
  stats();
  journal();
  atelier();
  gallery();
  verify('gallery', 1);
  dismiss();
  const cheat = JSON.parse(raw);
  cheat.progress.Q01.drafts[0][0] = '-18';
  restore(JSON.stringify(cheat));
  assert(!fest() && !save.done.Q01 && !save.done.Q02, 'unchecked imported progress');
  restore(raw);
  for (let r = 1; r <= 6; r++)
    for (let seed = 0; seed < 67; seed++) {
      const t = transfer(r, seed);
      assert(
        !grade(
          t,
          t.fields.map((f) => String(f.ans)),
        ).reason,
        'transfer ' + seed + ' ' + r,
      );
    }
  assert(grade(tasks['Q15-C'][0], [1, 2, 3, '2/2', 2, 3, 2, 2, 3]).reason, 'duplicate');
  assert(eq(readNum('−0,5'), readNum('-1/2')), 'decimals');
  assert(
    grade(tasks.Q13[2], [2, 3]).reason &&
      grade(tasks.Q13[0], ['']).reason &&
      !grade(tasks.Q13[0], ['0']).reason,
    'root count',
  );
  enter(0);
  paintWorld(0);
  persist();
  assert(!overflow.size, 'overflow ' + [...overflow].join('/'));
  return {
    steps,
    controls,
    hints: hints.size,
    main: completed(false),
    side: completed(true),
    lights: save.lights,
    overflow: [...overflow],
  };
};

({ reverse = false } = {}) => {
  const ok = (q, k) => {
    if (!q) throw Error(k);
  };
  const solutions = [
    null,
    [0, 2, 8, 24, 7],
    [0, 2, 1, 2],
    [0, 0, 0, 1, 2],
    [0, 1, 2],
    [24, 24, 6, 2, 11, 8],
    [0, 1, 2],
    [0, 1, 2, 3],
    [0, 1, 1, 2, 3],
    [0, 3, 5],
    [4, 0, 1, 2, 3],
    [1, 1, 1, 2],
    [0, 1, 3, 4, 6, 5, 3, 2, 0],
  ];
  const tap = (a) => {
    let b = document.querySelector('#pane [data-go="' + a + '"]');
    ok(b && !b.disabled, 'no button ' + a + ' at ' + activePlay);
    b.click();
  };
  const verify = (k) => {
    const box = $('pane').querySelector('.content');
    ok(box.scrollWidth <= box.clientWidth + 3, k + ' overflow ' + box.scrollWidth + ' > ' + box.clientWidth);
    ok(!/undefined|NaN|\[object Object\]/.test(box.innerText), k + ' text');
  };
  const math = () =>
    JSON.stringify([save.progress, save.lights, save.done, save.active, save.keeps, save.samples]);
  const mathBefore = math();
  ok(
    stories.every((q) => keepsakeArt[q.id]),
    'missing souvenir',
  );
  ok(new Set(plays.slice(1).map((p) => p[0])).size === 12, 'duplicate hosts');
  ok(!playAccess(0), 'invalid game');
  save.theater = emptyTheater();
  const order = Array.from({ length: 12 }, (_, j) => j + 1).filter(playAccess);
  ok(lesson ? order.length === 2 : order.length === 12, 'access');
  if (reverse) order.reverse();
  for (let i of order) {
    const [who, , , intro, , helper] = plays[i],
      r = playRegion(i);
    ok(groups[r].includes(who) && groups[r].includes(helper), i + ' location');
    enter(r);
    talk(who);
    tap('act:' + i);
    verify(i);
    ok(!minePlay(i), 'unexpected gift');
    tap('playHint');
    ok($('pane').innerText.includes(helper), i + ' helper');
    tap('playHint');
    if (i === 5) ok(stageContext(5).includes(minePlay(1) ? 'deine beiden' : 'Mustersatz'), 'wood trace');
    if (i === 12) ok(stageContext(12).includes(minePlay(11) ? 'deine Sternpause' : 'Kopie'), 'stars trace');
    tap('playMove:' + solutions[i][0]);
    tap('rewind');
    ok(!save.theater.drafts[i].length, 'undo');
    if (i === 1) {
      tap('playMove:5');
      ok(save.theater.drafts[i].length === 0, 'pillar');
    }
    if (i === 6) {
      tap('playMove:2');
      ok(!minePlay(i), 'empty train');
    }
    if (i === 12) {
      tap('playMove:0');
      tap('playMove:6');
      ok(save.theater.drafts[i].length === 1, 'skip stars');
    }
    tap('retryPlay');
    for (const [j, a] of solutions[i].entries()) {
      tap('playMove:' + a);
      ok(minePlay(i) === (j === solutions[i].length - 1), i + ' step ' + j);
    }
    verify('win ' + i);
    if (i === 2) {
      tap('record');
      for (let n of [2, 0, 1]) tap('playMove:' + n);
      tap('tune');
      ok(theaterCall().join('') === '201', 'custom song');
    }
    tap('retryPlay');
    ok(minePlay(i), 'lost gift');
    tap('playMove:' + solutions[i][0]);
    tap('theater');
    verify('book');
  }
  for (let j = 0; j < 4; j++) {
    curtain(j);
    verify('stage ' + j);
  }
  ok(math() === mathBefore, 'learning changed');
  const saved = JSON.stringify(save),
    items = JSON.stringify(save.theater);
  restore(saved);
  ok(JSON.stringify(save.theater) === items, 'story restore');
  ok(math() === mathBefore, 'math restore');
  const legacy = JSON.parse(saved);
  delete legacy.theater;
  restore(JSON.stringify(legacy));
  ok(!Object.keys(save.theater.gifts).length && math() === mathBefore, 'legacy');
  const bad = JSON.parse(saved);
  bad.theater.gifts[order[0]] = [777];
  restore(JSON.stringify(bad));
  ok(!minePlay(order[0]), 'invalid gift');
  restore(saved);
  return { order, gifts: Object.keys(save.theater.gifts).length };
};

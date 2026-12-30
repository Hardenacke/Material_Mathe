({ reverse }) => {
  const ok = (v, text) => {
    if (!v) throw Error(text);
  };
  const lessons = () =>
    JSON.stringify([
      save.progress,
      save.lights,
      save.done,
      save.samples,
      save.active,
      save.keeps,
      save.theater,
    ]);
  const validate = (k) => {
    const b = $('pane').querySelector('.content');
    ok(b && !/undefined|NaN|\[object Object\]/.test(b.innerText), k + ' text');
    ok(b.scrollWidth <= b.clientWidth + 4, k + ' overflows ' + b.scrollWidth + '/' + b.clientWidth);
  };
  const tap = (k) => {
    const b = $('pane').querySelector('[data-go="' + k + '"]');
    ok(b && !b.disabled, k + ' not available on ' + $('pane').querySelector('h2')?.innerText);
    b.click();
    validate(k);
  };
  save.still = true;
  const original = lessons(),
    full = fest() && !lesson;
  const all = country.filter(villageUnlocked);
  if (reverse) all.reverse();
  const names = Object.keys(occupations);
  ok(names.length === 33 && names.every((k) => personalNotes[k]), 'postcards incomplete');
  for (let r of all) {
    enter(r);
    roads();
    tap('vRoom:' + r);
    const h = houses[r];
    ok(groups[r].includes(h.host) && groups[r].includes(h.guest), h.room);
    tap('vRoomWalk:2');
    ok(!found(r), 'free shortcut');
    tap('vRoom:' + r);
    tap('vRoomWalk:0');
    ok(hasPart(r, 0) && grown().met.includes(h.host), h.host);
    tap('vDesk:' + r);
    tap('vPick:' + r + ':' + ((h.correct + 1) % 3));
    ok(!hasPart(r, 1), 'incorrect piece');
    tap('vPick:' + r + ':' + h.correct);
    ok(hasPart(r, 1) && grown().met.includes(h.guest), h.guest);
    tap('vBag:' + r);
    tap('vPart:' + r + ':' + r + '0');
    const first = all[0];
    if (r !== first) {
      tap('vPart:' + r + ':' + first + '1');
      tap('vJoin:' + r);
      ok(!grown().built.includes(r), 'mixed tools');
      tap('vPart:' + r + ':' + first + '1');
    }
    tap('vPart:' + r + ':' + r + '1');
    tap('vJoin:' + r);
    ok(grown().built.includes(r), 'recipe');
    tap('vRoom:' + r);
    tap('vRoomWalk:2');
    if (r !== first) {
      tap('vUse:' + r + ':' + first);
      ok(!found(r), 'wrong tool');
    }
    tap('vUse:' + r + ':' + r);
    ok(found(r) && $('pane').innerText.includes(h.keepsake), 'secret');
    tap('vDecor:0');
    tap('vFurniture:0:' + (r - 1));
    tap('vSlot:0:' + (r - 1));
    tap('vPet:0:2');
    ok(grown().house[r - 1] === r - 1 && grown().pet === 2, 'home');
    roads();
    tap('vFriends');
    tap('vFriend:' + h.host);
    tap('vSend:' + h.host + ':2');
    ok(bond(h.host) === 3 && $('pane').innerText.includes(personalNotes[h.host]), h.host + ' card');
  }
  const designs = {
    Q01: [0.5, 0, 1],
    'Q14-B': [-0.2, 3, 0],
    'Q14-C': [12, 4],
    'Q14-D': [-0.5, 3, 8],
    'Q14-E': [5],
  };
  const keys = Object.keys(fieldScenes).filter(fieldAllowed);
  for (let k of keys) {
    fieldIndex();
    tap('vModel:' + k + ':list');
    tap('vFieldAct:run');
    ok(!assessField(k, openDemo.values).ok, k + ' initial case');
    if (k === 'Q14-B' || k === 'Q14-C') {
      tap('vFieldAct:front');
      ok(openDemo.front, 'side');
      tap('vFieldAct:front');
    }
    designs[k].forEach((v, j) => {
      const a = $('fader' + j);
      a.value = v;
      a.dispatchEvent(new Event('input', { bubbles: true }));
    });
    tap('vFieldAct:run');
    ok(assessField(k, openDemo.values).ok, k + ' design');
    const prize = fieldScenes[k].reward;
    if (prize) {
      ok(furnishingOK(prize), 'earned miniature');
      editHouse(1);
      tap('vFurniture:1:' + prize);
      tap('vSlot:1:' + (prize - 10));
      ok(grown().house[prize - 4] === prize, 'garden');
    }
  }
  roads();
  tap('vQuest');
  tap('vLantern');
  tap('vShape:1');
  tap('vShade:3');
  if (full) {
    tap('vArch');
    tap('vMount');
    ok(!grown().arch, 'incorrect arch');
    const adjust = (j, n) => {
      const a = $('arch' + j);
      a.value = n;
      a.dispatchEvent(new Event('input', { bubbles: true }));
    };
    adjust(1, 3);
    adjust(0, -0.5);
    tap('vMount');
    ok(grown().arch[2] === 4, 'first arch');
    tap('vArch');
    adjust(2, 5);
    adjust(0, -0.75);
    tap('vMount');
    ok(grown().arch[2] === 5, 'second arch');
    tap('vLight');
    tap('curtain:0');
    for (let i = 0; i < 4; i++) {
      ok(document.querySelector('.seventhLight'), i + ' light');
      if (i < 3) tap('curtain:' + (i + 1));
    }
    ok(document.querySelector('.archScene') && $('pane').innerText.includes('Blüte'), 'lantern ending');
  } else {
    route('vLight');
    ok(!grown().lit && all.length === 1, 'limited ending');
  }
  roads();
  tap('vAir');
  tap('vWeather:1');
  tap('vDay:2');
  tap('vCycle');
  villageClock(185, 0, true);
  ok(grown().day === 2, 'pause');
  villageClock(185, 0, false);
  ok(grown().day === 3, 'cycle');
  tap('vCycle');
  for (let j = 0; j < 4; j++) {
    tap('vWeather:' + j);
    paintWorld(j);
  }
  ok(lessons() === original, 'unexpected progress change');
  const raw = JSON.stringify(save);
  restore(raw);
  ok(
    grown().found.length === all.length && grown().lit === full && grown().pet === 2 && grown().shape === 1,
    'restore workshop',
  );
  ok(
    grown().thanks.length === all.length && Object.keys(grown().models).length === keys.length,
    'restore cards and models',
  );
  if (full)
    ok(
      validArch(grown().arch) &&
        grown().items.length === 3 &&
        grown().house.slice(6, 9).join(',') === '10,11,12',
      'restore garden',
    );
  const broken = JSON.parse(raw);
  broken.plus.parts = [];
  broken.plus.house.fill(0);
  broken.plus.drawings.Q01 = [[0, 90000, 1]];
  broken.plus.gardenModels = {};
  restore(JSON.stringify(broken));
  ok(
    !grown().found.length &&
      !grown().built.length &&
      !grown().items.length &&
      !grown().drawings.Q01?.length &&
      grown().house.every((x) => x === -1),
    'invalid dependent objects',
  );
  delete broken.plus;
  restore(JSON.stringify(broken));
  ok(grown().met.length === 0 && fest() === full, 'legacy structure');
  restore(raw);
  skillPanel();
  validate('report');
  return { rooms: all.length, models: keys.length, light: grown().lit, designs: grown().items.length };
};

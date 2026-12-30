() => {
  const assert = (ok, why) => {
    if (!ok) throw new Error(why);
  };
  save = fresh();
  save.still = false;
  save.started = save.intro = true;
  resume();
  const names = new Set();
  let routes = 0,
    stops = 0,
    meetings = 0;
  for (let r = 0; r < 8; r++) {
    save.lights = r === 7 ? [1, 2, 3, 4, 5, 6] : [];
    enter(r % 7);
    const people = stageActors.filter((a) => a.job);
    assert(people.length === groups[r].length, 'missing role in ' + r);
    const phases = people.map(() => new Set()),
      frames = people.map(() => new Set());
    let exchanged = false;
    for (let i = 0; i < 2000; i++) {
      advanceVillage(0.05);
      if (i % 20 === 0) paintWorld(villageTime);
      if (!$('chatter').hidden) exchanged = true;
      people.forEach((a, j) => {
        names.add(a.name);
        phases[j].add(a.phase);
        if (a.walk) frames[j].add(a.frame);
        assert(validPos(a.x, a.y), a.name + ' outside floor');
        assert(story(a.job[3]) && activity(a).length > 4, a.name + ' missing task');
        for (let b of people.slice(j + 1)) {
          assert(Math.hypot(a.x - b.x, 0.71 * (a.y - b.y)) > 52, a.name + ' overlap ' + b.name);
        }
      });
    }
    assert(exchanged, 'quiet meeting in ' + r);
    meetings++;
    people.forEach((a, j) => {
      routes++;
      assert(phases[j].size === 4 && frames[j].size === 6, 'motion ' + a.name);
    });
    // In jeder Laufrichtung die Figur tatsächlich heranrufen.
    for (let a of people)
      for (const leg of [1, 3]) {
        let p = leg === 1 ? a.work + 0.48 * a.trip : a.work + a.trip + a.visit + 0.48 * a.trip;
        for (let person of people) if (person === a || (a.partner && person.partner)) person.clock = p;
        advanceVillage(0);
        assert(a.walk, a.name + ' not walking');
        const [x, y] = [a.x, a.y];
        walkTo(a.name);
        for (let i = 0; i < 140 && moveTo; i++) {
          tickPlayer(0.05);
          if ($('veil').hidden) advanceVillage(0.05);
          assert(x === a.x && y === a.y, a.name + ' ran away');
        }
        assert(
          !moveTo && !$('veil').hidden && Math.hypot(save.x - x, save.y - y) < 77,
          'failed approach ' + a.name,
        );
        dismiss();
        advanceVillage(0.05);
        assert(a.x !== x || a.y !== y, 'did not resume ' + a.name);
        stops++;
      }
    save.still = true;
    advanceVillage(0);
    paintWorld(0);
    const snapshot = people.map((a) => [a.x, a.y, a.time, a.frame, a.facing]);
    advanceVillage(1);
    assert(
      JSON.stringify(snapshot) ===
        JSON.stringify(people.map((a) => [a.x, a.y, a.time, a.frame, a.facing])) && $('chatter').hidden,
      'reduced motion ' + r,
    );
    residents();
    assert(document.querySelectorAll('#pane button.entry').length === people.length, 'roster ' + r);
    dismiss();
    save.still = false;
    for (const a of people) save.done[a.job[3]] = true;
    for (let i = 0; i < 140; i++) {
      advanceVillage(0.1);
      if (i % 10 === 0) paintWorld(villageTime);
    }
    assert(
      people.every((a) => a.completed),
      'post quest ' + r,
    );
    save.done = {};
  }
  assert(names.size === 33, 'cast');
  save = fresh();
  save.still = false;
  save.started = save.intro = true;
  enter(1);
  startWork('Q01');
  route('close');
  const lio = stageActors.find((z) => z.name === 'Lio');
  for (let z of stageActors.filter((a) => a.partner)) z.clock = z.work + z.trip * 0.5;
  advanceVillage(0);
  paintWorld(villageTime);
  const stationX = lio.ax + lio.side * 33,
    stationY = lio.ay - 10;
  world.dispatchEvent(
    new PointerEvent('pointerdown', {
      clientX: (stationX + cam.x) * cam.s,
      clientY: (stationY + cam.y) * cam.s,
    }),
  );
  assert(aim === 'Lio', 'desk click');
  for (let j = 0; j < 110 && moveTo; j++) {
    tickPlayer(0.05);
    if ($('veil').hidden) advanceVillage(0.05);
  }
  assert(prog('Q01').help.includes(0), 'tip not reached');
  route('work:Q01');
  assert(!save.done.Q01 && !save.lights.length && prog('Q01').cleared === 0, 'automatic progress');
  return { cast: names.size, routes, stops, meetings };
};

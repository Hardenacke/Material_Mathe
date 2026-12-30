// Zeit bleibt in Gesprächen und Werkstätten stehen. Alle Klangquellen entstehen lokal.
let localTime = 0,
  musicClock = 0,
  musicBeat = 0,
  musicGain = null;
function airPanel() {
  const v = grown();
  modal(
    'Unterwegs in Lumerin',
    'Himmel und Klang',
    '<p>Eine Tagesphase dauert drei Spielminuten. In Gesprächen hält die Zeit an. Alle Wege und Aufgaben sind bei jedem Wetter offen.</p><h3>Tageszeit</h3><div class="vWrap">' +
      dayNames.map((s, i) => btn(s, 'vDay:' + i, v.day === i ? 'chosen' : 'btn')).join('') +
      btn(v.cycle ? 'Zeit anhalten' : 'Zeit laufen lassen', 'vCycle', 'lite') +
      '</div><h3>Wetter</h3><div class="vWrap">' +
      skyNames.map((s, i) => btn(s, 'vWeather:' + i, v.weather === i ? 'chosen' : 'btn')).join('') +
      '</div><h3>Musik</h3><p class="small">Jeder Ort hat seine eigene Melodie. Bei den Rechenaufgaben und am Werktisch bleibt die Musik leise. Die Signaltöne stellst du getrennt im Menü ein.</p>' +
      btn(v.music ? 'Musik aus' : 'Musik an', 'vSound', 'btn', 'play'),
    btn('Menü', 'settings', 'btn') +
      ($('stage').hidden ? '' : btn('Entdecken', 'vRoads', 'lite')) +
      btn($('stage').hidden ? 'Zurück' : 'Zur Welt', 'close', 'primary'),
  );
}
function setAir(k, n) {
  const v = grown();
  if (k === 'vWeather') v.weather = n;
  if (k === 'vDay') {
    v.day = n;
    localTime = 0;
  }
  if (k === 'vSound') {
    v.music = !v.music;
    if (v.music) enableTheme();
    else muteTheme();
  }
  if (k === 'vCycle') v.cycle = !v.cycle;
  persist();
  airPanel();
  worldDirty = true;
}
function muteTheme() {
  if (musicGain && audio) {
    musicGain.gain.cancelScheduledValues(audio.currentTime);
    musicGain.gain.setTargetAtTime(0.00001, audio.currentTime, 0.04);
  }
}
function enableTheme() {
  if (!grown().music) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    if (!musicGain) {
      musicGain = audio.createGain();
      musicGain.gain.value = 0.0001;
      musicGain.connect(audio.destination);
    }
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    musicGain.gain.setTargetAtTime(0.19, audio.currentTime, 0.12);
  } catch {
    grown().music = false;
    toast('Musik ist in diesem Browser nicht verfügbar.');
  }
}
window.addEventListener(
  'pointerdown',
  () => {
    if (grown().music && (!audio || audio.state === 'suspended' || !musicGain)) enableTheme();
  },
  { passive: true },
);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) muteTheme();
  else if (grown().music) enableTheme();
});
const melodies = [
  [0, 4, 7, 9, 7, null, 4, 2, 0, null, 7, 4, 2, -3, 0, null],
  [0, 4, 7, 12, 9, null, 7, 4, 2, 7, 4, 2, 0, null, 4, null],
  [12, 7, 4, 7, 9, 4, 2, null, 7, 11, 14, 11, 7, 4, 2, null],
  [0, 7, 12, 14, 16, null, 12, 9, 4, 7, 9, 7, 4, null, 0, null],
  [4, null, 0, 2, 4, 7, null, 4, 2, null, -3, 0, 2, null, 0, null],
  [7, 4, 7, 9, 12, null, 9, 7, 4, 2, 0, 4, 7, null, 2, null],
  [12, null, 16, 19, null, 14, 12, 7, null, 4, 9, null, 7, 4, 0, null],
  [0, 4, 7, 9, 12, 11, 9, 7, 4, 7, 12, 16, 14, 11, 12, null],
];
function musicStep(ms, paused) {
  if (!grown().music || !musicGain || audio.state !== 'running' || document.hidden || ms < musicClock) return;
  const r = artIndex(save.r),
    idx = musicBeat++ % 16,
    voice = melodies[r][idx];
  musicClock = ms + [490, 440, 355, 490, 580, 382, 605, 357][r] * (paused ? 1.18 : 1);
  const note = (pitch, duration, volume, type) => {
    const t = audio.currentTime,
      osc = audio.createOscillator(),
      gain = audio.createGain();
    osc.type = type;
    osc.frequency.value = 261.6256 * 2 ** ((pitch + [0, 2, 0, 5, -3, -5, 2, 0][r]) / 12);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume * (paused ? 0.32 : 1), t + 0.038);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(musicGain);
    osc.start(t);
    osc.stop(t + duration + 0.01);
  };
  if (voice !== null) {
    note(voice, 1.3, 0.16, r === 1 || r === 5 ? 'triangle' : 'sine');
    if (r === 2 || r === 3 || r === 6) note(voice + 12, 0.8, 0.038, 'sine');
  }
  if (idx % 4 === 0) note([-12, -15, -17, -19][idx / 4], 2, 0.13, 'sine');
}
function villageClock(dt, ms, paused) {
  musicStep(ms, paused);
  if (grown().cycle && !paused && !document.hidden) {
    localTime += dt;
    if (localTime >= 180) {
      grown().day = (grown().day + 1) % 4;
      localTime = 0;
      worldDirty = true;
      persist();
      toast(dayNames[grown().day] + ' in ' + regions[save.r]);
    }
  }
}
function atmosphere(g, t) {
  const v = grown(),
    night = v.day === 3;
  g.save();
  if (v.day !== 1) box2(g, 0, 0, 768, 550, ['#ffca7824', '', '#c74c2244', '#112c625f'][v.day]);
  if (v.day >= 2)
    for (let a of stageActors.filter((n) => n.job)) {
      let x = a.ax + a.side * 31,
        y = a.ay - 25;
      const grad = g.createRadialGradient(x, y, 0, x, y, 60);
      grad.addColorStop(0, night ? '#ffe37773' : '#ffc56656');
      grad.addColorStop(1, '#ffb93700');
      box2(g, x - 60, y - 60, 120, 120, grad);
    }
  if (v.weather === 1) {
    box2(g, 0, 0, 768, 540, '#2c496532');
    for (let j = 0; j < 90; j++) {
      let x = (((j * 169 - t * 52) % 768) + 768) % 768,
        y = (j * 107 + t * 192) % 520;
      stroke2(g, x, y, x - 3, y + 10, '#c8f4ff91', 1);
    }
  }
  if (v.weather === 2)
    for (let j = 0; j < 30; j++) {
      let x = ((j * 121 + t * 26) % 768) + Math.sin(j * 1.6 + t) * 10,
        y = (j * 83 + t * 19) % 523;
      oval2(g, x, y, 3.8, 1.6, j % 3 ? '#ffc861' : '#c55d35');
    }
  if (v.weather === 3)
    for (let j = 0; j < 8; j++)
      oval2(g, ((j * 193 + t * 15) % 1280) - 192, 85 + j * 52, 370, 66, '#feffe921');
  if (v.lit && save.r === 0) {
    const [x, y] = benchLocation(),
      c = homeColors[v.theme];
    oval2(g, x - 18, y - 12, 31 + 3 * Math.sin(t * 2), 28, c + '66');
    box2(g, x - 27, y - 21, 18, 19, c);
    oval2(g, x - 18, y - 12, 6, 7, '#fff4bf');
    box2(g, x - 26, y - 25, 17, 4, '#613c35');
    if (v.shape === 1) oval2(g, x - 18, y - 12, 3, 3, c);
    else stroke2(g, x - 23, y - 13, x - 13, y - 12, c, 3);
  }
  g.restore();
}

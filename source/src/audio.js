let ctx = null;
let master = null;
let noiseBuf = null;
let amb = null;
let vol = 0.8;
let scareLevel = 2;
let ambTimer = null;
let hbLoop = null;
const files = {};
const loading = {};
const SFX_FILES = [
  'scream',
  'jumpscare',
  'step',
  'run',
  'door_open',
  'creak',
  'correct',
  'wrong',
  'hint',
  'revive',
  'lamp',
  'heartbeat',
  'killer_power',
  'alarm',
  'body_found',
  'exit_open',
  'time_warning',
  'escape',
  'win',
  'lose',
];
const THUNDER = {
  graveyard: [
    [13.57, 1],
    [17.48, 0.55],
    [86.38, 0.4],
    [105.97, 0.5],
    [109.41, 0.4],
    [113.79, 0.35],
    [133.72, 0.7],
    [136.94, 0.95],
    [157.64, 0.4],
    [163.07, 0.4],
    [202.65, 0.5],
    [208.9, 0.4],
    [282.34, 0.45],
    [345.99, 0.35],
    [379.41, 0.85],
    [383.33, 0.5],
    [386.48, 0.45],
    [390.07, 0.4],
    [427.77, 0.35],
    [431.04, 0.38],
  ],
};
const STRIKE_CRACK = 1.78;
let stormCb = null;
const strikeInfo = {};
function onStormFlash(n) {
  stormCb = n;
}
const MUSIC_ALIAS = {
  cabin: 'school',
  hospital: 'school',
  mansion: 'school',
  school: 'hospital',
  asylum: 'hospital',
  hotel: 'mansion',
  bunker: 'school',
  carnival: 'mansion',
  ship: 'asylum',
  mall: 'carnival',
  museum: 'mansion',
  train: 'bunker',
};
function initAudio() {
  if (ctx) {
    ctx.state === 'suspended' && ctx.resume();
    return;
  }
  let AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = vol;
  master.connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  let d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  SFX_FILES.forEach(loadFile);
}
function loadFile(name) {
  return (
    loading[name] ||
      (loading[name] = fetch(name + '.mp3')
        .then((r) => {
          if (!r.ok || !(r.headers.get('content-type') || '').includes('audio')) throw new Error('missing');
          return r.arrayBuffer();
        })
        .then((b) => ctx.decodeAudioData(b))
        .then((buf) => ((files[name] = buf), buf))
        .catch(() => null)),
    loading[name]
  );
}
const hasFile = (n) => !!files[n];
const audioInfo = () => ({
  loaded: Object.keys(files),
  music: !!(amb && amb.music),
  escape: !!(amb && amb.escape),
  ducked: !!(amb && amb.ducked),
  state: ctx && ctx.state,
  ph: amb && amb.t0 != null ? (ctx.currentTime - amb.t0) % amb.dur : null,
  dur: amb && amb.dur,
  thunder: !!(amb && amb.thunder),
  lobby: !!lob,
  lat: ctx ? soundDelay() : 0,
  late: amb && amb.late,
  strike: strikeInfo,
});
let muted = false;
function setVolume(v) {
  vol = v;
  master && !muted && (master.gain.value = v);
}
function setMuted(n) {
  muted = n;
  master && (master.gain.value = n ? 0 : vol);
}
function setScare(s) {
  scareLevel = s;
}
function pan(p) {
  if (!ctx.createStereoPanner) return null;
  let n = ctx.createStereoPanner();
  return ((n.pan.value = Math.max(-1, Math.min(1, p || 0))), n);
}
function out(node, p) {
  let pn = pan(p);
  pn ? (node.connect(pn), pn.connect(master)) : node.connect(master);
}
function tone(type, f0, f1, dur, g, p, delay) {
  if (!ctx) return;
  let t = ctx.currentTime + (delay || 0);
  let o = ctx.createOscillator();
  let gn = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
  gn.gain.setValueAtTime(1e-4, t);
  gn.gain.exponentialRampToValueAtTime(g, t + Math.min(0.03, dur / 4));
  gn.gain.exponentialRampToValueAtTime(1e-4, t + dur);
  o.connect(gn);
  out(gn, p);
  o.start(t);
  o.stop(t + dur + 0.05);
}
function noise(dur, ftype, f0, f1, g, p, delay, q) {
  if (!ctx) return;
  let t = ctx.currentTime + (delay || 0);
  let s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  let f = ctx.createBiquadFilter();
  f.type = ftype;
  f.Q.value = q || 1;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  let gn = ctx.createGain();
  gn.gain.setValueAtTime(1e-4, t);
  gn.gain.exponentialRampToValueAtTime(g, t + Math.min(0.04, dur / 3));
  gn.gain.exponentialRampToValueAtTime(1e-4, t + dur);
  s.connect(f);
  f.connect(gn);
  out(gn, p);
  s.start(t, Math.random());
  s.stop(t + dur + 0.05);
}
function playFile(name, g, o) {
  o = o || {};
  let b = files[name];
  if (!b || !ctx) return null;
  let s = ctx.createBufferSource();
  s.buffer = b;
  s.loop = !!o.loop;
  o.rate && (s.playbackRate.value = o.rate);
  let gn = ctx.createGain();
  let t = ctx.currentTime;
  return (
    o.dur != null
      ? (gn.gain.setValueAtTime(0, t),
        gn.gain.linearRampToValueAtTime(g, t + 0.02),
        gn.gain.setValueAtTime(g, t + Math.max(0.03, o.dur - 0.05)),
        gn.gain.linearRampToValueAtTime(0, t + o.dur))
      : (gn.gain.value = g),
    s.connect(gn),
    out(gn, o.pan),
    o.dur != null ? s.start(0, o.offset || 0, o.dur) : s.start(0, o.offset || 0),
    {
      s: s,
      gn: gn,
    }
  );
}
const sfx = {
  step(v, p) {
    let k = v ?? 1;
    if (files.step) {
      playFile('step', 0.7 * k, {
        offset: Math.random() * Math.max(0.1, files.step.duration - 0.5),
        dur: 0.4,
        pan: p,
        rate: 0.92 + Math.random() * 0.16,
      });
      return;
    }
    noise(0.09, 'bandpass', 380, 160, 0.05 * k, p);
  },
  run() {
    playFile('run', 0.8) || tone('sine', 400, 700, 0.3, 0.1);
  },
  door() {
    playFile('door_open', 0.8) || (tone('sawtooth', 90, 45, 0.7, 0.12), noise(0.7, 'lowpass', 500, 120, 0.15));
  },
  correct() {
    playFile('correct', 0.9) || sfx.chime();
  },
  wrong() {
    playFile('wrong', 0.9) || sfx.buzz();
  },
  hint() {
    playFile('hint', 0.9) || sfx.chime();
  },
  revive() {
    playFile('revive', 1) || sfx.chime();
  },
  lamp() {
    playFile('lamp', 0.8) || sfx.chime();
  },
  bark() {
    tone('sawtooth', 520, 200, 0.14, 0.12);
    tone('sawtooth', 540, 210, 0.14, 0.12, 0, 0.22);
  },
  chime() {
    tone('sine', 660, 660, 0.35, 0.12);
    tone('sine', 880, 880, 0.5, 0.12, 0, 0.12);
    tone('sine', 1320, 1320, 0.6, 0.1, 0, 0.24);
  },
  buzz() {
    tone('square', 140, 110, 0.45, 0.14);
    tone('square', 100, 80, 0.45, 0.1, 0, 0.05);
  },
  click() {
    tone('sine', 520, 400, 0.06, 0.06);
  },
  creak() {
    if (files.creak) {
      playFile('creak', 0.5, {
        rate: 0.85 + Math.random() * 0.3,
        pan: Math.random() * 2 - 1,
      });
      return;
    }
    noise(1.2 + Math.random(), 'bandpass', 300 + Math.random() * 300, 900 + Math.random() * 500, 0.05, Math.random() * 2 - 1, 0, 14);
  },
  thud() {
    tone('sine', 70, 35, 0.35, 0.2, Math.random() * 2 - 1);
  },
  // low rumble for big waves and train tunnels
  rumble(secs) {
    noise(secs || 4, 'lowpass', 140, 70, 0.35);
    tone('sine', 48, 36, secs || 4, 0.16);
  },
  // fast low drum while the killer is chasing
  chaseBeat(n) {
    tone('sine', n % 2 ? 95 : 72, 38, 0.2, 0.42);
    if (n % 4 === 0) tone('sawtooth', n % 8 ? 116 : 110, n % 8 ? 116 : 110, 0.5, 0.05);
  },
  siren() {
    for (let i = 0; i < 2; i++) {
      tone('triangle', 420, 760, 1.1, 0.07, 0, i * 2.2);
      tone('triangle', 760, 420, 1.1, 0.07, 0, i * 2.2 + 1.1);
    }
  },
  coin() {
    tone('square', 988, 988, 0.08, 0.05);
    tone('square', 1319, 1319, 0.22, 0.05, 0, 0.08);
  },
  power() {
    [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, 0.16, 0.12, 0, i * 0.07));
  },
  pad(i) {
    tone('sine', [392, 494, 587, 784][i], [392, 494, 587, 784][i], 0.3, 0.14);
  },
  whisper() {
    for (let i = 0; i < 4; i++) noise(0.35, 'bandpass', 1500 + Math.random() * 1500, 2500, 0.05, Math.random() * 2 - 1, i * 0.3, 4);
  },
  killerNear() {
    playFile('killer_power', 0.7) || sfx.whisper();
  },
  heart() {
    tone('sine', 62, 38, 0.18, 0.28);
    tone('sine', 58, 36, 0.2, 0.22, 0, 0.2);
  },
  heartLoop(on2) {
    if (!on2) {
      if (hbLoop) {
        try {
          hbLoop.s.stop();
        } catch {}
        hbLoop = null;
      }
      return;
    }
    !hbLoop &&
      files.heartbeat &&
      (hbLoop = playFile('heartbeat', 0.9, {
        loop: true,
      }));
  },
  alarm() {
    if (!playFile('alarm', 0.8)) for (let i = 0; i < 6; i++) tone('square', i % 2 ? 520 : 760, i % 2 ? 520 : 760, 0.3, 0.07, 0, i * 0.3);
  },
  bodyFound() {
    playFile('body_found', 0.9) || (sfx.alarm(), sfx.gong());
  },
  exitAlarm() {
    playFile('exit_open', 0.8) || sfx.alarm();
  },
  warn() {
    playFile('time_warning', 0.9) || sfx.gong();
  },
  gong() {
    tone('sine', 110, 100, 2.2, 0.25);
    tone('sine', 220, 200, 1.8, 0.1);
    noise(1.5, 'bandpass', 500, 200, 0.08);
  },
  sting() {
    playFile('jumpscare', 1) ||
      (tone('sawtooth', 880, 700, 0.9, 0.22),
      tone('sawtooth', 933, 740, 0.9, 0.22),
      tone('sawtooth', 1250, 1e3, 0.9, 0.18),
      noise(0.9, 'highpass', 1500, 4e3, 0.3));
  },
  scream(v) {
    let m = v ?? 1;
    if (!playFile('scream', m)) {
      for (let k = 0; k < 3; k++)
        (tone('sawtooth', 700 + k * 90, 1500 + k * 120, 1.3, 0.16 * m, 0, k * 0.02), tone('sawtooth', 1100 + k * 50, 900, 1.1, 0.08 * m, 0, 0.25 + k * 0.03));
      noise(1.3, 'bandpass', 2200, 3200, 0.25 * m, 0, 0, 2);
      tone('sine', 120, 60, 1.4, 0.3 * m);
    }
  },
  escape() {
    playFile('escape', 1) || sfx.win();
  },
  win() {
    playFile('win', 0.9) || [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, 0.5, 0.15, 0, i * 0.16));
  },
  lose() {
    playFile('lose', 0.9) || [392, 330, 262, 196].forEach((f, i) => tone('sawtooth', f, f * 0.98, 0.7, 0.12, 0, i * 0.3));
  },
};
async function pickMusic(mapId) {
  let name = 'music_' + mapId;
  return (await loadFile(name)) ? name : ((name = 'music_' + (MUSIC_ALIAS[mapId] || 'school')), (await loadFile(name)) ? name : null);
}
const MUSIC_VOL = 0.5;
function startAmbient(mapId) {
  if ((stopLobby(), stopAmbient(), !ctx)) return;
  let nodes = [];
  let g = ctx.createGain();
  g.gain.value = 1e-4;
  g.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 4);
  g.connect(master);
  let lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 220;
  lp.connect(g);
  for (let f of [55, 55.7, 82.4]) {
    let o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = f;
    o.connect(lp);
    o.start();
    nodes.push(o);
  }
  let lfo = ctx.createOscillator();
  let lg = ctx.createGain();
  lfo.frequency.value = 0.12;
  lg.gain.value = 70;
  lfo.connect(lg);
  lg.connect(lp.frequency);
  lfo.start();
  nodes.push(lfo);
  let ws = ctx.createBufferSource();
  ws.buffer = noiseBuf;
  ws.loop = true;
  let wf = ctx.createBiquadFilter();
  wf.type = 'bandpass';
  wf.frequency.value = 400;
  wf.Q.value = 0.8;
  let wg = ctx.createGain();
  wg.gain.value = 0.03;
  let wl = ctx.createOscillator();
  let wlg = ctx.createGain();
  wl.frequency.value = 0.07;
  wlg.gain.value = 250;
  wl.connect(wlg);
  wlg.connect(wf.frequency);
  wl.start();
  ws.connect(wf);
  wf.connect(wg);
  wg.connect(master);
  ws.start();
  nodes.push(ws, wl);
  let me = {
    nodes: nodes,
    g: g,
    music: null,
    escape: null,
    ducked: false,
  };
  amb = me;
  THUNDER[mapId] && loadFile('thunder_strike');
  pickMusic(mapId).then((name) => {
    amb !== me ||
      !name ||
      ((me.music = playFile(name, 1e-4, {
        loop: true,
      })),
      me.music &&
        THUNDER[mapId] &&
        name === 'music_' + mapId &&
        ((me.t0 = ctx.currentTime), (me.dur = files[name].duration), (me.thunder = THUNDER[mapId]), armThunder(me, true)),
      me.music && (me.music.gn.gain.setTargetAtTime(me.ducked ? 0.12 : MUSIC_VOL, ctx.currentTime, 1.5), g.gain.setTargetAtTime(0.03, ctx.currentTime, 2)));
  });
  let loop = () => {
    if (amb === me) {
      if (scareLevel >= 1) {
        let r = Math.random();
        r < 0.4 ? sfx.creak() : r < 0.7 ? sfx.thud() : scareLevel >= 2 && sfx.whisper();
      }
      ambTimer = setTimeout(loop, 6e3 + Math.random() * 12e3);
    }
  };
  ambTimer = setTimeout(loop, 4e3);
}
const soundDelay = () => Math.min(0.3, (ctx && (ctx.outputLatency || ctx.baseLatency)) || 0);
function armThunder(n, e) {
  if (amb !== n || !n.thunder) return;
  let t = n.thunder;
  let i = (ctx.currentTime - n.t0) % n.dur;
  e && ((n.idx = t.findIndex((c) => c[0] > i + 0.05)), n.idx < 0 && (n.idx = 0));
  let s = t[n.idx][0] - i;
  s < -0.5 && (s += n.dur);
  let r = soundDelay();
  let o = t[n.idx][1];
  n.idx = (n.idx + 1) % t.length;
  clearTimeout(n.thTimer);
  let a = Math.max(0, (s + r) * 1e3 - 20);
  n.due = performance.now() + a;
  n.thTimer = setTimeout(() => {
    amb === n && ((n.late = Math.round(performance.now() - n.due)), stormCb && stormCb(o), armThunder(n, false));
  }, a);
}
function thunderStrike() {
  if (!ctx) {
    stormCb && stormCb(1);
    return;
  }
  let n = soundDelay();
  if (!files.thunder_strike) {
    sfx.thud();
    setTimeout(() => stormCb && stormCb(0.8), 150);
    return;
  }
  playFile('thunder_strike', 0.95);
  let e = Math.max(0, (STRIKE_CRACK + n) * 1e3 - 20);
  let t = performance.now() + e;
  strikeInfo.set = performance.now();
  setTimeout(() => {
    strikeInfo.late = Math.round(performance.now() - t);
    stormCb && stormCb(1);
  }, e);
}
let lob = null;
let lobWanted = false;
async function startLobby() {
  lobWanted = true;
  !(!ctx || lob) &&
    (!(await loadFile('music_lobby')) ||
      !lobWanted ||
      lob ||
      ((lob = playFile('music_lobby', 1e-4, {
        loop: true,
      })),
      lob && lob.gn.gain.setTargetAtTime(0.4, ctx.currentTime, 1.5)));
}
function stopLobby() {
  if (((lobWanted = false), !lob)) return;
  let n = lob;
  lob = null;
  n.gn.gain.setTargetAtTime(1e-4, ctx.currentTime, 0.4);
  setTimeout(() => {
    try {
      n.s.stop();
    } catch {}
  }, 1800);
}
function duck(on2) {
  amb && ((amb.ducked = on2), amb.music && amb.music.gn.gain.setTargetAtTime(on2 ? 0.12 : amb.escape ? 0.1 : MUSIC_VOL, ctx.currentTime, 0.4));
}
async function escapeMusic() {
  let me = amb;
  !me ||
    me.escape ||
    !(await loadFile('music_escape')) ||
    amb !== me ||
    ((me.escape = playFile('music_escape', 1e-4, {
      loop: true,
    })),
    me.escape && me.escape.gn.gain.setTargetAtTime(0.55, ctx.currentTime, 1),
    me.music && me.music.gn.gain.setTargetAtTime(0.08, ctx.currentTime, 1));
}
// faster music in the final minutes. Not on the thunder map: its flashes must stay in step with the sound.
function setMusicRate(r) {
  if (amb && amb.music && !amb.thunder && ctx) amb.music.s.playbackRate.setTargetAtTime(r, ctx.currentTime, 0.8);
}
function stopAmbient() {
  if ((clearTimeout(ambTimer), sfx.heartLoop(false), !!amb)) {
    for (let n of amb.nodes)
      try {
        n.stop();
      } catch {}
    try {
      amb.g.disconnect();
    } catch {}
    clearTimeout(amb.thTimer);
    for (let m of [amb.music, amb.escape])
      if (m)
        try {
          m.s.stop();
        } catch {}
    amb = null;
  }
}
export {
  onStormFlash,
  initAudio,
  setMuted,
  sfx,
  startLobby,
  setScare,
  stopAmbient,
  startAmbient,
  escapeMusic,
  thunderStrike,
  duck,
  setMusicRate,
  setVolume,
  hasFile,
  audioInfo,
};

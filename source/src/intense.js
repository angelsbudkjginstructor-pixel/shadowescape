// =====================================================================
// STUDENT INTENSE  (runs on each student's laptop)
// Shows hiding spots, chases, the sprint bar and the final 2 minutes.
// The Calm setting has no red light, no siren and no chase music.
// =====================================================================
import { Color } from 'three';

const RUN = { secs: 2.5, wait: 14, boost: 1.5 }; // sprint: how long, how long to rest, how fast

export function createIntenseUI(c) {
  const { ST, V, $, send, toast, esc, flash, sfx, scareLvl, showBanner, setMusicRate } = c;
  const I = { on: false, hide: null, chase: false, fin: false, run: 0, rest: 0, beat: 0, siren: 0, red: 0 };
  const RED = new Color(0xff2a1a);

  // ---------- hiding ----------
  function nearest() {
    if (I.hide) return { kind: 'unhide', only: true, d: 0, text: '🚪 Press <b>E</b> – Come out' };
    if (!I.on || ST.ghost) return null;
    let best = null;
    for (const s of ST.map.hides) {
      const d = Math.hypot(ST.pos.x - s.ox, ST.pos.z - s.oz);
      if (d < 1.7 && (!best || d < best.d)) best = { kind: 'hide', id: s.id, d, text: ST.role === 'killer' ? '👀 Press <b>E</b> – CHECK this ' + s.name : '🚪 Press <b>E</b> – HIDE in this ' + s.name };
    }
    return best;
  }
  function interact(n) {
    if (n.kind === 'unhide') send({ t: 'unhide' });
    else if (n.kind === 'hide') send({ t: ST.role === 'killer' ? 'check' : 'hide', id: n.id });
    else return false;
    return true;
  }
  function onHidden(m) {
    const s = ST.map.hides[m.id];
    I.hide = { s, end: performance.now() + m.max * 1000, max: m.max };
    ST.pos.x = s.x + s.dx * 0.56; // the eyes are at the gaps in the door
    ST.pos.z = s.z + s.dz * 0.56;
    ST.yaw = s.yaw;
    ST.pitch = 0;
    sfx.door();
    $('hidefx').style.display = 'block';
    toast('🤫 <b>You are hiding.</b> Stay quiet! Do not stay too long.', 2600, 'good');
  }
  function onUnhide(m) {
    I.hide = null;
    $('hidefx').style.display = 'none';
    ST.pos.x = m.x;
    ST.pos.z = m.z;
    if (m.why === 'quiet') return;
    sfx.door();
    if (m.why === 'time') toast('😮‍💨 You cannot stay in there any longer. Run!', 2600, 'bad');
    if (m.why === 'found') { if (scareLvl() >= 1) { sfx.sting(); flash('#a00', 300); } toast('😱 <b>THE KILLER FOUND YOU! RUN!</b>', 3000, 'bad'); I.rest = 0; }
  }
  function onNoise(m) {
    if (m.me) { sfx.creak(); return toast('🔊 <b>CREAK!</b> The killer heard you. Come out soon!', 2600, 'bad'); }
    ST.pings.push({ x: m.x, z: m.z, t: 5 });
    sfx.creak();
    toast('👂 You hear a noise in the <b>' + esc(m.room) + '</b>…', 3000, 'bad');
  }
  // others only hear the door when they are near
  function onDoorSound(m) {
    const s = ST.map && ST.map.hides[m.id];
    if (s && Math.hypot(ST.pos.x - s.x, ST.pos.z - s.z) < 10) sfx.creak();
  }

  // ---------- chase ----------
  function onChase(m) {
    I.chase = m.on;
    if (m.on) {
      toast(I.rest > 0 ? '🏃 <b>THE KILLER IS CHASING YOU!</b> Run or hide!' : '🏃 <b>THE KILLER IS CHASING YOU!</b> Press <b>SPACE</b> to sprint!', 2800, 'bad');
      if (scareLvl() >= 1) sfx.sting();
    } else if (m.won) { sfx.hint(); toast('😮‍💨 <b>You got away!</b> +5 points', 2600, 'good'); }
  }
  function sprint() {
    if (!I.on || ST.ghost || ST.role === 'killer' || I.hide || I.run > 0) return;
    if (I.rest > 0) return toast('😮‍💨 You are tired. Rest ' + Math.ceil(I.rest) + ' s.', 1200);
    I.run = RUN.secs;
    sfx.run();
  }
  // how much faster / slower this student walks now (other speed powers do not add up)
  function speed(other) {
    if (ST.role === 'killer') return I.fin && !ST.ghost ? 1.1 : 1;
    return I.run > 0 && !other ? RUN.boost : 1;
  }

  // ---------- final minutes ----------
  function onFinal(m, quiet) {
    I.fin = m.on;
    I.siren = 0;
    setMusicRate(m.on && scareLvl() >= 1 ? 1.18 : 1);
    if (m.on && !quiet) showBanner('🔴 FINAL MINUTES!', ST.role === 'killer' ? 'All doors are open and you are faster. Catch them!' : 'ALL DOORS ARE OPEN! The killer is faster now. Finish and get out!', 5000);
  }

  // ---------- every drawn frame ----------
  function frame(dt, t) {
    const calm = scareLvl() < 1, play = ST.phase === 'play' && !ST.paused && !ST.onBreak;
    if (play) {
      if (I.run > 0) { I.run -= dt; if (I.run <= 0) { I.run = 0; I.rest = RUN.wait; } }
      else I.rest = Math.max(0, I.rest - dt);
    }
    if (I.hide) {
      // look around only a little from inside
      const y = I.hide.s.yaw, d = Math.atan2(Math.sin(ST.yaw - y), Math.cos(ST.yaw - y));
      ST.yaw = y + Math.max(-0.9, Math.min(0.9, d));
      ST.pitch = Math.max(-0.35, Math.min(0.35, ST.pitch));
    }
    // chase: a fast low drum and a red edge
    if (I.chase && play && !calm && (I.beat -= dt) <= 0) { I.beat = 0.29; I.n = (I.n || 0) + 1; sfx.chaseBeat(I.n); }
    $('chasefx').style.opacity = I.chase && play ? (calm ? 0.15 : 0.55 + 0.25 * Math.sin(t * 5)) : 0;
    // final minutes: slow red light (one swell every 2.5 s, never a flash) and a siren now and then
    const red = I.fin && !calm && !ST.ghost && ST.phase === 'play' ? 0.45 + 0.35 * Math.sin(t * 2.5) : 0;
    I.red += (red - I.red) * Math.min(1, dt * 3);
    if (V.hemi) {
      if (V.hemi !== I.hemi) { I.hemi = V.hemi; I.base = V.hemi.color.clone(); }
      V.hemi.color.copy(I.base).lerp(RED, I.red);
      V.hemi.intensity *= 1 + I.red * 0.8;
    }
    if (I.fin && play && !calm && (I.siren -= dt) <= 0) { I.siren = 18; sfx.siren(); }
  }
  // ---------- the sprint bar and the hiding clock ----------
  function hud() {
    const b = $('runbar'), show = I.on && ST.phase === 'play' && !ST.ghost && ST.role !== 'killer';
    b.style.display = show ? 'block' : 'none';
    if (show) {
      let k = 1, txt = '🏃 SPACE = sprint', cls = 'ok';
      if (I.hide) { k = Math.max(0, (I.hide.end - performance.now()) / 1000 / I.hide.max); txt = '🤫 Hiding'; cls = k < 0.5 ? 'low' : 'ok'; }
      else if (I.run > 0) { k = I.run / RUN.secs; txt = '⚡ SPRINT!'; cls = 'run'; }
      else if (I.rest > 0) { k = 1 - I.rest / RUN.wait; txt = '😮‍💨 Tired…'; cls = 'low'; }
      b.className = cls;
      b.querySelector('i').style.width = Math.round(k * 100) + '%';
      b.querySelector('span').textContent = txt;
    }
  }
  function drawMini(x, k) {
    if (!I.on || ST.ghost) return;
    x.fillStyle = '#4ad8c8';
    for (const s of ST.map.hides) x.fillRect(s.x * k - 2, s.z * k - 2.5, 4, 5);
  }

  function start(m) {
    const i = m.int || {};
    Object.assign(I, { on: !!i.on, hide: null, chase: false, fin: false, run: 0, rest: 0, red: 0 });
    $('hidefx').style.display = 'none';
    if (i.fin) onFinal({ on: true }, true);
  }
  function stop() { // end of the round
    I.hide = null; I.chase = false; I.fin = false;
    $('hidefx').style.display = 'none';
    $('chasefx').style.opacity = 0;
    $('runbar').style.display = 'none';
  }
  function onMsg(m) {
    switch (m.t) {
      case 'hidden': onHidden(m); break;
      case 'unhide': onUnhide(m); break;
      case 'noise': onNoise(m); break;
      case 'hidefx': onDoorSound(m); break;
      case 'chase': onChase(m); break;
      case 'final': onFinal(m); break;
      default: return false;
    }
    return true;
  }
  return { I, nearest, interact, sprint, speed, frame, hud, drawMini, start, stop, onMsg };
}

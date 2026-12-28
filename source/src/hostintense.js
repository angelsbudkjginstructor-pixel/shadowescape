// =====================================================================
// HOST INTENSE  (runs only on the TEACHER page)
// Hiding spots, chases (Survival mode) and the final 2 minutes.
// Students only ASK; this file checks them and decides.
// =====================================================================

// ---------- SETTINGS: change numbers here ----------
export const INTENSE = {
  noiseAfter: 15, // hiding longer than this makes noise (seconds)
  noiseEvery: 6, // ... and again every so many seconds
  hideMax: 30, // the student must come out after this long
  hideWait: 15, // wait before hiding again
  checkWait: 8, // the killer may open one hiding spot every so many seconds
  chaseNear: 7, // killer this close (metres), same room, facing the student = chase
  chaseFar: 11, // chase ends beyond this distance
  chaseWait: 25, // one student cannot be in a new chase sooner than this
  finalSecs: 120, // the last part of the round
};
// a hidden student cannot do these things
const BLOCKED = new Set(['pos', 'ask', 'ans', 'kill', 'report', 'emerg', 'ability', 'code', 'hatch', 'chest', 'mgdone', 'usepu', 'emote']);

// h = helpers handed over by teacher.js
export function createIntense(h) {
  const { G, send, bcast, plist, dist, logEv, roomAt, onKill, jobById } = h;
  const spotOf = (p) => G.map.hides[p.hide.id];
  const survival = () => G.cfg.mode === 'survival';

  function reset() {
    G.final = false;
    G.checkAt = -99;
    for (const p of plist()) Object.assign(p, { hide: null, hideEnd: -99, chase: false, chaseHot: 0, chaseT: 0, chaseEnd: -99, hideHeart: false });
  }
  // when a student joins again he always stands in front of the hiding spot
  function startInfo(p) {
    if (p.hide) leave(p, 'quiet');
    p.chase = false;
    return { on: G.cfg.intense, fin: G.final };
  }

  // ---------- 1. HIDING ----------
  // returns true when this message must be ignored because the student is hiding
  const blocks = (p, m) => !!p.hide && BLOCKED.has(m.t);

  function enter(p, m) {
    if (!G.cfg.intense || G.phase !== 'play' || G.paused || p.role !== 'crew' || !p.alive || p.escaped || p.hide || p.onBreak) return;
    const s = G.map.hides[m.id];
    if (!s || dist(p, s) > 3.6) return;
    if (G.now - p.hideEnd < INTENSE.hideWait) return send(p, { t: 'deny', why: '⏳ You can hide again in ' + Math.ceil(INTENSE.hideWait - G.now + p.hideEnd) + ' s.' });
    if (plist().some((o) => o.hide && o.hide.id === s.id)) return send(p, { t: 'deny', why: '🚪 Somebody is already hiding here!' });
    p.pend = null;
    p.hide = { id: s.id, at: G.now, noise: G.now + INTENSE.noiseAfter };
    p.x = s.x;
    p.z = s.z;
    endChase(p, true);
    send(p, { t: 'hidden', id: s.id, max: INTENSE.hideMax });
    bcast({ t: 'hidefx', id: s.id }, p.id);
  }
  // why: 'out' = own choice, 'time' = too long, 'found' = killer opened it, 'quiet' = meeting / reconnect
  function leave(p, why) {
    if (!p.hide) return;
    const s = spotOf(p);
    p.hide = null;
    p.hideEnd = G.now;
    p.x = s.ox;
    p.z = s.oz;
    if (p.hideHeart) {
      p.hideHeart = false;
      send(p, { t: 'danger', on: false });
    }
    send(p, { t: 'unhide', x: s.ox, z: s.oz, why });
    if (why !== 'quiet') bcast({ t: 'hidefx', id: s.id }, p.id);
  }
  function check(p, m) {
    if (!G.cfg.intense || G.phase !== 'play' || G.paused || p.role !== 'killer' || !p.alive) return;
    const s = G.map.hides[m.id];
    if (!s || dist(p, s) > 3.6) return;
    if (G.now - G.checkAt < INTENSE.checkWait) return send(p, { t: 'deny', why: '⏳ Wait ' + Math.ceil(INTENSE.checkWait - G.now + G.checkAt) + ' s before you check again.' });
    G.checkAt = G.now;
    bcast({ t: 'hidefx', id: s.id });
    const v = plist().find((o) => o.hide && o.hide.id === s.id && !o.onBreak); // a student on a break is safe
    if (!v) return send(p, { t: 'tst', msg: '🚪 Empty… nobody is here.', k: '' });
    leave(v, 'found');
    logEv('The killer found ' + v.name + ' in a hiding spot');
    if (G.now >= G.killReadyAt) onKill(p, { target: v.id }); // a shield still protects
    else send(p, { t: 'tst', msg: '👀 You found ' + v.name + '! They are running away!', k: 'bad' });
  }
  function tickHiding() {
    for (const p of plist()) {
      if (!p.hide) continue;
      if (!p.online || !p.alive) { leave(p, 'quiet'); continue; }
      if (p.onBreak) { p.hide.at += 0.1; p.hide.noise += 0.1; continue; } // the clock waits during a break
      const t = G.now - p.hide.at;
      if (t >= INTENSE.hideMax) { leave(p, 'time'); continue; }
      if (G.now >= p.hide.noise) {
        p.hide.noise = G.now + INTENSE.noiseEvery;
        const s = spotOf(p), r = roomAt(G.map, s.x, s.z);
        send(p, { t: 'noise', me: true });
        send(G.killer, { t: 'noise', x: s.x, z: s.z, room: r ? r.name : '' });
      }
      // heartbeat when the killer walks past (Survival only: in the other modes it would tell who the killer is)
      if (survival() && jobById(p.job).ab !== 'danger') {
        const near = G.killer.alive && dist(p, G.killer) < 6;
        if (near !== p.hideHeart) { p.hideHeart = near; send(p, { t: 'danger', on: near }); }
      }
    }
  }

  // ---------- 2. CHASES (Survival only, for the same reason) ----------
  function endChase(p, quiet) {
    if (!p.chase) return;
    p.chase = false;
    p.chaseHot = 0;
    p.chaseEnd = G.now;
    const won = !quiet || p.hide ? G.now - p.chaseT > 3 && p.alive : false;
    if (won) p.score += 5;
    send(p, { t: 'chase', on: false, won });
  }
  function tickChase(dt) {
    const K = G.killer;
    for (const p of plist()) {
      if (p.role !== 'crew') continue;
      const can = p.alive && !p.escaped && !p.removed && p.online && !p.hide && !p.onBreak && K.alive && K.online && !K.onBreak;
      if (!can) { endChase(p, true); continue; }
      const d = dist(p, K);
      if (p.chase) {
        if (d > INTENSE.chaseFar) endChase(p);
        continue;
      }
      const facing = ((p.x - K.x) * -Math.sin(K.yaw) + (p.z - K.z) * -Math.cos(K.yaw)) / (d || 1) > 0.6;
      const hot = d < INTENSE.chaseNear && facing && G.killReadyAt - G.now < 3 && G.now - p.chaseEnd > INTENSE.chaseWait && roomAt(G.map, p.x, p.z) === roomAt(G.map, K.x, K.z);
      p.chaseHot = hot ? p.chaseHot + dt : 0;
      if (p.chaseHot < 0.8) continue;
      p.chase = true;
      p.chaseT = G.now;
      send(p, { t: 'chase', on: true });
    }
  }

  // ---------- 3. FINAL 2 MINUTES ----------
  function tickFinal() {
    if (!(G.limitSec > 0)) return;
    const left = G.limitSec - G.now;
    // short rounds: the final part is never more than a third of the round
    const start = Math.min(INTENSE.finalSecs, (G.cfg.limit * 60) / 3);
    if (!G.final && left <= start) {
      G.final = true;
      for (const d of G.map.doors)
        if (d.kind === 'lock' && !G.doorOpen[d.id]) {
          G.doorOpen[d.id] = true;
          bcast({ t: 'door', id: d.id, open: true });
        }
      bcast({ t: 'final', on: true });
      logEv('FINAL MINUTES: all doors are open, the killer is faster');
    } else if (G.final && left > start + 10) {
      // the teacher added time
      G.final = false;
      bcast({ t: 'final', on: false });
    }
  }

  function tick(dt) {
    if (G.phase !== 'play' || G.paused || !G.cfg.intense || !G.killer) return;
    tickHiding();
    if (survival()) tickChase(dt);
    tickFinal();
  }
  // meeting or end of the round: everybody comes out
  function clearAll() {
    for (const p of plist()) { leave(p, 'quiet'); endChase(p, true); }
  }
  return { reset, startInfo, blocks, enter, leave, check, tick, clearAll };
}

// =====================================================================
// HOST FUN  (runs only on the TEACHER page - the teacher page is the "boss" of the game)
// Surprise events, power-ups for streaks, ghost powers, coins, mini-game checks,
// and the special dangers of the Mall (mannequins) and Museum (lasers).
// Students only ASK for things; this file checks them and decides.
// =====================================================================

// ---------- SETTINGS: change numbers here ----------
export const FUN = {
  firstEvent: 75, // first surprise event (seconds after the start)
  gapMin: 70, // shortest wait between two events
  gapMax: 120, // longest wait between two events
  secs: { treasure: 45, ghost: 25, double: 45, dark: 10 }, // how long each event lasts
  chests: 4,
  chestCoins: 5,
  streakFor: 3, // correct answers in a row for one power-up
  speedCrew: 8,
  speedKiller: 4,
  shieldSecs: 6,
  energyMax: 5,
  costShield: 1,
  costHaunt: 2,
  shieldWait: 15, // all ghosts together may shield once per 15 s (so the killer still has a chance)
  hauntWait: 25,
};
export const EVENTS = {
  treasure: '💰 Treasure rush',
  ghost: '👻 Ghost chase',
  double: '✨ Double points',
  dark: '🔦 Lights out',
};
const MINIS = ['wires', 'lights', 'dial'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.random() * (b - a);

// h = helpers handed over by teacher.js
export function createFun(h) {
  const { G, send, bcast, plist, dist, logEv, roomAt } = h;
  const living = () => plist().filter((p) => p.alive && !p.escaped && !p.removed && p.online);
  const isHelper = (p) => p.role === 'crew' && !p.removed && (!p.alive || p.escaped); // ghosts and escaped students

  // ---------- start of a round ----------
  function reset() {
    G.ev = { next: FUN.firstEvent + Math.random() * 20, cur: null, until: 0, bag: [], chests: [], gh: null };
    G.shieldAt = G.hauntAt = -99;
    for (const p of plist()) {
      Object.assign(p, { streak: 0, pu: '', energy: 0, coins: 0, mg: null, spookT: 0, emoteAt: -9, laserAt: -99, lastZ: p.z });
      // every second task starts with a mini-game (also for the killer, so nobody can tell the difference)
      p.tasks.forEach((t, i) => (t.mg = G.cfg.minis && i % 2 === 0 ? pick(MINIS) : ''));
    }
    G.mq = G.map.hazard === 'mannequin' ? makeMannequins() : [];
  }
  // what a student needs when joining / reconnecting
  const startInfo = (p) => ({ energy: p.energy, pu: p.pu, streak: p.streak, ev: evMsg(), nm: G.mq.length });

  // ---------- coins (each student's own laptop keeps the total) ----------
  const twice = () => (G.ev && G.ev.cur === 'double' ? 2 : 1);
  function coin(p, n) {
    p.coins += n;
    send(p, { t: 'coin', n });
  }

  // ---------- answers: streaks, power-ups, ghost energy ----------
  function onCorrect(p, q) {
    if (q.kind === 'ghost') {
      p.energy = Math.min(FUN.energyMax, p.energy + 1);
      p.score += 1;
      send(p, { t: 'en', n: p.energy });
      coin(p, twice());
      return;
    }
    p.score += 5 * twice();
    coin(p, twice());
    p.streak++;
    const full = p.streak % FUN.streakFor === 0;
    send(p, { t: 'streak', n: p.streak });
    if (full) givePower(p);
  }
  function onWrong(p, q) {
    if (q.kind === 'ghost') return;
    p.streak = 0;
    send(p, { t: 'streak', n: 0 });
  }
  function givePower(p) {
    const k = pick(p.role === 'killer' ? ['speed', 'hint'] : ['speed', 'shield', 'hint']);
    if (k === 'hint') {
      p.charges.hint = (p.charges.hint || 0) + 1;
      send(p, { t: 'abused', charges: p.charges });
    } else p.pu = k;
    send(p, { t: 'pu', k, slot: p.pu });
  }
  function usePower(p) {
    if (G.phase !== 'play' || G.paused || !p.alive || p.escaped || !p.pu) return;
    const k = p.pu;
    p.pu = '';
    if (k === 'shield') {
      p.shieldUntil = Math.max(p.shieldUntil || 0, G.now + FUN.shieldSecs);
      bcast({ t: 'shield', ids: [p.id], dur: FUN.shieldSecs });
    }
    send(p, { t: 'puok', k, dur: p.role === 'killer' ? FUN.speedKiller : FUN.speedCrew });
  }

  // ---------- ghost powers ----------
  function ghostPower(p, m) {
    if (G.phase !== 'play' || G.paused || !isHelper(p)) return;
    const no = (why) => send(p, { t: 'deny', why });
    if (m.k === 'shield') {
      if (p.energy < FUN.costShield) return no('You need ' + FUN.costShield + ' ghost energy. Press G!');
      if (G.now - G.shieldAt < FUN.shieldWait) return no('⏳ Ghost shield is recharging (' + Math.ceil(FUN.shieldWait - G.now + G.shieldAt) + ' s)');
      const team = living().filter((o) => o.role === 'crew' && !(o.shieldUntil > G.now));
      if (!team.length) return no('Nobody needs a shield right now.');
      const v = team.sort((a, b) => dist(a, G.killer) - dist(b, G.killer))[0]; // the friend in most danger
      p.energy -= FUN.costShield;
      G.shieldAt = G.now;
      v.shieldUntil = G.now + FUN.shieldSecs;
      bcast({ t: 'shield', ids: [v.id], dur: FUN.shieldSecs });
      send(v, { t: 'tst', msg: '👻 ' + p.name + ' is protecting you!', k: 'good' });
      send(p, { t: 'tst', msg: '🛡️ You shielded ' + v.name + '!', k: 'good' });
      logEv(p.name + ' (ghost) shielded ' + v.name);
    } else if (m.k === 'haunt') {
      if (p.energy < FUN.costHaunt) return no('You need ' + FUN.costHaunt + ' ghost energy. Press G!');
      if (G.now - G.hauntAt < FUN.hauntWait) return no('⏳ Haunting is recharging (' + Math.ceil(FUN.hauntWait - G.now + G.hauntAt) + ' s)');
      if (!G.killer || !G.killer.alive) return;
      p.energy -= FUN.costHaunt;
      G.hauntAt = G.now;
      send(G.killer, { t: 'spook', dur: 5, why: 'haunt' });
      send(p, { t: 'tst', msg: '😱 You haunted the killer! They are slow for 5 seconds.', k: 'good' });
      logEv(p.name + ' (ghost) haunted the killer');
    } else return;
    send(p, { t: 'en', n: p.energy });
  }

  // ---------- mini-games: returns true when a mini-game must be played before the question ----------
  function needMini(p, task) {
    if (!task || !task.mg || task.mgDone) return false;
    p.mg = { id: task.sid, at: G.now };
    send(p, { t: 'mini', id: task.sid, g: task.mg });
    return true;
  }
  function miniDone(p, m, askAgain) {
    if (G.phase !== 'play' || G.paused || !p.mg || p.mg.id !== m.id || G.now - p.mg.at < 1) return;
    const t = p.tasks.find((x) => x.sid === m.id);
    p.mg = null;
    if (!t || t.done || t.mgDone) return;
    t.mgDone = true;
    p.score += 5 * twice();
    coin(p, twice());
    askAgain(p, { kind: 'task', id: m.id }); // now the learning question
  }

  // ---------- which rooms can students reach now? (treasure must never be behind a closed door) ----------
  function openRooms() {
    const R = G.map.rooms, seen = new Set([R.findIndex((r) => r.kind === 'hub')]), todo = [...seen];
    while (todo.length) {
      const a = R[todo.pop()];
      R.forEach((b, i) => {
        if (seen.has(i) || b.kind === 'exit') return;
        const link = G.map.D.links.find((l) => [a.cell + '-' + b.cell, b.cell + '-' + a.cell].includes(l.slice(0, 5)));
        if (!link) return;
        const door = G.map.doors.find((d) => Math.hypot(d.cx - (a.cx + b.cx) / 2, d.cz - (a.cz + b.cz) / 2) < 1);
        if (door && !G.doorOpen[door.id]) return;
        seen.add(i);
        todo.push(i);
      });
    }
    return [...seen].map((i) => R[i]);
  }
  const blocked = (x, z, r) => G.map.cols.some((c) => x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r);
  function freeSpot(room) {
    for (let i = 0; i < 60; i++) {
      const x = rnd(room.x0 + 2, room.x1 - 2), z = rnd(room.z0 + 2, room.z1 - 2);
      if (!blocked(x, z, 0.9)) return { x: +x.toFixed(2), z: +z.toFixed(2) };
    }
    return { x: room.cx + 2.5, z: room.cz + 2.5 };
  }

  // ---------- surprise events ----------
  function evMsg() {
    const e = G.ev;
    if (!e || !e.cur) return null;
    return { t: 'ev', k: e.cur, secs: Math.ceil(e.until - G.now), chests: e.chests };
  }
  function startEvent(k, by) {
    const e = G.ev;
    if (!e || e.cur || G.phase !== 'play' || G.paused || !EVENTS[k]) return false;
    e.cur = k;
    e.until = G.now + FUN.secs[k];
    e.chests = [];
    if (k === 'treasure') {
      const rooms = openRooms();
      for (let i = 0; i < FUN.chests; i++) {
        const r = rooms[(i + Math.floor(Math.random() * rooms.length)) % rooms.length];
        e.chests.push({ id: i, room: r.name, ...freeSpot(r) });
      }
    }
    if (k === 'ghost') {
      const far = G.map.rooms.filter((r) => r.kind === 'room').sort((a, b) => near(b) - near(a))[0]; // start far away from everybody
      e.gh = { x: far.cx, z: far.cz };
    }
    if (k === 'dark') bcast({ t: 'hz', k: 'blackout', secs: FUN.secs.dark });
    bcast(evMsg());
    logEv('Surprise event: ' + EVENTS[k] + (by ? ' (teacher)' : ''));
    return true;
  }
  const near = (r) => Math.min(99, ...living().map((p) => Math.hypot(p.x - r.cx, p.z - r.cz)));
  function endEvent() {
    const e = G.ev;
    if (!e || !e.cur) return;
    e.cur = null;
    e.gh = null;
    e.chests = [];
    e.next = G.now + rnd(FUN.gapMin, FUN.gapMax);
    bcast({ t: 'evend' });
  }
  function openChest(p, m) {
    const e = G.ev;
    if (G.phase !== 'play' || G.paused || !e || e.cur !== 'treasure' || !p.alive || p.escaped) return;
    const c = e.chests.find((o) => o.id === m.id);
    if (!c || dist(p, c) > 3.6) return;
    e.chests = e.chests.filter((o) => o !== c);
    p.score += 15;
    coin(p, FUN.chestCoins);
    givePower(p);
    bcast({ t: 'chest', id: c.id, by: p.id });
    logEv(p.name + ' opened a treasure chest');
    if (!e.chests.length) endEvent();
  }
  // the chasing ghost floats through walls to the nearest student. It can only scare, never catch.
  function moveGhost(dt) {
    const g = G.ev.gh;
    const v = living()
      .filter((p) => !p.onBreak && !p.hide && G.now > p.spookT) // hiding helps against the ghost too
      .sort((a, b) => dist(a, g) - dist(b, g))[0];
    if (!v) return;
    const d = dist(v, g);
    if (d < 1.2) {
      v.spookT = G.now + 9;
      send(v, { t: 'spook', dur: 3, why: 'ghost' });
      return;
    }
    const s = Math.min(d, 3.2 * dt);
    g.x += ((v.x - g.x) / d) * s;
    g.z += ((v.z - g.z) / d) * s;
  }

  // ---------- Mall: mannequins walk only when nobody is looking ----------
  function makeMannequins() {
    return G.map.rooms.filter((r) => r.kind === 'room').slice(0, 6).map((r) => ({ ...freeSpot(r), r }));
  }
  function moveMannequins(dt) {
    const L = living();
    for (const m of G.mq) {
      const inRoom = L.filter((p) => p.x > m.r.x0 && p.x < m.r.x1 && p.z > m.r.z0 && p.z < m.r.z1);
      if (!inRoom.length) continue;
      const seen = L.some((p) => {
        const d = dist(p, m);
        if (d > 16) return false;
        return ((m.x - p.x) * -Math.sin(p.yaw) + (m.z - p.z) * -Math.cos(p.yaw)) / (d || 1) > 0.35; // inside the student's view
      });
      if (seen) continue;
      const v = inRoom.sort((a, b) => dist(a, m) - dist(b, m))[0], d = dist(v, m);
      if (d < 1.8) continue;
      const x = m.x + ((v.x - m.x) / d) * 2.4 * dt, z = m.z + ((v.z - m.z) / d) * 2.4 * dt;
      if (!blocked(x, z, 0.35)) { m.x = x; m.z = z; }
      else if (!blocked(x, m.z, 0.35)) m.x = x;
      else if (!blocked(m.x, z, 0.35)) m.z = z;
    }
  }

  // ---------- Museum: laser beams are ON for 5 s, then OFF for 4 s ----------
  const laserOn = () => G.now % 9 < 5;
  function checkLasers() {
    const on = laserOn();
    for (const p of living()) {
      const from = p.lastZ;
      p.lastZ = p.z;
      if (!on || p.role === 'killer' || p.onBreak || G.now - p.laserAt < 8) continue; // the killer is never announced (it would give them away)
      for (const l of G.map.lasers) {
        if (p.x < l.x0 || p.x > l.x1) continue;
        const crossed = (from - l.z) * (p.z - l.z) < 0 && Math.abs(from - p.z) < 3;
        if (!crossed && Math.abs(p.z - l.z) > 0.2) continue;
        p.laserAt = G.now;
        const r = roomAt(G.map, p.x, p.z);
        send(p, { t: 'laser', me: true });
        send(G.killer, { t: 'laser', x: p.x, z: p.z, room: r ? r.name : '' });
        logEv(p.name + ' touched an alarm laser');
        break;
      }
    }
  }

  // ---------- called 10 times a second ----------
  function tick(dt) {
    if (G.phase !== 'play' || G.paused || !G.ev) return;
    const e = G.ev;
    if (e.cur) {
      if (e.cur === 'ghost') moveGhost(dt);
      if (G.now >= e.until) endEvent();
    } else if (G.cfg.events && G.now >= e.next && !(G.limitSec > 0 && G.limitSec - G.now < 30)) {
      if (!e.bag.length) e.bag = Object.keys(EVENTS).sort(() => Math.random() - 0.5); // every event once before any repeats
      startEvent(e.bag.pop());
    }
    if (G.mq.length) moveMannequins(dt);
    if (G.map.lasers.length) checkLasers();
  }
  // small extras for the 10-per-second update to the students
  function snap(base) {
    const r = (v) => +v.toFixed(2);
    if (G.ev && G.ev.gh) base.gh = [r(G.ev.gh.x), r(G.ev.gh.z)];
    if (G.mq && G.mq.length) base.mq = G.mq.map((m) => [r(m.x), r(m.z)]);
    if (G.map.lasers.length) base.lz = laserOn() ? 1 : 0;
  }

  // ---------- emotes ----------
  function emote(p, m, ok) {
    if (G.phase !== 'play' || G.paused || !p.alive || p.escaped || !ok || G.now - p.emoteAt < 1.5) return;
    p.emoteAt = G.now;
    bcast({ t: 'emote', id: p.id, k: m.k });
  }
  return { reset, startInfo, coin, onCorrect, onWrong, usePower, ghostPower, needMini, miniDone, startEvent, endEvent, openChest, tick, snap, emote, isHelper };
}

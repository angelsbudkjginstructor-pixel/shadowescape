// Survival mode: mini-games, streak power-ups, events, ghost powers, coins, shop, emotes
const L = require('./lib.cjs'); const { ok, sleep, host, tp, answer } = L;
(async () => {
  const { b, T, S, errs } = await L.setup(['Ali', 'Bella', 'Chen', 'Dina'], { coins: 40 }); const [A, B, C, D] = S;
  // shop
  await A.click('[data-id=viking]'); await sleep(400);
  ok((await A.evaluate(() => __se.fun.purse())).coins === 20, 'hat costs coins (40 -> 20)');
  ok((await host(T, 'Ali')).hat === 'viking', 'teacher page knows the hat');
  await A.click('[data-id=crown]'); ok((await A.evaluate(() => __se.fun.purse())).coins === 20, 'cannot buy without enough coins');
  await A.click('[data-id=dance]'); ok((await A.evaluate(() => __se.fun.purse())).own.includes('dance'), 'emote bought');
  await L.startGame(T, S, 'Dina', process.env.MAP || 'school', 'survival', { cfgEvents: false, cfgCd: 8 });
  ok(await B.evaluate(() => [...__se.ST.players.values()].find((p) => p.name === 'Ali').av.userData.hat != null), 'friends see the hat');
  // mini-game first, then the question
  const seen = {};
  for (let i = 0; i < 6; i++) {
    const t = await A.evaluate((i) => { const t = __se.ST.tasks[i]; return { ...t, ...__se.ST.map.stations[t.sid], sid: t.sid }; }, i);
    if (i % 2 === 0) await T.evaluate(([i, g]) => { __host.plist().find((p) => p.name === 'Ali').tasks[i].mg = g; }, [i, ['wires', 'lights', 'dial'][i / 2]]);
    await tp(A, t.x, t.z + 1.2); await A.evaluate((id) => __se.send({ t: 'ask', kind: 'task', id }), t.sid);
    if (i % 2 === 0) {
      await A.waitForFunction(() => __se.fun.F.mg, null, { timeout: 5000 }); const g = await A.evaluate(() => __se.fun.F.mg.g); seen[g] = 1; await sleep(1100);
      if (process.env.SHOTS) await A.screenshot({ path: 'shots/mini_' + g + '.png' });
      if (g === 'wires') for (const k of [0, 1, 2, 3]) { await A.evaluate((k) => { document.querySelector(`.wire[data-s=L][data-i="${k}"]`).click(); document.querySelector(`.wire[data-s=R][data-i="${(k + 1) % 4}"]`).click(); document.querySelector(`.wire[data-s=R][data-i="${k}"]`).click(); }, k); }
      if (g === 'lights') await A.evaluate(() => new Promise((res) => { let seq = [], n = 0; const pads = [...document.querySelectorAll('.pad')]; new MutationObserver((L) => { for (const r of L) if (r.target.classList.contains('lit') && !r.oldValue.includes('lit') && !window.me) seq.push(+r.target.dataset.i); }).observe(document.getElementById('pads'), { attributes: true, subtree: true, attributeFilter: ['class'], attributeOldValue: true }); const iv = setInterval(() => { const m = document.getElementById('mgMsg').textContent; if (m.includes('Great') || !__se.fun.F.mg) { clearInterval(iv); return res(); } if (m.includes('Watch…')) { if (!window.w) { window.w = 1; } } if (m.includes('Your turn') && window.w) { window.w = 0; window.me = 1; const q = seq.slice(-99); seq = []; let k = 0; const j = setInterval(() => { if (k < q.length) __se.fun.miniKey(String(q[k++] + 1)); else { clearInterval(j); setTimeout(() => (window.me = 0), 100); } }, 60); } }, 50); }));
      if (g === 'dial') await A.evaluate(() => new Promise((res) => { const iv = setInterval(() => { if (!__se.fun.F.mg || document.getElementById('mgMsg').textContent.includes('Great')) { clearInterval(iv); return res(); } const a = +(document.getElementById('dneedle').style.transform.match(/[\d.]+/) || [0])[0], z = +document.getElementById('dzone').style.background.match(/from (-?[\d.]+)deg/)[1] + 35; if (Math.abs(((a - z + 540) % 360) - 180) < 25) document.getElementById('dstop').click(); }, 25); }));
    }
    await answer(T, A, 'Ali');
  }
  let a = await host(T, 'Ali'); ok(Object.keys(seen).length === 3, 'all 3 mini-games can be won: ' + Object.keys(seen)); ok(a.tasksDone === 6, 'all 6 tasks done (mini-game, then question)');
  ok(a.streak === 6 && (a.pu || a.charges.hint > 0), 'streak of 6 gave power-ups (' + (a.pu || 'hint') + ')');
  ok((await A.evaluate(() => __se.fun.purse())).coins >= 13, 'coins earned: ' + (await A.evaluate(() => __se.fun.purse())).coins);
  // power-up use
  await T.evaluate(() => { __host.plist().find((p) => p.name === 'Ali').pu = 'speed'; }); await A.evaluate(() => { __se.fun.F.pu = 'speed'; __se.fun.usePower(); }); await sleep(400);
  ok(await A.evaluate(() => __se.fun.F.speedT > 5 && !__se.fun.F.pu), 'speed power-up works and is used up');
  // emote
  await A.evaluate(() => __se.fun.doEmote(2)); await sleep(400); ok(await B.evaluate(() => !!([...__se.ST.players.values()].find((p) => p.name === 'Ali').emo)), 'friends see the dance emote');
  // teacher event buttons
  await T.click('[data-ev=treasure]'); await sleep(500);
  let ch = await B.evaluate(() => [...__se.fun.F.chests.values()].map((o) => ({ id: o.id, x: o.x, z: o.z }))); ok(ch.length === 4, 'treasure rush: 4 chests');
  ok(ch.every((c) => c.x > 16 && c.x < 32 && c.z > 16 && c.z < 32), 'chests are only in rooms that are open (all doors locked: main room)');
  await tp(B, ch[0].x, ch[0].z + 0.8); await sleep(300); ok((await B.evaluate(() => __se.nearest().kind)) === 'chest', 'chest prompt shown'); await B.evaluate(() => __se.interact()); await sleep(500);
  ok((await B.evaluate(() => __se.fun.F.earned)) >= 5, 'chest gives coins'); ok(await C.evaluate(() => __se.fun.F.chests.size === 3), 'chest disappears for everybody');
  await T.evaluate(() => __host.fun.endEvent()); await sleep(300);
  await T.click('[data-ev=ghost]'); await sleep(1500); ok(await C.evaluate(() => __se.fun.F.ghost && __se.fun.F.ghost.g.visible), 'chasing ghost visible');
  await T.evaluate(() => { const c = __host.plist().find((p) => p.name === 'Chen'); __host.G.ev.gh = { x: c.x + 1.5, z: c.z }; }); await sleep(900); ok(await C.evaluate(() => __se.ST.slowT > 0), 'ghost touch slows the student'); ok((await host(T, 'Chen')).alive, 'ghost cannot catch');
  await T.evaluate(() => __host.fun.endEvent()); await sleep(300); ok(await C.evaluate(() => !__se.fun.F.ghost.g.visible && !__se.fun.F.ev), 'event ends for students');
  await T.click('[data-ev=double]'); await sleep(200); ok(await T.evaluate(() => [...document.querySelectorAll('[data-ev]')].every((b) => b.disabled)), 'only one event at a time'); await T.evaluate(() => __host.fun.endEvent());
  // catch Bella -> ghost powers
  await tp(B, 21, 21); await tp(D, 21.8, 21); await T.evaluate(() => { __host.G.killReadyAt = 0; __host.plist().forEach((p) => (p.shieldUntil = 0)); });
  await D.evaluate((n) => __se.send({ t: 'kill', target: [...__se.ST.players.values()].find((p) => p.name === n).id }), 'Bella'); await sleep(2300); ok(!(await host(T, 'Bella')).alive, 'Bella was caught');
  const rage = await T.evaluate(() => __host.G.rage), sc = (await host(T, 'Bella')).score;
  for (let i = 0; i < 3; i++) { await B.evaluate(() => __se.fun.ghostKey('g')); await answer(T, B, 'Bella'); }
  await B.evaluate(() => __se.fun.ghostKey('g')); await answer(T, B, 'Bella', false);
  ok((await host(T, 'Bella')).energy === 3, 'ghost earned 3 energy'); ok((await T.evaluate(() => __host.G.rage)) === rage, 'ghost mistakes do not help the killer');
  if (process.env.SHOTS) await B.screenshot({ path: 'shots/ghost_hud.png' });
  await B.evaluate(() => __se.fun.ghostKey('1')); await sleep(500); const sh = await T.evaluate(() => __host.plist().filter((p) => p.shieldUntil > __host.G.now).map((p) => p.name)); ok(sh.length === 1 && sh[0] !== 'Dina', 'ghost shielded ' + sh);
  await B.evaluate(() => __se.fun.ghostKey('2')); await sleep(400); ok(await D.evaluate(() => __se.ST.slowT > 2), 'ghost haunted the killer (slow)'); ok((await host(T, 'Bella')).energy === 0, 'energy spent');
  await B.evaluate(() => __se.fun.ghostKey('2')); await sleep(300); ok((await host(T, 'Bella')).energy === 0, 'no power without energy');
  ok((await C.evaluate(() => { __se.send({ t: 'gpow', k: 'haunt' }); __se.send({ t: 'ask', kind: 'ghost', id: 0 }); return new Promise((r) => setTimeout(() => r(!__se.ST.qbox), 500)); })), 'living students cannot use ghost powers');
  // Ali escapes, becomes a helper; automatic events
  const code = (await host(T, 'Ali')).code.join(''); await tp(A, 24, 46.5); await A.evaluate((c) => __se.send({ t: 'code', c }), code); await answer(T, A, 'Ali'); ok((await host(T, 'Ali')).escaped, 'Ali escaped with the exit code');
  await A.evaluate(() => __se.fun.ghostKey('g')); await answer(T, A, 'Ali'); ok((await host(T, 'Ali')).energy === 1, 'escaped student can earn energy too');
  await T.evaluate(() => { document.getElementById('evAuto').click(); __host.G.ev.next = 0; }); await sleep(600); ok(await T.evaluate(() => !!__host.G.ev.cur), 'automatic event started: ' + (await T.evaluate(() => __host.G.ev.cur)));
  // reconnect keeps things; end of the round
  await A.evaluate(() => __se.drop()); await sleep(5000); ok(await A.evaluate(() => __se.fun.F.energy === 1 && __se.ST.escaped), 'reconnect keeps ghost energy');
  await T.evaluate(() => document.getElementById('btnEnd').click()); await sleep(800); ok((await C.textContent('#endSub')).includes('coins'), 'end screen shows coins');
  await T.click('#btnAgain'); await sleep(800); ok((await A.textContent('#shop')).includes('Wearing'), 'back in the lobby, hat kept');
  await L.done(b, errs);
})().catch((e) => { console.error('CRASH', e.message.slice(0, 600)); process.exit(1); });

// Classic + Detective still work, on the new maps. MODE=classic|detective MAP=...
const L = require('./lib.cjs'); const { ok, sleep, host, tp, answer } = L; const MODE = process.env.MODE || 'classic', MAP = process.env.MAP || 'mall';
(async () => {
  const { b, T, S, errs } = await L.setup(['Ali', 'Bella', 'Chen', 'Dina']); const [A, B, C, D] = S; const names = ['Ali', 'Bella', 'Chen', 'Dina'];
  await L.startGame(T, S, 'Dina', MAP, MODE, { cfgEvents: false, cfgTasks: 2, cfgDisc: 10, cfgVote: 8, cfgClues: 2, cfgMinis: true });
  if (MODE === 'classic') {
    await tp(B, 21, 21); await tp(D, 21.8, 21); await T.evaluate(() => { __host.G.killReadyAt = 0; }); await D.evaluate(() => __se.send({ t: 'kill', target: [...__se.ST.players.values()].find((p) => p.name === 'Bella').id })); await sleep(2300);
    ok(!(await host(T, 'Bella')).alive, 'caught in classic');
    // a caught student still does tasks in classic, including the mini-game
    const t = await B.evaluate(() => { const t = __se.ST.tasks[0], s = __se.ST.map.stations[t.sid]; return { sid: t.sid, x: s.x, z: s.z }; }); await tp(B, t.x, t.z + 1); await B.evaluate((id) => __se.send({ t: 'ask', kind: 'task', id }), t.sid); await B.waitForFunction(() => __se.fun.F.mg); await sleep(1200); await B.evaluate((id) => { __se.send({ t: 'mgdone', id }); __se.ST.qbox = null; }, t.sid); await answer(T, B, 'Bella'); ok((await host(T, 'Bella')).tasksDone === 1, 'ghost finished a task in classic');
    await T.click('[data-ev=double]'); await tp(A, 21, 21.8); await A.evaluate(() => __se.send({ t: 'report' })); await sleep(600); ok(await A.evaluate(() => __se.ST.phase === 'meeting' && !__se.fun.F.ev), 'body report opens the meeting and stops the event');
    for (const p of [A, C, D]) await p.evaluate(() => document.getElementById('btnReady').click()); await sleep(500); const k = await T.evaluate(() => __host.G.killer.id); for (const p of [A, C, D]) await p.evaluate((k) => __se.send({ t: 'vote', target: k }), k);
    await sleep(5500); ok(await T.evaluate(() => __host.G.result && __host.G.result.winner === 'crew'), 'voting out the killer wins');
  } else {
    for (let i = 0; i < 2; i++) { await T.evaluate(() => { __host.G.det.nextAt = 0; }); await sleep(600); const c = await T.evaluate(() => __host.G.det.cur); await tp(A, c.x, c.z + 1); await A.evaluate((id) => __se.send({ t: 'ask', kind: 'clue', id }), c.sid); await answer(T, A, 'Ali'); }
    ok(await C.evaluate(() => __se.ST.det.unlocked), 'vote unlocks after the clues'); await tp(A, 24, 26); await A.evaluate(() => __se.send({ t: 'emerg' })); await sleep(500); for (const p of S) await p.evaluate(() => document.getElementById('btnReady').click()); await sleep(500);
    const v = await T.evaluate(() => __host.plist().find((p) => p.name === 'Bella').id); for (const p of S) await p.evaluate((k) => __se.send({ t: 'vote', target: k }), v); await sleep(5500); ok(await T.evaluate(() => __host.G.result && __host.G.result.winner === 'killer' && __host.G.result.reason === 'wrongvote'), 'wrong vote: killer wins');
  }
  await L.done(b, errs);
})().catch((e) => { console.error('CRASH', e.message.slice(0, 500)); process.exit(1); });

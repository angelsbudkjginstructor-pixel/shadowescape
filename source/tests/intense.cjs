// Hiding spots, chases, sprint and the final 2 minutes. MAP=... MODE=survival|classic
const L = require('./lib.cjs'); const { ok, sleep, host, tp } = L; const MODE = process.env.MODE || 'survival', MAP = process.env.MAP || 'mansion';
(async () => {
  const { b, T, S, errs } = await L.setup(['Ali', 'Bella', 'Chen', 'Dina'], process.env.SHOTS ? { gfx: '1', vp: { width: 960, height: 600 } } : {}); const [A, B, C, D] = S;
  await L.startGame(T, S, 'Dina', MAP, MODE, { cfgEvents: false, cfgLimit: 15, cfgCd: 10, cfgTasks: 3 });
  const hs = await A.evaluate(() => __se.ST.map.hides); const h = hs[4], h2 = hs[3]; const I = (P) => P.evaluate(() => { const i = __se.intense.I; return { hide: !!i.hide, chase: i.chase, fin: i.fin, run: i.run, rest: i.rest }; });
  const act = (P) => P.evaluate(() => { const n = __se.nearest(); __se.interact(); return n && n.text; });
  const shot = async (P, f) => { if (process.env.SHOTS) { await P.evaluate(() => { document.getElementById('lockhint').style.display = 'none'; document.getElementById('bodyBanner').style.display = 'none'; }); await sleep(700); await P.screenshot({ path: 'shots/' + f + '.png' }); } };
  await T.evaluate(() => { __host.G.killReadyAt = __host.G.now + 60; });
  await tp(D, 5, 5); // killer far away
  await A.evaluate(([x, z, yaw]) => { __se.tp(x, z); __se.ST.yaw = yaw + Math.PI; }, [h.ox, h.oz, h.yaw]); await sleep(400);
  if (process.env.SHOTS) { await A.evaluate((h) => { __se.tp(h.ox + h.dx * 2, h.oz + h.dz * 2); }, h); await shot(A, 'hide_outside'); await A.evaluate((h) => __se.tp(h.ox, h.oz), h); await sleep(400); }
  ok((await act(A)).includes('HIDE'), 'hiding prompt is shown'); await sleep(500);
  ok((await I(A)).hide && (await host(T, 'Ali')).hide, 'Ali is hiding'); await sleep(300); ok(await B.evaluate(() => { const p = [...__se.ST.players.values()].find((p) => p.name === 'Ali'); return p.st === 3 && !p.av.visible; }), 'friends and the killer cannot see him'); await shot(A, 'hide_inside');
  await A.evaluate(() => __se.send({ t: 'pos', x: 30, z: 30, y: 1.6, yaw: 0 })); await sleep(300); const ha = await host(T, 'Ali'); ok(Math.abs(ha.x - h.x) < 0.01, 'he cannot move or cheat while hiding');
  await tp(B, h.ox, h.oz); await act(B); await sleep(400); ok(!(await I(B)).hide, 'only one student fits');
  await act(A); await sleep(500); const o = await host(T, 'Ali'); ok(!(await I(A)).hide && !o.hide && Math.hypot(o.x - h.ox, o.z - h.oz) < 0.5, 'he comes out in front');
  await act(A); await sleep(300); ok(!(await I(A)).hide, 'must wait before hiding again');
  // noise and time limit
  await T.evaluate(() => __host.plist().forEach((p) => (p.hideEnd = -99))); await tp(B, 24, 21); await act(A); await sleep(400); await T.evaluate(() => { __host.plist().find((p) => p.name === 'Ali').hide.noise = 0; }); await sleep(400); ok(await D.evaluate(() => __se.ST.pings.length === 1), 'hiding too long makes a noise the killer hears');
  await T.evaluate(() => { __host.plist().find((p) => p.name === 'Ali').hide.at -= 40; }); await sleep(400); ok(!(await I(A)).hide, 'has to come out after the limit');
  // killer checks: empty, then finds (catch not ready), then catches; shield protects
  await tp(D, h2.ox, h2.oz); ok((await act(D)).includes('CHECK'), 'killer gets a CHECK prompt'); await sleep(300);
  const put = async (P, n, s) => { await T.evaluate(() => { __host.plist().forEach((p) => (p.hideEnd = -99)); __host.G.checkAt = -99; }); await tp(P, s.ox, s.oz); await P.evaluate((id) => __se.send({ t: 'hide', id }), s.id); await sleep(400); ok((await host(T, n)).hide, n + ' hides'); };
  await tp(D, 5, 5); await put(C, 'Chen', h2); await tp(D, h2.ox, h2.oz); await D.evaluate((id) => __se.send({ t: 'check', id }), h2.id); await sleep(500); let c = await host(T, 'Chen'); ok(!c.hide && c.alive, 'found while the catch is recharging: gets a chance to run');
  await T.evaluate(() => { __host.G.killReadyAt = 0; }); await tp(D, 5, 5); await put(C, 'Chen', h2); await T.evaluate(() => { __host.plist().find((p) => p.name === 'Chen').shieldUntil = __host.G.now + 9; }); await tp(D, h2.ox, h2.oz); await D.evaluate((id) => __se.send({ t: 'check', id }), h2.id); await sleep(500); ok((await host(T, 'Chen')).alive, 'a shield still protects');
  await D.evaluate((id) => __se.send({ t: 'check', id }), h2.id); await sleep(200); ok(await T.evaluate(() => __host.G.now - __host.G.checkAt < 3), 'killer must wait between checks');
  await T.evaluate(() => { __host.G.killReadyAt = 0; __host.plist().forEach((p) => (p.shieldUntil = 0)); }); await tp(D, 5, 5); await put(C, 'Chen', h2); await D.evaluate((id) => __se.send({ t: 'kill', target: id }), (await host(T, 'Chen')).id); await sleep(300); ok((await host(T, 'Chen')).alive, 'cannot be caught from far away');
  // a break keeps a hiding student safe
  await C.evaluate(() => document.getElementById('btnBreak').click()); await sleep(300); await tp(D, h2.ox, h2.oz); await D.evaluate((id) => __se.send({ t: 'check', id }), h2.id); await sleep(400); ok((await host(T, 'Chen')).hide, 'a student on a break is not found'); await C.evaluate(() => document.getElementById('btnBreakEnd').click()); await sleep(300);
  await T.evaluate(() => { __host.G.checkAt = -99; __host.G.killReadyAt = 0; }); await D.evaluate((id) => __se.send({ t: 'check', id }), h2.id); await sleep(2500); ok(!(await host(T, 'Chen')).alive && !(await I(C)).hide, 'caught in the hiding spot when the killer is ready');
  // sprint
  await B.evaluate(() => __se.intense.sprint()); ok((await I(B)).run > 2, 'sprint works'); await B.waitForFunction(() => __se.intense.I.run === 0, null, { timeout: 20000 }); ok((await I(B)).rest > 10, 'then he is tired'); await B.evaluate(() => __se.intense.sprint()); ok((await I(B)).run === 0, 'no sprint while tired');
  // chase
  await T.evaluate(() => { __host.G.killReadyAt = 0; }); await tp(B, 21, 21); await D.evaluate(() => { __se.tp(21, 26); __se.ST.yaw = 0; }); await sleep(2200);
  if (MODE === 'survival') {
    ok((await I(B)).chase, 'chase starts when the killer is close and faces the student'); await shot(B, 'chase'); ok(!(await I(A)).chase, 'only for that student'); // points only after a real chase (longer than 3 s), so nobody can collect points by standing near the killer
    const sc = (await host(T, 'Bella')).score, flee = async (secs) => { await T.evaluate((n) => { const p = __host.plist().find((p) => p.name === 'Bella'); p.chaseT = __host.G.now - n; }, secs); await tp(D, 5, 5); await sleep(700); return [(await I(B)).chase, (await host(T, 'Bella')).score - sc]; };
    let f = await flee(1); ok(!f[0] && f[1] === 0, 'short chase (1 s): ends, no points');
    await tp(D, 21, 26); await sleep(1500); ok(!(await I(B)).chase, 'no new chase straight away'); await T.evaluate(() => { __host.plist().find((p) => p.name === 'Bella').chaseEnd = -99; }); await sleep(1600); ok((await I(B)).chase, 'a new chase after the waiting time');
    f = await flee(4); ok(!f[0] && f[1] === 5, 'long chase (4 s): got away, +5 points');
  } else ok(!(await I(B)).chase, 'no chase signal in ' + MODE + ' (it would tell who the killer is)');
  // reconnect while hiding
  await put(A, 'Ali', h); await A.evaluate(() => __se.drop()); await sleep(5000); const r = await host(T, 'Ali'); ok(!r.hide && !(await I(A)).hide && Math.hypot(r.x - h.ox, r.z - h.oz) < 1.5, 'reconnecting puts him in front of the hiding spot');
  if (MODE === 'classic') { await put(A, 'Ali', h); await T.click('#btnMeet'); await sleep(700); ok(!(await I(A)).hide && (await A.evaluate(() => document.getElementById('hidefx').style.display)) === 'none', 'a meeting brings everybody out'); await T.click('#btnEnd'); await L.done(b, errs); }
  // final minutes
  const locked = await T.evaluate(() => __host.G.map.doors.filter((d) => d.kind === 'lock' && !__host.G.doorOpen[d.id]).length); await T.evaluate(() => { __host.G.now = __host.G.limitSec - 119; __host.G.killReadyAt = __host.G.now + 60; }); await sleep(900);
  ok((await I(A)).fin && (await T.evaluate(() => __host.G.map.doors.filter((d) => d.kind === 'lock').every((d) => __host.G.doorOpen[d.id]))), 'final 2 minutes: ' + locked + ' locked doors opened'); ok(await T.evaluate(() => { const g = __host.G.map.doors.find((d) => d.kind === 'gate'); return !__host.G.doorOpen[g.id]; }), 'the exit gate still needs the code');
  ok(await D.evaluate(() => __se.intense.speed(false) === 1.1) && await A.evaluate(() => __se.intense.speed(false) === 1), 'only the killer is faster'); await sleep(2500); ok(await A.evaluate(() => __se.intense.I.red > 0.1), 'red light is on'); await shot(A, 'final');
  await A.evaluate(() => { __se.ST.myScare = 0; }); await sleep(3500); ok(await A.evaluate(() => __se.intense.I.red < 0.02), 'Calm setting: no red light'); await A.evaluate(() => { __se.ST.myScare = 2; });
  await T.click('#btnAddTime'); await sleep(600); ok(!(await I(A)).fin, 'adding time ends the red light');
  await T.evaluate(() => document.getElementById('btnEnd').click()); await sleep(600); ok(await A.evaluate(() => getComputedStyle(document.getElementById('runbar')).display === 'none' && !__se.intense.I.fin), 'everything is cleared at the end');
  // switched off
  await T.click('#btnAgain'); await sleep(600); await L.startGame(T, S, 'Dina', MAP, MODE, { cfgIntense: false }); await tp(A, h.ox, h.oz); ok(!(await A.evaluate(() => (__se.nearest() || {}).kind === 'hide')), 'can be switched off on the teacher page');
  await L.done(b, errs);
})().catch((e) => { console.error('CRASH', e.message.slice(0, 500)); process.exit(1); });

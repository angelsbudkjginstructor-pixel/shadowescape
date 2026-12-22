// Dangers of the 4 new maps + pictures
const L = require('./lib.cjs'); const { ok, sleep, host, tp } = L;
(async () => {
  const { b, T, S, errs } = await L.setup(['Ali', 'Bella', 'Dina'], { gfx: '1', vp: { width: 960, height: 600 }, coins: 300 }); const [A, B, D] = S;
  await A.click('[data-id=crown]'); await B.click('[data-id=pumpkin]'); await D.click('[data-id=viking]'); await A.screenshot({ path: 'shots/shop.png' });
  const look = async (P, x, z, tx, tz, f, pitch = -0.08) => { await P.evaluate(([x, z, tx, tz, p]) => { __se.tp(x, z); __se.ST.yaw = Math.atan2(-(tx - x), -(tz - z)); __se.ST.pitch = p; document.getElementById('bodyBanner').style.display = 'none'; document.getElementById('toast').innerHTML = ''; document.getElementById('lockhint').style.display = 'none'; }, [x, z, tx, tz, pitch]); await sleep(1800); await P.screenshot({ path: 'shots/' + f + '.png' }); };
  const C = (c, r) => [c * 16 + 8, r * 16 + 8];
  for (const [map, big] of [['ship', [[1, 0], [0, 2]]], ['mall', [[1, 0], [0, 1]]], ['museum', [[0, 0], [1, 0]]], ['train', [[0, 0], [2, 0]]]]) {
    await L.startGame(T, S, 'Dina', map, 'survival', { cfgEvents: false });
    ok(await A.evaluate(() => !!__se.audioInfo().loaded), map + ' started');
    await look(A, 20, 29.5, 26, 20, map + '_hub'); let i = 0;
    for (const [c, r] of big) { const [x, z] = C(c, r); await look(A, x - 4.5, z + 5, x, z, map + '_room' + i++); }
    if (map === 'ship') { await T.evaluate(() => { __host.G.hz.next = 0; }); await sleep(1200); const m = await A.evaluate(() => new Promise((r) => { let m = 0, n = 0; const j = setInterval(() => { m = Math.max(m, Math.abs(__se.V.camera.rotation.z)); if (++n > 40) { clearInterval(j); r(m); } }, 100); })); ok(m > 0.03 && m < 0.11, 'big wave tilts the view a little (' + (m * 57.3).toFixed(1) + ' degrees)'); await A.evaluate(() => { __se.ST.myScare = 0; }); await sleep(700); ok(await A.evaluate(() => Math.abs(__se.V.camera.rotation.z) < 0.001), 'Calm setting: no tilt'); await A.evaluate(() => { __se.ST.myScare = 2; }); }
    if (map === 'train') { await T.evaluate(() => { __host.G.hz.next = 0; }); await sleep(600); ok(await A.evaluate(() => __se.ST.blackout > 5), 'tunnel turns the lights off'); }
    if (map === 'mall') {
      const m = await T.evaluate(() => { const m = __host.G.mq[2]; return { x: m.x, z: m.z, r: { x0: m.r.x0, z0: m.r.z0 } }; }), get = () => T.evaluate(() => ({ x: __host.G.mq[2].x, z: __host.G.mq[2].z }));
      const px = m.x < m.r.x0 + 8 ? m.x + 5 : m.x - 5; await A.evaluate(([x, z, mx]) => { __se.tp(x, z); __se.ST.yaw = Math.atan2(-(mx - x), 0); }, [px, m.z, m.x]); await sleep(1500); const p1 = await get(); await sleep(1500); const p2 = await get(); ok(Math.hypot(p1.x - p2.x, p1.z - p2.z) < 0.01, 'mannequin stands still while you look at it'); await A.screenshot({ path: 'shots/mall_mannequin.png' });
      await A.evaluate(() => { __se.ST.yaw += Math.PI; }); await sleep(2500); const p3 = await get(); ok(Math.hypot(p3.x - p2.x, p3.z - p2.z) > 0.4, 'mannequin moves when you look away (' + Math.hypot(p3.x - p2.x, p3.z - p2.z).toFixed(1) + ' m)');
    }
    if (map === 'museum') {
      const l = await A.evaluate(() => __se.ST.map.lasers[0]); await T.waitForFunction(() => __host.G.now % 9 < 1); await look(A, 4, l.z - 5, 9, l.z, 'museum_laser'); await T.waitForFunction(() => __host.G.now % 9 < 1); await A.evaluate((z) => __se.tp(8, z - 1), l.z); await sleep(400); await D.evaluate(() => (__se.ST.pings = [])); await A.evaluate((z) => __se.tp(8, z + 1), l.z); await sleep(600); ok(await D.evaluate(() => __se.ST.pings.length === 1), 'crossing a laser shows the killer where you are');
      await T.waitForFunction(() => __host.G.now % 9 > 6 && __host.G.now % 9 < 7.5); await T.evaluate(() => __host.plist().forEach((p) => (p.laserAt = -99))); await D.evaluate(() => (__se.ST.pings = [])); await A.evaluate((z) => __se.tp(8, z - 1), l.z); await sleep(700); ok(await D.evaluate(() => __se.ST.pings.length === 0), 'crossing while the laser is off is safe');
    }
    if (map === 'mall') { await A.evaluate(() => { __se.tp(21, 21); __se.ST.yaw = 0; }); await tp(B, 21, 18); await tp(D, 22.3, 18); await B.evaluate(() => { __se.ST.yaw = Math.PI; __se.fun.doEmote(0); }); await D.evaluate(() => { __se.ST.yaw = Math.PI; __se.fun.doEmote(1); }); await sleep(500); await look(A, 21.6, 21, 21.6, 18, 'hats_emotes', -0.02); }
    await T.evaluate(() => document.getElementById('btnEnd').click()); await sleep(500); await T.click('#btnAgain'); await sleep(700);
  }
  await L.done(b, errs);
})().catch((e) => { console.error('CRASH', e.message.slice(0, 500)); process.exit(1); });

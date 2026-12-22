// Every map starts in Survival without errors; counts how many things the laptop draws. HATS=1 gives everyone a hat.
const L = require('./lib.cjs'); const { ok, sleep } = L;
(async () => {
  const { b, T, S, errs } = await L.setup(['Ali', 'Bella', 'Dina'], { coins: 300 });
  const has = await S[0].evaluate(() => !!__se.fun); if (has) for (const [i, h] of ['crown', 'cap', 'flower'].entries()) await S[i].click('[data-id=' + h + ']', { force: true });
  const maps = await T.evaluate(() => [...document.querySelectorAll('input[name=map]')].map((e) => e.value)); const out = [];
  for (const m of maps) {
    await T.evaluate(([m]) => { document.querySelector(`input[name=map][value=${m}]`).click(); const s = document.getElementById('cfgMode'); s.value = 'survival'; s.dispatchEvent(new Event('change')); }, [m]);
    await T.click('#btnRandomKiller'); await T.click('#btnStart'); await S[0].waitForFunction((m) => __se.ST.phase === 'play' && __se.ST.mapId === m, m, { timeout: 60000 }); await sleep(1500);
    const r = await S[0].evaluate(async () => { let mx = 0, tri = 0; for (let i = 0; i < 8; i++) { __se.ST.yaw = i * 0.785; await new Promise((r) => setTimeout(r, 160)); mx = Math.max(mx, __se.V.renderer.info.render.calls); tri = Math.max(tri, __se.V.renderer.info.render.triangles); } return [mx, tri]; });
    out.push(m + ' ' + r.join(' draws, ') + ' triangles'); await T.evaluate(() => document.getElementById('btnEnd').click()); await sleep(300); await T.click('#btnAgain'); await sleep(500);
  }
  console.log(out.join('\n')); ok(out.length === maps.length, maps.length + ' maps started'); await L.done(b, errs);
})().catch((e) => { console.error('CRASH', e.message.slice(0, 400)); process.exit(1); });

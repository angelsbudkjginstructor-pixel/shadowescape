// Plays every mini-game many times, watching the screen like a student would.
const L = require('./lib.cjs'); const { ok, sleep } = L;
(async () => {
  const { b, T, S, errs } = await L.setup(['Ali', 'Bella', 'Dina']); const A = S[0]; await L.startGame(T, S, 'Dina', 'school', 'survival', { cfgEvents: false });
  for (const g of ['lights', 'dial', 'wires']) { let won = 0, retry = 0; const N = g === 'lights' ? 8 : 5;
    for (let n = 0; n < N; n++) {
      await A.evaluate((g) => { __se.ST.qbox = null; __se.fun.onMsg({ t: 'mini', id: 0, g }); }, g);
      const r = await A.evaluate((g) => new Promise((res) => { const t0 = performance.now(); let was = '', seq = [], prev = [], tries = 0, k = 0, last = 0; const iv = setInterval(() => {
        const m = document.getElementById('mgMsg').textContent; if (m.includes('Great')) { clearInterval(iv); return res(['won', tries]); } if (performance.now() - t0 > 40000) { clearInterval(iv); return res(['STUCK ' + m, tries]); }
        if (g === 'wires') { const i = k++ % 4; document.querySelector(`.wire[data-s=L][data-i="${i}"]`).click(); document.querySelector(`.wire[data-s=R][data-i="${i}"]`).click(); }
        if (g === 'dial') { const a = +(document.getElementById('dneedle').style.transform.match(/[\d.]+/) || [0])[0], z = +document.getElementById('dzone').style.background.match(/from (-?[\d.]+)deg/)[1] + 35; if (Math.abs(((a - z + 540) % 360) - 180) < 25) document.getElementById('dstop').click(); }
        if (g === 'lights') { const lit = [...document.querySelectorAll('.pad')].map((p) => p.classList.contains('lit')); if (m !== was) { if (m.includes('Watch…')) seq = []; if (m.includes('Almost')) tries++; k = 0; was = m; } if (m.includes('Watch…')) lit.forEach((v, i) => v && !prev[i] && seq.push(i)); else if (m.includes('turn') && performance.now() - last > 300 && k < seq.length) { last = performance.now(); __se.fun.miniKey(String(seq[k++] + 1)); } prev = lit; }
      }, 15); }), g);
      if (r[0] === 'won') won++; else console.log(g, r); retry += r[1]; await sleep(1100);
    }
    ok(won === N, g + ': won ' + won + ' of ' + N + ' (extra tries ' + retry + ')'); }
  await L.done(b, errs);
})().catch((e) => { console.error('CRASH', e.message.slice(0, 400)); process.exit(1); });

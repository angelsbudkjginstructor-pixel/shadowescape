// Test tools: starts a local game server, a teacher window and student windows.
const { chromium } = require('playwright'); const { PeerServer } = require('peer'); const http = require('http'), fs = require('fs'), path = require('path');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
async function setup(names, o = {}) {
  const DIR = process.env.DIST || path.join(__dirname, '../dist'), hp = 8000 + Math.floor(Math.random() * 900), pp = hp + 1000;
  PeerServer({ port: pp, path: '/', host: '127.0.0.1' });
  http.createServer((q, r) => { const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.jpg': 'image/jpeg' }[path.extname(f)] || 'text/plain' }); fs.createReadStream(f).pipe(r); }).listen(hp, '127.0.0.1');
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium_headless_shell', args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-features=WebRtcHideLocalIpsWithMdns'] });
  const errs = []; const mk = async (vp) => { const c = await b.newContext({ viewport: vp }); const p = await c.newPage(); p.on('pageerror', (e) => { errs.push(e.message); console.log('PAGEERROR', e.message); }); p.on('dialog', (d) => d.accept()); return p; };
  const T = await mk({ width: 1200, height: 900 }); await T.goto(`http://127.0.0.1:${hp}/teacher.html?debug=1&pjs=127.0.0.1:${pp}`);
  await T.waitForFunction(() => document.getElementById('code').textContent.trim().length === 4 && !document.getElementById('code').textContent.includes('·'));
  const code = await T.textContent('#code'); const S = [];
  for (const n of names) { const p = await mk(o.vp || { width: 480, height: 300 }); await p.goto(`http://127.0.0.1:${hp}/index.html?room=${code}&debug=1&nogov=1&pjs=127.0.0.1:${pp}`); if (o.coins) await p.evaluate(([n, c]) => localStorage.setItem('se_purse_' + n.toLowerCase(), JSON.stringify({ coins: c, own: [], hat: '' })), [n, o.coins]);
    await p.fill('#nm', n); await p.selectOption('#gfx', o.gfx || 's'); await p.click('#btnJoin', { force: true }); await p.waitForFunction(() => __se.ST.phase === 'lobby', null, { timeout: 30000 }); S.push(p); }
  return { b, T, S, errs };
}
async function startGame(T, S, killer, map, mode, extra) {
  await T.evaluate(([map, mode, extra]) => { document.querySelector(`input[name=map][value=${map}]`).click(); const m = document.getElementById('cfgMode'); m.value = mode; m.dispatchEvent(new Event('change')); for (const k in extra || {}) { const e = document.getElementById(k); if (e.type === 'checkbox') e.checked = extra[k]; else e.value = extra[k]; } }, [map, mode, extra]);
  await T.click('#btnPickKiller'); await T.locator('#killerList button', { hasText: killer }).click(); await T.click('#btnStart'); await T.evaluate(() => document.getElementById('revealHide').click());
  for (const p of S) { await p.waitForFunction(() => __se.ST.phase === 'play', null, { timeout: 60000 }); await p.evaluate(() => { document.getElementById('btnRoleTap').click(); }); }
  await sleep(4200);
}
const host = (T, name) => T.evaluate((n) => { const p = __host.plist().find((p) => p.name === n); return { ...p, conn: null }; }, name);
const right = (T, name) => T.evaluate((n) => { const p = __host.plist().find((p) => p.name === n); return p.pend && p.pend.ans; }, name);
async function answer(T, P, name, good = true) { await P.waitForFunction(() => __se.ST.qbox && __se.ST.qbox.qid, null, { timeout: 8000 }); const a = await right(T, name); await P.evaluate((i) => __se.answer(i), good ? a : (a + 1) % 2 === a ? 0 : (a === 0 ? 1 : 0)); await P.waitForFunction(() => !__se.ST.qbox, null, { timeout: 8000 }); }
const tp = async (P, x, z) => { await P.evaluate(([x, z]) => __se.tp(x, z), [x, z]); await sleep(350); };
const done = async (b, errs) => { ok(!errs.length, 'no errors in any window'); console.log('FAILS', fails); await b.close(); process.exit(fails ? 1 : 0); };
module.exports = { setup, startGame, sleep, ok, host, right, answer, tp, done };

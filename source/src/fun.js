// =====================================================================
// STUDENT FUN  (runs on each student's laptop)
// Coins + shop, hats, emotes, mini-games, power-ups, ghost powers,
// surprise events, and the special dangers of the newest maps.
// The teacher page decides everything important; this file shows it.
// =====================================================================
import { Group, Mesh, BoxGeometry, CylinderGeometry, ConeGeometry, SphereGeometry, TorusGeometry, CapsuleGeometry, MeshBasicMaterial, MeshLambertMaterial, BufferAttribute, Sprite, SpriteMaterial, CanvasTexture, SRGBColorSpace } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { HATS, EMOTES } from './shared.js';

// c = helpers handed over by student.js
export function createFunUI(c) {
  const { ST, V, $, send, toast, esc, show, showBanner, flash, sfx, scareLvl } = c;
  const F = { energy: 0, pu: '', streak: 0, speedT: 0, ev: null, earned: 0, wave: 0, mg: null, ghost: null, mann: [], lasers: [], laserOn: false, chests: new Map() };

  // ---------- 1. COINS: saved on this laptop, one purse per student name ----------
  const purseKey = () => 'se_purse_' + (ST.name || '').trim().toLowerCase();
  let purse = { coins: 0, own: [], hat: '' };
  function loadPurse() {
    purse = { coins: 0, own: [], hat: '' };
    try {
      const p = JSON.parse(localStorage.getItem(purseKey()) || '{}');
      purse = { coins: Math.max(0, +p.coins || 0), own: Array.isArray(p.own) ? p.own : [], hat: p.hat || '' };
    } catch { /* damaged save: start again with an empty purse */ }
    if (purse.hat && !purse.own.includes(purse.hat)) purse.hat = '';
    return purse.hat;
  }
  function savePurse() {
    try { localStorage.setItem(purseKey(), JSON.stringify(purse)); } catch { /* private window: coins last until the page closes */ }
  }
  function addCoins(n) {
    F.earned += n;
    purse.coins += n;
    savePurse();
    if (n >= 3) { sfx.coin(); toast('🪙 +' + n + ' coins', 1500, 'good'); }
  }

  // ---------- 2. SHOP on the lobby page ----------
  const owns = (o) => o.price === 0 || purse.own.includes(o.id);
  function renderShop() {
    const card = (o, kind) => {
      const have = owns(o), on = kind === 'hat' && purse.hat === o.id;
      const label = kind === 'emote' ? (have ? 'Key ' + (EMOTES.indexOf(o) + 1) : '🪙 ' + o.price) : on ? '✔ Wearing' : have ? 'Wear' : '🪙 ' + o.price;
      return '<button class="shopit' + (on ? ' on' : '') + (!have && purse.coins < o.price ? ' poor' : '') + '" data-kind="' + kind + '" data-id="' + o.id + '"><span>' + o.emoji + '</span><b>' + o.name + '</b><small>' + label + '</small></button>';
    };
    $('shop').innerHTML = '<div class="shophead">🪙 <b>' + purse.coins + '</b> coins <small>Answer questions to earn coins. Hats and emotes are just for fun!</small></div><div class="shoprow">' +
      HATS.map((h) => card(h, 'hat')).join('') + '</div><div class="shoprow">' + EMOTES.map((e) => card(e, 'emote')).join('') + '</div>';
    $('shop').querySelectorAll('.shopit').forEach((b) => b.addEventListener('click', () => shopClick(b.dataset.kind, b.dataset.id)));
  }
  function shopClick(kind, id) {
    const o = (kind === 'hat' ? HATS : EMOTES).find((x) => x.id === id);
    if (!o) return;
    if (!owns(o)) {
      if (purse.coins < o.price) return toast('🪙 You need ' + (o.price - purse.coins) + ' more coins for the ' + o.name + '.', 2500, 'bad');
      purse.coins -= o.price;
      purse.own.push(o.id);
      sfx.power();
      toast(o.emoji + ' You bought: <b>' + o.name + '</b>!', 2500, 'good');
      if (kind === 'hat') purse.hat = o.id;
    } else if (kind === 'hat') { purse.hat = purse.hat === o.id ? '' : o.id; sfx.click(); }
    savePurse();
    if (kind === 'hat') send({ t: 'hat', hat: purse.hat });
    renderShop();
  }

  // ---------- 3. HATS on the characters ----------
  // how high the hat sits: some jobs already wear a tall hat
  const HAT_Y = { chef: 2.2, doctor: 1.8, engineer: 1.9, detective: 1.98, explorer: 1.95, artist: 1.94, dog: 1.88, magician: 2.03, firefighter: 1.92, guard: 1.88 };
  const mats = {};
  const mat = (col, glow) => (mats[col + (glow ? 'g' : '')] ||= new (glow ? MeshBasicMaterial : MeshLambertMaterial)({ color: col }));
  // LAG SAVER: glue many small pieces into one mesh, so the laptop draws 1 thing and not 13
  const baked = {};
  const bakeMat = { lit: new MeshLambertMaterial({ vertexColors: true, side: 2 }), glow: new MeshBasicMaterial({ vertexColors: true }) };
  function bake(key, make) {
    if (!baked[key]) {
      const src = make(), sets = { lit: [], glow: [] };
      const keep = src.userData.spin; // a turning part must stay separate
      src.updateMatrixWorld(true);
      for (const o of src.children) {
        if (o === keep) continue;
        const g = o.geometry.clone().applyMatrix4(o.matrix), n = g.attributes.position.count, col = new Float32Array(n * 3), q = o.material.color;
        for (let i = 0; i < n; i++) col.set([q.r, q.g, q.b], i * 3);
        g.setAttribute('color', new BufferAttribute(col, 3));
        sets[o.material.isMeshBasicMaterial ? 'glow' : 'lit'].push(g);
      }
      baked[key] = { keep, lit: sets.lit.length && mergeGeometries(sets.lit), glow: sets.glow.length && mergeGeometries(sets.glow) };
    }
    const b = baked[key], out = new Group();
    if (b.lit) out.add(new Mesh(b.lit, bakeMat.lit));
    if (b.glow) out.add(new Mesh(b.glow, bakeMat.glow));
    if (b.keep) { const k = b.keep.clone(); out.add(k); out.userData.spin = k; }
    return out;
  }
  const hatGeo = {};
  const geo = (k, make) => (hatGeo[k] ||= make());
  function makeHat(id) {
    const g = new Group();
    const add = (gm, m, x, y, z, rx, rz) => { const o = new Mesh(gm, m); o.position.set(x, y, z); o.rotation.set(rx || 0, 0, rz || 0); g.add(o); return o; };
    if (id === 'party') {
      add(geo('cone', () => new ConeGeometry(0.15, 0.38, 12)), mat(0xe84b8a), 0, 0.19, 0);
      add(geo('ball', () => new SphereGeometry(0.05, 8, 6)), mat(0xffe04a), 0, 0.4, 0);
      add(geo('ring', () => new TorusGeometry(0.13, 0.02, 6, 14)), mat(0x4ad8ff), 0, 0.06, 0, Math.PI / 2);
    } else if (id === 'flower') {
      add(geo('ring2', () => new TorusGeometry(0.2, 0.025, 6, 16)), mat(0x3f8f4a), 0, 0.02, 0, Math.PI / 2);
      for (let i = 0; i < 7; i++) add(geo('ball', () => new SphereGeometry(0.05, 8, 6)), mat([0xff7ab0, 0xffe04a, 0xffffff, 0xb07aff][i % 4]), Math.cos(i * 0.9) * 0.2, 0.04, Math.sin(i * 0.9) * 0.2);
    } else if (id === 'cap') {
      add(geo('dome', () => new SphereGeometry(0.22, 12, 6, 0, 6.3, 0, 1.57)), mat(0x3b82f6), 0, -0.02, 0);
      add(geo('stick', () => new CylinderGeometry(0.012, 0.012, 0.14, 6)), mat(0xdddddd), 0, 0.26, 0);
      g.userData.spin = add(geo('blade', () => new BoxGeometry(0.44, 0.015, 0.06)), mat(0xff4040), 0, 0.33, 0);
    } else if (id === 'viking') {
      add(geo('dome2', () => new SphereGeometry(0.23, 12, 6, 0, 6.3, 0, 1.57)), mat(0x9aa0a8), 0, -0.03, 0);
      for (const s of [-1, 1]) add(geo('horn', () => new ConeGeometry(0.05, 0.28, 8)), mat(0xf4ecd0), s * 0.27, 0.14, 0, 0, -s * 0.6);
    } else if (id === 'pumpkin') {
      add(geo('pump', () => new SphereGeometry(0.25, 12, 8)), mat(0xf07a1a), 0, 0.17, 0).scale.y = 0.8;
      add(geo('stem', () => new CylinderGeometry(0.03, 0.04, 0.1, 6)), mat(0x3f7a2a), 0, 0.4, 0);
      for (const s of [-1, 1]) add(geo('eye', () => new BoxGeometry(0.07, 0.07, 0.03)), mat(0xffe04a, true), s * 0.09, 0.21, 0.225);
      add(geo('mouth', () => new BoxGeometry(0.18, 0.035, 0.03)), mat(0xffe04a, true), 0, 0.1, 0.225);
    } else if (id === 'unicorn') {
      add(geo('uni', () => new ConeGeometry(0.05, 0.42, 8)), mat(0xffd0f0), 0, 0.18, 0.12, 0.3);
      for (const s of [-1, 1]) add(geo('ear', () => new ConeGeometry(0.05, 0.14, 6)), mat(0xffffff), s * 0.14, 0.07, 0);
    } else if (id === 'halo') add(geo('halo', () => new TorusGeometry(0.19, 0.025, 8, 20)), mat(0xffee90, true), 0, 0.22, 0, Math.PI / 2);
    else if (id === 'crown') {
      add(geo('band', () => new CylinderGeometry(0.2, 0.19, 0.12, 14, 1, true)), mat(0xf2c230), 0, 0.06, 0);
      for (let i = 0; i < 6; i++) {
        add(geo('spike', () => new ConeGeometry(0.045, 0.13, 5)), mat(0xf2c230), Math.cos(i * 1.047) * 0.19, 0.17, Math.sin(i * 1.047) * 0.19);
        add(geo('gem', () => new SphereGeometry(0.025, 6, 5)), mat(i % 2 ? 0xff3050 : 0x40a0ff, true), Math.cos(i * 1.047) * 0.2, 0.06, Math.sin(i * 1.047) * 0.2);
      }
    }
    return g;
  }
  function wearHat(avatar, job, hat) {
    if (!hat || !HATS.some((h) => h.id === hat)) return;
    const g = bake('hat_' + hat, () => makeHat(hat));
    g.position.y = HAT_Y[job] || 1.85;
    avatar.add(g);
    avatar.userData.hat = g;
  }

  // ---------- 4. EMOTES ----------
  const emoTex = {};
  function emojiSprite(e) {
    if (!emoTex[e]) {
      const cv = document.createElement('canvas');
      cv.width = cv.height = 96;
      const x = cv.getContext('2d');
      x.font = '72px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(e, 48, 54);
      emoTex[e] = new CanvasTexture(cv);
      emoTex[e].colorSpace = SRGBColorSpace;
    }
    const s = new Sprite(new SpriteMaterial({ map: emoTex[e], transparent: true, depthWrite: false }));
    s.scale.set(0.6, 0.6, 1);
    s.position.y = 2.9;
    return s;
  }
  function doEmote(i) {
    const e = EMOTES[i];
    if (!e) return;
    if (!owns(e)) return toast('🪙 Buy <b>' + e.name + '</b> in the lobby shop (' + e.price + ' coins).', 2200);
    send({ t: 'emote', k: e.id });
  }
  function onEmote(m) {
    const e = EMOTES.find((x) => x.id === m.k);
    if (!e) return;
    if (m.id === ST.id) return toast(e.emoji + ' ' + e.name + '!', 1200, 'good');
    const p = ST.players.get(m.id);
    if (!p || !p.av) return;
    if (p.emo) p.av.remove(p.emo.s);
    p.emo = { k: m.k, t: 2.6, s: emojiSprite(e.emoji) };
    p.av.add(p.emo.s);
  }
  function animateAvatar(p, dt, t) {
    const u = p.av.userData;
    if (u.hat && u.hat.userData.spin) u.hat.userData.spin.rotation.y = t * 14;
    u.armR.rotation.z = u.armL.rotation.z = 0;
    if (!p.emo) return;
    p.emo.t -= dt;
    if (p.emo.t <= 0) { p.av.remove(p.emo.s); p.emo = null; return; }
    const w = Math.sin(t * 12);
    if (p.emo.k === 'wave') { u.armR.rotation.x = 0; u.armR.rotation.z = 2.6 + w * 0.35; }
    else if (p.emo.k === 'cheer') { u.armR.rotation.z = 2.8; u.armL.rotation.z = -2.8; p.av.position.y = Math.abs(w) * 0.18; }
    else if (p.emo.k === 'dance') { u.armR.rotation.z = 1.4 + w * 0.8; u.armL.rotation.z = -1.4 + w * 0.8; u.legL.rotation.x = w * 0.5; u.legR.rotation.x = -w * 0.5; p.av.rotation.y += w * 0.4; }
    else if (p.emo.k === 'spin') { u.armR.rotation.z = 1.5; u.armL.rotation.z = -1.5; p.av.rotation.y += (2.6 - p.emo.t) * 9; }
  }

  // ---------- 5. MINI-GAMES (shown before the question; mistakes never punish) ----------
  const SHAPES = ['★', '●', '▲', '■'], COLS = ['#ffcf3a', '#4aa8ff', '#5fe39a', '#ff7b7b'];
  const mix = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
  function openMini(m) {
    ST.waitingQ = false;
    if (ST.phase !== 'play') return;
    ST.qbox = { mg: true, n: 0, locked: false };
    F.mg = { id: m.id, g: m.g, dead: false };
    document.exitPointerLock && document.exitPointerLock();
    $('lockhint').style.display = 'none';
    show('mgbox', true);
    ({ wires: miniWires, lights: miniLights, dial: miniDial }[m.g] || miniWires)(F.mg);
  }
  function stopMini() {
    if (!F.mg) return;
    F.mg.dead = true;
    clearInterval(F.mg.timer);
    F.mg = null;
    show('mgbox', false);
  }
  function winMini(g) {
    if (g.dead || g.won) return;
    g.won = true;
    sfx.power();
    $('mgMsg').textContent = '✅ Great! Now the question…';
    setTimeout(() => {
      if (g.dead) return;
      stopMini();
      ST.qbox = null;
      ST.waitingQ = true;
      setTimeout(() => (ST.waitingQ = false), 3000);
      send({ t: 'mgdone', id: g.id });
    }, 900);
  }
  function setMini(title, help, html) {
    $('mgTitle').textContent = title;
    $('mgHelp').textContent = help;
    $('mgArea').innerHTML = html;
    $('mgMsg').textContent = '';
  }
  // join the same shapes
  function miniWires(g) {
    const L = mix([0, 1, 2, 3]), R = mix([0, 1, 2, 3]);
    let sel = null, done = 0;
    const b = (i, side) => '<button class="wire" data-s="' + side + '" data-i="' + i + '" style="--c:' + COLS[i] + '">' + SHAPES[i] + '</button>';
    setMini('🔌 Fix the wires', 'Click a shape on the left, then the SAME shape on the right.', '<div id="wires"><svg id="wsvg"></svg><div>' + L.map((i) => b(i, 'L')).join('') + '</div><div>' + R.map((i) => b(i, 'R')).join('') + '</div></div>');
    $('mgArea').querySelectorAll('.wire').forEach((el) => el.addEventListener('click', () => {
      if (el.classList.contains('ok')) return;
      if (el.dataset.s === 'L') {
        $('mgArea').querySelectorAll('.sel').forEach((x) => x.classList.remove('sel'));
        el.classList.add('sel'); sel = el; sfx.click();
      } else if (!sel) $('mgMsg').textContent = '👈 Pick a shape on the left first.';
      else if (sel.dataset.i === el.dataset.i) {
        const bx = $('wires').getBoundingClientRect(), a = sel.getBoundingClientRect(), z = el.getBoundingClientRect();
        $('wsvg').innerHTML += '<line x1="' + (a.right - bx.left) + '" y1="' + (a.top + a.height / 2 - bx.top) + '" x2="' + (z.left - bx.left) + '" y2="' + (z.top + z.height / 2 - bx.top) + '" stroke="' + COLS[+el.dataset.i] + '" stroke-width="8" stroke-linecap="round"/>';
        el.classList.add('ok'); sel.classList.add('ok'); sel.classList.remove('sel'); sel = null;
        sfx.coin(); $('mgMsg').textContent = '';
        if (++done === 4) winMini(g);
      } else { $('mgMsg').textContent = 'Not the same shape. Try again!'; sfx.click(); }
    }));
  }
  // remember the order of the lights
  function miniLights(g) {
    // never the same light twice in a row: on a slow laptop two quick flashes would look like one
    const seq = [Math.floor(Math.random() * 4)];
    while (seq.length < 4) seq.push((seq[seq.length - 1] + 1 + Math.floor(Math.random() * 3)) % 4);
    let round = 2, pos = 0, busy = true;
    setMini('💡 Memory lights', 'Watch the lights. Then press them in the same order. (Keys 1 2 3 4 work too)', '<div id="pads">' + SHAPES.map((s, i) => '<button class="pad" data-i="' + i + '" style="--c:' + COLS[i] + '">' + s + '<small>' + (i + 1) + '</small></button>').join('') + '</div>');
    const pads = [...$('mgArea').querySelectorAll('.pad')];
    const lit = (i, ms) => { pads[i].classList.add('lit'); sfx.pad(i); setTimeout(() => pads[i].classList.remove('lit'), ms); };
    const play = () => {
      busy = true; pos = 0; $('mgMsg').textContent = '👀 Watch…';
      let k = 0;
      clearInterval(g.timer);
      g.timer = setInterval(() => {
        if (g.dead) return clearInterval(g.timer);
        if (k < round) lit(seq[k++], 420);
        else { clearInterval(g.timer); busy = false; $('mgMsg').textContent = '👉 Your turn!'; }
      }, 700);
    };
    g.press = (i) => {
      if (busy || g.won) return;
      lit(i, 200);
      if (seq[pos] !== i) { busy = true; $('mgMsg').textContent = 'Almost! Watch again.'; setTimeout(() => !g.dead && play(), 900); return; }
      if (++pos < round) return;
      if (round >= seq.length) return winMini(g);
      round++; busy = true; $('mgMsg').textContent = '⭐ Good! One more light.';
      setTimeout(() => !g.dead && play(), 900);
    };
    pads.forEach((p) => p.addEventListener('click', () => g.press(+p.dataset.i)));
    play();
  }
  // stop the needle inside the green part, three times
  function miniDial(g) {
    let a = 0, goal = 90 + Math.random() * 180, hits = 0, wait = 0, prev = performance.now();
    setMini('🔐 Crack the safe', 'Press STOP (or the space bar) when the needle is in the GREEN part.', '<div id="dial"><div id="dzone"></div><div id="dneedle"></div><b id="dhits">0 / 3</b></div><button class="big" id="dstop" style="max-width:240px">STOP</button>');
    const zone = () => ($('dzone').style.background = 'conic-gradient(from ' + (goal - 35) + 'deg,#2fb36b 0 70deg,transparent 70deg)');
    zone();
    g.timer = setInterval(() => {
      const now = performance.now(), dt = Math.min(0.1, (now - prev) / 1000);
      prev = now;
      if (g.dead || g.won) return;
      if ((wait -= dt) <= 0) a = (a + dt * (95 + hits * 25)) % 360;
      if ($('dneedle')) $('dneedle').style.transform = 'rotate(' + a + 'deg)';
    }, 30);
    g.stop = () => {
      if (g.won || wait > 0) return;
      const off = Math.abs(((a - goal + 540) % 360) - 180);
      wait = 0.5;
      if (off <= 38) {
        hits++; sfx.coin(); $('dhits').textContent = hits + ' / 3'; $('mgMsg').textContent = '✔ Click!';
        if (hits >= 3) return winMini(g);
        goal = (a + 120 + Math.random() * 140) % 360; zone();
      } else { sfx.click(); $('mgMsg').textContent = 'Missed the green. Try again!'; }
    };
    $('dstop').addEventListener('click', g.stop);
  }
  function miniKey(k) {
    const g = F.mg;
    if (!g) return false;
    if (g.press && '1234'.includes(k)) g.press(+k - 1);
    if (g.stop && k === ' ') g.stop();
    return true;
  }

  // ---------- 6. POWER-UPS ----------
  const PU = { speed: ['⚡', 'Speed boost'], shield: ['🛡️', 'Shield'], hint: ['💡', 'Extra hint'] };
  function onPower(m) {
    if (m.slot !== undefined) F.pu = m.slot;
    sfx.power();
    toast(m.k === 'hint' ? '💡 <b>Power-up: extra hint!</b> Use it inside a question.' : PU[m.k][0] + ' <b>Power-up: ' + PU[m.k][1] + '!</b> Press <b>X</b> to use it.', 3500, 'good');
  }
  function usePower() {
    if (ST.ghost) return;
    if (!F.pu) return toast('No power-up yet. Get 3 answers right in a row!', 1800);
    send({ t: 'usepu' });
  }
  function powerUsed(m) {
    F.pu = '';
    if (m.k === 'speed') { F.speedT = m.dur; sfx.run(); toast('⚡ <b>SPEED!</b> Run!', 1800, 'good'); }
  }

  // ---------- 7. GHOST POWERS (caught or escaped students) ----------
  const isHelper = () => ST.ghost && ST.role !== 'killer' && ST.phase === 'play';
  function ghostKey(k) {
    if (!isHelper()) return false;
    if (k === 'g') {
      if (F.energy >= 5) toast('👻 Your ghost energy is full. Use it! Press 1 or 2.', 2000);
      else if (!ST.qbox && !ST.waitingQ) { ST.waitingQ = true; send({ t: 'ask', kind: 'ghost', id: 0 }); setTimeout(() => (ST.waitingQ = false), 3000); }
    } else if (k === '1') send({ t: 'gpow', k: 'shield' });
    else if (k === '2') send({ t: 'gpow', k: 'haunt' });
    else return false;
    return true;
  }
  function onSpook(m) {
    ST.slowT = Math.max(ST.slowT || 0, m.dur);
    ST.flick = 1.2;
    if (scareLvl() >= 1) { ST.dark = Math.max(ST.dark, m.why === 'haunt' ? 1 : 0.5); sfx.sting(); }
    sfx.whisper();
    toast(m.why === 'haunt' ? '👻 <b>A ghost is haunting you!</b> You are slow…' : '👻 <b>BOO!</b> The ghost touched you. You are slow for a moment.', 3000, 'bad');
  }

  // ---------- 8. SURPRISE EVENTS ----------
  const EVT = {
    treasure: ['💰 TREASURE RUSH!', 'Treasure chests appeared! Find the gold lights and press <b>E</b>.'],
    ghost: ['👻 GHOST CHASE!', 'A ghost is hunting for students. RUN! It can slow you, but it cannot catch you.'],
    double: ['✨ DOUBLE POINTS!', 'Every right answer gives double points and coins!'],
    dark: ['🔦 LIGHTS OUT!', 'It is dark everywhere. Stay close to your friends…'],
  };
  function onEvent(m, quiet) {
    F.ev = { k: m.k, end: performance.now() + m.secs * 1000 };
    clearChests();
    (m.chests || []).forEach(addChest);
    if (!quiet && EVT[m.k]) { showBanner(EVT[m.k][0], EVT[m.k][1], 4000); m.k === 'ghost' ? sfx.whisper() : m.k !== 'dark' && sfx.power(); }
  }
  function endEvent() {
    F.ev = null;
    clearChests();
    if (F.ghost) F.ghost.g.visible = false;
  }
  function addChest(o) {
    if (!V.scene) return;
    const g = new Group();
    const add = (gm, m, y) => { const b = new Mesh(gm, m); b.position.y = y; g.add(b); return b; };
    add(geo('chest', () => new BoxGeometry(0.9, 0.5, 0.6)), mat(0x7a4a20), 0.25);
    add(geo('lid', () => new BoxGeometry(0.94, 0.2, 0.64)), mat(0x9a6230), 0.6);
    add(geo('lock', () => new BoxGeometry(0.16, 0.2, 0.68)), mat(0xf2c230, true), 0.5);
    add(geo('beam', () => new CylinderGeometry(0.3, 0.3, 3.4, 10, 1, true)), (mats.beam ||= new MeshBasicMaterial({ color: 0xffc83a, transparent: true, opacity: 0.3, depthWrite: false })), 2);
    g.position.set(o.x, 0, o.z);
    V.scene.add(g);
    F.chests.set(o.id, { ...o, g });
  }
  function clearChests() {
    for (const o of F.chests.values()) V.scene && V.scene.remove(o.g);
    F.chests.clear();
  }
  function chestGone(m) {
    const o = F.chests.get(m.id);
    if (o) { V.scene.remove(o.g); F.chests.delete(m.id); }
    const p = ST.players.get(m.by);
    if (m.by !== ST.id) toast('💰 ' + esc(p ? p.name : 'Someone') + ' found a treasure chest!', 2200);
  }
  function nearChest() {
    if (ST.ghost) return null;
    for (const o of F.chests.values()) {
      const d = Math.hypot(ST.pos.x - o.x, ST.pos.z - o.z);
      if (d < 2.8) return { kind: 'chest', id: o.id, d: d - 2, text: '💰 Press <b>E</b> – OPEN THE TREASURE!' };
    }
    return null;
  }

  // ---------- 9. NEW MAP DANGERS: waves, tunnels, mannequins, lasers ----------
  function onHazard(m) {
    if (m.k === 'wave') { F.wave = m.secs; F.waveLen = m.secs; sfx.rumble(5); sfx.creak(); toast('🌊 <b>BIG WAVE!</b> Hold on tight!', 3000, 'bad'); }
    else if (m.k === 'tunnel') { ST.blackout = m.secs; ST.flick = 1; sfx.rumble(m.secs); toast('🚇 <b>TUNNEL!</b> All the lights are out!', 3500, 'bad'); }
    else return false;
    return true;
  }
  function onLaser(m) {
    if (m.me) { sfx.alarm(); flash('#c00', 350); toast('🚨 <b>LASER ALARM!</b> The killer knows where you are! Wait for the red light to switch off next time.', 4500, 'bad'); }
    else { ST.pings.push({ x: m.x, z: m.z, t: 9 }); sfx.hint(); toast('🚨 <b>Laser alarm</b> in the ' + esc(m.room) + '!', 4500, 'bad'); }
  }
  // small camera tilt on the ship and train. Calm setting = no movement at all (motion sickness).
  function cameraTilt(t) {
    const hz = ST.map && ST.map.hazard;
    if (scareLvl() < 1 || ST.ghost) return 0;
    if (hz === 'wave') return Math.sin(t * 0.7) * 0.012 + (F.wave > 0 ? Math.sin((1 - F.wave / F.waveLen) * Math.PI * 4) * 0.085 * Math.min(1, F.wave) : 0);
    if (hz === 'tunnel') return Math.sin(t * 9) * 0.0016;
    return 0;
  }
  function buildMapExtras(n) {
    F.mann = [];
    F.lasers = [];
    const mannequin = () => {
      const g = new Group();
      const add = (gm, x, y, z) => { const b = new Mesh(gm, mat(0xe6dcd2)); b.position.set(x, y, z); g.add(b); return b; };
      add(geo('mbody', () => new CapsuleGeometry(0.2, 0.45, 3, 8)), 0, 1.05, 0);
      add(geo('mhead', () => new SphereGeometry(0.17, 10, 8)), 0, 1.65, 0).scale.y = 1.25;
      for (const s of [-1, 1]) {
        add(geo('mleg', () => new CapsuleGeometry(0.075, 0.55, 2, 6)), s * 0.1, 0.4, 0);
        const a = add(geo('marm', () => new CapsuleGeometry(0.05, 0.45, 2, 6)), s * 0.28, 1.12, 0.12);
        a.rotation.x = s > 0 ? -1.2 : -0.3;
      }
      add(geo('mstand', () => new CylinderGeometry(0.3, 0.3, 0.04, 14)), 0, 0.02, 0);
      return g;
    };
    for (let i = 0; i < (n || 0); i++) {
      const g = bake('mannequin', mannequin);
      V.scene.add(g);
      F.mann.push({ g, x: null, z: 0 });
    }
    for (const l of ST.map.lasers || []) {
      const g = new Group();
      for (const y of [0.45, 1.0, 1.55]) {
        const b = new Mesh(new BoxGeometry(l.x1 - l.x0, 0.035, 0.035), (mats.laser ||= new MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0.9 })));
        b.position.set((l.x0 + l.x1) / 2, y, l.z);
        g.add(b);
      }
      V.scene.add(g);
      F.lasers.push({ ...l, g });
    }
  }

  // ---------- 10. every update from the teacher page ----------
  function onSnap(m) {
    if (m.gh && V.scene) {
      if (!F.ghost || F.ghost.scene !== V.scene) {
        const g = c.makeGhost();
        g.scale.setScalar(1.35);
        V.scene.add(g);
        F.ghost = { g, scene: V.scene, x: m.gh[0], z: m.gh[1], tx: 0, tz: 0 };
        for (const s of [-1, 1]) { const e = new Mesh(geo('geye', () => new SphereGeometry(0.05, 8, 6)), mat(0xff2020, true)); e.position.set(s * 0.09, 1.78, 0.2); g.add(e); }
      }
      if (!F.ghost.g.visible) { F.ghost.x = m.gh[0]; F.ghost.z = m.gh[1]; F.ghost.g.visible = true; }
      F.ghost.tx = m.gh[0];
      F.ghost.tz = m.gh[1];
    }
    (m.mq || []).forEach(([x, z], i) => { const o = F.mann[i]; if (o) { if (o.x === null) o.g.position.set(x, 0, z); o.x = x; o.z = z; } });
    F.laserOn = !!m.lz;
  }

  // ---------- 11. every drawn frame ----------
  function frame(dt, t) {
    if (!ST.paused) { F.speedT = Math.max(0, F.speedT - dt); F.wave = Math.max(0, F.wave - dt); }
    const k = Math.min(1, dt * 8);
    for (const o of F.chests.values()) o.g.rotation.y = t * 0.8;
    if (F.ghost && F.ghost.g.visible) {
      const g = F.ghost;
      g.x += (g.tx - g.x) * k;
      g.z += (g.tz - g.z) * k;
      g.g.position.set(g.x, 0.3 + Math.sin(t * 3) * 0.15, g.z);
      g.g.rotation.y = Math.atan2(ST.pos.x - g.x, ST.pos.z - g.z);
    }
    for (const o of F.mann) {
      if (o.x === null) continue;
      const p = o.g.position, dx = o.x - p.x, dz = o.z - p.z;
      if (dx * dx + dz * dz > 0.0004) o.g.rotation.y = Math.atan2(dx, dz);
      p.x += dx * k;
      p.z += dz * k;
    }
    for (const l of F.lasers) l.g.visible = F.laserOn;
  }

  // ---------- 12. the small box under the map ----------
  function hud() {
    if (F.mg && !(ST.qbox && ST.qbox.mg)) stopMini(); // closed by a meeting, a catch or Esc
    const s = F.streak % 3, rows = [];
    rows.push('<div>🪙 <b>' + purse.coins + '</b></div>');
    if (!ST.ghost) {
      rows.push('<div title="right answers in a row">🔥 ' + '●'.repeat(s) + '○'.repeat(3 - s) + (F.streak >= 3 ? ' <b>×' + F.streak + '</b>' : '') + '</div>');
      if (F.speedT > 0) rows.push('<div class="hot">⚡ ' + Math.ceil(F.speedT) + ' s</div>');
      if (F.pu) rows.push('<div class="hot">' + PU[F.pu][0] + ' Press <b>X</b></div>');
    }
    if (F.ev) rows.push('<div class="evt">' + (EVT[F.ev.k] ? EVT[F.ev.k][0] : '') + ' ' + Math.max(0, Math.ceil((F.ev.end - performance.now()) / 1000)) + ' s</div>');
    if (F.lasers.length) rows.push('<div class="' + (F.laserOn ? 'red' : 'grn') + '">' + (F.laserOn ? '🔴 Lasers ON' : '🟢 Lasers off') + '</div>');
    $('funbar').innerHTML = rows.join('');
    const help = isHelper();
    $('ghostbox').style.display = help ? 'block' : 'none';
    $('abil').style.display = help ? 'none' : 'flex';
    if (help)
      $('ghostbox').innerHTML = '<b>👻 Help your friends!</b><div class="gen">Energy ' + '🔵'.repeat(F.energy) + '⚪'.repeat(5 - F.energy) + '</div><div><kbd>G</kbd> Answer a question: +1 energy</div><div class="' + (F.energy >= 1 ? '' : 'off') + '"><kbd>1</kbd> 🛡️ Shield a friend (1)</div><div class="' + (F.energy >= 2 ? '' : 'off') + '"><kbd>2</kbd> 😱 Haunt the killer (2)</div>';
  }
  function drawMini(x, k) {
    for (const o of F.chests.values()) { x.fillStyle = '#ffc83a'; x.beginPath(); x.arc(o.x * k, o.z * k, 4.5, 0, 7); x.fill(); x.fillStyle = '#000'; x.fillText('$', o.x * k, o.z * k + 3); }
    if (F.ghost && F.ghost.g.visible) { x.font = '13px sans-serif'; x.fillText('👻', F.ghost.x * k, F.ghost.z * k + 4); x.font = '8px sans-serif'; }
    for (const l of F.lasers) { x.fillStyle = F.laserOn ? '#ff3030' : '#553'; x.fillRect(l.x0 * k, l.z * k - 0.7, (l.x1 - l.x0) * k, 1.4); }
  }

  // ---------- 13. start of a round, and messages ----------
  function start(m) {
    const f = m.fun || {};
    Object.assign(F, { energy: f.energy || 0, pu: f.pu || '', streak: f.streak || 0, speedT: 0, wave: 0, ev: null, ghost: null, laserOn: false });
    F.chests.clear();
    if (!m.resume) F.earned = 0;
    stopMini();
    buildMapExtras(f.nm);
    if (f.ev) onEvent(f.ev, true);
  }
  function onMsg(m) {
    switch (m.t) {
      case 'coin': addCoins(m.n); break;
      case 'mini': openMini(m); break;
      case 'streak': F.streak = m.n; if (m.n && m.n % 3 === 2) toast('🔥 2 in a row! One more for a power-up!', 1800, 'good'); break;
      case 'pu': onPower(m); break;
      case 'puok': powerUsed(m); break;
      case 'en': F.energy = m.n; break;
      case 'spook': onSpook(m); break;
      case 'ev': onEvent(m); break;
      case 'evend': endEvent(); break;
      case 'chest': chestGone(m); break;
      case 'emote': onEmote(m); break;
      case 'laser': onLaser(m); break;
      default: return false;
    }
    return true;
  }
  $('mgClose').addEventListener('click', () => c.closeQuestion());
  return { F, loadPurse, renderShop, wearHat, animateAvatar, doEmote, miniKey, usePower, ghostKey, isHelper, nearChest, onHazard, cameraTilt, onSnap, frame, hud, drawMini, start, onMsg, purse: () => purse, addCoins };
}

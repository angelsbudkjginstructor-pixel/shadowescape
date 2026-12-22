import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

let N = 128;
let u = 1;
let RICH = false;
function canvas() {
  let c = document.createElement('canvas');
  return ((c.width = c.height = N), c);
}
function rnd(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 1831565813) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
  };
}
function speckle(x, R, count, a, size, light) {
  count = Math.round(count * u * u);
  for (let i = 0; i < count; i++) {
    let s = (1 + R() * size) * u;
    x.fillStyle = (light && R() < 0.4 ? 'rgba(255,255,255,' : 'rgba(0,0,0,') + (R() * a).toFixed(3) + ')';
    x.fillRect(R() * N, R() * N, s, s);
  }
}
function grime(x, R, amount) {
  if (RICH) {
    for (let i = 0; i < 7; i++) {
      let px = R() * N;
      let w = (2 + R() * 5) * u;
      let g = x.createLinearGradient(0, 0, 0, N * (0.4 + R() * 0.6));
      g.addColorStop(0, 'rgba(0,0,0,' + (0.1 * amount).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.fillRect(px, 0, w, N);
    }
    for (let i = 0; i < 4; i++) {
      let cx = R() * N;
      let cy = R() * N;
      let g = x.createRadialGradient(cx, cy, 1, cx, cy, (14 + R() * 26) * u);
      g.addColorStop(0, 'rgba(0,0,0,' + (0.16 * amount).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, N, N);
    }
    x.strokeStyle = 'rgba(0,0,0,' + (0.13 * amount).toFixed(3) + ')';
    x.lineWidth = u;
    for (let i = 0; i < 10; i++) {
      let px = R() * N;
      let py = R() * N;
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px + (6 + R() * 14) * u, py + (R() - 0.5) * 8 * u);
      x.stroke();
    }
  }
}
function tex(c) {
  let t = new CanvasTexture(c);
  return ((t.wrapS = t.wrapT = RepeatWrapping), (t.colorSpace = SRGBColorSpace), (t.anisotropy = RICH ? 4 : 2), t);
}
function plaster(seed) {
  let R = rnd(seed);
  let c = canvas();
  let x = c.getContext('2d');
  x.fillStyle = '#e9e9e9';
  x.fillRect(0, 0, N, N);
  for (let i = 0; i < 5; i++) {
    let g = x.createRadialGradient(R() * N, R() * N, 2 * u, R() * N, R() * N, (30 + R() * 30) * u);
    g.addColorStop(0, 'rgba(0,0,0,.10)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, N, N);
  }
  speckle(x, R, 700, 0.1, 2, true);
  x.strokeStyle = 'rgba(0,0,0,.28)';
  x.lineWidth = u;
  x.beginPath();
  let px = (20 + R() * 80) * u;
  let py = 0;
  for (x.moveTo(px, py); py < N;) ((px += (R() - 0.5) * 12 * u), (py += (6 + R() * 8) * u), x.lineTo(px, py));
  return (x.stroke(), grime(x, R, 1), tex(c));
}
function tiles(seed, cells) {
  let R = rnd(seed);
  let c = canvas();
  let x = c.getContext('2d');
  let s = N / cells;
  x.fillStyle = '#efefef';
  x.fillRect(0, 0, N, N);
  for (let i = 0; i < cells; i++)
    for (let j = 0; j < cells; j++)
      ((x.fillStyle = 'rgba(0,0,0,' + (R() * (RICH ? 0.11 : 0.07)).toFixed(3) + ')'),
        x.fillRect(i * s, j * s, s, s),
        RICH && ((x.fillStyle = 'rgba(255,255,255,.35)'), x.fillRect(i * s + 2 * u, j * s + 2 * u, s - 5 * u, 2 * u)));
  x.fillStyle = 'rgba(30,30,30,.55)';
  for (let i = 0; i < cells; i++) (x.fillRect(i * s, 0, 2 * u, N), x.fillRect(0, i * s, N, 2 * u));
  return (speckle(x, R, 500, 0.12, 2, false), grime(x, R, 1.2), tex(c));
}
function wallpaper(seed) {
  let R = rnd(seed);
  let c = canvas();
  let x = c.getContext('2d');
  x.fillStyle = '#e4e4e4';
  x.fillRect(0, 0, N, N);
  for (let i = 0; i < 8; i++) ((x.fillStyle = 'rgba(0,0,0,.13)'), x.fillRect(i * 16 * u, 0, 8 * u, N));
  x.fillStyle = 'rgba(0,0,0,.28)';
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      let cx = (i * 32 + 16) * u;
      let cy = (j * 32 + 16) * u;
      x.beginPath();
      x.moveTo(cx, cy - 5 * u);
      x.lineTo(cx + 4 * u, cy);
      x.lineTo(cx, cy + 5 * u);
      x.lineTo(cx - 4 * u, cy);
      x.closePath();
      x.fill();
      RICH && ((x.fillStyle = 'rgba(255,255,255,.22)'), x.beginPath(), x.arc(cx, cy, 1.6 * u, 0, 7), x.fill(), (x.fillStyle = 'rgba(0,0,0,.28)'));
    }
  return (speckle(x, R, 400, 0.1, 2, false), grime(x, R, 1.1), tex(c));
}
function planks(seed) {
  let R = rnd(seed);
  let c = canvas();
  let x = c.getContext('2d');
  let h = N / 4;
  for (let r = 0; r < 4; r++) {
    let off = R() * N;
    x.fillStyle = 'rgba(' + ((205 + R() * 40) | 0) + ',' + ((205 + R() * 40) | 0) + ',' + ((205 + R() * 40) | 0) + ',1)';
    x.fillRect(0, r * h, N, h);
    for (let k = 0; k < 14 * (RICH ? 2 : 1); k++) {
      x.strokeStyle = 'rgba(0,0,0,' + (0.06 + R() * 0.1).toFixed(2) + ')';
      x.beginPath();
      let y = r * h + R() * h;
      x.moveTo(0, y);
      x.lineTo(N, y + (R() - 0.5) * 3 * u);
      x.stroke();
    }
    x.fillStyle = 'rgba(20,20,20,.6)';
    x.fillRect(off % N, r * h, 2 * u, h);
    x.fillRect(0, r * h, N, 2 * u);
  }
  return (grime(x, R, 1), tex(c));
}
function grass(seed) {
  let R = rnd(seed);
  let c = canvas();
  let x = c.getContext('2d');
  x.fillStyle = '#d6d6d6';
  x.fillRect(0, 0, N, N);
  speckle(x, R, 1400, 0.28, 4, true);
  x.strokeStyle = 'rgba(0,0,0,.22)';
  x.lineWidth = u;
  for (let i = 0; i < 140 * u; i++) {
    let px = R() * N;
    let py = R() * N;
    x.beginPath();
    x.moveTo(px, py);
    x.lineTo(px + (R() - 0.5) * 5 * u, py - (3 + R() * 5) * u);
    x.stroke();
  }
  if (RICH)
    for (let i = 0; i < 6; i++) {
      let cx = R() * N;
      let cy = R() * N;
      let g = x.createRadialGradient(cx, cy, 1, cx, cy, (10 + R() * 18) * u);
      g.addColorStop(0, 'rgba(60,40,20,.28)');
      g.addColorStop(1, 'rgba(60,40,20,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, N, N);
    }
  return tex(c);
}
function panels(seed) {
  let R = rnd(seed);
  let c = canvas();
  let x = c.getContext('2d');
  return (
    (x.fillStyle = '#e2e2e2'),
    x.fillRect(0, 0, N, N),
    speckle(x, R, 900, 0.16, 1, false),
    (x.fillStyle = 'rgba(0,0,0,.45)'),
    x.fillRect(0, 0, N, 2 * u),
    x.fillRect(0, 0, 2 * u, N),
    x.fillRect(0, N / 2, N, u),
    x.fillRect(N / 2, 0, u, N),
    grime(x, R, 1.4),
    tex(c)
  );
}
function wood(seed) {
  let R = rnd(seed);
  let c = canvas();
  let x = c.getContext('2d');
  x.fillStyle = '#dcdcdc';
  x.fillRect(0, 0, N, N);
  for (let i = 0; i < 46 * (RICH ? 2 : 1); i++) {
    x.strokeStyle = 'rgba(0,0,0,' + (0.05 + R() * 0.14).toFixed(2) + ')';
    x.lineWidth = (1 + R() * 2) * u;
    let px = R() * N;
    x.beginPath();
    x.moveTo(px, 0);
    x.bezierCurveTo(px + (R() - 0.5) * 14 * u, N * 0.3, px + (R() - 0.5) * 14 * u, N * 0.7, px + (R() - 0.5) * 8 * u, N);
    x.stroke();
  }
  return (speckle(x, R, 150, 0.12, 2, false), grime(x, R, 0.8), tex(c));
}
function makeTextures(mapId, rich) {
  switch (((RICH = !!rich), (N = RICH ? 256 : 128), (u = N / 128), mapId)) {
    case 'hospital':
      return {
        w: tiles(11, 4),
        f: tiles(12, 4),
        c: panels(13),
        p: plaster(14),
      };
    case 'mansion':
      return {
        w: wallpaper(21),
        f: planks(22),
        c: plaster(23),
        p: wood(24),
      };
    case 'cabin':
      return {
        w: grass(31),
        f: grass(32),
        c: plaster(33),
        p: wood(34),
      };
    case 'ship':
      return { w: planks(51), f: planks(52), c: wood(53), p: wood(54) };
    case 'mall':
      return { w: plaster(61), f: tiles(62, 2), c: panels(63), p: plaster(64) };
    case 'museum':
      return { w: wallpaper(71), f: tiles(72, 2), c: plaster(73), p: plaster(74) };
    case 'train':
      return { w: wood(81), f: wallpaper(82), c: panels(83), p: wood(84) };
    default:
      return {
        w: plaster(41),
        f: tiles(42, 2),
        c: panels(43),
        p: wood(44),
      };
  }
}
function signAtlas(names) {
  let c = document.createElement('canvas');
  c.width = 512;
  c.height = 80 * names.length;
  let x = c.getContext('2d');
  names.forEach((nm, i) => {
    let y = i * 80;
    x.fillStyle = '#17202a';
    x.fillRect(0, y, 512, 80);
    x.strokeStyle = '#d8c070';
    x.lineWidth = 5;
    x.strokeRect(4, y + 4, 504, 72);
    x.fillStyle = '#f4efe0';
    x.font = 'bold 40px Inter, DejaVu Sans, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(nm.toUpperCase(), 256, y + 80 / 2 + 2, 480);
  });
  let t = new CanvasTexture(c);
  return (
    (t.colorSpace = SRGBColorSpace),
    (t.anisotropy = 4),
    {
      tex: t,
      rows: names.length,
    }
  );
}
function glowTexture() {
  let c = document.createElement('canvas');
  c.width = c.height = 128;
  let x = c.getContext('2d');
  let g = x.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  let t = new CanvasTexture(c);
  return ((t.colorSpace = SRGBColorSpace), t);
}
function wispTexture() {
  let c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  let x = c.getContext('2d');
  let g = x.createRadialGradient(32, 50, 2, 32, 60, 56);
  g.addColorStop(0, 'rgba(200,225,255,.9)');
  g.addColorStop(0.5, 'rgba(160,200,255,.35)');
  g.addColorStop(1, 'rgba(160,200,255,0)');
  x.fillStyle = g;
  x.beginPath();
  x.ellipse(32, 62, 30, 60, 0, 0, 7);
  x.fill();
  x.fillStyle = 'rgba(0,0,30,.6)';
  x.beginPath();
  x.ellipse(24, 40, 4, 7, 0, 0, 7);
  x.ellipse(40, 40, 4, 7, 0, 0, 7);
  x.fill();
  let t = new CanvasTexture(c);
  return ((t.colorSpace = SRGBColorSpace), t);
}
const $ = (id) => document.getElementById(id);
export { glowTexture, wispTexture, makeTextures, signAtlas };

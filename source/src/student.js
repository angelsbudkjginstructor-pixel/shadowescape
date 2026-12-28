import { createFunUI } from './fun.js';
import { createIntenseUI } from './intense.js';
import { $ } from './questions.js';
import {
  onStormFlash,
  initAudio,
  setMuted,
  sfx,
  startLobby,
  setScare,
  stopAmbient,
  startAmbient,
  escapeMusic,
  setMusicRate,
  thunderStrike,
  duck,
  setVolume,
  hasFile,
  audioInfo,
} from './audio.js';
import { Peer } from 'peerjs';
import { jobById, JOBS, buildMap } from './shared.js';
import {
  Color,
  BufferAttribute,
  BoxGeometry,
  ConeGeometry,
  CylinderGeometry,
  CanvasTexture,
  SRGBColorSpace,
  WebGLRenderer,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  FogExp2,
  PlaneGeometry,
  Mesh,
  MeshBasicMaterial,
  AdditiveBlending,
  BufferGeometry,
  Points,
  PointsMaterial,
  Sprite,
  SpriteMaterial,
  HemisphereLight,
  DirectionalLight,
  SpotLight,
  PointLight,
  MeshLambertMaterial,
  CapsuleGeometry,
  Group,
  OctahedronGeometry,
  SphereGeometry,
  TorusGeometry,
  DoubleSide,
  CircleGeometry,
  Vector3,
  AmbientLight,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { glowTexture, wispTexture, makeTextures, signAtlas } from './tex.js';

const qp = new URLSearchParams(location.search);
const DEBUG = !!qp.get('debug');
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
      })[c],
  );
const clamp2 = (v, a, b) => Math.max(a, Math.min(b, v));
function peerOpts() {
  let p = qp.get('pjs');
  if (p) {
    let [h, port] = p.split(':');
    return {
      host: h,
      port: +port,
      path: '/',
      secure: false,
      debug: 0,
    };
  }
  return {
    debug: 0,
  };
}
const EYE = 1.6;
const RADIUS = 0.35;
const WALK = 4;
const ST = {
  name: '',
  code: '',
  job: 'chef',
  q: 1,
  id: 0,
  role: 'crew',
  phase: 'join',
  lobby: [],
  map: null,
  mapId: '',
  players: new Map(),
  doors: [],
  bodies: [],
  tasks: [],
  prog: [0, 0],
  clues: [],
  alive: true,
  escaped: false,
  ghost: false,
  charges: {},
  rage: 0,
  kcd: 0,
  cdTotal: 25,
  scare: 2,
  myScare: 2,
  paused: false,
  qbox: null,
  meeting: null,
  exitOpen: false,
  xcode: [],
  xn: 0,
  warnLeft: 3,
  warnCd: 0,
  hatchCd: 0,
  blackout: 0,
  mirror: 0,
  inGas: false,
  gasT: 0,
  hatchSeen: new Set(),
  xray: 0,
  sprint: 0,
  abilCd: 0,
  danger: false,
  flick: 0,
  dark: 0,
  frozenUntil: 0,
  pos: {
    x: 0,
    y: EYE,
    z: 0,
  },
  yaw: 0,
  pitch: 0,
  pings: [],
  lamps: [],
  waitingQ: false,
  emergLeft: 1,
  jump: 0,
  appT: 60,
  stepT: 0,
  onBreak: false,
  tl: null,
  w2: false,
  w30: false,
  smooth: false,
  fps: 0,
  showFps: false,
  dangerOn: false,
  mode: 'classic',
  aliveN: 0,
  escN: 0,
  auto: false,
  forceClassic: false,
  autoClassic: false,
};
const V = {};
const keys = {};
let peer = null;
let conn = null;
let joined = false;
let retry = 0;
function show(id, on2) {
  $(id).style.display = on2 ? 'flex' : 'none';
}
function toast(text, ms, cls) {
  let d = document.createElement('div');
  d.className = 'tst ' + (cls || '');
  d.innerHTML = text;
  $('toast').appendChild(d);
  setTimeout(() => d.classList.add('out'), (ms || 3500) - 400);
  setTimeout(() => d.remove(), ms || 3500);
}
function stormFlash(n) {
  let e = $('stormfx');
  if (!e) return;
  let t = scareLvl();
  let i = Math.min(0.92, 0.3 + 0.65 * (n || 1)) * (t === 0 ? 0.45 : 1);
  let s = (r) => {
    e.style.setProperty('--sa', (i * r).toFixed(2));
    e.classList.remove('go');
    e.offsetWidth;
    e.classList.add('go');
  };
  s(1);
  t >= 1 && n > 0.6 && setTimeout(() => s(0.6), 170);
  ST.flick = Math.max(ST.flick || 0, 0.25);
}
onStormFlash(stormFlash);
function flash(color, ms) {
  let f = $('flash');
  f.style.background = color;
  f.style.opacity = 0.55;
  setTimeout(() => (f.style.opacity = 0), ms || 250);
}
const scareLvl = () => Math.min(ST.scare, ST.myScare);
const WITH_POS = new Set(['ask', 'kill', 'report', 'emerg', 'ability', 'code', 'warn', 'hatch', 'chest', 'mgdone', 'gpow']);
// coins, hats, emotes, mini-games, power-ups, ghost powers, events (see fun.js)
let fun = null;
// hiding spots, chases, sprint, final 2 minutes (see intense.js)
let intense = null;
function send(m) {
  if ((WITH_POS.has(m.t) && ((m.px = +ST.pos.x.toFixed(2)), (m.pz = +ST.pos.z.toFixed(2))), conn && conn.open))
    try {
      conn.send(m);
    } catch {}
}
fun = createFunUI({ ST, V, $, send, toast, esc, show, showBanner, flash, sfx, scareLvl, makeGhost, closeQuestion });
intense = createIntenseUI({ ST, V, $, send, toast, esc, flash, sfx, scareLvl, showBanner, setMusicRate });
$('code').value = (qp.get('room') || '').toUpperCase();
$('btnJoin').onclick = () => {
  let name = $('nm').value.trim();
  let code = $('code').value.trim().toUpperCase();
  if (!name) return ($('jmsg').textContent = 'Please type your name.');
  if (code.length < 4) return ($('jmsg').textContent = 'Please type the 4-letter room code.');
  ST.name = name;
  ST.code = code;
  {
    let g = $('gfx').value;
    if (((ST.auto = g === 'a'), (ST.smooth = g === 's'), (ST.q = g === 's' ? 0 : g === 'a' ? 1 : +g), (ST.autoClassic = false), ST.auto))
      try {
        ST.autoClassic = localStorage.getItem('se_fb') === '1';
      } catch {}
  }
  ST.showFps = !!qp.get('fps');
  fun.loadPurse();
  initAudio();
  connect();
};
$('nm').addEventListener('keydown', (e) => {
  e.key === 'Enter' && $('btnJoin').click();
});
$('code').addEventListener('keydown', (e) => {
  e.key === 'Enter' && $('btnJoin').click();
});
function connect() {
  $('jmsg').textContent = 'Connecting\u2026';
  joined = false;
  try {
    peer && peer.destroy();
  } catch {}
  peer = new Peer(peerOpts());
  let fail = setTimeout(() => {
    joined || ($('jmsg').textContent = 'Cannot reach the room. Check the code and the Wi-Fi, and make sure the teacher page is open.');
  }, 12e3);
  peer.on('open', () => {
    conn = peer.connect('shadowesc-' + ST.code, {
      reliable: true,
      serialization: 'json',
    });
    conn.on('open', () => {
      retry = 0;
      conn.send({
        t: 'join',
        name: ST.name,
        job: ST.job,
        hat: fun.purse().hat,
      });
    });
    conn.on('data', (m) => {
      try {
        onMsg(m);
      } catch (e) {
        console.error(e);
      }
    });
    conn.on('close', () => {
      clearTimeout(fail);
      onClosed();
    });
    conn.on('error', () => {});
  });
  peer.on('error', (e) => {
    clearTimeout(fail);
    e.type === 'peer-unavailable'
      ? ($('jmsg').textContent = 'Room "' + ST.code + '" not found. Check the code with your teacher.')
      : joined || ($('jmsg').textContent = 'Connection problem (' + e.type + ').');
  });
}
function setOff(n) {
  if (((ST.off = !!n), ($('offbox').style.display = n ? 'flex' : 'none'), n)) {
    ST.paused = true;
    document.exitPointerLock && document.exitPointerLock();
    for (let e in keys) keys[e] = false;
    document.activeElement && document.activeElement.blur && document.activeElement.blur();
  }
  setMuted(!!n);
}
function onClosed() {
  ST.phase !== 'join' &&
    (ST.off && setOff(false),
    ($('lost').style.display = 'flex'),
    ($('lostMsg').textContent = 'Connection lost\u2026 trying to reconnect (' + (retry + 1) + ')'),
    document.exitPointerLock && document.exitPointerLock(),
    retry++ < 30
      ? setTimeout(connect, 2500)
      : ($('lostMsg').textContent = 'The teacher closed the game or the connection is gone. Reload the page to join again.'));
}
function renderLobby() {
  let me = ST.lobby.find((p) => p.id === ST.id);
  me && (ST.job = me.job);
  $('lobPlayers').innerHTML = ST.lobby
    .map((p) => '<span class="chip' + (p.id === ST.id ? ' me' : '') + '">' + jobById(p.job).emoji + ' ' + esc(p.name) + '</span>')
    .join('');
  fun.renderShop();
  $('jobGrid').innerHTML = JOBS.map((j) => {
    let owner = ST.lobby.find((p) => p.job === j.id && p.id !== ST.id);
    return (
      '<div class="job' +
      (j.id === ST.job ? ' sel' : '') +
      (owner ? ' taken' : '') +
      '" data-j="' +
      j.id +
      '"><div class="je">' +
      j.emoji +
      '</div><b>' +
      j.name +
      '</b><small>\u2B50 ' +
      j.abName +
      '</small><small class="jd">' +
      j.abDesc +
      '</small>' +
      (owner ? '<em>' + esc(owner.name) + '</em>' : '') +
      '</div>'
    );
  }).join('');
  $('jobGrid')
    .querySelectorAll('.job')
    .forEach((el) =>
      el.addEventListener('click', () => {
        el.classList.contains('taken') ||
          ((ST.job = el.dataset.j),
          send({
            t: 'pick',
            job: ST.job,
          }),
          renderLobby(),
          sfx.click());
      }),
    );
}
function onMsg(m) {
  if (fun.onMsg(m) || intense.onMsg(m)) return;
  switch (m.t) {
    case 'joined':
      joined = true;
      ST.id = m.id;
      $('lost').style.display = 'none';
      ST.phase === 'join' && ((ST.phase = 'lobby'), show('join', false), show('lobby', true), startLobby());
      break;
    case 'reject':
      $('jmsg').textContent = m.why;
      retry = 99;
      ST.phase = 'join';
      break;
    case 'lobby':
      ST.lobby = m.players;
      ST.phase === 'lobby' && renderLobby();
      break;
    case 'start':
      startGame(m);
      break;
    case 's':
      onSnap(m);
      break;
    case 'q':
      showQuestion(m);
      break;
    case 'deny':
      ST.waitingQ = false;
      toast(esc(m.why), m.alarm ? 4500 : 2500, 'bad');
      m.alarm ? (sfx.alarm(), flash('#c00', 500)) : sfx.wrong();
      break;
    case 'digit':
      ST.xcode[m.i] = m.d;
      ST.xn = m.n;
      toast('\u{1F522} <b>Exit code digit ' + (m.i + 1) + ' of ' + m.n + ': ' + m.d + '</b> (saved in your notebook [C])', 4500, 'clue');
      sfx.hint();
      break;
    case 'alarm':
      ST.pings.push({
        x: m.x,
        z: m.z,
        t: 9,
      });
      toast('\u{1F6A8} <b>Exit alarm!</b> A student is at the keypad in the ' + esc(m.room) + '!', 5e3, 'bad');
      sfx.alarm();
      break;
    case 'warned':
      ST.pings.push({
        x: m.x,
        z: m.z,
        t: 9,
      });
      toast('\u{1F4E3} <b>' + esc(m.name) + '</b> warns: the killer is in the <b>' + esc(m.room) + '</b>!', 5e3, 'bad');
      sfx.hint();
      break;
    case 'warnok':
      ST.warnLeft = m.left;
      toast('\u{1F4E3} Warning sent! (' + m.left + ' left)', 2e3, 'good');
      break;
    case 'hint':
      onHint(m);
      break;
    case 'res':
      onResult(m);
      break;
    case 'door':
      setDoor(m.id, m.open, true);
      break;
    case 'clue':
      ST.clues.push(m.text);
      toast('\u{1F50E} <b>NEW CLUE:</b> ' + esc(m.text), 6e3, 'clue');
      sfx.hint();
      break;
    case 'dead':
      onDead(m);
      break;
    case 'revive':
      onRevive(m);
      break;
    case 'escaped':
      onEscaped(m);
      break;
    case 'flick':
      ST.flick = 1.4;
      scareLvl() >= 1 && ((ST.dark = scareLvl() >= 2 ? 0.5 : 0), sfx.killerNear());
      break;
    case 'rage':
      ST.rage = m.n;
      ST.pings.push({
        x: m.x,
        z: m.z,
        t: 9,
      });
      toast('\u{1F608} A wrong answer in the <b>' + esc(m.room) + '</b>! You feel stronger. (Power ' + m.n + ')', 5e3, 'bad');
      break;
    case 'killok':
      ST.kcd = m.cd;
      break;
    case 'meet':
      onMeet(m);
      break;
    case 'voted':
      ST.meeting && ((ST.meeting.voted = m.voted), renderMeet());
      break;
    case 'ready':
      ST.meeting && ((ST.meeting.ready = m.ready), renderMeet());
      break;
    case 'tp':
      ST.pos.x = m.x;
      ST.pos.z = m.z;
      ST.pos.y = ST.ghost ? 2 : EYE;
      ST.yaw = m.yaw;
      m.swap && (flash('#a040ff', 500), sfx.chime(), toast('\u2728 <b>Magic swap!</b> You changed places!', 2200, 'good'));
      m.hatch && ((ST.hatchCd = 25), flash('#000', 450), sfx.door(), toast('\u{1F573}\uFE0F You slipped through the secret passage!', 2500, 'good'));
      break;
    case 'hz':
      onHazard(m);
      break;
    case 'dspawn':
      onClueSpawn(m);
      break;
    case 'dprog':
      onClueProgress(m);
      break;
    case 'lights':
      onLightsOut(m);
      break;
    case 'abok':
      ST.abilCd = m.cd || 0;
      m.charges && (ST.charges = m.charges);
      m.what === 'axe' ? (sfx.thud(), flash('#fff', 160)) : m.what === 'shield' ? sfx.revive() : m.what === 'lullaby' && sfx.chime();
      break;
    case 'shield':
      for (let e of m.ids)
        if (e === ST.id) ((ST.shield = m.dur), toast('\u{1F6E1}\uFE0F <b>Shield up!</b> You cannot be caught for ' + m.dur + ' seconds.', 2500, 'good'));
        else {
          let t = ST.players.get(e);
          t && (t.shield = m.dur);
        }
      break;
    case 'slow':
      ST.slowT = m.dur;
      toast('\u{1F3B5} A sleepy lullaby slows you down\u2026', 3e3, 'bad');
      sfx.whisper();
      break;
    case 'note':
      m.id !== ST.id && sfx.chime();
      break;
    case 'tst':
      toast(esc(m.msg), 2500, m.k || 'good');
      break;
    case 'meetend':
      endMeetingUI(m);
      break;
    case 'exitopen':
      onExitOpen(m);
      break;
    case 'end':
      onEnd(m);
      break;
    case 'off':
      setOff(m.on);
      break;
    case 'paused':
      ST.paused = m.on;
      $('pausebox').style.display = m.on ? 'flex' : 'none';
      m.on && document.exitPointerLock && document.exitPointerLock();
      break;
    case 'cfg':
      ST.scare = m.scare;
      ST.forceClassic = m.look === 'classic';
      setScare(scareLvl());
      applyGraphics();
      break;
    case 'danger':
      ST.danger = m.on;
      break;
    case 'lamp':
      placeLamp(m.x, m.z);
      break;
    case 'gone': {
      let p = ST.players.get(m.id);
      p && (p.st = 1);
      m.id === ST.id && ((ST.alive = false), (ST.ghost = true));
      break;
    }
    case 'abused':
      ST.charges = m.charges;
      break;
    case 'tolobby':
      backToLobby();
      break;
    case 'caughtnote':
      showBanner(
        '\u{1F480} ' + esc(m.name).toUpperCase() + ' WAS CAUGHT!',
        m.left > 0 ? '\u{1F3C3} ' + m.left + (m.left === 1 ? ' student is' : ' students are') + ' still running!' : 'Nobody is left\u2026',
        3800,
      );
      sfx.bodyFound();
      break;
  }
}
function backToLobby() {
  ST.dangerOn = false;
  stopAmbient();
  $('bodyBanner').style.display = 'none';
  ST.phase = 'lobby';
  ST.meeting = null;
  ST.qbox = null;
  for (let id of ['hud', 'qbox', 'meet', 'end', 'role', 'pausebox', 'jump', 'cluebox', 'menu', 'breakbox']) show(id, false);
  $('btnBreak').style.display = 'none';
  ST.onBreak = false;
  show('lobby', true);
  startLobby();
  document.exitPointerLock && document.exitPointerLock();
  $('app').classList.remove('playing');
  renderLobby();
}
const TILE = {
  w: 2.4,
  f: 2,
  c: 2,
  p: 1.2,
};
function classify(p, H) {
  if (p.s !== 'b') return 'p';
  let top = p.y + p.h / 2;
  let bot = p.y - p.h / 2;
  let t = Math.min(p.w, p.d);
  return top <= 0.05 ? 'f' : bot >= H - 0.05 ? 'c' : t <= 0.8 && (p.h >= 2.4 || (p.h <= 0.32 && bot < 0.05 && t <= 0.5)) ? 'w' : 'p';
}
function paintGeo(g, hex, fn) {
  let pos = g.attributes.position;
  let n = pos.count;
  let col = new Float32Array(n * 3);
  let c = new Color(hex);
  for (let i = 0; i < n; i++) {
    let f = fn ? fn(pos.getX(i), pos.getY(i), pos.getZ(i)) : 1;
    col[i * 3] = c.r * f;
    col[i * 3 + 1] = c.g * f;
    col[i * 3 + 2] = c.b * f;
  }
  g.setAttribute('color', new BufferAttribute(col, 3));
}
function geoFor(p, cls, ao) {
  let g;
  p.s === 'b'
    ? (g = new BoxGeometry(p.w, p.h, p.d))
    : p.s === 'k'
      ? (g = new ConeGeometry(p.w / 2, p.h, 7))
      : (g = new CylinderGeometry(p.w / 2, p.w / 2, p.h, 8));
  g.translate(p.x, p.y, p.z);
  let pos = g.attributes.position;
  let nor = g.attributes.normal;
  let uv = g.attributes.uv;
  let T = TILE[cls || 'p'];
  for (let i = 0; i < pos.count; i++) {
    let ax = Math.abs(nor.getX(i));
    let ay = Math.abs(nor.getY(i));
    let az = Math.abs(nor.getZ(i));
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    ay >= ax && ay >= az ? uv.setXY(i, x / T, z / T) : ax >= az ? uv.setXY(i, z / T, y / T) : uv.setXY(i, x / T, y / T);
  }
  return (paintGeo(g, p.c, ao), g);
}
function mergeParts(parts, cls, ao) {
  if (!parts.length) return null;
  let gs = parts.map((p) => geoFor(p, cls, ao));
  let g = mergeGeometries(gs, false);
  return (gs.forEach((x) => x.dispose()), g);
}
function labelTex(text, w, h, font, color) {
  let c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  let x = c.getContext('2d');
  x.font = font;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.lineWidth = 6;
  x.strokeStyle = 'rgba(0,0,0,.85)';
  x.strokeText(text, w / 2, h / 2);
  x.fillStyle = color || '#fff';
  x.fillText(text, w / 2, h / 2);
  let t = new CanvasTexture(c);
  return ((t.colorSpace = SRGBColorSpace), t);
}
function initRenderer() {
  if (V.renderer) return;
  let q = ST.q;
  V.renderer = new WebGLRenderer({
    canvas: $('gl'),
    antialias: q >= 2,
    powerPreference: 'high-performance',
  });
  V.prBase = [0.55, 0.8, Math.min(window.devicePixelRatio || 1, 1.25)][q];
  V.pr = V.prBase;
  V.renderer.setPixelRatio(V.pr);
  V.renderer.shadowMap.enabled = true;
  V.renderer.shadowMap.type = PCFShadowMap;
  V.renderer.setSize(innerWidth, innerHeight, false);
  V.camera = new PerspectiveCamera(72, innerWidth / innerHeight, 0.08, 70);
  V.camera.rotation.order = 'YXZ';
  addEventListener('resize', () => {
    V.renderer.setSize(innerWidth, innerHeight, false);
    V.camera.aspect = innerWidth / innerHeight;
    V.camera.updateProjectionMatrix();
  });
}
function buildWorld() {
  let map = ST.map;
  let D = map.D;
  let sc = (V.scene = new Scene());
  if (
    ((sc.background = new Color(D.bg)),
    (sc.fog = new FogExp2(D.bg, D.fog)),
    V.camera.clear(),
    sc.add(V.camera),
    (V.look = null),
    (V.staticGroup = null),
    buildStatic(currentLook()),
    (V.glowTex = V.glowTex || glowTexture()),
    (V.pools = V.halos = null),
    map.lamps.length)
  ) {
    let pg = [];
    let hp = new Float32Array(map.lamps.length * 3);
    let hc = new Float32Array(map.lamps.length * 3);
    map.lamps.forEach((l, i) => {
      let g = new PlaneGeometry(l.r * 2, l.r * 2);
      g.rotateX(-Math.PI / 2);
      g.translate(l.x, 0.05, l.z);
      paintGeo(g, l.c);
      pg.push(g);
      let c = new Color(l.c);
      hp.set([l.x, l.y, l.z], i * 3);
      hc.set([c.r, c.g, c.b], i * 3);
    });
    V.pools = new Mesh(
      mergeGeometries(pg, false),
      new MeshBasicMaterial({
        map: V.glowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.5,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    );
    V.poolBase = map.indoor ? 0.5 : 0.75;
    sc.add(V.pools);
    let hg = new BufferGeometry();
    hg.setAttribute('position', new BufferAttribute(hp, 3));
    hg.setAttribute('color', new BufferAttribute(hc, 3));
    V.halos = new Points(
      hg,
      new PointsMaterial({
        map: V.glowTex,
        size: 2.8,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.7,
        blending: AdditiveBlending,
        depthWrite: false,
      }),
    );
    V.halos.frustumCulled = false;
    sc.add(V.halos);
  }
  V.dustN = 110;
  V.dustP = new Float32Array(V.dustN * 3);
  for (let i = 0; i < V.dustN; i++)
    ((V.dustP[i * 3] = (Math.random() - 0.5) * 16), (V.dustP[i * 3 + 1] = Math.random() * 3.6), (V.dustP[i * 3 + 2] = (Math.random() - 0.5) * 16));
  let dg = new BufferGeometry();
  V.dustAttr = new BufferAttribute(V.dustP, 3);
  dg.setAttribute('position', V.dustAttr);
  V.dust = new Points(
    dg,
    new PointsMaterial({
      map: V.glowTex,
      color: map.indoor ? 13619151 : 16770442,
      size: map.indoor ? 0.12 : 0.16,
      transparent: true,
      opacity: map.indoor ? 0.35 : 0.8,
      depthWrite: false,
    }),
  );
  V.dust.frustumCulled = false;
  sc.add(V.dust);
  V.wispTex = V.wispTex || wispTexture();
  V.wisps = [];
  for (let i = 0; i < 3; i++) {
    let w = new Sprite(
      new SpriteMaterial({
        map: V.wispTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    );
    w.scale.set(1.7, 3.4, 1);
    w.userData.ph = i * 2.1;
    sc.add(w);
    V.wisps.push(w);
  }
  V.gasS = [];
  for (let o of map.gas || [])
    for (let a = 0; a < 4; a++) {
      let c = new Sprite(
        new SpriteMaterial({
          map: V.glowTex,
          color: 7012170,
          transparent: true,
          opacity: 0.32,
          depthWrite: false,
          blending: AdditiveBlending,
        }),
      );
      c.scale.set(5.2, 3.2, 1);
      c.userData = {
        x: o.x,
        z: o.z,
        ph: a * 1.7,
        r: o.r * 0.6,
        y: 0.6 + a * 0.35,
      };
      sc.add(c);
      V.gasS.push(c);
    }
  if (((V.hemi = new HemisphereLight(D.hemi[0], D.hemi[1], D.hemi[2])), sc.add(V.hemi), (V.hemiBase = D.hemi[2] * 1.3), !D.indoor)) {
    let moon = new DirectionalLight(7309e3, 0.55);
    moon.position.set(-20, 40, 10);
    sc.add(moon);
  }
  V.flash = new SpotLight(16773328, 60, 28, 0.55, 0.55, 1.5);
  V.flash.position.set(0.15, -0.1, 0);
  V.flash.target.position.set(0, 0, -6);
  V.camera.add(V.flash);
  V.camera.add(V.flash.target);
  V.flash.shadow.mapSize.set(512, 512);
  V.flash.shadow.camera.near = 0.3;
  V.flash.shadow.camera.far = 28;
  V.flash.shadow.bias = -8e-4;
  V.lantern = new PointLight(16769712, 7, 7, 1.6);
  V.camera.add(V.lantern);
  V.doors = [];
  V.doorLight = [];
  let panelMat = new MeshLambertMaterial({
    color: 2238513,
  });
  for (let d of map.doors) {
    let geo = d.o === 'v' ? new BoxGeometry(0.3, 3, 3.4) : new BoxGeometry(3.4, 3, 0.3);
    let mat =
      d.kind === 'gate'
        ? new MeshLambertMaterial({
            color: 10099740,
            emissive: 3343364,
          })
        : new MeshLambertMaterial({
            color: 5913122,
          });
    let mesh = new Mesh(geo, mat);
    mesh.position.set(d.cx, 3 / 2, d.cz);
    sc.add(mesh);
    V.doors[d.id] = {
      mesh: mesh,
      open: false,
      t: 0,
    };
    V.doorLight[d.id] = new MeshBasicMaterial({
      color: 16719904,
    });
  }
  for (let p of map.panels) {
    let body = new Mesh(new BoxGeometry(p.o === 'v' ? 0.14 : 0.55, 0.8, p.o === 'v' ? 0.55 : 0.14), panelMat);
    body.position.set(p.x, 1.25, p.z);
    sc.add(body);
    let lamp = new Mesh(new BoxGeometry(0.22, 0.22, 0.22), V.doorLight[p.door]);
    lamp.position.set(p.x, 1.45, p.z);
    sc.add(lamp);
  }
  V.markers = new Map();
  for (let t of ST.tasks) t.done || addMarker(t.sid);
  let ex = map.exit;
  V.exitBeam = new Mesh(
    new CylinderGeometry(0.8, 0.8, 4, 12, 1, true),
    new MeshBasicMaterial({
      color: 4259712,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    }),
  );
  V.exitBeam.position.set((ex.x0 + ex.x1) / 2, 2, (ex.z0 + ex.z1) / 2 + 3);
  V.exitBeam.visible = false;
  sc.add(V.exitBeam);
  V.bodies = [];
  V.lamps = [];
  V.xrayMat = new MeshBasicMaterial({
    color: 6741503,
    transparent: true,
    opacity: 0.4,
    depthTest: false,
  });
  V.xrayGeo = new CapsuleGeometry(0.28, 1.1, 2, 6);
  buildColliders();
}
const currentLook = () => (ST.forceClassic || ST.smooth || ST.q === 0 || ST.autoClassic ? 'classic' : 'rich');
function disposeNode(o) {
  o.traverse((n) => {
    n.geometry && n.geometry.dispose();
    n.material && (n.material.map && n.material.map.dispose(), n.material.dispose());
  });
}
function makeDecor(map) {
  let D = map.D;
  let deco = [];
  let glass = [];
  if (!D.indoor)
    return {
      deco: deco,
      glass: glass,
    };
  let a = (D.seed * 7919) >>> 0;
  let R = () => {
    a = (a + 1831565813) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    return ((t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t), ((t ^ (t >>> 14)) >>> 0) / 4294967296);
  };
  let box = (arr, x, y0, z, w, h, d, c) =>
    arr.push({
      s: 'b',
      x: x,
      y: y0 + h / 2,
      z: z,
      w: w,
      h: h,
      d: d,
      c: c,
    });
  let pal = [12597547, 3049153, 13937677, 2600544, 9323693, 15105570];
  let off = 0.23;
  let winCol = D.bg === 198408 ? 5209996 : 3428474;
  for (let rm of map.rooms) {
    for (let k = 0; k < 2; k++) {
      let wall = Math.floor(R() * 4);
      let side = R() < 0.5 ? -1 : 1;
      let t = 3.6 + R() * 3;
      let col = pal[Math.floor(R() * pal.length)];
      let nz = wall < 2;
      let x = nz ? rm.cx + side * t : wall === 2 ? rm.x0 + off : rm.x1 - off;
      let z = nz ? (wall === 0 ? rm.z0 + off : rm.z1 - off) : rm.cz + side * t;
      let W = nz ? 0.85 : 0.03;
      let Dd = nz ? 0.03 : 0.85;
      let W2 = nz ? 0.7 : 0.05;
      let D2 = nz ? 0.05 : 0.7;
      box(deco, x, 1.25, z, W, 1.15, Dd, 15262415);
      box(deco, x, 1.95, z, W2, 0.32, D2, col);
      for (let l = 0; l < 3; l++) box(deco, x, 1.7 - l * 0.17, z, nz ? 0.6 : 0.045, 0.045, nz ? 0.045 : 0.6, 5591112);
    }
    let sides = [];
    if (
      (rm.c === 0 && sides.push('W'),
      rm.c === 2 && sides.push('E'),
      rm.r === 0 && sides.push('N'),
      rm.kind === 'exit' && sides.push('W', 'E'),
      rm.kind !== 'hub')
    )
      for (let sd of sides) {
        let horizontal = sd === 'N';
        let x = sd === 'N' ? rm.cx : sd === 'W' ? rm.x0 + off : rm.x1 - off;
        let z = sd === 'N' ? rm.z0 + off : rm.cz;
        let fw = horizontal ? 2.1 : 0.1;
        let fd = horizontal ? 0.1 : 2.1;
        let gw = horizontal ? 1.85 : 0.07;
        let gd = horizontal ? 0.07 : 1.85;
        let FR = 2759956;
        let hz = horizontal;
        box(glass, x, 1.3, z, gw, 1.3, gd, winCol);
        glass[glass.length - 1].f = 0;
        box(deco, x, 1.15, z, hz ? 2.1 : 0.12, 0.12, hz ? 0.12 : 2.1, FR);
        box(deco, x, 2.65, z, hz ? 2.1 : 0.12, 0.12, hz ? 0.12 : 2.1, FR);
        box(deco, hz ? x - 1 : x, 1.15, hz ? z : z - 1, 0.12, 1.6, 0.12, FR);
        box(deco, hz ? x + 1 : x, 1.15, hz ? z : z + 1, 0.12, 1.6, 0.12, FR);
        box(deco, x, 1.3, z, hz ? 0.07 : 0.14, 1.3, hz ? 0.14 : 0.07, FR);
        box(deco, x, 1.9, z, hz ? 1.85 : 0.14, 0.06, hz ? 0.14 : 1.85, FR);
      }
  }
  return {
    deco: deco,
    glass: glass,
  };
}
function buildStatic(look) {
  let sc = V.scene;
  let map = ST.map;
  let rich = look === 'rich';
  let H = map.H;
  V.staticGroup && (sc.remove(V.staticGroup), disposeNode(V.staticGroup));
  let grp = (V.staticGroup = new Group());
  sc.add(grp);
  V.look = look;
  V.tex = makeTextures(ST.mapId, rich);
  let groups = {
    w: [],
    f: [],
    c: [],
    p: [],
  };
  for (let p of map.parts) groups[classify(p, H)].push(p);
  let ao = (k) =>
    rich && (k === 'w' || k === 'p') ? (x, y) => (y < 0.9 ? 0.7 + 0.3 * (y / 0.9) : 1) * (H - y < 0.8 ? 0.84 + 0.16 * ((H - y) / 0.8) : 1) : null;
  for (let k of ['w', 'f', 'c', 'p']) {
    let g = mergeParts(groups[k], k, ao(k));
    if (!g) continue;
    let mesh = new Mesh(
      g,
      new MeshLambertMaterial({
        vertexColors: true,
        map: V.tex[k],
      }),
    );
    mesh.receiveShadow = rich;
    mesh.castShadow = rich && (k === 'w' || k === 'p');
    grp.add(mesh);
  }
  let decor = rich
    ? makeDecor(map)
    : {
        deco: [],
        glass: [],
      };
  let gd = mergeParts(decor.deco, 'p');
  gd &&
    grp.add(
      new Mesh(
        gd,
        new MeshLambertMaterial({
          vertexColors: true,
        }),
      ),
    );
  let gSteady = mergeParts(map.glow.filter((p) => !p.f).concat(decor.glass));
  let gFlick = mergeParts(map.glow.filter((p) => p.f));
  if (
    (gSteady &&
      grp.add(
        new Mesh(
          gSteady,
          new MeshBasicMaterial({
            vertexColors: true,
          }),
        ),
      ),
    (V.flickMat = new MeshBasicMaterial({
      vertexColors: true,
    })),
    gFlick && grp.add(new Mesh(gFlick, V.flickMat)),
    rich && map.indoor)
  ) {
    let names = map.rooms.map((r) => r.name);
    let atlas = signAtlas(names);
    let n = names.length;
    let planes = [];
    map.rooms.forEach((rm, i) => {
      let g = new PlaneGeometry(3.2, 0.62);
      let uv = g.attributes.uv;
      let v0 = 1 - (i + 1) / n;
      for (let j = 0; j < uv.count; j++) uv.setY(j, v0 + uv.getY(j) / n);
      g.translate(rm.cx + 5.4, 2.8, rm.z0 + 0.2 + 0.025);
      paintGeo(g, 16777215);
      planes.push(g);
    });
    grp.add(
      new Mesh(
        mergeGeometries(planes, false),
        new MeshLambertMaterial({
          vertexColors: true,
          map: atlas.tex,
        }),
      ),
    );
  }
}
const beamGeo = new CylinderGeometry(0.35, 0.35, 3.4, 10, 1, true);
const beamMat = new MeshBasicMaterial({
  color: 16765770,
  transparent: true,
  opacity: 0.2,
  depthWrite: false,
});
const gemGeo = new OctahedronGeometry(0.28);
const gemMat = new MeshBasicMaterial({
  color: 16765770,
});
function addMarker(sid) {
  if (V.markers.has(sid)) return;
  let s = ST.map.stations[sid];
  let g = new Group();
  let beam = new Mesh(beamGeo, beamMat);
  beam.position.y = 1.7;
  g.add(beam);
  let gem = new Mesh(gemGeo, gemMat);
  gem.position.y = 2.3;
  g.add(gem);
  g.position.set(s.x, 0, s.z);
  V.scene.add(g);
  V.markers.set(sid, {
    g: g,
    gem: gem,
  });
}
const clueBeamMat = new MeshBasicMaterial({
  color: 4905215,
  transparent: true,
  opacity: 0.35,
  depthWrite: false,
});
const clueMarkMat = new MeshBasicMaterial({
  color: 12580095,
});
function setClueMarker(n) {
  if ((removeMarker('clue'), !n)) return;
  let e = new Group();
  let t = new Mesh(beamGeo, clueBeamMat);
  t.position.y = 1.7;
  e.add(t);
  let i = new Mesh(gemGeo, clueMarkMat);
  i.scale.setScalar(1.5);
  i.position.y = 2.3;
  e.add(i);
  e.position.set(n.x, 0, n.z);
  V.scene.add(e);
  V.markers.set('clue', {
    g: e,
    gem: i,
  });
}
function onClueSpawn(n) {
  ST.det &&
    ((ST.det.cur = n.cur),
    (ST.det.found = n.n - 1),
    (ST.det.need = n.need),
    setClueMarker(n.cur),
    ST.phase !== 'meeting' &&
      (showBanner(
        '\u{1F50E} CLUE ' + n.n + ' of ' + n.need + ' FOUND!',
        'It is in the <b>' + esc(n.cur.room) + '</b> \u2013 go there and read it!<br><small>Look for the blue light.</small>',
        6e3,
      ),
      sfx.alarm(),
      flash('#4ad8ff', 250)));
}
function onClueProgress(n) {
  ST.det &&
    ((ST.det.cur = null),
    (ST.det.found = n.found),
    (ST.det.need = n.need),
    setClueMarker(null),
    n.unlocked
      ? ((ST.det.unlocked = true),
        showBanner('\u{1F5F3}\uFE0F ENOUGH CLUES!', 'Everybody run to the <b>' + esc(n.room) + '</b> and press the red button to VOTE!', 8e3),
        sfx.exitAlarm(),
        flash('#ff4040', 300))
      : toast('\u{1F50E} <b>' + esc(n.by) + '</b> read the clue (' + n.found + ' / ' + n.need + '). The next clue comes soon\u2026', 3500, 'good'));
}
function onLightsOut(n) {
  (ST.ghost && ST.escaped) ||
    Math.hypot(ST.pos.x - n.x, ST.pos.z - n.z) > 24 ||
    ((ST.blackout = Math.max(ST.blackout, n.secs)), (ST.flick = Math.max(ST.flick, 0.6)), scareLvl() >= 1 && (ST.dark = Math.max(ST.dark, n.secs)));
}
function removeMarker(sid) {
  let m = V.markers.get(sid);
  m && (V.scene.remove(m.g), V.markers.delete(sid));
}
function buildColliders() {
  ST.colList = ST.map.cols.slice();
  ST.map.doors.forEach((d) => {
    ST.doors[d.id] || ST.colList.push(d.col);
  });
}
function collides(x, z) {
  let r2 = RADIUS * RADIUS;
  let L = ST.colList;
  for (let i = 0; i < L.length; i++) {
    let c = L[i];
    let nx = x < c.x0 ? c.x0 : x > c.x1 ? c.x1 : x;
    let nz = z < c.z0 ? c.z0 : z > c.z1 ? c.z1 : z;
    let dx = x - nx;
    let dz = z - nz;
    if (dx * dx + dz * dz < r2) return true;
  }
  return false;
}
function setDoor(id, open, sound) {
  if (ST.doors[id] === open) return;
  ST.doors[id] = open;
  buildColliders();
  let d = V.doors && V.doors[id];
  d && (d.open = open);
  V.doorLight && V.doorLight[id] && V.doorLight[id].color.setHex(open ? 3211104 : 16719904);
  sound && sfx.door();
}
const avMat = new MeshLambertMaterial({
  vertexColors: true,
});
function part(list, g, hex, x, y, z, sx, sy, sz) {
  sx != null && g.scale(sx, sy ?? sx, sz ?? sx);
  g.translate(x, y, z);
  paintGeo(g, hex);
  list.push(g);
}
const avCache = new Map();
function avatarGeos(job) {
  if (avCache.has(job.id)) return avCache.get(job.id);
  let L = [];
  let Sp = (r) => new SphereGeometry(r, 12, 9);
  let Bx = (w, h, d) => new BoxGeometry(w, h, d);
  let Cy = (r, h) => new CylinderGeometry(r, r, h, 12);
  let shirt = job.color;
  let skin = 14922895;
  part(L, new CapsuleGeometry(0.22, 0.4, 3, 10), shirt, 0, 1.02, 0, 1, 1, 0.82);
  part(L, Sp(0.21), skin, 0, 1.62, 0, 1, 1.05, 1);
  for (let sx of [-1, 1])
    (part(L, Sp(0.058), 16777215, sx * 0.08, 1.645, 0.19, 1, 1, 0.6),
      part(L, Sp(0.03), 1118481, sx * 0.08, 1.645, 0.215),
      part(L, Bx(0.1, 0.02, 0.02), 3811874, sx * 0.08, 1.735, 0.18));
  part(L, Bx(0.09, 0.02, 0.02), 9058874, 0, 1.54, 0.2);
  part(L, Sp(0.032), 13803644, 0, 1.6, 0.215);
  for (let sx of [-1, 1]) part(L, Sp(0.05), skin, sx * 0.205, 1.62, 0, 0.6, 1, 1);
  switch (
    (part(L, new CylinderGeometry(0.07, 0.08, 0.14, 8), skin, 0, 1.44, 0),
    part(L, new SphereGeometry(0.22, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 2759958, 0, 1.69, -0.045, 1, 0.9, 1),
    job.id)
  ) {
    case 'chef':
      part(L, Cy(0.2, 0.26), 16777215, 0, 1.88, 0);
      part(L, Sp(0.25), 16777215, 0, 2.06, 0, 1, 0.8, 1);
      break;
    case 'doctor':
      part(L, Cy(0.22, 0.06), 16777215, 0, 1.76, 0);
      part(L, Cy(0.06, 0.02), 13621468, 0, 1.8, 0.2);
      part(L, Bx(0.22, 0.06, 0.02), 16722474, 0, 1.08, 0.19);
      part(L, Bx(0.06, 0.22, 0.02), 16722474, 0, 1.08, 0.19);
      break;
    case 'librarian':
      part(L, Bx(0.1, 0.07, 0.02), 2236962, -0.075, 1.65, 0.205);
      part(L, Bx(0.1, 0.07, 0.02), 2236962, 0.075, 1.65, 0.205);
      part(L, Bx(0.05, 0.015, 0.02), 2236962, 0, 1.65, 0.205);
      part(L, Bx(0.2, 0.28, 0.06), 8934860, 0.3, 0.85, 0.12);
      break;
    case 'scientist':
      part(L, Bx(0.44, 0.09, 0.06), 3394798, 0, 1.76, 0.17);
      part(L, new CapsuleGeometry(0.235, 0.3, 3, 10), 16053492, 0, 0.82, 0, 1, 1, 0.85);
      break;
    case 'engineer':
      part(L, new SphereGeometry(0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 16763904, 0, 1.68, 0);
      part(L, Bx(0.5, 0.04, 0.34), 16763904, 0, 1.68, 0.06);
      break;
    case 'detective':
      part(L, Cy(0.34, 0.04), 4862752, 0, 1.78, 0);
      part(L, Cy(0.2, 0.2), 4862752, 0, 1.9, 0);
      part(L, Cy(0.205, 0.05), 1381653, 0, 1.83, 0);
      break;
    case 'explorer':
      part(L, Cy(0.38, 0.04), 13152368, 0, 1.78, 0);
      part(L, Cy(0.2, 0.18), 13152368, 0, 1.88, 0);
      part(L, Bx(0.36, 0.5, 0.18), 3103279, 0, 1.08, -0.27);
      break;
    case 'artist':
      part(L, Sp(0.28), 13378099, 0.05, 1.82, 0, 1, 0.38, 1);
      part(L, Cy(0.03, 0.08), 13378099, 0.05, 1.93, 0);
      part(L, Bx(0.2, 0.14, 0.03), 14596231, 0.3, 0.85, 0.1);
      break;
  }
  let leg = [];
  let arm = [];
  let l = (y, p, m, v) => (p && y.rotateX(p), m && y.rotateY(m), v && y.rotateZ(v), y);
  let u = (y, p, m, v, E, M, w) => part(y, l(Cy(p, m), Math.PI / 2, 0, 0), v, E, M, w + m / 2);
  let f = (y, p, m) => part(L, new SphereGeometry(y, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), p, 0, m, 0);
  switch (job.id) {
    case 'chef':
      part(L, Bx(0.34, 0.4, 0.03), 16777215, 0, 0.95, 0.195);
      part(L, Cy(0.11, 0.05), 13639712, 0, 1.38, 0);
      u(leg, 0.014, 0.3, 10119738, 0, -0.52, 0.02);
      part(leg, Sp(0.05), 10119738, 0, -0.52, 0.36, 1, 0.45, 1);
      break;
    case 'doctor':
      part(L, l(new TorusGeometry(0.14, 0.014, 6, 14, Math.PI), 0, 0, Math.PI), 3355443, 0, 1.32, 0.15);
      part(L, Sp(0.038), 13621468, 0, 1.17, 0.2);
      part(leg, Bx(0.03, 0.2, 0.15), 9067051, 0.02, -0.5, 0.1);
      part(leg, Bx(0.02, 0.17, 0.12), 16777215, 0.036, -0.5, 0.1);
      break;
    case 'librarian':
      part(L, Sp(0.045), 13378099, -0.055, 1.37, 0.17, 1.3, 0.8, 0.6);
      part(L, Sp(0.045), 13378099, 0.055, 1.37, 0.17, 1.3, 0.8, 0.6);
      part(L, Sp(0.025), 10031394, 0, 1.37, 0.18);
      part(leg, Bx(0.04, 0.2, 0.15), 7027242, 0, -0.52, 0.1);
      part(leg, Bx(0.035, 0.18, 0.13), 16050896, 0.008, -0.52, 0.1);
      break;
    case 'scientist':
      part(leg, Sp(0.06), 5627272, 0, -0.52, 0.1);
      part(leg, Cy(0.022, 0.09), 13625599, 0, -0.44, 0.1);
      part(L, Bx(0.05, 0.12, 0.02), 2787914, 0.12, 1, 0.2);
      break;
    case 'engineer':
      part(L, Cy(0.25, 0.07), 5913118, 0, 0.72, 0, 1, 1, 0.86);
      part(L, Bx(0.08, 0.1, 0.06), 9071162, 0.2, 0.7, 0.1);
      u(leg, 0.018, 0.34, 11184810, 0, -0.52, 0.02);
      part(leg, new TorusGeometry(0.045, 0.018, 6, 10, Math.PI * 1.6), 11184810, 0, -0.52, 0.39);
      break;
    case 'detective':
      part(L, Bx(0.05, 0.2, 0.02), 9050650, 0, 1.2, 0.185);
      u(leg, 0.012, 0.18, 4862752, 0, -0.52, 0.02);
      part(leg, new TorusGeometry(0.075, 0.012, 6, 14), 13938487, 0, -0.52, 0.28);
      part(leg, l(Cy(0.07, 0.006), Math.PI / 2, 0, 0), 12577023, 0, -0.52, 0.28);
      break;
    case 'explorer':
      part(L, l(Cy(0.035, 0.12), Math.PI / 2, 0, 0), 2236962, -0.05, 1.2, 0.2);
      part(L, l(Cy(0.035, 0.12), Math.PI / 2, 0, 0), 2236962, 0.05, 1.2, 0.2);
      part(leg, Cy(0.035, 0.24), 15259816, 0, -0.52, 0.08);
      part(leg, Cy(0.037, 0.03), 13382451, 0, -0.42, 0.08);
      break;
    case 'artist':
      part(L, Sp(0.035), 4040191, -0.1, 1.1, 0.185, 1, 1, 0.4);
      part(L, Sp(0.03), 16765770, 0.08, 0.95, 0.19, 1, 1, 0.4);
      part(L, Sp(0.03), 4508774, -0.04, 0.82, 0.19, 1, 1, 0.4);
      u(leg, 0.012, 0.3, 9067051, 0, -0.52, 0.02);
      part(leg, Sp(0.03), 16724821, 0, -0.52, 0.34, 1, 1, 1.6);
      break;
    case 'dog':
      f(0.22, 3112250, 1.68);
      part(L, Bx(0.3, 0.03, 0.2), 3112250, 0, 1.7, 0.2);
      part(L, Cy(0.235, 0.12), 16747039, 0, 1.12, 0, 1, 1, 0.84);
      part(L, Bx(0.02, 0.14, 0.01), 2236962, 0, 1.3, 0.19);
      part(L, l(Cy(0.025, 0.06), 0, 0, Math.PI / 2), 16765770, 0, 1.22, 0.2);
      part(leg, Sp(0.05), 14152250, 0, -0.56, 0.08);
      break;
    case 'magician':
      part(L, Cy(0.2, 0.3), 1380380, 0, 1.9, 0);
      part(L, Cy(0.31, 0.03), 1380380, 0, 1.76, 0);
      part(L, Cy(0.205, 0.05), 9059032, 0, 1.81, 0);
      part(L, Sp(0.03), 16769882, 0, 1.9, 0.2, 1, 1, 0.4);
      part(L, Bx(0.54, 0.82, 0.04), 5974696, 0, 1, -0.2);
      part(L, Bx(0.5, 0.78, 0.02), 2757712, 0, 1, -0.17);
      part(L, Sp(0.04), 13378099, -0.05, 1.37, 0.17, 1.3, 0.8, 0.6);
      part(L, Sp(0.04), 13378099, 0.05, 1.37, 0.17, 1.3, 0.8, 0.6);
      u(leg, 0.012, 0.36, 1118481, 0, -0.52, 0.02);
      u(leg, 0.014, 0.05, 16777215, 0, -0.52, 0.38);
      part(leg, Sp(0.028), 16773754, 0, -0.52, 0.45);
      break;
    case 'firefighter':
      f(0.25, 13378082, 1.68);
      part(L, Bx(0.5, 0.04, 0.14), 13378082, 0, 1.69, -0.2);
      part(L, Bx(0.14, 0.1, 0.02), 15777840, 0, 1.8, 0.24);
      part(L, Cy(0.235, 0.05), 16770138, 0, 0.9, 0, 1, 1, 0.84);
      part(L, Cy(0.235, 0.05), 16770138, 0, 1.08, 0, 1, 1, 0.84);
      part(L, Cy(0.075, 0.36), 9082014, 0, 1.05, -0.27);
      part(leg, Cy(0.016, 0.42), 8014370, 0, -0.5, 0.05);
      part(leg, Bx(0.03, 0.1, 0.16), 11581632, 0, -0.3, 0.1);
      break;
    case 'guard':
      f(0.22, 2052003, 1.68);
      part(L, Bx(0.3, 0.03, 0.2), 1389422, 0, 1.7, 0.2);
      part(L, Sp(0.03), 15777840, 0, 1.78, 0.2, 1, 1, 0.4);
      part(L, Sp(0.04), 15777840, 0.1, 1.18, 0.2, 1, 1, 0.4);
      part(L, Cy(0.235, 0.05), 1381653, 0, 0.72, 0, 1, 1, 0.84);
      part(L, Bx(0.12, 0.03, 0.12), 15777840, -0.24, 1.3, 0);
      part(L, Bx(0.12, 0.03, 0.12), 15777840, 0.24, 1.3, 0);
      part(arm, Bx(0.04, 0.4, 0.3), 2052003, -0.07, -0.35, 0.12);
      part(arm, Bx(0.05, 0.12, 0.12), 15777840, -0.09, -0.35, 0.12);
      break;
    case 'musician':
      part(L, new TorusGeometry(0.235, 0.022, 6, 14, Math.PI), 2236962, 0, 1.62, 0);
      part(L, l(Cy(0.075, 0.07), 0, 0, Math.PI / 2), 14692474, -0.235, 1.62, 0);
      part(L, l(Cy(0.075, 0.07), 0, 0, Math.PI / 2), 14692474, 0.235, 1.62, 0);
      part(L, Sp(0.17), 11887901, 0, 0.92, -0.27, 1, 1.15, 0.3);
      part(L, Sp(0.12), 11887901, 0, 1.2, -0.27, 1, 1, 0.3);
      part(L, Bx(0.045, 0.45, 0.03), 3810324, 0, 1.6, -0.27);
      part(L, Bx(0.07, 0.1, 0.03), 3810324, 0, 1.88, -0.27);
      part(L, l(Cy(0.045, 0.01), Math.PI / 2, 0, 0), 1710618, 0, 1, -0.29);
      break;
    case 'radio':
      part(L, new TorusGeometry(0.235, 0.015, 6, 14, Math.PI), 2236962, 0, 1.62, 0);
      part(L, l(Cy(0.07, 0.06), 0, 0, Math.PI / 2), 2236962, -0.235, 1.62, 0);
      part(L, Bx(0.14, 0.015, 0.015), 2236962, -0.15, 1.54, 0.2);
      part(L, Sp(0.022), 16724016, -0.08, 1.54, 0.2);
      part(L, Bx(0.3, 0.38, 0.14), 5925690, 0, 1.05, -0.25);
      part(L, Cy(0.01, 0.75), 10066329, 0.1, 1.6, -0.28);
      part(L, Sp(0.03), 16724016, 0.1, 1.98, -0.28);
      part(L, Cy(0.008, 0.5), 10066329, -0.1, 1.5, -0.28);
      part(leg, Bx(0.05, 0.14, 0.03), 2236962, 0, -0.56, 0.06);
      part(leg, Cy(0.008, 0.1), 7829367, 0.015, -0.46, 0.06);
      break;
  }
  let leg2 = [];
  part(leg2, new CapsuleGeometry(0.09, 0.4, 3, 6), 2830138, 0, -0.3, 0);
  part(leg2, Bx(0.17, 0.08, 0.28), 1381653, 0, -0.6, 0.04);
  let mergeGeometries2 = (y) => {
    let p = [];
    return (part(p, new CapsuleGeometry(0.075, 0.36, 3, 6), shirt, 0, -0.25, 0), part(p, Sp(0.07), skin, 0, -0.52, 0), mergeGeometries(p.concat(y), false));
  };
  let out2 = {
    body: mergeGeometries(L, false),
    leg: mergeGeometries(leg2, false),
    arm: mergeGeometries2([]),
    armR: leg.length ? mergeGeometries2(leg) : null,
    armL: arm.length ? mergeGeometries2(arm) : null,
  };
  return ((out2.armR = out2.armR || out2.arm), (out2.armL = out2.armL || out2.arm), avCache.set(job.id, out2), out2);
}
function makeAvatar(jobId, hat) {
  let G = avatarGeos(jobById(jobId));
  let root = new Group();
  root.add(new Mesh(G.body, avMat));
  let limb = (geo, x, y) => {
    let m = new Mesh(geo, avMat);
    return (m.position.set(x, y, 0), root.add(m), m);
  };
  return (
    root.children.forEach((m) => {
      m.castShadow = true;
    }),
    (root.userData = {
      legL: limb(G.leg, -0.12, 0.78),
      legR: limb(G.leg, 0.12, 0.78),
      armL: limb(G.armL, -0.32, 1.3),
      armR: limb(G.armR, 0.32, 1.3),
    }),
    fun.wearHat(root, jobId, hat),
    root
  );
}
const petCache = {};
function petGeos(n) {
  if (petCache[n]) return petCache[n];
  let e = [];
  let t = [];
  let i = [];
  let s = (c) => new SphereGeometry(c, 10, 8);
  let r = (c, l, u) => new BoxGeometry(c, l, u);
  let o = (c, l) => new CylinderGeometry(c, c, l, 8);
  let a = (c) => (c.rotateX(Math.PI / 2), c);
  if (n === 'dog') {
    part(e, a(new CapsuleGeometry(0.1, 0.3, 3, 8)), 13208139, 0, 0.32, 0);
    part(e, s(0.105), 13208139, 0, 0.43, 0.3);
    part(e, r(0.08, 0.06, 0.1), 15255968, 0, 0.39, 0.4);
    part(e, s(0.022), 1118481, 0, 0.41, 0.455);
    for (let l of [-1, 1]) {
      let u = r(0.05, 0.12, 0.04);
      u.rotateZ(l * 0.3);
      part(e, u, 8014370, l * 0.1, 0.43, 0.27);
      part(e, s(0.016), 1118481, l * 0.05, 0.46, 0.375);
    }
    part(e, o(0.108, 0.035), 13639712, 0, 0.37, 0.2);
    part(e, s(0.02), 15777840, 0, 0.33, 0.3);
    for (let l of [-1, 1]) for (let u of [-1, 1]) part(e, o(0.032, 0.2), 12089918, l * 0.065, 0.1, u * 0.15);
    let c = new CapsuleGeometry(0.02, 0.16, 2, 6);
    c.rotateX(-0.8);
    part(t, c, 12089918, 0, 0.07, -0.072);
    petCache[n] = {
      body: mergeGeometries(e, false),
      tail: mergeGeometries(t, false),
      eyes: null,
      tailAt: [0, 0.38, -0.25],
    };
  } else {
    part(e, a(new CapsuleGeometry(0.07, 0.22, 3, 8)), 1842210, 0, 0.24, 0);
    part(e, s(0.075), 1842210, 0, 0.33, 0.2);
    for (let u of [-1, 1]) (part(e, new ConeGeometry(0.03, 0.07, 4), 1842210, u * 0.05, 0.4, 0.19), part(i, s(0.015), 10354506, u * 0.03, 0.34, 0.268));
    part(e, o(0.078, 0.025), 9059032, 0, 0.28, 0.14);
    for (let u of [-1, 1]) for (let f of [-1, 1]) part(e, o(0.022, 0.14), 1842210, u * 0.045, 0.07, f * 0.1);
    let c = new CapsuleGeometry(0.016, 0.18, 2, 6);
    c.rotateX(-0.5);
    part(t, c, 1842210, 0, 0.08, -0.045);
    let l = new CapsuleGeometry(0.016, 0.14, 2, 6);
    part(t, l, 1842210, 0, 0.26, -0.16);
    petCache[n] = {
      body: mergeGeometries(e, false),
      tail: mergeGeometries(t, false),
      eyes: mergeGeometries(i, false),
      tailAt: [0, 0.2, -0.2],
    };
  }
  return petCache[n];
}
const petEyeMat = new MeshBasicMaterial({
  vertexColors: true,
});
function makePet(n) {
  let e = petGeos(n);
  let t = new Group();
  t.add(new Mesh(e.body, avMat));
  let i = new Mesh(e.tail, avMat);
  return (
    i.position.set(e.tailAt[0], e.tailAt[1], e.tailAt[2]),
    t.add(i),
    e.eyes && t.add(new Mesh(e.eyes, petEyeMat)),
    (t.visible = false),
    V.scene.add(t),
    {
      g: t,
      tail: i,
      kind: n,
      init: false,
      x: 0,
      z: 0,
      yaw: 0,
      tr: [],
      ph: Math.random() * 6,
    }
  );
}
function updatePet(n, e, t, i, s, r, o, a) {
  if (((n.g.visible = i), !i)) {
    n.init = false;
    return;
  }
  let c;
  let l;
  if (o) ((c = e + Math.cos(a) * 1 - Math.sin(a) * 0.15), (l = t - Math.sin(a) * 1 - Math.cos(a) * 0.15));
  else {
    let y = n.tr;
    let p = y[y.length - 1];
    (!p || Math.hypot(e - p.x, t - p.z) > 0.35) &&
      (y.push({
        x: e,
        z: t,
      }),
      y.length > 4 && y.shift());
    c = y[0].x;
    l = y[0].z;
  }
  (!n.init || Math.hypot(n.x - e, n.z - t) > 7) &&
    ((n.x = c),
    (n.z = l),
    (n.init = true),
    (n.tr = [
      {
        x: e,
        z: t,
      },
    ]));
  let u = Math.min(1, s * 6);
  let f = c - n.x;
  let d = l - n.z;
  let g = Math.hypot(f, d);
  n.x += f * u;
  n.z += d * u;
  let x = g > 0.25;
  if (x) {
    let y = Math.atan2(f, d) - n.yaw;
    y = Math.atan2(Math.sin(y), Math.cos(y));
    n.yaw += y * Math.min(1, s * 9);
  }
  n.g.position.set(n.x, x ? Math.abs(Math.sin(r * 14 + n.ph)) * 0.04 : 0, n.z);
  n.g.rotation.y = n.yaw;
  n.tail.rotation.y = Math.sin(r * (x ? 18 : 7) + n.ph) * 0.55;
}
function makeGhost() {
  let g = new Group();
  let m = new MeshBasicMaterial({
    color: 10475263,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  });
  let c = new Mesh(new CapsuleGeometry(0.26, 1, 2, 8), m);
  c.position.y = 1;
  g.add(c);
  let h = new Mesh(new SphereGeometry(0.22, 8, 8), m);
  return ((h.position.y = 1.75), g.add(h), g);
}
function makePlayerObj(p) {
  let av = makeAvatar(p.job, p.hat);
  let gh = makeGhost();
  let xr = new Mesh(V.xrayGeo, V.xrayMat);
  xr.position.y = 1;
  xr.renderOrder = 999;
  xr.visible = false;
  av.add(xr);
  let tag = new Sprite(
    new SpriteMaterial({
      map: labelTex(p.name, 256, 64, 'bold 34px sans-serif'),
      transparent: true,
    }),
  );
  tag.scale.set(1.6, 0.4, 1);
  tag.position.y = p.hat ? 2.62 : 2.35; // above the hat
  av.add(tag);
  let tag2 = tag.clone();
  gh.add(tag2);
  tag2.position.y = 2.3;
  V.scene.add(av);
  V.scene.add(gh);
  av.visible = false;
  gh.visible = false;
  V.shieldGeo = V.shieldGeo || new SphereGeometry(1.1, 14, 10);
  V.shieldMat =
    V.shieldMat ||
    new MeshBasicMaterial({
      color: 4892927,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      side: DoubleSide,
    });
  let o = new Mesh(V.shieldGeo, V.shieldMat);
  o.position.y = 1;
  o.visible = false;
  av.add(o);
  p.sh = o;
  p.shield = 0;
  (p.job === 'dog' || p.job === 'magician') && (p.pet = makePet(p.job === 'dog' ? 'dog' : 'cat'));
  p.tag = tag;
  p.av = av;
  p.gh = gh;
  p.xr = xr;
  p.cx = p.tx = 0;
  p.cz = p.tz = 0;
  p.cy = p.ty = 0;
  p.cyaw = p.tyaw = 0;
  p.new = true;
  p.moving = 0;
  p.stepT = 0;
}
function makeBody(id, x, z) {
  let p = ST.players.get(id);
  let a = makeAvatar(p ? p.job : 'chef', p && p.hat);
  a.rotation.order = 'YXZ';
  a.rotation.x = -Math.PI / 2;
  a.rotation.y = Math.random() * 6;
  a.position.set(x, 0.25, z);
  let pool = new Mesh(
    new CircleGeometry(0.9, 14),
    new MeshBasicMaterial({
      color: 6948872,
    }),
  );
  return (
    (pool.rotation.x = -Math.PI / 2),
    pool.position.set(x, 0.03, z),
    V.scene.add(a),
    V.scene.add(pool),
    {
      id: id,
      x: x,
      z: z,
      a: a,
      pool: pool,
    }
  );
}
function clearBodies() {
  for (let b of V.bodies) (V.scene.remove(b.a), V.scene.remove(b.pool));
  V.bodies = [];
  ST.bodies = [];
}
function placeLamp(x, z) {
  let m = new Mesh(
    new SphereGeometry(0.22, 10, 8),
    new MeshBasicMaterial({
      color: 16771488,
    }),
  );
  m.position.set(x, 0.3, z);
  V.scene.add(m);
  let light = null;
  if (
    (ST.q >= 1 && ((light = new PointLight(16771504, 22, 14, 1.4)), light.position.set(x, 1.2, z), V.scene.add(light)),
    V.lamps.push({
      m: m,
      light: light,
      t: 40,
    }),
    V.lamps.length > 4)
  ) {
    let o = V.lamps.shift();
    V.scene.remove(o.m);
    o.light && V.scene.remove(o.light);
  }
}
function startGame(m) {
  initRenderer();
  ST.mode = m.mode || 'classic';
  ST.aliveN = 0;
  ST.escN = 0;
  ST.mapId = m.map;
  ST.map = buildMap(m.map, {
    lockAll: ST.mode === 'survival',
  });
  ST.role = m.role;
  ST.id = m.id;
  ST.tasks = m.tasks;
  ST.doors = m.doors.split('').map((c) => c === '1');
  ST.prog = m.prog;
  ST.clues = m.clues.slice();
  ST.exitOpen = m.exitOpen;
  ST.hatchCd = ST.blackout = ST.mirror = 0;
  ST.inGas = false;
  ST.hatchSeen = new Set();
  ST.xcode = (m.xcode || []).slice();
  ST.xn = m.xn || 0;
  ST.warnLeft = m.warnLeft == null ? 3 : m.warnLeft;
  ST.warnCd = 0;
  ST.charges = m.charges;
  ST.alive = m.alive;
  ST.escaped = m.escaped;
  ST.ghost = !m.alive || m.escaped;
  ST.rage = m.rage;
  ST.paused = m.paused;
  ST.scare = m.scare;
  ST.forceClassic = m.look === 'classic';
  ST.cdTotal = m.cd;
  ST.kcd = 0;
  ST.xray = ST.sprint = ST.abilCd = 0;
  ST.danger = false;
  ST.pings = [];
  ST.qbox = null;
  ST.meeting = null;
  ST.emergLeft = 1;
  ST.waitingQ = false;
  ST.appT = 50 + Math.random() * 40;
  ST.tl = m.tl;
  ST.w2 = m.tl != null && m.tl <= 120;
  ST.w30 = m.tl != null && m.tl <= 30;
  ST.onBreak = false;
  show('breakbox', false);
  $('btnBreak').style.display = 'block';
  setScare(scareLvl());
  buildWorld();
  applyGraphics();
  fun.start(m);
  intense.start(m);
  ST.det = m.det || null;
  ST.det && ST.det.cur && setClueMarker(ST.det.cur);
  $('fps').style.display = ST.showFps ? 'block' : 'none';
  $('chkFps').checked = ST.showFps;
  ST.players = new Map(
    m.players.map((p) => [
      p.id,
      Object.assign({}, p, {
        st: 0,
      }),
    ]),
  );
  for (let [id, st] of m.status) ST.players.has(id) && (ST.players.get(id).st = st);
  for (let p of ST.players.values()) p.id !== ST.id && makePlayerObj(p);
  V.myPet = ST.job === 'dog' || ST.job === 'magician' ? makePet(ST.job === 'dog' ? 'dog' : 'cat') : null;
  ST.sniff = ST.scan = ST.slowT = ST.shield = 0;
  ST.doors.forEach((o, i) => {
    V.doors[i] && ((V.doors[i].open = o), (V.doors[i].t = o ? 1 : 0), (V.doors[i].mesh.visible = !o), o && V.doorLight[i].color.setHex(3211104));
  });
  buildColliders();
  for (let b of m.bodies) V.bodies.push(makeBody(b.id, b.x, b.z));
  (m.exitOpen || ST.mode === 'survival') && (V.exitBeam.visible = true);
  ST.pos = {
    x: m.spawn.x,
    y: ST.ghost ? 2 : EYE,
    z: m.spawn.z,
  };
  ST.yaw = m.spawn.yaw;
  ST.pitch = 0;
  ST.phase = m.phase === 'meeting' ? 'meeting' : 'play';
  for (let id of ['join', 'lobby', 'end', 'lost', 'qbox']) show(id, false);
  show('hud', true);
  $('app').classList.add('playing');
  $('pausebox').style.display = m.paused ? 'flex' : 'none';
  $('hudRole').textContent = jobById(ST.job).emoji + ' ' + jobById(ST.job).name;
  $('hudRole').className = 'crew';
  $('hudMap').textContent = ST.map.emoji + ' ' + ST.map.name + (ST.mode === 'survival' ? ' \xB7 SURVIVAL' : ST.mode === 'detective' ? ' \xB7 DETECTIVE' : '');
  $('killbtn').style.display = 'none';
  startAmbient(ST.mapId);
  m.resume ? toast('Reconnected!', 2500) : showRole();
  m.brk && setBreak(true);
  hudTick();
}
function showRole() {
  let k = ST.role === 'killer';
  $('roleBig').textContent = k ? 'YOU ARE THE KILLER' : 'YOU ARE CREW';
  $('roleBig').className = k ? 'k' : 'c';
  $('roleSub').innerHTML = k
    ? ST.mode === 'detective'
      ? 'DETECTIVE MODE! Nobody knows it is you. Catch the crew before they find the clues and vote you out!<br>You cannot read clues, but you can join the vote. Press <b>F</b> or <b>click</b> next to a student to catch them.'
      : ST.mode === 'survival'
        ? 'SURVIVAL MODE! Nobody knows it is you. Catch EVERYONE before they escape!<br>The doors are locked until the crew open them. Press <b>F</b> or <b>click</b> next to a student to catch them.'
        : "Nobody knows it is you. Catch the crew one by one, but don't get caught!<br>You still get questions to look busy. Press <b>F</b> or <b>click</b> next to a student to catch them."
    : ST.mode === 'detective'
      ? 'DETECTIVE MODE! One of your friends is the killer!<br>Clues appear in the rooms. Run to each clue, answer the question to read it, then go to the red button in the main room and VOTE out the killer. Choose carefully \u2013 a wrong vote lets the killer win!'
      : ST.mode === 'survival'
        ? 'SURVIVAL MODE! One of your friends is the killer, but you will not know who!<br>Every door is locked: answer questions to open them. Finish your tasks, open the exit and RUN. If you are caught you become a ghost.<br>Survive!'
        : 'One of your friends is the killer! Do your tasks (answer questions) to open the exit, find clues, and vote out the killer.<br>Stay together and watch out!';
  show('role', true);
  $('roleTapBox').style.display = 'flex';
  $('roleShow').style.display = 'none';
  ST.frozenUntil = performance.now() + 3e4;
  clearTimeout(ST.roleT);
  ST.roleT = setTimeout(revealRole, 15e3);
}
function revealRole() {
  $('roleShow').style.display !== 'block' &&
    (clearTimeout(ST.roleT),
    ($('roleTapBox').style.display = 'none'),
    ($('roleShow').style.display = 'block'),
    sfx.gong(),
    setTimeout(() => {
      show('role', false);
      ST.frozenUntil = performance.now();
      ST.phase === 'play' && ($('lockhint').style.display = 'flex');
      ST.map && ST.map.story && showBanner('\u{1F4CD} ' + esc(ST.map.name), esc(ST.map.story), 7e3);
    }, 3500));
}
$('btnRoleTap').addEventListener('click', revealRole);
function onSnap(m) {
  if (ST.map) {
    fun.onSnap(m);
    for (let [id, x, y, z, yaw, st] of m.p) {
      let p = ST.players.get(id);
      p &&
        ((p.st = st),
        id !== ST.id &&
          ((p.tx = x), (p.ty = y), (p.tz = z), (p.tyaw = yaw), p.new && p.av && ((p.cx = x), (p.cy = y), (p.cz = z), (p.cyaw = yaw), (p.new = false))));
    }
    ST.prog[0] = m.pr;
    m.al != null && ((ST.aliveN = m.al), (ST.escN = m.es));
    m.tl != null &&
      ((ST.tl = m.tl),
      m.tl > 130 && (ST.w2 = false),
      m.tl > 40 && (ST.w30 = false),
      m.tl <= 120 && !ST.w2 && ((ST.w2 = true), toast('\u23F0 <b>2 minutes left!</b> Finish the tasks and escape!', 5e3, 'bad'), sfx.warn()),
      m.tl <= 30 && !ST.w30 && ((ST.w30 = true), toast('\u23F0 <b>30 seconds left!</b>', 5e3, 'bad'), sfx.warn()));
    m.d.split('').forEach((c, i) => setDoor(i, c === '1', true));
    m.kc != null && (ST.kcd = m.kc);
    m.rg != null && (ST.rage = m.rg);
  }
}
function onDead(m) {
  let pl = ST.players.get(m.id);
  pl && (pl.st = 1);
  V.bodies.push(makeBody(m.id, m.x, m.z));
  ST.bodies.push({
    id: m.id,
    x: m.x,
    z: m.z,
  });
  let d = Math.hypot(ST.pos.x - m.x, ST.pos.z - m.z);
  m.you
    ? ((ST.alive = false),
      (ST.ghost = true),
      (ST.jump = 1.7),
      (ST.qbox = null),
      show('qbox', false),
      show('kpbox', false),
      sfx.scream(1),
      sfx.sting(),
      flash('#a00', 500),
      scareLvl() >= 2 ? drawJump() : (($('jump').style.display = 'flex'), drawCalm()),
      ($('jump').style.display = 'flex'),
      setTimeout(() => {
        $('jump').style.display = 'none';
        toast('\u{1F480} <b>You were caught!</b> You are a ghost now. You can fly around. Press <b>G</b> to earn ghost energy, then help your friends or haunt the killer!', 8e3, 'bad');
      }, 1800),
      document.exitPointerLock && document.exitPointerLock())
    : d < 45 && (sfx.scream(Math.max(0.2, 1 - d / 45)), scareLvl() >= 2 && d < 18 && flash('#800', 300), toast('\u{1F631} Someone screamed!', 3e3, 'bad'));
}
function onRevive(m) {
  let pl = ST.players.get(m.id);
  pl && (pl.st = 0);
  let i = V.bodies.findIndex((b) => b.id === m.id);
  i >= 0 && (V.scene.remove(V.bodies[i].a), V.scene.remove(V.bodies[i].pool), V.bodies.splice(i, 1));
  ST.bodies = ST.bodies.filter((b) => b.id !== m.id);
  sfx.revive();
  m.id === ST.id
    ? ((ST.alive = true),
      (ST.ghost = false),
      (ST.pos.x = m.x),
      (ST.pos.z = m.z),
      (ST.pos.y = EYE),
      toast('\u{1F49A} You were revived by the Doctor!', 5e3, 'good'))
    : toast('\u{1F49A} ' + esc(pl ? pl.name : 'Someone') + ' was revived!', 3500, 'good');
}
function onEscaped(m) {
  let pl = ST.players.get(m.id);
  pl && (pl.st = 2);
  m.id === ST.id
    ? ((ST.escaped = true),
      (ST.ghost = true),
      toast(
        ST.mode === 'survival'
          ? '\u{1F3C3} <b>YOU ESCAPED!</b> You are safe. Now you are a HELPER \u2013 press <b>V</b> to warn the others, or <b>G</b> to earn ghost energy!'
          : '\u{1F3C3} <b>YOU ESCAPED!</b> You are safe. You can watch the others.',
        9e3,
        'good',
      ),
      sfx.escape())
    : toast('\u{1F3C3} ' + esc(pl ? pl.name : 'Someone') + ' escaped!', 3500, 'good');
}
function onExitOpen() {
  ST.exitOpen = true;
  V.exitBeam && (V.exitBeam.visible = true);
  let gate = ST.map.doors.findIndex((d) => d.kind === 'gate');
  gate >= 0 && setDoor(gate, true, true);
  sfx.exitAlarm();
  escapeMusic();
  toast('\u{1F6AA} <b>ALL TASKS DONE!</b> The EXIT is open. RUN to the green light!', 9e3, 'good');
  ST.flick = 2;
}
function onEnd(m) {
  ST.phase = 'ended';
  ST.dangerOn = false;
  stopAmbient();
  $('bodyBanner').style.display = 'none';
  document.exitPointerLock && document.exitPointerLock();
  for (let id of ['hud', 'qbox', 'meet', 'pausebox', 'jump', 'cluebox', 'menu', 'role', 'lockhint', 'breakbox']) show(id, false);
  $('btnBreak').style.display = 'none';
  ST.onBreak = false;
  $('lockhint').style.display = 'none';
  document.exitPointerLock && document.exitPointerLock();
  intense.stop();
  let crewWin = m.winner === 'crew';
  let iAmKiller = ST.role === 'killer';
  let won = crewWin !== iAmKiller;
  $('endTitle').textContent = crewWin ? '\u{1F389} THE CREW WINS!' : '\u{1F52A} THE KILLER WINS!';
  $('endTitle').className = crewWin ? 'c' : 'k';
  $('endSub').innerHTML =
    (m.reason === 'time'
      ? '\u23F0 <b>Time is up!</b><br>'
      : m.reason === 'wrongvote'
        ? '\u{1F631} <b>The class voted out an innocent friend!</b><br>'
        : m.mode === 'detective' && crewWin
          ? '\u{1F575}\uFE0F <b>The detectives found the killer!</b><br>'
          : '') +
    'The killer was <b>' +
    jobById(m.killer.job).emoji +
    ' ' +
    esc(m.killer.name) +
    '</b>.<br>' +
    (won ? 'You won! \u{1F3C6}' : 'Better luck next time!') +
    '<br><span style="color:#ffc83a">\u{1FA99} You earned <b>' + fun.F.earned + '</b> coins \u2013 spend them in the lobby shop!</span>' +
    (m.mode === 'survival'
      ? '<br><span style="color:#ffd34a">\u{1F3C3} Escape Champion: <b>' +
        esc(m.champ || '\u2014') +
        '</b> &nbsp;\xB7&nbsp; \u2B50 Top Scorer: <b>' +
        esc(m.top || '\u2014') +
        '</b></span>'
      : '');
  $('endTable').innerHTML =
    '<tr><th>Name</th><th>Job</th><th>Tasks</th><th>\u2713</th><th>\u2717</th><th>Result</th>' +
    (m.mode === 'survival' ? '<th>\u2B50 Points</th>' : '') +
    '</tr>' +
    (m.mode === 'survival' ? m.stats.slice().sort((s, r) => r.score - s.score) : m.stats)
      .map(
        (s) =>
          '<tr class="' +
          (s.role === 'killer' ? 'kr' : '') +
          '"><td>' +
          esc(s.name) +
          (s.role === 'killer' ? ' \u{1F52A}' : '') +
          '</td><td>' +
          jobById(s.job).emoji +
          '</td><td>' +
          s.done +
          '/' +
          s.total +
          '</td><td>' +
          s.correct +
          '</td><td>' +
          s.wrong +
          '</td><td>' +
          (m.mode === 'survival' && s.order && s.order <= 3 ? ['\u{1F947}', '\u{1F948}', '\u{1F949}'][s.order - 1] + ' ' : '') +
          s.status +
          '</td>' +
          (m.mode === 'survival' ? '<td><b>' + s.score + '</b></td>' : '') +
          '</tr>',
      )
      .join('');
  show('end', true);
  (won ? sfx.win : sfx.lose)();
}
function showQuestion(m) {
  if (((ST.waitingQ = false), ST.phase !== 'play')) return;
  ST.qbox = {
    qid: m.qid,
    kind: m.kind,
    id: m.id,
    locked: false,
    hint: m.hint,
    hinted: false,
    n: m.opts.length,
  };
  show('kpbox', false);
  $('qTitle').textContent =
    m.kind === 'boss'
      ? '\u{1F6AA} EXIT QUESTION \u2013 answer to open the door!'
      : m.kind === 'lock'
        ? '\u{1F512} Unlock the door'
        : m.kind === 'clue'
          ? '\u{1F50E} Read the clue \u2013 answer to reveal it!'
          : m.kind === 'ghost'
            ? '\u{1F47B} Ghost question \u2013 answer to earn ghost energy!'
            : '\u{1F4DD} Task: ' + taskLabel(m.id);
  $('qText').textContent = m.text;
  let cols = ['#e84b4b', '#3b82f6', '#2fb36b', '#e0a81c'];
  $('qOpts').innerHTML = m.opts
    .map((o, i) => '<button class="opt" data-i="' + i + '" style="--c:' + cols[i % 4] + '"><span class="ol">' + 'ABCD'[i] + '</span> ' + esc(o) + '</button>')
    .join('');
  $('qOpts')
    .querySelectorAll('.opt')
    .forEach((b) => b.addEventListener('click', () => answer(+b.dataset.i)));
  let hb = $('qHint');
  hb.style.display = m.hint > 0 && m.opts.length >= 3 ? 'inline-block' : 'none';
  hb.textContent = '\u{1F4A1} ' + (jobById(ST.job).ab === 'hint' ? jobById(ST.job).abName : 'Hint: remove 2 wrong answers') + ' (' + m.hint + ')';
  $('qMsg').textContent = '';
  $('qMsg').className = '';
  show('qbox', true);
  document.exitPointerLock && document.exitPointerLock();
  $('lockhint').style.display = 'none';
}
function openKeypad() {
  let n = ST.tasks.filter((e) => e.done).length;
  if (n < ST.tasks.length) {
    toast('\u{1F6AA} Finish ALL your tasks first (' + n + '/' + ST.tasks.length + ').', 2500, 'bad');
    return;
  }
  ST.qbox = {
    kp: true,
    locked: false,
    n: 0,
  };
  $('kpCode').textContent = ST.xcode.join(' ');
  $('kpIn').value = '';
  $('kpIn').maxLength = ST.xn || 10;
  $('kpIn').placeholder = Array(ST.xn || 4)
    .fill('\u2022')
    .join(' ');
  show('kpbox', true);
  document.exitPointerLock && document.exitPointerLock();
  $('lockhint').style.display = 'none';
  setTimeout(() => $('kpIn').focus(), 50);
}
function sendCode() {
  let n = $('kpIn').value.replace(/\D/g, '');
  n &&
    (send({
      t: 'code',
      c: n,
    }),
    ($('kpIn').value = ''),
    sfx.click());
}
$('kpOk').addEventListener('click', sendCode);
$('kpIn').addEventListener('keydown', (n) => {
  n.key === 'Enter' ? sendCode() : n.key === 'Escape' && closeQuestion();
});
$('kpClose').addEventListener('click', closeQuestion);
document.querySelectorAll('#kpPad button').forEach((n) =>
  n.addEventListener('click', () => {
    let e = $('kpIn');
    let t = n.dataset.k;
    t === 'C' ? (e.value = '') : e.value.length < e.maxLength && (e.value += t);
    e.focus();
    sfx.click();
  }),
);
function sendWarn() {
  if (!(!ST.escaped || ST.mode !== 'survival' || ST.phase !== 'play')) {
    if (ST.warnLeft <= 0) {
      toast('No warnings left.', 1500);
      return;
    }
    if (ST.warnCd > 0) {
      toast('\u23F3 Wait ' + Math.ceil(ST.warnCd) + 's\u2026', 1200);
      return;
    }
    ST.warnCd = 15;
    send({
      t: 'warn',
    });
  }
}
$('btnWarn').addEventListener('click', sendWarn);
function onHazard(n) {
  if (fun.onHazard(n)) return; // waves and tunnels
  let e = scareLvl();
  n.k === 'blackout'
    ? ((ST.blackout = n.secs), (ST.flick = 1), toast('\u{1F526} <b>BLACKOUT!</b> The lights died \u2013 use your flashlight!', 4500, 'bad'), sfx.creak())
    : n.k === 'mirror'
      ? ((ST.mirror = n.secs), toast('\u{1F921} <b>FUNHOUSE MIRRORS!</b> Your map is flipped for ' + n.secs + ' seconds.', 4500, 'bad'), sfx.whisper())
      : n.k === 'axe'
        ? (toast('\u{1FA93} <b>CRASH!</b> A door was chopped open!', 3500, 'good'), sfx.thud())
        : n.k === 'storm'
          ? thunderStrike()
          : n.k === 'slam' && ((ST.flick = 0.7), toast('\u{1F6AA} <b>SLAM!</b> A door locked itself again!', 4e3, 'bad'), sfx.thud());
}
function inGas() {
  let n = ST.map && ST.map.gas;
  if (!n || !n.length) return false;
  for (let e of n) if (Math.hypot(ST.pos.x - e.x, ST.pos.z - e.z) < e.r) return true;
  return false;
}
function taskLabel(sid) {
  let s = ST.map.stations[sid];
  return ST.map.rooms[s.room].name + ' \u2013 ' + s.name;
}
function answer(i) {
  let q = ST.qbox;
  !q ||
    q.locked ||
    ((q.locked = true),
    send({
      t: 'ans',
      qid: q.qid,
      i: i,
    }),
    sfx.click(),
    $('qOpts')
      .querySelectorAll('.opt')
      .forEach((b) => {
        b.disabled = true;
        +b.dataset.i === i && b.classList.add('pick');
      }));
}
$('qHint').addEventListener('click', () => {
  let q = ST.qbox;
  q &&
    !q.hinted &&
    !q.locked &&
    send({
      t: 'hint',
      qid: q.qid,
    });
});
$('qClose').addEventListener('click', closeQuestion);
function closeQuestion() {
  ST.qbox &&
    !ST.qbox.locked &&
    send({
      t: 'cancelq',
    });
  ST.qbox = null;
  show('qbox', false);
  show('kpbox', false);
  show('mgbox', false);
  ST.phase === 'play' && ($('lockhint').style.display = 'flex');
}
function onHint(m) {
  let q = ST.qbox;
  if (!(!q || q.qid !== m.qid)) {
    q.hinted = true;
    $('qHint').style.display = 'none';
    ST.charges.hint = m.left;
    for (let i of m.remove) {
      let b = $('qOpts').querySelector('[data-i="' + i + '"]');
      b && ((b.disabled = true), b.classList.add('gone'));
    }
    sfx.hint();
  }
}
function onResult(m) {
  let q = ST.qbox;
  if (!q || q.qid !== m.qid) return;
  let msg = $('qMsg');
  if (m.ok) {
    if (
      ((msg.textContent =
        q.kind === 'boss'
          ? '\u2705 Correct! The exit door opens \u2013 RUN!'
          : q.kind === 'lock'
            ? '\u2705 Correct! The door unlocks!'
            : q.kind === 'clue'
              ? '\u2705 Correct! The clue is revealed \u2013 check your clue list [C]!'
              : q.kind === 'ghost'
                ? '\u2705 Correct! +1 ghost energy!'
                : '\u2705 Correct! Task complete!'),
      (msg.className = 'good'),
      sfx.correct(),
      $('qOpts')
        .querySelectorAll('.opt')
        .forEach((b) => {
          b.classList.contains('pick') && b.classList.add('right');
        }),
      q.kind === 'task')
    ) {
      let t = ST.tasks.find((x) => x.sid === q.id);
      t && ((t.done = true), removeMarker(q.id));
    }
    setTimeout(() => {
      ST.qbox === q && ((ST.qbox = null), show('qbox', false), ST.phase === 'play' && ($('lockhint').style.display = 'flex'));
    }, 1100);
  } else {
    sfx.wrong();
    flash('#c00', 300);
    let right = m.right != null ? $('qOpts').querySelector('[data-i="' + m.right + '"]') : null;
    right && right.classList.add('right');
    $('qOpts')
      .querySelectorAll('.opt')
      .forEach((b) => {
        b.classList.contains('pick') && b.classList.add('wrong');
      });
    msg.className = 'bad';
    ST.role === 'killer' || ST.ghost
      ? (msg.textContent = '\u274C Not quite. The right answer is shown in green.')
      : q.kind === 'boss'
        ? (msg.textContent = '\u274C Wrong! Enter your code again at the exit door.')
        : (msg.textContent = m.saved
            ? '\u274C Wrong! But your Second Chance protected the team (' + m.left + ' left).'
            : '\u274C Wrong! The killer heard you and grew stronger\u2026 Try again!');
    setTimeout(() => {
      ST.qbox === q && ((ST.qbox = null), show('qbox', false), ST.phase === 'play' && ($('lockhint').style.display = 'flex'));
    }, 2600);
  }
}
function showBanner(title, sub, ms) {
  let b = $('bodyBanner');
  $('bbT').innerHTML = title;
  $('bbS').innerHTML = sub;
  b.style.display = 'block';
  b.classList.remove('pop');
  b.offsetWidth;
  b.classList.add('pop');
  clearTimeout(showBanner.t);
  showBanner.t = setTimeout(() => {
    b.style.display = 'none';
  }, ms || 3800);
}
function onMeet(m) {
  if (m.stage === 'discuss') {
    ST.phase = 'meeting';
    ST.qbox = null;
    show('qbox', false);
    $('lockhint').style.display = 'none';
    document.exitPointerLock && document.exitPointerLock();
    ST.meeting = {
      stage: 'discuss',
      by: m.by,
      why: m.why,
      victim: m.victim,
      end: performance.now() + m.secs * 1e3,
      cand: m.cand,
      voted: [],
      my: void 0,
      ready: m.ready || [],
      myReady: false,
    };
    flash('#fff', 300);
    duck(true);
    let nm = (n) => {
      let p = [...ST.players.values()].find((x) => x.name === n);
      return (p ? jobById(p.job).emoji + ' ' : '') + '<b>' + esc(n) + '</b>';
    };
    m.why === 'body'
      ? (showBanner(
          '\u{1F480} BODY FOUND!',
          nm(m.by) + ' found ' + nm(m.victim) + "'s body!<br><small>" + nm(m.victim) + ' was caught by the killer.</small>',
          4500,
        ),
        sfx.bodyFound())
      : m.why === 'vote'
        ? (showBanner(
            '\u{1F5F3}\uFE0F TIME TO VOTE!',
            'Called by ' + nm(m.by) + '<br><small>Talk it over, then vote. A wrong vote lets the killer win!</small>',
            4500,
          ),
          sfx.alarm())
        : (showBanner('\u{1F6A8} EMERGENCY MEETING', 'Called by ' + nm(m.by), 3200), sfx.alarm());
  } else
    ST.meeting &&
      ((ST.meeting.stage = m.stage),
      (ST.meeting.end = performance.now() + m.secs * 1e3),
      (ST.meeting.cand = m.cand),
      (ST.meeting.voted = m.voted),
      m.stage === 'result' && ((ST.meeting.res = m), m.ejected && sfx.gong()));
  show('meet', true);
  renderMeet();
}
function renderMeet() {
  let mt = ST.meeting;
  if (!mt) return;
  let t = $('meetTitle');
  let canVote = mt.stage === 'vote' && mt.cand.includes(ST.id) && mt.my === void 0;
  t.innerHTML =
    mt.why === 'body'
      ? '\u{1F480} <b>' + esc(mt.by) + '</b> found <b>' + esc(mt.victim) + "</b>'s body!"
      : mt.why === 'vote'
        ? '\u{1F5F3}\uFE0F <b>' + esc(mt.by) + '</b> called the FINAL VOTE!'
        : '\u{1F6A8} <b>' + esc(mt.by) + '</b> called an emergency meeting!';
  $('meetStage').textContent =
    mt.stage === 'discuss'
      ? 'DISCUSS \u2013 talk to each other! Who is the killer?'
      : mt.stage === 'vote'
        ? 'VOTE \u2013 who do you think is the killer?'
        : 'RESULT';
  let res = mt.res;
  $('meetGrid').innerHTML = [...ST.players.values()]
    .map((p) => {
      let dead = p.st === 1 || (mt.stage !== 'result' && !mt.cand.includes(p.id));
      let voted = mt.voted.includes(p.id);
      let cnt = res ? (res.tally.find((x) => x[0] === p.id) || [0, 0])[1] : 0;
      return (
        '<div class="vc' +
        (dead ? ' dead' : '') +
        (mt.my === p.id ? ' sel' : '') +
        (canVote && !dead ? ' can' : '') +
        '" data-id="' +
        p.id +
        '"><div class="ve">' +
        jobById(p.job).emoji +
        '</div><b>' +
        esc(p.name) +
        (p.id === ST.id ? ' (you)' : '') +
        '</b>' +
        (dead ? '<small>\u274C out</small>' : '') +
        (voted && mt.stage === 'vote' ? '<span class="vt">\u2714 voted</span>' : '') +
        (res && cnt ? '<span class="vn">' + cnt + ' vote' + (cnt > 1 ? 's' : '') + '</span>' : '') +
        '</div>'
      );
    })
    .join('');
  $('meetGrid')
    .querySelectorAll('.vc.can')
    .forEach((el) => el.addEventListener('click', () => castVote(+el.dataset.id)));
  $('btnSkip').style.display = canVote ? 'inline-block' : 'none';
  let nV = mt.cand.length;
  let inMeet = mt.cand.includes(ST.id);
  $('btnReady').style.display = mt.stage === 'discuss' && inMeet ? 'inline-block' : 'none';
  $('btnReady').disabled = !!mt.myReady;
  $('btnReady').textContent = mt.myReady
    ? '\u2714 Ready - waiting for the others (' + mt.ready.length + ' of ' + nV + ')'
    : "\u2705 I'm ready to vote (" + mt.ready.length + ' of ' + nV + ' ready)';
  $('meetWait').textContent =
    mt.stage === 'vote'
      ? inMeet
        ? mt.my !== void 0
          ? '\u2714 You voted - ' + mt.voted.length + ' of ' + nV + ' have voted'
          : 'Tap who you think is the killer  (' + mt.voted.length + ' of ' + nV + ' voted)'
        : 'You are out - watch the vote.'
      : mt.stage === 'discuss'
        ? inMeet
          ? ''
          : 'You are out - listen to the others.'
        : '';
  $('meetClues').innerHTML = ST.clues.length
    ? '<b>\u{1F4D3} Clues so far:</b><ul>' + ST.clues.map((c) => '<li>' + esc(c) + '</li>').join('') + '</ul>'
    : '<i>No clues yet.</i>';
  let ej = $('meetRes');
  res
    ? ((ej.style.display = 'block'),
      (ej.innerHTML = res.ejected
        ? '<div class="big">' +
          esc(res.ejected.name) +
          ' was voted out\u2026</div><div class="' +
          (res.ejected.killer ? 'good' : 'bad') +
          ' big2">' +
          (res.ejected.killer ? 'and they WERE the killer! \u{1F389}' : 'and they were NOT the killer. \u{1F628}') +
          '</div>'
        : '<div class="big">Nobody was voted out.</div>'))
    : (ej.style.display = 'none');
}
function castVote(id) {
  let mt = ST.meeting;
  !mt ||
    mt.my !== void 0 ||
    ((mt.my = id),
    send({
      t: 'vote',
      target: id,
    }),
    sfx.click(),
    renderMeet());
}
$('btnSkip').addEventListener('click', () => castVote(0));
$('btnReady').addEventListener('click', () => {
  let mt = ST.meeting;
  !mt ||
    mt.myReady ||
    ((mt.myReady = true),
    send({
      t: 'ready',
    }),
    sfx.click(),
    renderMeet());
});
setInterval(() => {
  let mt = ST.meeting;
  !mt || ST.paused || ($('meetTime').textContent = mt.stage === 'result' ? '' : Math.max(0, Math.ceil((mt.end - performance.now()) / 1e3)) + 's');
}, 250);
function endMeetingUI(m) {
  ST.meeting = null;
  ST.phase = 'play';
  show('meet', false);
  $('lockhint').style.display = 'flex';
  duck(false);
  clearBodies();
  for (let [id, st] of m.status) {
    let p = ST.players.get(id);
    p && (p.st = st);
    id === ST.id && ((ST.alive = st === 0), (ST.ghost = st !== 0));
  }
  V.camera && (ST.flick = 1);
}
const scareImgs = ['scare_1.jpg', 'scare_2.jpg', 'scare_3.jpg'].map((n) => {
  let e = new Image();
  return ((e.src = n), e);
});
let lastScare = -1;
function drawPhotoJump() {
  let n = scareImgs.map((l, u) => (l.complete && l.naturalWidth > 0 ? u : -1)).filter((l) => l >= 0);
  if (!n.length) return false;
  let e = n[Math.floor(Math.random() * n.length)];
  n.length > 1 && e === lastScare && (e = n[(n.indexOf(e) + 1) % n.length]);
  lastScare = e;
  let t = scareImgs[e];
  let i = $('jumpc');
  let s = i.getContext('2d');
  i.width = 1280;
  i.height = Math.max(360, Math.min(1e3, Math.round((1280 * innerHeight) / Math.max(1, innerWidth))));
  let r = Math.max(i.width / t.naturalWidth, i.height / t.naturalHeight);
  let o = t.naturalWidth * r;
  let a = t.naturalHeight * r;
  s.drawImage(t, (i.width - o) / 2, (i.height - a) / 2, o, a);
  s.fillStyle = 'rgba(120,0,0,.18)';
  s.fillRect(0, 0, i.width, i.height);
  let c = $('jump');
  return (c.classList.remove('calm'), c.classList.remove('photo'), c.offsetWidth, c.classList.add('photo'), true);
}
function drawJump() {
  if (drawPhotoJump()) return;
  $('jump').classList.remove('photo');
  let c = $('jumpc');
  let x = c.getContext('2d');
  c.width = 640;
  c.height = 480;
  x.fillStyle = '#000';
  x.fillRect(0, 0, 640, 480);
  let g = x.createRadialGradient(320, 230, 20, 320, 240, 260);
  g.addColorStop(0, '#d9d4c4');
  g.addColorStop(1, '#2a2620');
  x.fillStyle = g;
  x.beginPath();
  x.ellipse(320, 250, 170, 220, 0, 0, 7);
  x.fill();
  x.fillStyle = '#000';
  x.beginPath();
  x.ellipse(250, 200, 48, 70, -0.2, 0, 7);
  x.ellipse(390, 200, 48, 70, 0.2, 0, 7);
  x.fill();
  x.fillStyle = '#fff';
  x.beginPath();
  x.arc(252, 215, 9, 0, 7);
  x.arc(388, 215, 9, 0, 7);
  x.fill();
  x.fillStyle = '#300';
  x.beginPath();
  x.moveTo(230, 320);
  for (let i = 0; i <= 10; i++) x.lineTo(230 + i * 18, 320 + (i % 2 ? 90 : 20));
  for (let i = 10; i >= 0; i--) x.lineTo(230 + i * 18, 400 + (i % 2 ? -10 : 40));
  x.closePath();
  x.fill();
  x.strokeStyle = '#a00';
  x.lineWidth = 5;
  for (let i = 0; i < 9; i++) (x.beginPath(), x.moveTo(200 + Math.random() * 240, 330), x.lineTo(200 + Math.random() * 240, 470), x.stroke());
  x.fillStyle = 'rgba(160,0,0,.25)';
  x.fillRect(0, 0, 640, 480);
  $('jump').classList.remove('calm');
}
function drawCalm() {
  $('jump').classList.remove('photo');
  let c = $('jumpc');
  let x = c.getContext('2d');
  c.width = 640;
  c.height = 240;
  x.fillStyle = '#220';
  x.fillRect(0, 0, 640, 240);
  x.fillStyle = '#fff';
  x.font = '48px sans-serif';
  x.textAlign = 'center';
  x.fillText('You were caught\u2026', 320, 130);
  $('jump').classList.add('calm');
}
function apparitionTex() {
  let c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  let x = c.getContext('2d');
  x.fillStyle = 'rgba(0,0,0,.92)';
  x.beginPath();
  x.moveTo(30, 250);
  x.lineTo(40, 110);
  x.quadraticCurveTo(64, 20, 88, 110);
  x.lineTo(98, 250);
  x.closePath();
  x.fill();
  x.beginPath();
  x.arc(64, 62, 30, 0, 7);
  x.fill();
  x.fillStyle = '#fff';
  x.beginPath();
  x.ellipse(52, 60, 6, 10, 0, 0, 7);
  x.ellipse(76, 60, 6, 10, 0, 0, 7);
  x.fill();
  let t = new CanvasTexture(c);
  return ((t.colorSpace = SRGBColorSpace), t);
}
addEventListener('keydown', (e) => {
  if (ST.off) {
    e.preventDefault();
    return;
  }
  if (ST.phase === 'join' || ST.phase === 'lobby') return;
  let k = e.key.toLowerCase();
  if (!(e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT'))) {
    if (k === 'h' && (ST.phase === 'play' || ST.phase === 'meeting')) {
      setBreak(!ST.onBreak);
      return;
    }
    if (!ST.onBreak) {
      if (ST.qbox) {
        if (fun.miniKey(k)) {
          k === ' ' && e.preventDefault();
          k === 'escape' && closeQuestion();
          return;
        }
        let i = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
        if (i >= 0 && i < ST.qbox.n) {
          let b = $('qOpts').querySelector('[data-i="' + i + '"]');
          b && !b.disabled && answer(i);
        }
        k === 'escape' && closeQuestion();
        return;
      }
      keys[k] = true;
      ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k) && e.preventDefault();
      if (ST.phase === 'play' && !ST.paused && !e.repeat) {
        if (fun.ghostKey(k)) return;
        if (k === ' ' && !ST.ghost) return intense.sprint();
        if (k === 'x') return fun.usePower();
        if ('1234'.includes(k) && !ST.ghost) return fun.doEmote(+k - 1);
      }
      !(ST.phase !== 'play' || ST.paused) &&
        (k === 'e' || k === 'r' ? interact() : k === 'f' ? tryKill() : k === 'q' ? useAbility() : k === 'c' ? toggleClues() : k === 'v' && sendWarn());
    }
  }
});
addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
});
addEventListener('blur', () => {
  for (let k in keys) keys[k] = false;
});
document.addEventListener('mousemove', (e) => {
  ST.phase !== 'play' ||
    ST.qbox ||
    ST.paused ||
    ((document.pointerLockElement === $('gl') || mouseDown) &&
      ((ST.yaw -= (e.movementX || 0) * 0.0022), (ST.pitch = clamp2(ST.pitch - (e.movementY || 0) * 0.0022, -1.45, 1.45))));
});
let mouseDown = false;
$('gl').addEventListener('mousedown', () => {
  mouseDown = true;
  ST.phase === 'play' && document.pointerLockElement !== $('gl') ? lockPointer() : tryKill();
});
addEventListener('mouseup', () => {
  mouseDown = false;
});
function lockPointer() {
  if (!(ST.qbox || ST.paused || ST.phase !== 'play'))
    try {
      let p = $('gl').requestPointerLock();
      p && p.catch && p.catch(() => {});
    } catch {}
}
$('lockhint').addEventListener('click', () => {
  $('lockhint').style.display = 'none';
  lockPointer();
});
document.addEventListener('pointerlockchange', () => {
  document.pointerLockElement === $('gl')
    ? ($('lockhint').style.display = 'none')
    : ST.phase === 'play' &&
      !ST.qbox &&
      !ST.paused &&
      !ST.onBreak &&
      !$('menu').style.display.includes('flex') &&
      performance.now() > ST.frozenUntil &&
      ($('lockhint').style.display = 'flex');
});
$('btnMenu').addEventListener('click', () => {
  show('menu', true);
  document.exitPointerLock && document.exitPointerLock();
  $('lockhint').style.display = 'none';
});
$('btnResume').addEventListener('click', () => {
  show('menu', false);
  $('lockhint').style.display = 'flex';
});
$('btnClues').addEventListener('click', toggleClues);
$('btnCluesClose').addEventListener('click', toggleClues);
function toggleClues() {
  let on2 = $('cluebox').style.display !== 'flex';
  if (on2) {
    let e =
      ST.mode === 'survival'
        ? '<li style="list-style:none;font-size:26px;color:#7fe3ff">\u{1F522} Your EXIT CODE: <b>' +
          ST.xcode.join(' ') +
          ' ' +
          '_ '.repeat(Math.max(0, (ST.xn || ST.tasks.length) - ST.xcode.length)) +
          '</b></li>'
        : '';
    $('clueList').innerHTML =
      e +
      (ST.clues.length
        ? ST.clues.map((t) => '<li>' + esc(t) + '</li>').join('')
        : '<li><i>No clues yet. Unlock doors to find clues about the killer!</i></li>');
    document.exitPointerLock && document.exitPointerLock();
    $('lockhint').style.display = 'none';
  } else $('lockhint').style.display = 'flex';
  show('cluebox', on2);
}
$('myGfx').addEventListener('change', () => {
  let g = $('myGfx').value;
  ST.smooth = g === 's';
  ST.autoClassic = false;
  g !== 's' && (ST.q = +g);
  applyGraphics();
});
$('chkFps').addEventListener('change', () => {
  ST.showFps = $('chkFps').checked;
  $('fps').style.display = ST.showFps ? 'block' : 'none';
});
$('vol').addEventListener('input', () => setVolume(+$('vol').value / 100));
$('myScare').addEventListener('change', () => {
  ST.myScare = +$('myScare').value;
  setScare(scareLvl());
});
function nearest() {
  if (!ST.map || ST.escaped) return null;
  let p = ST.pos;
  let map = ST.map;
  let best = null;
  let cand = (o) => {
    (!best || o.d < best.d) && (best = o);
  };
  let hide = intense.nearest();
  if (hide && hide.only) return hide;
  hide && cand(hide);
  let chest = fun.nearChest();
  chest && cand(chest);
  if (!ST.ghost && ST.mode === 'classic') {
    for (let b of ST.bodies) {
      let d = Math.hypot(p.x - b.x, p.z - b.z);
      d < 3.4 &&
        cand({
          kind: 'report',
          d: d - 3,
          text: '\u{1F6A8} Press <b>E</b> \u2013 REPORT the body!',
        });
    }
    let bd = Math.hypot(p.x - map.button.x, p.z - map.button.z);
    bd < 2.8 &&
      ST.emergLeft > 0 &&
      cand({
        kind: 'emerg',
        d: bd,
        text: '\u{1F534} Press <b>E</b> \u2013 Emergency meeting',
      });
  }
  if (ST.mode === 'detective' && ST.det) {
    let s = ST.det.cur;
    if (s) {
      let r = Math.hypot(p.x - s.x, p.z - s.z);
      r < 3.2 &&
        cand({
          kind: 'clue',
          id: s.sid,
          d: r,
          text: '\u{1F50E} Press <b>E</b> \u2013 Read the CLUE (answer a question)',
        });
    }
    if (!ST.ghost) {
      let r = Math.hypot(p.x - map.button.x, p.z - map.button.z);
      r < 3.4 &&
        cand({
          kind: ST.det.unlocked ? 'emerg' : 'locked',
          d: r,
          text: ST.det.unlocked
            ? '\u{1F534} Press <b>E</b> \u2013 CALL THE VOTE'
            : '\u{1F512} Vote locked \u2013 find ' + Math.max(0, ST.det.need - ST.det.found) + ' more clue(s) first',
        });
    }
  }
  for (let t of ST.tasks)
    if (!t.done && !(ST.ghost && ST.mode === 'survival')) {
      let s = map.stations[t.sid];
      let d = Math.hypot(p.x - s.x, p.z - s.z);
      d < 3 &&
        cand({
          kind: 'task',
          id: t.sid,
          d: d,
          text: '\u{1F4DD} Press <b>E</b> \u2013 Do task: ' + taskLabel(t.sid),
        });
    }
  if (!ST.ghost && ST.role !== 'killer' && map.hatches)
    for (let s of map.hatches) {
      let r = Math.hypot(p.x - s.x, p.z - s.z);
      r < 2.3 &&
        cand({
          kind: 'hatch',
          id: s.id,
          d: r - 0.5,
          text:
            ST.hatchCd > 0
              ? '\u{1F573}\uFE0F Secret passage recharging\u2026 ' + Math.ceil(ST.hatchCd) + 's'
              : '\u{1F573}\uFE0F Press <b>E</b> \u2013 SECRET PASSAGE (crew only) \u2013 jump to the other side!',
        });
    }
  if (ST.mode === 'survival' && !ST.ghost) {
    let s = map.doors.find((r) => r.kind === 'gate');
    if (s) {
      let r = Math.hypot(p.x - s.cx, p.z - s.cz);
      if (r < 4.4) {
        let o = ST.tasks.filter((a) => a.done).length;
        cand({
          kind: 'keypad',
          d: r - 1,
          text:
            o >= ST.tasks.length
              ? '\u{1F522} Press <b>E</b> \u2013 Enter your EXIT CODE'
              : '\u{1F6AA} Exit door \u2013 finish your tasks first (' + o + '/' + ST.tasks.length + ')',
        });
      }
    }
  }
  if (ST.role !== 'killer')
    for (let pn of map.panels) {
      if (ST.doors[pn.door]) continue;
      let d = Math.hypot(p.x - pn.x, p.z - pn.z);
      d < 2.6 &&
        cand({
          kind: 'lock',
          id: pn.door,
          d: d,
          text: '\u{1F512} Press <b>E</b> \u2013 Answer to unlock this door',
        });
    }
  return best;
}
function interact() {
  if (ST.qbox || ST.waitingQ) return;
  let n = nearest();
  if (n && intense.interact(n)) return;
  n &&
    (n.kind === 'report'
      ? send({
          t: 'report',
        })
      : n.kind === 'emerg'
        ? (ST.mode !== 'detective' && ST.emergLeft--,
          send({
            t: 'emerg',
          }))
        : n.kind === 'chest'
          ? send({ t: 'chest', id: n.id })
        : n.kind === 'locked'
          ? toast('\u{1F512} The vote opens after ' + ST.det.need + ' clues. Found: ' + ST.det.found + '. Find the blue light!', 2500, 'bad')
          : n.kind === 'keypad'
            ? openKeypad()
            : n.kind === 'hatch'
              ? ST.hatchCd > 0
                ? toast('\u23F3 Passage recharging (' + Math.ceil(ST.hatchCd) + ' s)', 1500)
                : send({
                    t: 'hatch',
                    id: n.id,
                  })
              : ((ST.waitingQ = true),
                send({
                  t: 'ask',
                  kind: n.kind,
                  id: n.id,
                }),
                setTimeout(() => (ST.waitingQ = false), 3e3)));
}
function killTarget() {
  if (ST.role !== 'killer' || !ST.alive) return null;
  let best = null;
  let bd = 2.7;
  for (let p of ST.players.values()) {
    if (p.id === ST.id || p.st !== 0 || p.new) continue;
    let d = Math.hypot(ST.pos.x - p.tx, ST.pos.z - p.tz);
    d < bd && ((bd = d), (best = p));
  }
  return best;
}
function tryKill() {
  if (ST.role !== 'killer' || ST.phase !== 'play' || ST.qbox || ST.paused) return;
  let t = killTarget();
  if (t) {
    if (ST.kcd > 0) {
      toast('\u23F3 Wait ' + Math.ceil(ST.kcd) + 's\u2026', 1200);
      return;
    }
    send({
      t: 'kill',
      target: t.id,
    });
    ST.kcd = 99;
  }
}
function useAbility() {
  let job = jobById(ST.job);
  if (!ST.ghost)
    if (job.ab === 'revive' && ST.role === 'crew')
      ST.charges.revive > 0
        ? send({
            t: 'ability',
            what: 'revive',
          })
        : toast('No revives left.', 1500);
    else if (job.ab === 'clue' && ST.role === 'crew')
      ST.charges.clue > 0
        ? (send({
            t: 'ability',
            what: 'clue',
          }),
          ST.charges.clue--)
        : toast('Already used.', 1500);
    else if (job.ab === 'xray' && ST.abilCd <= 0) ((ST.xray = job.dur), (ST.abilCd = job.cd), sfx.whisper());
    else if (job.ab === 'sprint' && ST.abilCd <= 0) ((ST.sprint = job.dur), (ST.abilCd = job.cd), sfx.run());
    else if (job.ab === 'lamp' && ST.abilCd <= 0)
      ((ST.abilCd = job.cd),
        placeLamp(ST.pos.x, ST.pos.z),
        send({
          t: 'ability',
          what: 'lamp',
        }),
        sfx.lamp());
    else if (job.ab === 'axe' && ST.role === 'crew') {
      let e = nearLockedDoor();
      ST.charges.axe > 0
        ? e
          ? send({
              t: 'ability',
              what: 'axe',
              id: e.id,
            })
          : toast('\u{1FA93} Stand next to a locked door first.', 1800)
        : toast('No axe swings left.', 1500);
    } else
      ['shield', 'lullaby', 'swap'].includes(job.ab) && ST.role === 'crew'
        ? ST.abilCd > 0
          ? toast('Recharging\u2026 ' + Math.ceil(ST.abilCd) + 's', 1200)
          : send({
              t: 'ability',
              what: job.ab,
            })
        : job.ab === 'sniff' && ST.role === 'crew' && ST.abilCd <= 0
          ? sniffTarget()
            ? ((ST.sniff = job.dur), (ST.abilCd = job.cd), sfx.bark(), toast('\u{1F415} Woof! Follow the arrow!', 2e3, 'good'))
            : toast('Nothing to sniff \u2013 find the exit!', 2e3)
          : job.ab === 'scan' && ST.role === 'crew' && ST.abilCd <= 0
            ? ((ST.scan = job.dur), (ST.abilCd = job.cd), sfx.whisper(), toast('\u{1F4E1} Scanning\u2026 watch the map!', 2e3, 'good'))
            : ST.abilCd > 0 && toast('Recharging\u2026 ' + Math.ceil(ST.abilCd) + 's', 1200);
}
function nearLockedDoor() {
  let n = null;
  let e = 4.6;
  for (let t of ST.map.doors) {
    if (t.kind !== 'lock' || ST.doors[t.id]) continue;
    let i = Math.hypot(ST.pos.x - t.cx, ST.pos.z - t.cz);
    i < e && ((e = i), (n = t));
  }
  return n;
}
function sniffTarget() {
  let n = null;
  let e = 1e9;
  for (let t of ST.tasks)
    if (!t.done) {
      let i = ST.map.stations[t.sid];
      let s = Math.hypot(ST.pos.x - i.x, ST.pos.z - i.z);
      s < e &&
        ((e = s),
        (n = {
          x: i.x,
          z: i.z,
        }));
    }
  if (!n) {
    let t = ST.map.doors.find((i) => i.kind === 'gate');
    t &&
      (n = {
        x: t.cx,
        z: t.cz,
      });
  }
  return n;
}
function hudTick() {
  if (!ST.map || ST.phase === 'join') return;
  let n = ST.mode === 'survival';
  let e = ST.tasks.filter((d) => d.done).length;
  let t = ST.mode === 'detective' && ST.det;
  let done = t ? ST.det.found : n ? e : ST.prog[0];
  let s = t ? ST.det.need : n ? ST.tasks.length : ST.prog[1];
  $('progBar').style.width = (s ? (100 * done) / s : 0) + '%';
  let tlTxt = ST.tl != null ? '  \xB7  \u23F1 ' + Math.floor(ST.tl / 60) + ':' + String(ST.tl % 60).padStart(2, '0') : '';
  $('progTxt').textContent = t
    ? (ST.det.unlocked
        ? '\u{1F5F3}\uFE0F VOTE UNLOCKED \u2013 go to the ' + ST.det.btn.room + ' and press the red button!'
        : ST.det.cur
          ? '\u{1F50E} Clue ' + (ST.det.found + 1) + ' / ' + ST.det.need + ' is in the ' + ST.det.cur.room + ' \u2013 GO!'
          : '\u{1F50E} Clues read ' + ST.det.found + ' / ' + ST.det.need + ' \u2013 the next one comes soon\u2026') + tlTxt
    : (n
        ? e >= ST.tasks.length
          ? '\u{1F522} All tasks done \u2013 go to the EXIT door!'
          : '\u{1F4DD} My tasks ' +
            e +
            ' / ' +
            ST.tasks.length +
            '  \xB7  \u{1F522} ' +
            ST.xcode.join('') +
            '_'.repeat(Math.max(0, (ST.xn || ST.tasks.length) - ST.xcode.length))
        : ST.exitOpen
          ? 'EXIT OPEN \u2013 RUN!'
          : 'Escape progress ' + done + ' / ' + s) +
      (ST.mode === 'survival' ? '  \xB7  \u{1F3C3} ' + ST.aliveN + ' running' + (ST.escN ? '  \xB7  \u{1F6AA} ' + ST.escN + ' escaped' : '') : '') +
      tlTxt;
  let o = $('btnWarn');
  o.style.display = n && ST.escaped && ST.phase === 'play' ? 'block' : 'none';
  o.textContent = '\u{1F4E3} Warn others [V] (' + ST.warnLeft + ' left)';
  $('progTxt').className = ST.tl != null && ST.tl <= 60 ? 'low' : '';
  let dn = ST.tasks.filter((t) => t.done).length;
  t
    ? ($('taskList').innerHTML =
        '<b>\u{1F50E} Clues ' +
        ST.det.found +
        '/' +
        ST.det.need +
        '</b>' +
        (ST.det.unlocked
          ? '<div>\u{1F5F3}\uFE0F Vote unlocked!</div>'
          : ST.det.cur
            ? '<div>\u{1F4CD} ' + esc(ST.det.cur.room) + '</div>'
            : '<div>\u23F3 Next clue soon\u2026</div>') +
        (ST.ghost ? '<div class="gh">\u{1F47B} You are a ghost \u2013 you can still read clues and vote!</div>' : ''))
    : ($('taskList').innerHTML =
        '<b>Your tasks ' +
        dn +
        '/' +
        ST.tasks.length +
        '</b>' +
        ST.tasks.map((d) => '<div class="' + (d.done ? 'td' : '') + '">' + (d.done ? '\u2705 ' : '\u2B1C ') + esc(taskLabel(d.sid)) + '</div>').join('') +
        (ST.ghost && !ST.escaped ? '<div class="gh">' + (n ? '\u{1F47B} You are a ghost \u2013 help your friends to escape!' : '\u{1F47B} You are a ghost \u2013 keep doing tasks!') + '</div>' : ''));
  let job = jobById(ST.job);
  let ab = '<span class="ai">' + job.emoji + '</span><b>' + job.abName + '</b>';
  if (
    (job.ab === 'hint'
      ? (ab += '<small>in questions \xB7 ' + (ST.charges.hint || 0) + ' left</small>')
      : job.ab === 'second'
        ? (ab += '<small>automatic \xB7 ' + (ST.charges.second || 0) + ' left</small>')
        : job.ab === 'danger'
          ? (ab += '<small>automatic</small>')
          : job.ab === 'revive'
            ? (ab += '<small>Q \xB7 ' + (ST.charges.revive || 0) + ' left</small>')
            : job.ab === 'clue'
              ? (ab += '<small>Q \xB7 ' + (ST.charges.clue || 0) + ' left</small>')
              : job.ab === 'axe'
                ? (ab += '<small>Q \xB7 ' + (ST.charges.axe || 0) + ' left</small>')
                : (ab += '<small>Q \xB7 ' + (ST.abilCd > 0 ? Math.ceil(ST.abilCd) + 's' : 'ready') + '</small>'),
    ($('abil').innerHTML = ab),
    ST.role === 'killer')
  ) {
    let t = killTarget();
    $('killbtn').innerHTML =
      '<b>\u{1F52A} ' +
      (ST.kcd > 0.05 ? Math.ceil(ST.kcd) + 's' : t ? 'CATCH ' + esc(t.name) + '! (F)' : 'ready') +
      '</b><small>Power ' +
      ST.rage +
      '/10 \u{1F608}</small>';
    $('killbtn').className = ST.kcd <= 0.05 && t ? 'hot' : '';
    $('killbtn').style.display = t ? 'flex' : 'none';
  }
  fun.hud();
  intense.hud();
  $('clueN').textContent = ST.clues.length;
  let n2 = nearest();
  let pr = $('prompt');
  if (ST.phase === 'play' && !ST.qbox && !ST.paused) {
    let t = n2 ? n2.text : '';
    !t && ST.role === 'killer' && killTarget() && (t = ST.kcd > 0.05 ? '' : '\u{1F52A} Press <b>F</b> or click to CATCH');
    !t &&
      jobById(ST.job).ab === 'revive' &&
      ST.charges.revive > 0 &&
      !ST.ghost &&
      ST.bodies.some((b) => Math.hypot(ST.pos.x - b.x, ST.pos.z - b.z) < 4.5) &&
      (t = '\u{1F49A} Press <b>Q</b> to REVIVE');
    pr.innerHTML = t;
    pr.style.display = t ? 'block' : 'none';
  } else pr.style.display = 'none';
  drawMini();
}
setInterval(hudTick, 100);
const miniC = $('mini');
const miniX = miniC.getContext('2d');
function drawMini() {
  if (!ST.map) return;
  let k = miniC.width / 48;
  let x = miniX;
  x.clearRect(0, 0, miniC.width, miniC.height);
  x.fillStyle = 'rgba(8,10,16,.72)';
  x.fillRect(0, 0, miniC.width, miniC.height);
  x.save();
  ST.mirror > 0 && (x.translate(miniC.width, 0), x.scale(-1, 1));
  x.font = '8px sans-serif';
  x.textAlign = 'center';
  for (let r of ST.map.rooms)
    ((x.strokeStyle = r.kind === 'exit' ? '#35c46a' : '#445066'),
      (x.lineWidth = 1),
      x.strokeRect(r.x0 * k + 0.5, r.z0 * k + 0.5, 16 * k, 16 * k),
      (x.fillStyle = r.kind === 'exit' ? '#35c46a' : '#6b778c'),
      x.fillText(r.name.length > 14 ? r.name.slice(0, 13) + '.' : r.name, r.cx * k, r.cz * k + 3));
  for (let d of ST.map.doors)
    ST.doors[d.id] ||
      ((x.fillStyle = d.kind === 'gate' ? '#ff5050' : '#ffb347'),
      d.o === 'v' ? x.fillRect(d.cx * k - 1.5, (d.cz - 3.4 / 2) * k, 3, 3.4 * k) : x.fillRect((d.cx - 3.4 / 2) * k, d.cz * k - 1.5, 3.4 * k, 3));
  for (let t of ST.tasks)
    if (!t.done) {
      let s = ST.map.stations[t.sid];
      x.fillStyle = '#ffd34a';
      x.fillRect(s.x * k - 3, s.z * k - 3, 6, 6);
    }
  if (ST.mode === 'detective' && ST.det) {
    let t = 4 + Math.sin(performance.now() / 220) * 2;
    ST.det.cur &&
      ((x.strokeStyle = '#4ad8ff'),
      (x.lineWidth = 2),
      x.beginPath(),
      x.arc(ST.det.cur.x * k, ST.det.cur.z * k, 5 + t, 0, 7),
      x.stroke(),
      (x.fillStyle = '#bff4ff'),
      x.fillText('?', ST.det.cur.x * k, ST.det.cur.z * k + 3));
    ST.det.unlocked &&
      ((x.strokeStyle = '#ff4040'),
      (x.lineWidth = 2),
      x.beginPath(),
      x.arc(ST.map.button.x * k, ST.map.button.z * k, 5 + t, 0, 7),
      x.stroke(),
      (x.fillStyle = '#ff6060'),
      x.fillText('VOTE', ST.map.button.x * k, ST.map.button.z * k - 9));
  }
  for (let pg of ST.pings)
    ((x.strokeStyle = 'rgba(255,60,60,' + Math.min(1, pg.t / 4) + ')'),
      (x.lineWidth = 2),
      x.beginPath(),
      x.arc(pg.x * k, pg.z * k, 4 + (9 - pg.t) * 1.6, 0, 7),
      x.stroke());
  for (let t of ST.map.gas || []) ((x.fillStyle = 'rgba(120,255,80,.3)'), x.beginPath(), x.arc(t.x * k, t.z * k, t.r * k, 0, 7), x.fill());
  if (ST.role !== 'killer')
    for (let t of ST.map.hatches || []) ST.hatchSeen.has(t.id) && ((x.fillStyle = '#30d0ff'), x.fillRect(t.x * k - 3, t.z * k - 3, 6, 6));
  if (ST.sniff > 0) {
    let t = sniffTarget();
    t && ((x.strokeStyle = '#7dff7d'), (x.lineWidth = 2), x.beginPath(), x.arc(t.x * k, t.z * k, 6 + Math.sin(performance.now() / 150) * 2, 0, 7), x.stroke());
  }
  if (ST.scan > 0)
    for (let t of ST.players.values())
      t.id !== ST.id && t.st === 0 && !t.new && ((x.fillStyle = '#7dd3ff'), x.beginPath(), x.arc(t.tx * k, t.tz * k, 3.2, 0, 7), x.fill());
  fun.drawMini(x, k);
  intense.drawMini(x, k);
  for (let b of ST.bodies) ((x.fillStyle = '#ff3030'), x.fillText('\u2716', b.x * k, b.z * k + 3));
  x.save();
  x.translate(ST.pos.x * k, ST.pos.z * k);
  x.rotate(-ST.yaw);
  x.fillStyle = '#fff';
  x.beginPath();
  x.moveTo(0, -5);
  x.lineTo(4, 4);
  x.lineTo(-4, 4);
  x.closePath();
  x.fill();
  x.restore();
  x.restore();
}
let last = performance.now();
let fpsAcc = 0;
let fpsN = 0;
let winT = 0;
let winN = 0;
let lastSend = 0;
let bobT = 0;
function applyGraphics() {
  if (!V.renderer) return;
  let sm = ST.smooth;
  V.prBase = [0.55, 0.8, Math.min(window.devicePixelRatio || 1, 1.25)][ST.q];
  V.pr = sm ? Math.min(V.prBase, 0.5) : V.prBase;
  V.renderer.setPixelRatio(V.pr);
  V.renderer.setSize(innerWidth, innerHeight, false);
  V.camera.far = sm ? 38 : 70;
  V.camera.updateProjectionMatrix();
  V.scene && ST.map && (V.scene.fog.density = ST.map.D.fog * (sm ? 1.35 : 1));
  V.flash && (V.flash.distance = sm ? 20 : 28);
  V.dust && (V.dust.visible = !sm);
  V.halos && (V.halos.visible = !sm);
  V.pools && (V.pools.visible = !sm);
  for (let w of V.wisps || []) w.visible = !sm;
  V.scene && ST.map && V.look !== currentLook() && buildStatic(currentLook());
  let sh = ST.q >= 2 && !sm && V.look === 'rich';
  V.flash &&
    V.flash.castShadow !== sh &&
    ((V.flash.castShadow = sh),
    V.scene.traverse((o) => {
      o.material && (o.material.needsUpdate = true);
    }));
  $('myGfx') && ($('myGfx').value = sm ? 's' : String(ST.q));
}
function rememberFallback() {
  try {
    localStorage.setItem('se_fb', '1');
  } catch {}
}
function frame(nowMs) {
  if ((requestAnimationFrame(frame), !V.renderer || !ST.map || (ST.phase !== 'play' && ST.phase !== 'meeting'))) {
    last = nowMs;
    return;
  }
  let raw = nowMs - last;
  if (ST.smooth && raw < 31) return;
  let dt = Math.min(0.06, raw / 1e3);
  last = nowMs;
  update(dt, nowMs / 1e3);
  V.renderer.render(V.scene, V.camera);
  let rs = Math.min(raw, 250) / 1e3;
  if (
    ((fpsAcc += rs),
    fpsN++,
    (winT += rs),
    winN++,
    fpsAcc >= 1 &&
      ((ST.fps = Math.round(fpsN / fpsAcc)),
      (fpsAcc = 0),
      (fpsN = 0),
      ST.showFps &&
        ($('fps').textContent =
          ST.fps + ' FPS \xB7 ' + V.renderer.info.render.calls + ' draws \xB7 ' + (ST.smooth ? 'Smooth' : ['Low', 'Medium', 'High'][ST.q]))),
    winT > 3 && !qp.get('nogov'))
  ) {
    let avg = winT / winN;
    winT = 0;
    winN = 0;
    V.look === 'rich' && avg > 0.036
      ? ((ST.autoClassic = true), applyGraphics(), toast('\u26A1 Switched to the simple look to keep the game fast', 3500), rememberFallback())
      : avg > 0.042 && !ST.smooth
        ? ((ST.smooth = true), applyGraphics(), toast('\u26A1 Smooth mode turned on to keep the game fast', 3500), rememberFallback())
        : avg > 0.055 && V.pr > 0.42 && ((V.pr *= 0.85), V.renderer.setPixelRatio(V.pr), V.renderer.setSize(innerWidth, innerHeight, false));
  }
}
requestAnimationFrame(frame);
setInterval(() => {
  ST.fps &&
    (ST.phase === 'play' || ST.phase === 'meeting') &&
    send({
      t: 'fps',
      v: ST.fps,
      q: ST.smooth ? 'Smooth' : ['Low', 'Medium', 'High'][ST.q],
    });
}, 5e3);
function update(dt, t) {
  let map = ST.map;
  let p = ST.pos;
  let free = ST.phase === 'play' && !ST.paused && !ST.qbox && !ST.onBreak && performance.now() > ST.frozenUntil && !ST.jump;
  if (
    ((ST.warnCd = Math.max(0, ST.warnCd - dt)),
    (ST.abilCd = Math.max(0, ST.abilCd - dt)),
    (ST.xray = Math.max(0, ST.xray - dt)),
    (ST.sprint = Math.max(0, ST.sprint - dt)),
    ST.paused ||
      ((ST.sniff = Math.max(0, ST.sniff - dt)),
      (ST.scan = Math.max(0, ST.scan - dt)),
      (ST.slowT = Math.max(0, ST.slowT - dt)),
      (ST.shield = Math.max(0, ST.shield - dt))),
    !ST.paused)
  ) {
    ST.hatchCd = Math.max(0, ST.hatchCd - dt);
    ST.blackout = Math.max(0, ST.blackout - dt);
    ST.mirror = Math.max(0, ST.mirror - dt);
    ST.kcd = Math.max(0, ST.kcd - dt);
    ST.flick = Math.max(0, ST.flick - dt);
    ST.dark = Math.max(0, ST.dark - dt);
    ST.jump = Math.max(0, ST.jump - dt);
    for (let pg of ST.pings) pg.t -= dt;
    ST.pings = ST.pings.filter((x) => x.t > 0);
  }
  let r = !ST.ghost && inGas();
  if (
    (r &&
      !ST.inGas &&
      ST.phase === 'play' &&
      performance.now() > ST.gasT &&
      ((ST.gasT = performance.now() + 6e3), toast('\u2623\uFE0F <b>Toxic gas!</b> You move slowly \u2013 get out!', 2500, 'bad')),
    (ST.inGas = r),
    ST.map.hatches)
  )
    for (let p2 of ST.map.hatches) !ST.hatchSeen.has(p2.id) && Math.hypot(p.x - p2.x, p.z - p2.z) < 9 && ST.hatchSeen.add(p2.id);
  let moving = false;
  let speed = WALK;
  if (free && !intense.I.hide) {
    let mx = 0;
    let mz = 0;
    (keys.w || keys.arrowup) && (mz += 1);
    (keys.s || keys.arrowdown) && (mz -= 1);
    keys.a && (mx -= 1);
    keys.d && (mx += 1);
    keys.arrowleft && (ST.yaw += dt * 1.9);
    keys.arrowright && (ST.yaw -= dt * 1.9);
    let len = Math.hypot(mx, mz);
    if (len > 0) {
      mx /= len;
      mz /= len;
      moving = true;
      ST.role === 'killer' && (speed *= 1 + Math.min(0.2, 0.02 * ST.rage));
      ST.sprint > 0 && (speed *= 1.9);
      fun.F.speedT > 0 && (speed *= 1.45); // power-up
      speed *= intense.speed(ST.sprint > 0 || fun.F.speedT > 0);
      ST.slowT > 0 && (speed *= 0.55);
      ST.ghost ? (speed *= 1.25) : ST.inGas && (speed *= 0.55);
      let fx = -Math.sin(ST.yaw);
      let fz = -Math.cos(ST.yaw);
      let rx = Math.cos(ST.yaw);
      let rz = -Math.sin(ST.yaw);
      let dx = (fx * mz + rx * mx) * speed * dt;
      let dz = (fz * mz + rz * mx) * speed * dt;
      ST.ghost
        ? ((p.x = clamp2(p.x + dx, 0.5, 48 - 0.5)),
          (p.z = clamp2(p.z + dz, 0.5, 64 - 0.5)),
          (p.y = clamp2(p.y + Math.sin(ST.pitch) * mz * speed * dt, 0.6, map.H - 0.5)))
        : (collides(p.x + dx, p.z) || (p.x += dx), collides(p.x, p.z + dz) || (p.z += dz));
      ST.ghost || ((ST.stepT += dt * (speed / WALK)), ST.stepT > 0.48 && ((ST.stepT = 0), sfx.step(0.6)));
    }
    keys[' '] && ST.ghost && (p.y = Math.min(map.H - 0.5, p.y + dt * 2.5));
  }
  ST.ghost && free && keys.shift && (p.y = Math.max(0.6, p.y - dt * 2.5));
  ST.ghost || ((bobT += moving ? dt * 9 : 0), (p.y = EYE + (moving ? Math.sin(bobT) * 0.035 : 0)));
  for (let p of V.gasS || []) {
    let m = p.userData;
    p.position.set(m.x + Math.cos(t * 0.3 + m.ph) * m.r, m.y + Math.sin(t * 0.5 + m.ph) * 0.15, m.z + Math.sin(t * 0.27 + m.ph) * m.r);
  }
  let nowMs = performance.now();
  nowMs - lastSend > 100 &&
    ST.phase === 'play' &&
    !ST.paused &&
    ((lastSend = nowMs),
    send({
      t: 'pos',
      x: +p.x.toFixed(2),
      y: +p.y.toFixed(2),
      z: +p.z.toFixed(2),
      yaw: +ST.yaw.toFixed(2),
    }));
  let cam = V.camera;
  let shake = ST.jump > 0 ? (Math.random() - 0.5) * 0.08 : 0;
  cam.position.set(p.x, p.y, p.z);
  cam.rotation.set(ST.pitch + shake, ST.yaw + shake, fun.cameraTilt(t));
  fun.frame(dt, t);
  let sl = scareLvl();
  let fl = 1;
  ST.flick > 0 && sl >= 1 ? (fl = Math.random() < 0.5 ? 0.15 : 1) : sl >= 1 && Math.random() < 0.004 && (ST.flick = 0.3);
  ST.dark > 0 && (fl = 0);
  let g = ST.blackout > 0 ? (sl >= 1 ? 0.12 : 0.55) : 1;
  V.hemi.intensity = V.hemiBase * (ST.ghost ? 1.5 : 1) * (fl === 0 ? 0.25 : 1) * g;
  V.flash.intensity = ST.ghost ? 25 : 60 * (fl < 1 ? 0.2 + 0.8 * fl : 1) * (ST.dark > 0 ? 0 : 1);
  V.lantern.intensity = ST.ghost ? 12 : 7 * (ST.dark > 0 ? 0 : 1);
  intense.frame(dt, t); // red light, chase drum (after the normal lights are set)
  let lk = (fl === 1 ? 0.8 + 0.2 * Math.sin(t * 2.3) : fl) * (g < 1 ? g * 0.5 : 1);
  if (
    (V.flickMat.color.setScalar((fl === 1 ? 0.75 + 0.25 * Math.sin(t * 2.3) : fl) * (g < 1 ? g : 1)),
    V.pools && ((V.pools.material.opacity = V.poolBase * lk), (V.halos.material.opacity = 0.7 * lk)),
    !ST.smooth)
  ) {
    V.dust.position.set(p.x, 0, p.z);
    let dp = V.dustP;
    let n = V.dustN;
    for (let i = 0; i < n; i++) {
      let j = i * 3;
      dp[j] += Math.sin(i * 1.3 + t * 0.3) * 0.12 * dt;
      dp[j + 1] -= (0.04 + (i % 5) * 0.01) * dt;
      dp[j + 2] += Math.cos(i * 0.7 + t * 0.25) * 0.12 * dt;
      dp[j + 1] < 0 && (dp[j + 1] = 3.6);
      dp[j] > 8 ? (dp[j] = -8) : dp[j] < -8 && (dp[j] = 8);
      dp[j + 2] > 8 ? (dp[j + 2] = -8) : dp[j + 2] < -8 && (dp[j + 2] = 8);
    }
    V.dustAttr.needsUpdate = true;
    let wOn = sl >= 1 && ST.phase === 'play';
    for (let w of V.wisps) {
      let ph = w.userData.ph;
      w.position.set(24 + Math.sin(t * 0.11 + ph) * 20, 1.8 + Math.sin(t * 0.7 + ph) * 0.3, 32 + Math.cos(t * 0.083 + ph * 1.3) * 26);
      let d = Math.hypot(w.position.x - p.x, w.position.z - p.z);
      w.material.opacity = wOn ? clamp2((d - 4) / 6, 0, 1) * (sl >= 2 ? 0.26 : 0.14) : 0;
    }
  }
  for (let d of V.doors)
    if (d) {
      let target = d.open ? 1 : 0;
      d.t += (target - d.t) * Math.min(1, dt * 4);
      d.mesh.position.y = 3 / 2 - d.t * (3 + 0.2);
      d.mesh.visible = d.t < 0.97;
    }
  for (let [, m] of V.markers) ((m.gem.rotation.y += dt * 2), (m.gem.position.y = 2.3 + Math.sin(t * 2) * 0.1));
  for (let pl of ST.players.values()) {
    if (pl.id === ST.id || !pl.av) continue;
    let k = Math.min(1, dt * 10);
    let ox = pl.cx;
    let oz = pl.cz;
    pl.cx += (pl.tx - pl.cx) * k;
    pl.cy += (pl.ty - pl.cy) * k;
    pl.cz += (pl.tz - pl.cz) * k;
    let dy = pl.tyaw - pl.cyaw;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    pl.cyaw += dy * k;
    let spd = Math.hypot(pl.cx - ox, pl.cz - oz) / Math.max(dt, 0.001);
    if (
      ((pl.moving += ((spd > 0.6 ? 1 : 0) - pl.moving) * Math.min(1, dt * 8)),
      (pl.av.visible = pl.st === 0),
      (pl.gh.visible = pl.st === 1 && ST.ghost),
      (pl.tag.visible = !(ST.dark > 0.05 || ST.blackout > 0.05)),
      (pl.xr.visible = pl.st === 0 && (ST.xray > 0 || ST.ghost || (ST.role === 'killer' && ST.exitOpen))),
      pl.av.visible)
    ) {
      pl.av.position.set(pl.cx, 0, pl.cz);
      pl.av.rotation.y = pl.cyaw + Math.PI;
      let u2 = pl.av.userData;
      let sw = Math.sin(t * 9) * 0.6 * pl.moving;
      if (
        ((u2.legL.rotation.x = sw),
        (u2.legR.rotation.x = -sw),
        (u2.armL.rotation.x = -sw),
        (u2.armR.rotation.x = sw),
        fun.animateAvatar(pl, dt, t),
        pl.moving > 0.5 && spd > 0.6 && ((pl.stepT += dt), pl.stepT > 0.5))
      ) {
        pl.stepT = 0;
        let dd = Math.hypot(pl.cx - p.x, pl.cz - p.z);
        dd < 14 && sfx.step(0.5 * (1 - dd / 14), clamp2(Math.sin(Math.atan2(pl.cx - p.x, p.z - pl.cz) + ST.yaw) * 0.8, -1, 1));
      }
    }
    pl.gh.visible && pl.gh.position.set(pl.cx, 0.2 + Math.sin(t * 2 + pl.id) * 0.15 + (pl.cy > 1.5 ? pl.cy - 1.6 : 0), pl.cz);
  }
  V.myPet && updatePet(V.myPet, p.x, p.z, !ST.ghost, dt, t, true, ST.yaw);
  for (let p of ST.players.values())
    p.id === ST.id ||
      !p.av ||
      (p.pet && updatePet(p.pet, p.cx, p.cz, p.av.visible, dt, t, false),
      p.sh &&
        ((p.shield = Math.max(0, (p.shield || 0) - dt)),
        (p.sh.visible = p.shield > 0 && p.av.visible),
        p.sh.visible && p.sh.scale.setScalar(1 + Math.sin(t * 6) * 0.03)));
  $('shieldfx').style.display = ST.shield > 0 ? 'block' : 'none';
  let y = $('sniffArrow');
  if (ST.sniff > 0 && !ST.ghost) {
    let p2 = sniffTarget();
    if (p2) {
      let m = p2.x - p.x;
      let v = p2.z - p.z;
      let E = Math.atan2(m * Math.cos(ST.yaw) - v * Math.sin(ST.yaw), -m * Math.sin(ST.yaw) - v * Math.cos(ST.yaw));
      y.style.display = 'block';
      y.querySelector('span').style.transform = 'rotate(' + E + 'rad)';
      y.querySelector('small').textContent = Math.round(Math.hypot(m, v)) + ' m';
    } else y.style.display = 'none';
  } else y.style.display = 'none';
  for (let b of V.bodies) b.a.visible = true;
  for (let L of V.lamps) ((L.t -= dt), L.t < 0 && (V.scene.remove(L.m), L.light && V.scene.remove(L.light), (L.dead = true)));
  if (
    ((V.lamps = V.lamps.filter((l) => !l.dead)),
    (ST.appT -= dt),
    ST.appT <= 0 && ST.phase === 'play' && sl >= 2 && !ST.ghost && (spawnApparition(), (ST.appT = 55 + Math.random() * 60)),
    V.app)
  ) {
    V.app.t -= dt;
    let dir = new Vector3();
    cam.getWorldDirection(dir);
    let to = V.app.s.position.clone().sub(cam.position).normalize();
    dir.dot(to) > 0.93 && V.app.t < 1.3 && (sfx.sting(), flash('#fff', 120), (V.app.t = 0));
    V.app.t <= 0 && (V.scene.remove(V.app.s), (V.app = null));
  }
  $('danger').style.opacity = ST.danger ? 0.25 + 0.2 * Math.sin(t * 8) : 0;
  ST.danger !== ST.dangerOn && ((ST.dangerOn = ST.danger), sfx.heartLoop(ST.danger));
  ST.danger && !hasFile('heartbeat') && Math.floor(t * 1.6) !== Math.floor((t - dt) * 1.6) && sfx.heart();
}
function spawnApparition() {
  V.appTex || (V.appTex = apparitionTex());
  let a = ST.yaw + (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 0.5);
  let d = 9;
  let s = new Sprite(
    new SpriteMaterial({
      map: V.appTex,
      transparent: true,
      fog: false,
    }),
  );
  s.scale.set(1.7, 3.4, 1);
  s.position.set(ST.pos.x - Math.sin(a) * d, 1.7, ST.pos.z - Math.cos(a) * d);
  V.scene.add(s);
  V.app = {
    s: s,
    t: 2.2,
  };
  ST.flick = 0.5;
  sfx.creak();
  sfx.thud();
}
function setBreak(on2) {
  ST.onBreak === on2 ||
    (ST.phase !== 'play' && ST.phase !== 'meeting') ||
    ((ST.onBreak = on2),
    show('breakbox', on2),
    send({
      t: 'break',
      on: on2,
    }),
    on2
      ? (document.exitPointerLock && document.exitPointerLock(),
        setVolume(0.12),
        stopAmbient(),
        (ST.myScare = 0),
        ($('myScare').value = '0'),
        setScare(0),
        (ST.flick = 0),
        (ST.dark = 0),
        ($('danger').style.opacity = 0),
        ($('lockhint').style.display = 'none'),
        (keys.w = keys.a = keys.s = keys.d = false))
      : (setVolume(+$('vol').value / 100), startAmbient(ST.mapId), ($('lockhint').style.display = ST.phase === 'play' ? 'flex' : 'none')));
}
$('btnBreak').addEventListener('click', () => setBreak(true));
$('btnBreakEnd').addEventListener('click', () => setBreak(false));
DEBUG &&
  (window.__se = {
    ST: ST,
    V: V,
    fun: fun,
    intense: intense,
    backToLobby: backToLobby,
    send: send,
    drop() {
      conn && conn.close();
    },
    setSmooth(on2) {
      ST.smooth = on2;
      applyGraphics();
    },
    audioInfo: audioInfo,
    tp(x, z) {
      ST.pos.x = x;
      ST.pos.z = z;
    },
    nearest: nearest,
    interact: interact,
    answer: answer,
    toast: toast,
    useAbility: useAbility,
    showcase(n, e) {
      let t = JOBS.slice(n, e);
      V.scene.add(new AmbientLight(16777215, 2.6));
      ST.pitch = -0.05;
      t.forEach((i, s) => {
        let r = makeAvatar(i.id);
        let o = (s - (t.length - 1) / 2) * 1.15;
        let a = ST.pos.x + Math.cos(ST.yaw) * o - Math.sin(ST.yaw) * 3.6;
        let c = ST.pos.z - Math.sin(ST.yaw) * o - Math.cos(ST.yaw) * 3.6;
        if ((r.position.set(a, 0, c), (r.rotation.y = ST.yaw), V.scene.add(r), i.id === 'dog' || i.id === 'magician')) {
          let l = makePet(i.id === 'dog' ? 'dog' : 'cat');
          l.g.visible = true;
          l.g.position.set(a + Math.cos(ST.yaw) * 0.55, 0, c - Math.sin(ST.yaw) * 0.55 + 0.4);
          l.g.rotation.y = ST.yaw + 0.5;
        }
      });
    },
    sees: () => [...ST.players.values()].map((p) => [p.id, p.name, p.st, +(p.cx || 0).toFixed(1), +(p.cz || 0).toFixed(1)]),
  });

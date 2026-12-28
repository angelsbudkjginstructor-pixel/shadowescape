import { sampleQuestions, $, QuestionDeck, shuffle, loadSheet } from './questions.js';
import { Peer } from 'peerjs';
import { JOBS, buildMap, jobById, roomAt, MAP_LIST, HATS, EMOTES } from './shared.js';
import { createFun, EVENTS } from './hostfun.js';
import { createIntense } from './hostintense.js';

const qp = new URLSearchParams(location.search);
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
const G = {
  phase: 'lobby',
  players: new Map(),
  nextId: 1,
  mapId: 'school',
  map: null,
  paused: false,
  off: false,
  wasPaused: false,
  now: 0,
  last: performance.now(),
  killReadyAt: 0,
  rage: 0,
  done: 0,
  total: 0,
  exitOpen: false,
  doorOpen: [],
  bodies: [],
  clues: [],
  deck: null,
  qid: 0,
  killer: null,
  mt: null,
  pendingWin: null,
  log: [],
  cfg: {
    tasks: 3,
    cd: 25,
    discuss: 20,
    vote: 15,
    scare: 2,
    emerg: 1,
  },
  allQ: sampleQuestions(),
  subject: '*',
  topics: null,
};
let peer = null;
let code = '';
let secret = false;
let killerPick = null;
let secretTimer = null;
let revealTimer = null;
function newCode() {
  let a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}
function openRoom() {
  code = newCode();
  peer && peer.destroy();
  peer = new Peer('shadowesc-' + code, peerOpts());
  peer.on('open', () => {
    $('code').textContent = code;
    let base = location.href.replace(/teacher\.html.*$/, '');
    $('link').value = base + 'index.html?room=' + code;
    $('status').textContent = 'Room open - students can join';
    $('status').className = 'ok';
  });
  peer.on('connection', (conn) => {
    conn.on('data', (m) => {
      try {
        onMsg(conn, m);
      } catch (e) {
        console.error(e);
      }
    });
    conn.on('close', () => onClose(conn));
    conn.on('error', () => onClose(conn));
  });
  peer.on('error', (e) => {
    if (e.type === 'unavailable-id') {
      openRoom();
      return;
    }
    $('status').textContent = 'Connection problem: ' + e.type + ' (check the internet, then reload)';
    $('status').className = 'bad';
  });
  peer.on('disconnected', () => {
    try {
      peer.reconnect();
    } catch {}
  });
}
const plist = () => [...G.players.values()];
const send = (p, m) => {
  if (p && p.online && p.conn && p.conn.open)
    try {
      p.conn.send(m);
    } catch {}
};
const bcast = (m, except) => {
  for (let p of G.players.values()) p.id !== except && send(p, m);
};
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const logEv = (s) => {
  G.log.unshift('[' + Math.floor(G.now / 60) + ':' + String(Math.floor(G.now % 60)).padStart(2, '0') + '] ' + s);
  G.log.length > 60 && G.log.pop();
};
// surprise events, power-ups, ghost powers, coins, mini-game checks (see hostfun.js)
const fun = createFun({ G, send, bcast, plist, dist, logEv, roomAt });
// hiding spots, chases, final 2 minutes (see hostintense.js)
const intense = createIntense({ G, send, bcast, plist, dist, logEv, roomAt, onKill, jobById });
const doorsStr = () => G.doorOpen.map((o) => (o ? '1' : '0')).join('');
function lobbyMsg() {
  return {
    t: 'lobby',
    phase: G.phase,
    players: plist().map((p) => ({
      id: p.id,
      name: p.name,
      job: p.job,
      hat: p.hat || '',
      online: p.online,
    })),
  };
}
function broadcastLobby() {
  bcast(lobbyMsg());
  renderLobby();
}
function onMsg(conn, m) {
  if (!m || !m.t) return;
  if (m.t === 'join') return onJoin(conn, m);
  let p = G.players.get(conn.__pid);
  if (p && !intense.blocks(p, m))
    switch ((m.px != null && G.phase === 'play' && !G.paused && !p.escaped && ((p.x = +m.px || 0), (p.z = +m.pz || 0)), m.t)) {
      case 'pick':
        G.phase === 'lobby' &&
          !G.off &&
          !plist().some((o) => o.id !== p.id && o.job === m.job) &&
          JOBS.some((j) => j.id === m.job) &&
          ((p.job = m.job), broadcastLobby());
        break;
      case 'pos':
        onPos(p, m);
        break;
      case 'ask':
        onAsk(p, m);
        break;
      case 'ans':
        onAns(p, m);
        break;
      case 'hint':
        onHint(p, m);
        break;
      case 'cancelq':
        p.pend = null;
        break;
      case 'kill':
        onKill(p, m);
        break;
      case 'report':
        onReport(p);
        break;
      case 'emerg':
        onEmerg(p);
        break;
      case 'vote':
        onVote(p, m);
        break;
      case 'ready':
        onReady(p);
        break;
      case 'ability':
        onAbility(p, m);
        break;
      case 'code':
        onCode(p, m);
        break;
      case 'hatch':
        onHatch(p, m);
        break;
      case 'warn':
        onWarn(p);
        break;
      // ----- hiding (hostintense.js) -----
      case 'hide':
        intense.enter(p, m);
        break;
      case 'unhide':
        intense.leave(p, 'out');
        break;
      case 'check':
        intense.check(p, m);
        break;
      // ----- fun features (hostfun.js) -----
      case 'hat':
        if (G.phase === 'lobby') {
          p.hat = okHat(m.hat);
          broadcastLobby();
        }
        break;
      case 'mgdone':
        fun.miniDone(p, m, onAsk);
        break;
      case 'gpow':
        fun.ghostPower(p, m);
        break;
      case 'usepu':
        fun.usePower(p);
        break;
      case 'chest':
        fun.openChest(p, m);
        break;
      case 'emote':
        fun.emote(p, m, EMOTES.some((e) => e.id === m.k));
        break;
      case 'break':
        onBreak(p, m);
        break;
      case 'fps':
        p.fps = Math.max(0, Math.min(240, +m.v || 0));
        p.gq = String(m.q || '').slice(0, 8);
        break;
    }
}
const okHat = (h) => (HATS.some((x) => x.id === h) ? h : ''); // only hats that really exist
function onJoin(conn, m) {
  let name =
    String(m.name || '')
      .trim()
      .slice(0, 14) || 'Player';
  let ex = plist().find((p2) => p2.name.toLowerCase() === name.toLowerCase());
  if (ex) {
    if (ex.online && ex.conn && ex.conn.open && ex.conn !== conn)
      return conn.send({
        t: 'reject',
        why: 'That name is already in use. Pick another name.',
      });
    ex.conn = conn;
    if (G.phase === 'lobby') ex.hat = okHat(m.hat);
    ex.online = true;
    conn.__pid = ex.id;
    send(ex, {
      t: 'joined',
      id: ex.id,
    });
    G.off &&
      send(ex, {
        t: 'off',
        on: true,
      });
    G.phase === 'lobby'
      ? broadcastLobby()
      : G.phase === 'ended' && G.result
        ? send(ex, {
            t: 'end',
            winner: G.result.winner,
            reason: G.result.reason,
            killer: G.result.killer,
            stats: G.result.stats,
          })
        : (sendStart(ex, true), logEv(ex.name + ' reconnected'));
    return;
  }
  if (G.off)
    return conn.send({
      t: 'reject',
      why: '\u{1F512} The game is switched off by your teacher. Please wait, then try again.',
    });
  if (G.phase !== 'lobby')
    return conn.send({
      t: 'reject',
      why: 'The game already started. Ask your teacher to open a new round.',
    });
  if (plist().length >= 12)
    return conn.send({
      t: 'reject',
      why: 'The room is full.',
    });
  let taken = new Set(plist().map((p2) => p2.job));
  let job = JOBS.some((j) => j.id === m.job) ? m.job : null;
  if (!job || taken.has(job)) {
    let free = JOBS.find((j) => !taken.has(j.id));
    job = free ? free.id : job || JOBS[0].id;
  }
  let p = {
    id: G.nextId++,
    name: name,
    job: job,
    hat: okHat(m.hat),
    conn: conn,
    online: true,
    x: 0,
    y: 1.6,
    z: 0,
    yaw: 0,
    alive: true,
    escaped: false,
    role: 'crew',
    tasks: [],
    correct: 0,
    wrong: 0,
    tasksDone: 0,
    emerg: 0,
    pend: null,
    charges: {},
    vote: void 0,
    removed: false,
    danger: false,
  };
  conn.__pid = p.id;
  G.players.set(p.id, p);
  send(p, {
    t: 'joined',
    id: p.id,
  });
  broadcastLobby();
}
function onClose(conn) {
  let p = G.players.get(conn.__pid);
  !p ||
    p.conn !== conn ||
    ((p.online = false), G.phase === 'lobby' ? (G.players.delete(p.id), broadcastLobby()) : (logEv(p.name + ' disconnected'), renderGame()));
}
function readCfg() {
  let n = (id, lo, hi, d) => Math.max(lo, Math.min(hi, parseInt($(id).value, 10) || d));
  G.cfg.tasks = n('cfgTasks', 1, 10, 3);
  G.cfg.mode = $('cfgMode').value;
  G.cfg.look = $('cfgLook').value;
  G.cfg.cd = n('cfgCd', 8, 90, 25);
  G.cfg.discuss = n('cfgDisc', 10, 180, 20);
  G.cfg.vote = n('cfgVote', 8, 90, 15);
  G.cfg.scare = +$('cfgScare').value;
  G.cfg.emerg = n('cfgEmerg', 0, 3, 1);
  G.cfg.limit = n('cfgLimit', 0, 60, 15);
  G.cfg.clues = n('cfgClues', 2, 8, 4);
  G.cfg.events = $('cfgEvents').checked;
  G.cfg.minis = $('cfgMinis').checked;
  G.cfg.intense = $('cfgIntense').checked;
}
function questionPool() {
  let pool = G.allQ;
  return (
    G.subject !== '*' && (pool = pool.filter((q) => q.subject === G.subject)),
    G.topics && G.subject !== '*' && (pool = pool.filter((q) => G.topics.has(q.topic))),
    pool
  );
}
function startGame() {
  if (G.off) {
    alert('The game is switched OFF. Switch it ON first (green button at the top).');
    return;
  }
  readCfg();
  for (let p of plist()) p.online || G.players.delete(p.id);
  let ps = plist();
  if (ps.length < 3) {
    alert('You need at least 3 students connected to play.');
    return;
  }
  let pool = questionPool();
  if (!pool.length) {
    alert('There are no questions for this subject/topic selection.');
    return;
  }
  let kid = killerPick;
  (kid === 'random' || !G.players.has(+kid)) && (kid = ps[Math.floor(Math.random() * ps.length)].id);
  kid = +kid;
  G.map = buildMap(G.mapId, {
    lockAll: G.cfg.mode === 'survival',
  });
  G.deck = new QuestionDeck(pool);
  G.doorOpen = G.map.doors.map(() => false);
  G.result = null;
  G.bodies = [];
  G.clues = [];
  G.rage = 0;
  G.exitOpen = false;
  G.pendingWin = null;
  G.mt = null;
  G.log = [];
  G.paused = false;
  G.now = 0;
  G.last = performance.now();
  G.killReadyAt = G.cfg.cd + 8;
  G.done = 0;
  G.limitSec = G.cfg.limit * 60;
  let stations = G.map.stations;
  let used = new Map();
  let spawns = shuffle(G.map.spawn);
  ps.forEach((p, i) => {
    let sp = spawns[i % spawns.length];
    Object.assign(p, {
      role: p.id === kid ? 'killer' : 'crew',
      alive: true,
      escaped: false,
      removed: false,
      x: sp.x,
      y: 1.6,
      z: sp.z,
      yaw: sp.yaw,
      spawn: sp,
      correct: 0,
      wrong: 0,
      tasksDone: 0,
      emerg: 0,
      pend: null,
      vote: void 0,
      danger: false,
      onBreak: false,
      tasks: [],
    });
    let job = jobById(p.job);
    p.charges = {
      hint: 0,
      revive: 0,
      clue: 0,
      second: 0,
      axe: 0,
    };
    p.abReady = 0;
    p.shieldUntil = 0;
    job.ab === 'hint' && (p.charges.hint = job.charges);
    job.ab === 'revive' && (p.charges.revive = job.charges);
    job.ab === 'clue' && (p.charges.clue = job.charges);
    job.ab === 'second' && (p.charges.second = job.charges);
    job.ab === 'axe' && (p.charges.axe = job.charges);
  });
  G.killer = G.players.get(kid);
  for (let p of ps) {
    let n = G.cfg.tasks;
    let home = stations.filter((s) => s.tag === jobById(p.job).tag);
    let picks = [home[Math.floor(Math.random() * home.length)].id];
    let others = shuffle(stations.filter((s) => s.tag !== jobById(p.job).tag)).sort((a, b) => (used.get(a.id) || 0) - (used.get(b.id) || 0));
    for (let s of others) {
      if (picks.length >= n) break;
      picks.some((id) => stations[id].room === s.room) || picks.push(s.id);
    }
    for (let s of others) {
      if (picks.length >= n) break;
      picks.includes(s.id) || picks.push(s.id);
    }
    picks.forEach((id) => used.set(id, (used.get(id) || 0) + 1));
    p.tasks = picks.map((sid) => ({
      sid: sid,
      done: false,
    }));
  }
  if (((G.total = ps.filter((a) => a.role === 'crew').reduce((a, c) => a + c.tasks.length, 0)), (G.det = null), G.cfg.mode === 'detective')) {
    for (let a of ps) a.tasks = [];
    G.total = G.cfg.clues;
    G.det = {
      need: G.cfg.clues,
      found: 0,
      cur: null,
      nextAt: 25,
      unlocked: false,
      used: new Set(),
      wrongVote: false,
      voteReadyAt: 0,
      asm: 0,
    };
  }
  G.escN = 0;
  for (let a of ps)
    ((a.code = a.tasks.map(() => Math.floor(Math.random() * 10))),
      Object.assign(a, {
        score: 0,
        kpFail: 0,
        kpLock: 0,
        escOrder: 0,
        warns: 0,
        warnAt: -99,
        catches: 0,
        hatchCd: 0,
      }));
  G.hz = {
    next: 35 + Math.random() * 15,
  };
  fun.reset();
  intense.reset();
  G.phase = 'play';
  logEv('Game started on ' + G.map.name + (G.cfg.mode === 'survival' ? ' (Survival Mode)' : G.cfg.mode === 'detective' ? ' (Detective Mode)' : ''));
  for (let p of ps) sendStart(p, false);
  showView('game');
  renderGame();
  $('evAuto').checked = G.cfg.events;
  $('btnMeet').style.display = $('btnSkip').style.display = G.cfg.mode === 'survival' ? 'none' : '';
  G.cfg.mode === 'detective' && ($('btnSkip').style.display = 'none');
  showReveal();
}
function showReveal() {
  $('revealName').textContent = jobById(G.killer.job).emoji + ' ' + G.killer.name;
  $('revealModal').style.display = 'flex';
  let left = 15;
  $('revealTimer').textContent = 'Hides itself in ' + left + ' s';
  clearInterval(revealTimer);
  revealTimer = setInterval(() => {
    left--;
    $('revealTimer').textContent = 'Hides itself in ' + left + ' s';
    left <= 0 && hideReveal();
  }, 1e3);
}
function hideReveal() {
  clearInterval(revealTimer);
  $('revealModal').style.display = 'none';
  $('revealName').textContent = '';
}
function sendStart(p, resume) {
  let m = {
    t: 'start',
    map: G.mapId,
    mode: G.cfg.mode,
    look: G.cfg.look,
    role: p.role,
    id: p.id,
    resume: resume,
    players: plist().map((o) => ({
      id: o.id,
      name: o.name,
      job: o.job,
      hat: o.hat || '',
    })),
    int: intense.startInfo(p),
    fun: fun.startInfo(p),
    tasks: p.tasks.map((t) => ({
      sid: t.sid,
      done: t.done,
    })),
    spawn: resume
      ? {
          x: p.x,
          z: p.z,
          yaw: p.yaw,
        }
      : p.spawn,
    scare: G.cfg.scare,
    doors: doorsStr(),
    bodies: G.bodies.map((b) => ({
      id: b.id,
      x: b.x,
      z: b.z,
    })),
    det: detInfo(),
    prog: [G.done, G.total],
    clues: G.clues,
    exitOpen: G.exitOpen,
    charges: p.charges,
    alive: p.alive,
    escaped: p.escaped,
    rage: G.rage,
    paused: G.paused,
    cd: G.cfg.cd,
    phase: G.phase,
    brk: !!p.onBreak,
    tl: G.limitSec > 0 ? Math.max(0, Math.ceil(G.limitSec - G.now)) : null,
    status: plist().map((o) => [o.id, o.alive ? (o.escaped ? 2 : 0) : 1]),
    xcode: G.cfg.mode === 'survival' && p.code ? p.code.slice(0, p.tasksDone) : [],
    xn: p.code ? p.code.length : 0,
    warnLeft: Math.max(0, 3 - (p.warns || 0)),
  };
  send(p, m);
  resume && G.phase === 'meeting' && G.mt && send(p, meetMsg(G.mt.stage));
}
function onPos(p, m) {
  if (
    !(G.phase !== 'play' || G.paused) &&
    !p.escaped &&
    ((p.x = +m.x || 0), (p.y = +m.y || 1.6), (p.z = +m.z || 0), (p.yaw = +m.yaw || 0), G.exitOpen && p.alive && p.role === 'crew')
  ) {
    let e = G.map.exit;
    p.x > e.x0 && p.x < e.x1 && p.z > e.z0 && p.z < e.z1 && escapeP(p);
  }
}
function escapeP(p) {
  p.escaped = true;
  p.escOrder = ++G.escN;
  p.escAt = G.now;
  p.score += 100 + ([50, 30, 15][p.escOrder - 1] || 0);
  p.pend = null;
  logEv(p.name + ' ESCAPED! (#' + p.escOrder + ')');
  bcast({
    t: 'escaped',
    id: p.id,
  });
  checkAndEnd();
}
function onAsk(p, m) {
  if (G.phase !== 'play' || G.paused || (p.escaped && m.kind !== 'ghost')) return;
  let map = G.map;
  if (m.kind === 'ghost') {
    // caught (or escaped) students answer questions anywhere to earn ghost energy
    if (!fun.isHelper(p)) return;
  } else  if (m.kind === 'task') {
    if (!p.tasks.find((x) => x.sid === m.id && !x.done))
      return send(p, {
        t: 'deny',
        why: 'That task is already done.',
      });
    let st = map.stations[m.id];
    if (dist(p, st) > 6)
      return send(p, {
        t: 'deny',
        why: 'Move closer to the task.',
      });
    if (fun.needMini(p, p.tasks.find((x) => x.sid === m.id))) return; // play the mini-game first
  } else if (m.kind === 'lock') {
    let d = map.doors[m.id];
    if (!d || d.kind !== 'lock' || G.doorOpen[m.id]) return;
    if (p.role === 'killer')
      return send(p, {
        t: 'deny',
        why: 'You are the killer - you cannot open locks!',
      });
    if (!map.panels.some((pn) => pn.door === m.id && dist(p, pn) < 6))
      return send(p, {
        t: 'deny',
        why: 'Move closer to the lock panel.',
      });
  } else if (m.kind === 'clue') {
    let s = G.det && G.det.cur;
    if (!s || s.sid !== m.id)
      return send(p, {
        t: 'deny',
        why: 'That clue was already read.',
      });
    if (p.role === 'killer')
      return send(p, {
        t: 'deny',
        why: 'You are the killer - you cannot read clues!',
      });
    if (dist(p, s) > 6)
      return send(p, {
        t: 'deny',
        why: 'Move closer to the clue.',
      });
  } else return;
  let q = G.deck.next();
  if (!q)
    return send(p, {
      t: 'deny',
      why: 'No questions available.',
    });
  p.pend = {
    qid: ++G.qid,
    kind: m.kind,
    id: m.id,
    ans: q.ans,
    nopt: q.opts.length,
    hinted: false,
    topic: q.subject,
  };
  send(p, {
    t: 'q',
    qid: p.pend.qid,
    kind: m.kind,
    id: m.id,
    text: q.text,
    opts: q.opts,
    hint: p.charges.hint || 0,
    subject: q.subject,
  });
}
function onHint(p, m) {
  let q = p.pend;
  if (!q || q.qid !== m.qid || q.hinted || !(p.charges.hint > 0) || q.nopt < 3) return;
  let wrong = [];
  for (let i = 0; i < q.nopt; i++) i !== q.ans && wrong.push(i);
  let remove = shuffle(wrong).slice(0, Math.min(2, q.nopt - 2));
  q.hinted = true;
  p.charges.hint--;
  send(p, {
    t: 'hint',
    qid: q.qid,
    remove: remove,
    left: p.charges.hint,
  });
}
function onAns(p, m) {
  let q = p.pend;
  if (!q || q.qid !== m.qid || G.phase !== 'play') return;
  if (((p.pend = null), m.i === q.ans)) {
    p.correct++;
    fun.onCorrect(p, q); // points, coins, streak and ghost energy
    if (q.kind === 'ghost') send(p, { t: 'res', qid: q.qid, ok: true, kind: 'ghost' });
    else if (q.kind === 'task') {
      let t = p.tasks.find((x) => x.sid === q.id);
      t &&
        !t.done &&
        ((t.done = true),
        p.tasksDone++,
        p.role === 'crew' && G.done++,
        G.cfg.mode === 'survival' &&
          p.code &&
          send(p, {
            t: 'digit',
            i: p.tasksDone - 1,
            d: p.code[p.tasksDone - 1],
            n: p.code.length,
          }));
      send(p, {
        t: 'res',
        qid: q.qid,
        ok: true,
        kind: 'task',
        id: q.id,
      });
      p.role === 'crew' &&
        (logEv(p.name + ' finished a task (' + G.done + '/' + G.total + ')'), G.done >= G.total && !G.exitOpen && G.cfg.mode !== 'survival' && openExit());
    } else if (q.kind === 'clue') detRead(p, q);
    else if (q.kind === 'boss')
      ((p.score += 20),
        send(p, {
          t: 'res',
          qid: q.qid,
          ok: true,
          kind: 'boss',
        }),
        logEv(p.name + ' opened the exit door'),
        escapeP(p));
    else {
      G.doorOpen[q.id] = true;
      send(p, {
        t: 'res',
        qid: q.qid,
        ok: true,
        kind: 'lock',
        id: q.id,
      });
      bcast({
        t: 'door',
        id: q.id,
        open: true,
      });
      let s = makeClue();
      s &&
        (G.clues.push(s),
        bcast({
          t: 'clue',
          text: s,
        }));
      logEv(p.name + ' unlocked a door');
    }
  } else {
    p.wrong++;
    if (q.kind !== 'ghost') p.score = Math.max(0, p.score - 2);
    fun.onWrong(p, q);
    q.kind === 'boss' && keypadFail(p, 'Wrong answer!');
    let saved = false;
    if (p.role === 'crew' && p.alive && q.kind !== 'ghost')
      if (p.charges.second > 0) (p.charges.second--, (saved = true));
      else {
        G.rage = Math.min(10, G.rage + 1);
        let r = roomAt(G.map, p.x, p.z);
        send(G.killer, {
          t: 'rage',
          n: G.rage,
          x: p.x,
          z: p.z,
          room: r ? r.name : '',
        });
        bcast({
          t: 'flick',
        });
        logEv(p.name + ' answered wrong - killer power ' + G.rage);
      }
    send(p, {
      t: 'res',
      qid: q.qid,
      ok: false,
      saved: saved,
      left: p.charges.second,
      right: q.ans,
    });
  }
}
const detBtnRoom = () => roomAt(G.map, G.map.button.x, G.map.button.z);
function detInfo() {
  let e = G.det;
  if (!e) return null;
  let t = detBtnRoom();
  return {
    need: e.need,
    found: e.found,
    cur: e.cur,
    unlocked: e.unlocked,
    btn: {
      x: G.map.button.x,
      z: G.map.button.z,
      room: t ? t.name : 'main room',
    },
  };
}
function detSpawn() {
  let e = G.det;
  let t = G.map.stations.filter((r) => !e.used.has(r.id) && G.map.rooms[r.room].kind !== 'exit');
  t.length || (e.used.clear(), (t = G.map.stations.filter((r) => G.map.rooms[r.room].kind !== 'exit')));
  let n = t[Math.floor(Math.random() * t.length)];
  e.used.add(n.id);
  e.cur = {
    sid: n.id,
    x: n.x,
    z: n.z,
    room: G.map.rooms[n.room].name,
  };
  bcast({
    t: 'dspawn',
    n: e.found + 1,
    need: e.need,
    cur: e.cur,
  });
  logEv('Clue ' + (e.found + 1) + '/' + e.need + ' appeared in ' + e.cur.room);
}
function detRead(e, t) {
  let n = G.det;
  if (
    ((e.score += 15),
    send(e, {
      t: 'res',
      qid: t.qid,
      ok: true,
      kind: 'clue',
    }),
    !n || !n.cur || n.cur.sid !== t.id)
  )
    return;
  n.cur = null;
  n.found++;
  G.done = n.found;
  let r = null;
  for (let s = 0; s < 20 && !r; s++) {
    let o = makeClue();
    o && !G.clues.includes(o) && (r = o);
  }
  r || (r = makeClue());
  r &&
    (G.clues.push(r),
    bcast({
      t: 'clue',
      text: r,
    }));
  logEv(e.name + ' read clue ' + n.found + '/' + n.need);
  n.found >= n.need
    ? ((n.unlocked = true),
      (n.voteReadyAt = G.now),
      bcast({
        t: 'dprog',
        found: n.found,
        need: n.need,
        by: e.name,
        unlocked: true,
        room: detInfo().btn.room,
      }),
      logEv('The vote is UNLOCKED'))
    : ((n.nextAt = G.now + 60 + Math.random() * 60),
      bcast({
        t: 'dprog',
        found: n.found,
        need: n.need,
        by: e.name,
      }));
  renderGame();
}
function detTick(e) {
  let t = G.det;
  if (!t || G.cfg.mode !== 'detective' || G.phase !== 'play' || G.paused) return;
  if (!t.unlocked) {
    !t.cur && G.now >= t.nextAt && detSpawn();
    return;
  }
  if (G.now < t.voteReadyAt) return;
  let n = detBtnRoom();
  let r = plist().filter((o) => o.role === 'crew' && o.alive && !o.removed && o.online);
  let s =
    r.length >= 2 &&
    n &&
    r.every((o) => {
      let a = roomAt(G.map, o.x, o.z);
      return a && a.name === n.name;
    });
  t.asm = s ? t.asm + e : 0;
  t.asm > 4 &&
    ((t.asm = 0),
    startMeeting(
      {
        name: 'Everyone (gathered)',
      },
      'vote',
      null,
    ));
}
function makeClue() {
  let k = G.killer;
  if (!k) return null;
  let nm = k.name.replace(/[^A-Za-z]/g, '');
  let crew = plist().filter((p) => p.role === 'crew' && !p.removed);
  let kinds = [];
  nm.length > 1 && kinds.push('len', 'init', 'last', 'vowel');
  let cleared = new Set(G.clues.filter((c) => c.startsWith('The killer is NOT')).map((c) => c));
  crew.length && kinds.push('not', 'not');
  let usedKinds = G.clues.map((c) => c.split(' ').slice(0, 5).join(' '));
  let kind = kinds[Math.floor(Math.random() * kinds.length)] || 'not';
  let first = nm[0] ? nm[0].toUpperCase() : '?';
  switch (kind) {
    case 'len':
      return "The killer's name has " + k.name.replace(/\s/g, '').length + ' letters.';
    case 'init':
      return "The killer's name starts with a letter from " + (first <= 'M' ? 'A to M.' : 'N to Z.');
    case 'last':
      return "The killer's name ends with the letter '" + nm[nm.length - 1].toUpperCase() + "'.";
    case 'vowel':
      return "The killer's name starts with " + ('AEIOU'.includes(first) ? 'a vowel (A, E, I, O, U).' : 'a consonant (not A, E, I, O, U).');
    default: {
      let options = crew.filter((p) => !G.clues.some((c) => c.includes(p.name + ' (')));
      let pick = (options.length ? options : crew)[Math.floor(Math.random() * (options.length ? options.length : crew.length))];
      return 'The killer is NOT ' + pick.name + ' (' + jobById(pick.job).emoji + ' ' + jobById(pick.job).name + ').';
    }
  }
}
function openExit() {
  G.exitOpen = true;
  let gate = G.map.doors.findIndex((d) => d.kind === 'gate');
  gate >= 0 && (G.doorOpen[gate] = true);
  bcast({
    t: 'exitopen',
    gate: gate,
  });
  logEv('ALL TASKS DONE - exit gate open!');
}
function onHatch(e, t) {
  if (G.phase !== 'play' || G.paused || e.escaped || !e.alive || e.role === 'killer' || !G.map.hatches.length) return;
  let n = G.map.hatches;
  let r = n[+t.id];
  if (!r) return;
  if (dist(e, r) > 3.6)
    return send(e, {
      t: 'deny',
      why: 'Move closer to the passage.',
    });
  if (G.now < e.hatchCd)
    return send(e, {
      t: 'deny',
      why: '\u23F3 The passage is recharging (' + Math.ceil(e.hatchCd - G.now) + ' s)',
    });
  let s = n[(r.id + 1) % n.length];
  e.hatchCd = G.now + 25;
  e.x = s.ox;
  e.z = s.oz;
  e.pend = null;
  send(e, {
    t: 'tp',
    x: s.ox,
    z: s.oz,
    yaw: Math.atan2(3.4, -3.4),
    hatch: true,
  });
  logEv(e.name + ' used a secret passage');
}
function hazardTick() {
  let e = G.map && G.map.hazard;
  if (!e || !G.hz || G.phase !== 'play' || G.paused || G.now < G.hz.next) return;
  let t = (n, r) => n + Math.random() * (r - n);
  if (e === 'blackout')
    (bcast({
      t: 'hz',
      k: 'blackout',
      secs: 7,
    }),
      (G.hz.next = G.now + t(50, 75)),
      logEv('Hazard: BLACKOUT'));
  else if (e === 'mirror')
    (bcast({
      t: 'hz',
      k: 'mirror',
      secs: 8,
    }),
      (G.hz.next = G.now + t(45, 65)),
      logEv('Hazard: funhouse mirrors'));
  else if (e === 'slam' && G.final) G.hz.next = G.now + 60; // doors stay open in the final minutes
  else if (e === 'slam') {
    let n = G.map.doors.filter(
      (r) =>
        r.kind === 'lock' &&
        G.doorOpen[r.id] &&
        !plist().some(
          (s) =>
            dist(s, {
              x: r.cx,
              z: r.cz,
            }) < 5.5,
        ),
    );
    if (n.length) {
      let r = n[Math.floor(Math.random() * n.length)];
      G.doorOpen[r.id] = false;
      bcast({
        t: 'door',
        id: r.id,
        open: false,
      });
      bcast({
        t: 'hz',
        k: 'slam',
      });
      G.hz.next = G.now + t(55, 80);
      logEv('Hazard: a door slammed shut and locked');
    } else G.hz.next = G.now + 12;
  } else
    e === 'storm'
      ? (bcast({
          t: 'hz',
          k: 'storm',
        }),
        (G.hz.next = G.now + t(60, 120)),
        logEv('Hazard: lightning strike'))
      : e === 'wave'
        ? (bcast({ t: 'hz', k: 'wave', secs: 7 }), (G.hz.next = G.now + t(35, 55)), logEv('Hazard: big wave'))
        : e === 'tunnel'
          ? (bcast({ t: 'hz', k: 'tunnel', secs: 8 }), (G.hz.next = G.now + t(45, 65)), logEv('Hazard: the train enters a tunnel'))
          : (G.hz.next = 1 / 0);
}
const gateDoor = () => G.map.doors.find((e) => e.kind === 'gate');
function keypadFail(e, t) {
  if ((e.kpFail++, (e.score = Math.max(0, e.score - 3)), e.kpFail % 3 === 0)) {
    e.kpLock = G.now + 10;
    let n = roomAt(G.map, e.x, e.z);
    send(G.killer, {
      t: 'alarm',
      x: e.x,
      z: e.z,
      room: n ? n.name : '',
    });
    send(e, {
      t: 'deny',
      why: '\u{1F6A8} ALARM! The killer heard the keypad. Wait 10 seconds\u2026',
      alarm: true,
    });
    logEv(e.name + ' set off the exit alarm');
  } else
    send(e, {
      t: 'deny',
      why: '\u274C ' + t + ' (' + (3 - (e.kpFail % 3)) + ' tries before the alarm)',
    });
}
function onCode(e, t) {
  if (G.phase !== 'play' || G.paused || G.cfg.mode !== 'survival' || e.escaped || !e.alive || !e.code) return;
  let n = gateDoor();
  if (
    !n ||
    dist(e, {
      x: n.cx,
      z: n.cz,
    }) > 6
  )
    return send(e, {
      t: 'deny',
      why: 'Go to the exit door first.',
    });
  if (e.role === 'killer')
    return send(e, {
      t: 'deny',
      why: '\u{1F512} The keypad rejects you\u2026',
    });
  if (e.tasksDone < e.tasks.length)
    return send(e, {
      t: 'deny',
      why: 'Finish ALL your tasks first (' + e.tasksDone + '/' + e.tasks.length + ').',
    });
  if (G.now < e.kpLock)
    return send(e, {
      t: 'deny',
      why: '\u23F3 Keypad locked. Wait ' + Math.ceil(e.kpLock - G.now) + ' s.',
    });
  if (String(t.c || '') !== e.code.join('')) return keypadFail(e, 'Wrong code!');
  let r = G.deck.next();
  if (!r)
    return send(e, {
      t: 'deny',
      why: 'No questions available.',
    });
  e.pend = {
    qid: ++G.qid,
    kind: 'boss',
    id: -1,
    ans: r.ans,
    nopt: r.opts.length,
    hinted: false,
    topic: r.subject,
  };
  send(e, {
    t: 'q',
    qid: e.pend.qid,
    kind: 'boss',
    id: -1,
    text: r.text,
    opts: r.opts,
    hint: e.charges.hint || 0,
    subject: r.subject,
  });
}
function onWarn(e) {
  if (G.phase !== 'play' || G.paused || G.cfg.mode !== 'survival' || !e.escaped || e.warns >= 3 || G.now - e.warnAt < 15 || !G.killer || !G.killer.alive)
    return;
  e.warns++;
  e.warnAt = G.now;
  e.score += 10;
  let t = G.killer;
  let n = roomAt(G.map, t.x, t.z);
  bcast(
    {
      t: 'warned',
      name: e.name,
      room: n ? n.name : 'somewhere',
      x: t.x,
      z: t.z,
    },
    e.id,
  );
  send(e, {
    t: 'warnok',
    left: 3 - e.warns,
  });
  logEv(e.name + ' warned everyone (helper)');
}
function onKill(p, m) {
  if (G.phase !== 'play' || G.paused || p.role !== 'killer' || !p.alive) return;
  let v = G.players.get(m.target);
  if (!v || v.role === 'killer' || !v.alive || v.escaped || v.removed || v.onBreak || G.now < G.killReadyAt || dist(p, v) > 3.6) return;
  if (v.shieldUntil > G.now) {
    send(p, {
      t: 'deny',
      why: '\u{1F6E1}\uFE0F A shield blocked you!',
    });
    send(p, {
      t: 'killok',
      cd: 2.5,
    });
    send(v, {
      t: 'tst',
      msg: '\u{1F6E1}\uFE0F Your shield saved you!',
      k: 'good',
    });
    return;
  }
  v.alive = false;
  v.pend = null;
  p.catches = (p.catches || 0) + 1;
  p.score += 30;
  fun.coin(p, 3);
  let body = {
    id: v.id,
    x: v.x,
    z: v.z,
  };
  G.bodies.push(body);
  G.cfg.mode !== 'survival' &&
    bcast({
      t: 'lights',
      x: v.x,
      z: v.z,
      secs: 2.2,
    });
  let mult = Math.max(0.6, 1 - 0.04 * G.rage);
  G.killReadyAt = G.now + G.cfg.cd * mult;
  send(v, {
    t: 'dead',
    id: v.id,
    x: body.x,
    z: body.z,
    you: true,
  });
  bcast(
    {
      t: 'dead',
      id: v.id,
      x: body.x,
      z: body.z,
    },
    v.id,
  );
  G.cfg.mode === 'survival' &&
    bcast(
      {
        t: 'caughtnote',
        name: v.name,
        left: runningCount(),
      },
      v.id,
    );
  send(p, {
    t: 'killok',
    cd: G.cfg.cd * mult,
  });
  logEv(v.name + ' was caught');
  checkAndEnd();
}
const runningCount = () => plist().filter((o) => o.role === 'crew' && o.alive && !o.escaped && !o.removed).length;
function onReport(p) {
  if (G.cfg.mode === 'survival' || G.cfg.mode === 'detective' || G.phase !== 'play' || G.paused || !p.alive || p.escaped) return;
  let b = G.bodies.find((bd) => dist(p, bd) < 4.2);
  b && startMeeting(p, 'body', G.players.get(b.id));
}
function onEmerg(p) {
  if (G.cfg.mode !== 'survival' && !(G.phase !== 'play' || G.paused || !p.alive || p.escaped)) {
    if (G.cfg.mode === 'detective') {
      let t = G.det;
      if (!t || dist(p, G.map.button) > 4.5) return;
      if (!t.unlocked)
        return send(p, {
          t: 'deny',
          why: '\u{1F512} The vote is locked. Find ' + (t.need - t.found) + ' more clue(s) first!',
        });
      if (G.now < t.voteReadyAt)
        return send(p, {
          t: 'deny',
          why: '\u23F3 Wait ' + Math.ceil(t.voteReadyAt - G.now) + ' s before another vote.',
        });
      startMeeting(p, 'vote', null);
      return;
    }
    if (p.emerg >= G.cfg.emerg)
      return send(p, {
        t: 'deny',
        why: 'You have no emergency meetings left.',
      });
    dist(p, G.map.button) > 4 || (p.emerg++, startMeeting(p, 'emergency', null));
  }
}
function onBreak(p, m) {
  p.onBreak = !!m.on;
  logEv(p.name + (p.onBreak ? ' pressed "I need a break"' : ' is back from the break'));
  p.onBreak && beep();
  renderGame();
}
let actx = null;
function beep() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    [660, 880].forEach((f, i) => {
      let o = actx.createOscillator();
      let g = actx.createGain();
      o.frequency.value = f;
      g.gain.value = 0.12;
      o.connect(g);
      g.connect(actx.destination);
      o.start(actx.currentTime + i * 0.18);
      o.stop(actx.currentTime + i * 0.18 + 0.15);
    });
  } catch {}
}
function timeUp() {
  let w = 'killer';
  (G.exitOpen || G.cfg.mode === 'survival') && plist().some((p) => p.role === 'crew' && p.escaped) && (w = 'crew');
  logEv('Time is up!');
  endGame(w, 'time');
}
function onAbility(p, m) {
  if (G.phase !== 'play' || G.paused) return;
  let job = jobById(p.job);
  if (m.what === 'revive' && job.ab === 'revive' && p.role === 'crew' && p.alive && p.charges.revive > 0) {
    let best = null;
    for (let b of G.bodies) dist(p, b) < 4.8 && (!best || dist(p, b) < dist(p, best)) && (best = b);
    if (!best)
      return send(p, {
        t: 'deny',
        why: 'Stand next to a caught teammate first.',
      });
    let v = G.players.get(best.id);
    G.bodies = G.bodies.filter((b) => b !== best);
    p.charges.revive--;
    v.alive = true;
    v.x = best.x;
    v.z = best.z;
    bcast({
      t: 'revive',
      id: v.id,
      x: best.x,
      z: best.z,
    });
    send(p, {
      t: 'abused',
      charges: p.charges,
    });
    logEv(p.name + ' revived ' + v.name);
  } else if (m.what === 'lamp' && job.ab === 'lamp')
    bcast({
      t: 'lamp',
      x: p.x,
      z: p.z,
      id: p.id,
    });
  else if (['axe', 'shield', 'lullaby', 'swap'].includes(m.what) && job.ab === m.what) newAbility(p, job, m);
  else if (m.what === 'clue' && job.ab === 'clue' && p.role === 'crew' && p.charges.clue > 0) {
    p.charges.clue--;
    let r = makeClue();
    r &&
      (G.clues.push(r),
      bcast({
        t: 'clue',
        text: r,
      }));
    send(p, {
      t: 'abused',
      charges: p.charges,
    });
  }
}
function newAbility(e, t, n) {
  if (e.role !== 'crew' || !e.alive || e.escaped || e.removed) return;
  if (G.now < e.abReady)
    return send(e, {
      t: 'deny',
      why: 'Recharging\u2026 ' + Math.ceil(e.abReady - G.now) + 's',
    });
  let r = (o) => {
    e.abReady = G.now + (o || 0);
    send(e, {
      t: 'abok',
      what: t.ab,
      cd: o || 0,
      charges: e.charges,
    });
  };
  let s = plist().filter((o) => o !== e && o.role === 'crew' && o.alive && !o.escaped && !o.removed && o.online);
  if (t.ab === 'axe') {
    if (!(e.charges.axe > 0))
      return send(e, {
        t: 'deny',
        why: 'No axe swings left.',
      });
    let o = G.map.doors[n.id];
    if (
      !o ||
      o.kind !== 'lock' ||
      G.doorOpen[o.id] ||
      dist(e, {
        x: o.cx,
        z: o.cz,
      }) > 5.5
    )
      return send(e, {
        t: 'deny',
        why: 'Stand next to a locked door first.',
      });
    e.charges.axe--;
    G.doorOpen[o.id] = true;
    e.pend = null;
    bcast({
      t: 'door',
      id: o.id,
      open: true,
    });
    bcast({
      t: 'hz',
      k: 'axe',
    });
    r(0);
    logEv(e.name + ' broke a door with the axe');
  } else if (t.ab === 'shield') {
    let o = [e, ...s.filter((a) => dist(a, e) < 4.5)];
    for (let a of o) a.shieldUntil = G.now + t.dur;
    bcast({
      t: 'shield',
      ids: o.map((a) => a.id),
      dur: t.dur,
    });
    r(t.cd);
    logEv(e.name + ' raised a shield for ' + o.length);
  } else if (t.ab === 'lullaby') {
    let o = G.killer;
    r(t.cd);
    bcast({
      t: 'note',
      id: e.id,
    });
    o && o.alive && dist(e, o) < 14
      ? (send(o, {
          t: 'slow',
          dur: t.dur,
        }),
        send(e, {
          t: 'tst',
          msg: '\u{1F3B5} The killer slows down\u2026',
          k: 'good',
        }),
        logEv(e.name + ' slowed the killer'))
      : send(e, {
          t: 'tst',
          msg: '\u{1F3B5} The killer was too far away to hear it.',
          k: 'bad',
        });
  } else if (t.ab === 'swap') {
    let o = null;
    for (let l of s) {
      let d = dist(l, e);
      !l.hide && d < 14 && (!o || d < dist(o, e)) && (o = l);
    }
    if (!o)
      return send(e, {
        t: 'deny',
        why: 'No teammate close enough to swap with.',
      });
    let a = {
      x: e.x,
      z: e.z,
    };
    let c = {
      x: o.x,
      z: o.z,
    };
    e.x = c.x;
    e.z = c.z;
    o.x = a.x;
    o.z = a.z;
    e.pend = null;
    o.pend = null;
    send(e, {
      t: 'tp',
      x: c.x,
      z: c.z,
      yaw: e.yaw,
      swap: true,
    });
    send(o, {
      t: 'tp',
      x: a.x,
      z: a.z,
      yaw: o.yaw,
      swap: true,
    });
    r(t.cd);
    logEv(e.name + ' swapped places with ' + o.name);
  }
}
function startMeeting(by, why, victim) {
  fun.endEvent();
  intense.clearAll();
  G.phase = 'meeting';
  G.mt = {
    stage: 'discuss',
    end: G.now + G.cfg.discuss,
    votes: new Map(),
    ready: new Set(),
    by: by.name,
    why: why,
    victim: victim ? victim.name : '',
  };
  for (let p of plist()) p.pend = null;
  logEv('MEETING called by ' + by.name + (why === 'body' ? ' (found ' + victim.name + ')' : why === 'vote' ? ' (final vote)' : ' (emergency)'));
  bcast(meetMsg('discuss'));
  renderGame();
}
function eligibleVoters() {
  return plist().filter((p) => p.alive && !p.escaped && !p.removed && p.online);
}
function meetMsg(stage, extra) {
  let m = G.mt;
  return Object.assign(
    {
      t: 'meet',
      stage: stage,
      by: m.by,
      why: m.why,
      victim: m.victim,
      secs: Math.max(1, Math.round(m.end - G.now)),
      cand: eligibleVoters().map((p) => p.id),
      voted: [...m.votes.keys()],
      ready: [...m.ready],
    },
    extra || {},
  );
}
function onVote(p, m) {
  if (G.paused || G.phase !== 'meeting' || !G.mt || G.mt.stage !== 'vote' || !eligibleVoters().includes(p) || G.mt.votes.has(p.id)) return;
  let tgt = m.target === 0 ? 0 : G.players.get(m.target) && G.players.get(m.target).alive ? m.target : 0;
  G.mt.votes.set(p.id, tgt);
  bcast({
    t: 'voted',
    voted: [...G.mt.votes.keys()],
  });
  eligibleVoters()
    .filter((o) => !o.onBreak)
    .every((o) => G.mt.votes.has(o.id)) && resolveVote();
}
function onReady(p) {
  let m = G.mt;
  G.paused ||
    G.phase !== 'meeting' ||
    !m ||
    m.stage !== 'discuss' ||
    !eligibleVoters().includes(p) ||
    (m.ready.add(p.id),
    bcast({
      t: 'ready',
      ready: [...m.ready],
    }),
    eligibleVoters()
      .filter((o) => !o.onBreak)
      .every((o) => m.ready.has(o.id)) && toVote());
}
function toVote() {
  let m = G.mt;
  m.stage = 'vote';
  m.end = G.now + G.cfg.vote;
  bcast(meetMsg('vote'));
}
function tickMeeting() {
  let m = G.mt;
  if (!(!m || G.paused))
    if (m.stage === 'discuss' && G.now >= m.end) toVote();
    else if (m.stage === 'vote') {
      let voters = eligibleVoters();
      (G.now >= m.end || voters.filter((p) => !p.onBreak).every((p) => m.votes.has(p.id))) && resolveVote();
    } else m.stage === 'result' && G.now >= m.end && endMeeting();
}
function resolveVote() {
  let m = G.mt;
  let tally = new Map();
  let skip = 0;
  for (let t of m.votes.values()) t === 0 ? skip++ : tally.set(t, (tally.get(t) || 0) + 1);
  let top = 0;
  let topId = 0;
  let tie = false;
  for (let [id, n] of tally) n > top ? ((top = n), (topId = id), (tie = false)) : n === top && (tie = true);
  let ejected = null;
  if (topId && !tie && top > skip) {
    let v = G.players.get(topId);
    v.alive = false;
    v.pend = null;
    ejected = {
      id: v.id,
      name: v.name,
      job: v.job,
      killer: v.role === 'killer',
    };
    logEv(v.name + ' was voted out' + (ejected.killer ? ' - they WERE the killer!' : ' (not the killer)'));
    G.bodies = G.bodies.filter((b) => b.id !== v.id);
  } else logEv('Vote: nobody was voted out');
  G.cfg.mode === 'detective' && G.det && (ejected && !ejected.killer && (G.det.wrongVote = true), (G.det.voteReadyAt = G.now + 60));
  m.stage = 'result';
  m.end = G.now + 4;
  G.pendingWin = checkWin();
  bcast(
    meetMsg('result', {
      ejected: ejected,
      tally: [...tally],
      skip: skip,
    }),
  );
}
function endMeeting() {
  if (G.pendingWin) {
    endGame(G.pendingWin, G.det && G.det.wrongVote ? 'wrongvote' : 'vote');
    return;
  }
  G.phase = 'play';
  G.mt = null;
  G.bodies = [];
  G.killReadyAt = G.now + G.cfg.cd;
  let sp = shuffle(G.map.spawn);
  plist().forEach((p, i) => {
    let s = sp[i % sp.length];
    p.x = s.x;
    p.z = s.z;
    p.yaw = s.yaw;
    send(p, {
      t: 'tp',
      x: s.x,
      z: s.z,
      yaw: s.yaw,
    });
  });
  bcast({
    t: 'meetend',
    status: plist().map((o) => [o.id, o.alive ? (o.escaped ? 2 : 0) : 1]),
  });
  renderGame();
}
function checkWin() {
  let k = G.killer;
  if (!k || !k.alive) return 'crew';
  let crew = plist().filter((p) => p.role === 'crew' && !p.removed);
  let alive = crew.filter((p) => p.alive && !p.escaped);
  let esc2 = crew.filter((p) => p.escaped);
  return G.cfg.mode === 'detective'
    ? (G.det && G.det.wrongVote) || alive.length <= 1
      ? 'killer'
      : null
    : G.cfg.mode === 'survival' || G.exitOpen
      ? alive.length === 0
        ? esc2.length > 0
          ? 'crew'
          : 'killer'
        : null
      : alive.length <= 1
        ? 'killer'
        : null;
}
function checkAndEnd() {
  let w = checkWin();
  w && G.phase === 'play' && endGame(w);
  renderGame();
}
function endGame(winner, reason) {
  hideReveal();
  intense.clearAll();
  fun.endEvent();
  // coins for everybody who played, more for the winning side
  for (let p of plist()) if (!p.removed) fun.coin(p, (p.role === 'killer') === (winner === 'killer') ? 5 : 2);
  G.phase = 'ended';
  G.mt = null;
  let stats = plist().map((p) => ({
    name: p.name,
    job: p.job,
    role: p.role,
    done: p.tasksDone,
    total: p.tasks.length,
    correct: p.correct,
    wrong: p.wrong,
    status: p.escaped ? 'escaped' : p.alive ? 'alive' : 'caught',
    score: p.score || 0,
    order: p.escOrder || 0,
    catches: p.catches || 0,
  }));
  if (
    ((G.result = {
      winner: winner,
      reason: reason || '',
      killer: {
        id: G.killer.id,
        name: G.killer.name,
        job: G.killer.job,
      },
      stats: stats,
      mode: G.cfg.mode,
    }),
    G.cfg.mode === 'survival')
  ) {
    let r = stats.find((o) => o.order === 1);
    let s = stats.slice().sort((o, a) => a.score - o.score || (o.order || 99) - (a.order || 99))[0];
    G.result.champ = r ? r.name : '';
    G.result.top = s && s.score > 0 ? s.name : '';
  }
  bcast({
    t: 'end',
    winner: winner,
    reason: reason || '',
    killer: G.result.killer,
    stats: stats,
    mode: G.cfg.mode,
    champ: G.result.champ || '',
    top: G.result.top || '',
  });
  logEv('GAME OVER - ' + winner.toUpperCase() + ' win');
  showView('end');
  renderEnd();
}
function toLobby() {
  killerPick = null;
  hideReveal();
  G.phase = 'lobby';
  G.mt = null;
  G.paused = G.off;
  for (let p of plist())
    p.online ? ((p.role = 'crew'), (p.alive = true), (p.escaped = false), (p.tasks = []), (p.pend = null), (p.onBreak = false)) : G.players.delete(p.id);
  bcast({
    t: 'tolobby',
  });
  broadcastLobby();
  showView('lobby');
}
let uiN = 0;
setInterval(() => {
  let t = performance.now();
  let dt = (t - G.last) / 1e3;
  if (((G.last = t), (dt = Math.min(dt, 0.3)), G.phase !== 'play' && G.phase !== 'meeting')) return;
  if ((G.paused || (G.now += dt), G.phase === 'play' && !G.paused && G.limitSec > 0 && G.now >= G.limitSec)) {
    timeUp();
    return;
  }
  if ((G.phase === 'meeting' && tickMeeting(), hazardTick(), detTick(dt), fun.tick(dt), intense.tick(dt), G.phase === 'play' && !G.paused && G.killer && G.killer.alive))
    for (let p of plist()) {
      if (p.role !== 'crew' || !p.alive || jobById(p.job).ab !== 'danger') continue;
      let near = dist(p, G.killer) < 8;
      near !== p.danger &&
        ((p.danger = near),
        send(p, {
          t: 'danger',
          on: near,
        }));
    }
  let base = {
    t: 's',
    p: plist().map((p) => [p.id, +p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2), +p.yaw.toFixed(2), p.escaped ? 2 : !p.alive ? 1 : p.hide ? 3 : 0]),
    pr: G.done,
    d: doorsStr(),
    al: runningCount(),
    es: plist().filter((o) => o.escaped).length,
  };
  fun.snap(base);
  G.limitSec > 0 && (base.tl = Math.max(0, Math.ceil(G.limitSec - G.now)));
  for (let p of plist())
    p.role === 'killer'
      ? send(
          p,
          Object.assign(
            {
              kc: Math.max(0, +(G.killReadyAt - G.now).toFixed(1)),
              rg: G.rage,
            },
            base,
          ),
        )
      : send(p, base);
  ++uiN % 8 === 0 && renderGame();
}, 100);
function setOff(e) {
  if (e === G.off) return;
  e
    ? ((G.wasPaused = G.paused),
      (G.off = true),
      (G.paused = true),
      bcast({
        t: 'off',
        on: true,
      }))
    : ((G.off = false),
      (G.paused = G.wasPaused),
      bcast({
        t: 'off',
        on: false,
      }),
      bcast({
        t: 'paused',
        on: G.paused,
      }));
  let t = $('btnOff');
  t.textContent = G.off ? '\u26D4 Game is OFF \u2014 click to switch ON' : '\u{1F7E2} Game is ON \u2014 click to switch OFF';
  t.className = 'btn ' + (G.off ? 'offbtn' : 'onbtn');
  $('offBanner').style.display = G.off ? 'block' : 'none';
  for (let n of ['btnPause', 'btnEnd', 'btnMeet', 'btnSkip', 'btnAddTime', 'btnAgain']) {
    let r = $(n);
    r && (r.disabled = G.off);
  }
  $('btnStart') && (G.off ? ($('btnStart').disabled = true) : renderLobby());
  logEv(G.off ? 'Teacher switched the game OFF' : 'Teacher switched the game ON');
}
function pause(on2) {
  G.paused = on2;
  bcast({
    t: 'paused',
    on: on2,
  });
  $('btnPause').textContent = on2 ? '\u25B6 Resume game' : '\u23F8 Pause game';
  $('pauseBanner').style.display = on2 ? 'block' : 'none';
}
function showView(v) {
  for (let id of ['lobby', 'game', 'end']) $('view-' + id).style.display = id === v ? 'block' : 'none';
}
function renderLobby() {
  if (G.phase !== 'lobby') return;
  let ps = plist();
  $('plist').innerHTML = ps.length
    ? ps
        .map(
          (p) =>
            '<div class="pl"><span class="em">' + jobById(p.job).emoji + '</span> <b>' + esc(p.name) + '</b> <small>' + jobById(p.job).name + '</small></div>',
        )
        .join('')
    : '<p class="muted">Waiting for students to join\u2026<br>Give them the link or room code above.</p>';
  $('pcount').textContent = ps.length;
  killerPick && killerPick !== 'random' && !G.players.has(killerPick) && (killerPick = null);
  $('killerState').textContent = killerPick ? '\u{1F512} Killer chosen (hidden)' : 'Not chosen yet';
  $('btnStart').disabled = ps.length < 3 || !killerPick || G.off;
  $('startHint').textContent = ps.length < 3 ? 'Need at least 3 students.' : killerPick ? 'Ready!' : 'Choose who will be the killer.';
}
function renderSubjects() {
  let subs = [...new Set(G.allQ.map((q) => q.subject))];
  $('subjectSel').innerHTML = '<option value="*">All subjects (mixed)</option>' + subs.map((s) => '<option>' + esc(s) + '</option>').join('');
  $('subjectSel').value = G.subject = '*';
  renderTopics();
}
function renderTopics() {
  G.subject = $('subjectSel').value;
  let box = $('topicBox');
  if (G.subject === '*') {
    box.innerHTML = '<span class="muted">All topics are used.</span>';
    G.topics = null;
    updatePoolInfo();
    return;
  }
  let topics = [...new Set(G.allQ.filter((q) => q.subject === G.subject).map((q) => q.topic))];
  G.topics = new Set(topics);
  box.innerHTML = topics.map((t) => '<label class="chk"><input type="checkbox" checked data-t="' + esc(t) + '"> ' + esc(t) + '</label>').join('');
  box.querySelectorAll('input').forEach((i) =>
    i.addEventListener('change', () => {
      i.checked ? G.topics.add(i.dataset.t) : G.topics.delete(i.dataset.t);
      updatePoolInfo();
    }),
  );
  updatePoolInfo();
}
function updatePoolInfo() {
  $('poolInfo').textContent = questionPool().length + ' questions will be used';
}
function renderGame() {
  if (G.phase === 'lobby' || !G.map) return;
  let ps = plist();
  $('gProg').style.width = (G.total ? (100 * G.done) / G.total : 0) + '%';
  $('gProgTxt').textContent =
    G.cfg.mode === 'detective'
      ? G.done +
        ' / ' +
        G.total +
        ' clues' +
        (G.det && G.det.unlocked ? ' \u2014 VOTE UNLOCKED' : G.det && G.det.cur ? ' \u2014 clue waiting in ' + G.det.cur.room : '')
      : G.done + ' / ' + G.total + ' tasks' + (G.exitOpen ? ' \u2014 EXIT OPEN' : '');
  let tl = G.limitSec > 0 ? Math.max(0, Math.ceil(G.limitSec - G.now)) : -1;
  let brk = ps.filter((p) => p.onBreak && !p.removed).map((p) => p.name);
  $('breakBanner').style.display = brk.length ? 'block' : 'none';
  $('breakBanner').innerHTML =
    '\u2615 <b>' +
    brk.map(esc).join(', ') +
    '</b> ' +
    (brk.length > 1 ? 'are' : 'is') +
    ' taking a break (they cannot be caught). You can pause the game if you need to.';
  $('gInfo').textContent =
    (tl >= 0 ? '\u23F1 ' + Math.floor(tl / 60) + ':' + String(tl % 60).padStart(2, '0') + ' left \xB7 ' : '') +
    (G.cfg.mode === 'survival' ? 'SURVIVAL \xB7 ' : G.cfg.mode === 'detective' ? 'DETECTIVE \xB7 ' : '') +
    G.map.name +
    ' \xB7 ' +
    (G.phase === 'meeting' ? 'MEETING (' + (G.mt ? G.mt.stage : '') + ')' : G.phase === 'play' ? 'Playing' : G.phase) +
    ' \xB7 Killer power ' +
    G.rage +
    '/10';
  let rows = ps.map((p) => {
    let st =
      (p.onBreak ? '<span class="tag y">\u2615 break</span> ' : '') +
      (p.escaped ? '<span class="tag g">escaped</span>' : p.alive ? '<span class="tag">alive</span>' : '<span class="tag r">caught</span>');
    let role = secret ? (p.role === 'killer' ? '<span class="tag r">KILLER</span>' : 'crew') : '\u2022\u2022\u2022';
    return (
      '<tr><td>' +
      jobById(p.job).emoji +
      ' <b>' +
      esc(p.name) +
      '</b>' +
      (p.online ? '' : ' <small class="bad">(offline)</small>') +
      '</td><td>' +
      role +
      '</td><td>' +
      st +
      '</td><td>' +
      p.tasksDone +
      '/' +
      p.tasks.length +
      (G.cfg.mode === 'survival' ? ' \xB7 \u2B50' + (p.score || 0) : '') +
      '</td><td>' +
      p.correct +
      ' \u2713 ' +
      p.wrong +
      ' \u2717</td><td>' +
      (p.fps
        ? '<span class="tag ' +
          (p.fps >= 25 ? 'g' : p.fps >= 15 ? 'y' : 'r') +
          '">' +
          p.fps +
          ' fps</span> <small class="muted">' +
          esc(p.gq || '') +
          '</small>'
        : '<small class="muted">\u2026</small>') +
      '</td><td>' +
      (p.removed ? '' : '<button class="mini" data-rm="' + p.id + '">remove</button>') +
      '</td></tr>'
    );
  });
  $('gTable').innerHTML = '<tr><th>Student</th><th>Role</th><th>Status</th><th>Tasks</th><th>Answers</th><th>Speed</th><th></th></tr>' + rows.join('');
  document.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => removePlayer(+b.dataset.rm)));
  $('gLog').innerHTML = G.log.map((l) => '<div>' + esc(l) + '</div>').join('');
  renderEvents();
  drawMini();
}
// the "Surprise events" buttons on the teacher page
function renderEvents() {
  let e = G.ev;
  if (!e) return;
  document.querySelectorAll('[data-ev]').forEach((b) => (b.disabled = !!e.cur || G.phase !== 'play' || G.paused));
  $('evInfo').textContent = e.cur
    ? 'Now: ' + EVENTS[e.cur] + ' (' + Math.max(0, Math.ceil(e.until - G.now)) + ' s left)'
    : G.cfg.events
      ? 'Next automatic event in about ' + Math.max(0, Math.ceil(e.next - G.now)) + ' s'
      : 'Automatic events are off. Use the buttons.';
}
function removePlayer(id) {
  let p = G.players.get(id);
  if (!(!p || !confirm('Remove ' + p.name + ' from this round?'))) {
    if (
      ((p.removed = true),
      (p.alive = false),
      p.role === 'crew' && (G.total -= p.tasks.filter((t) => !t.done).length),
      (G.bodies = G.bodies.filter((b) => b.id !== id)),
      bcast({
        t: 'gone',
        id: id,
      }),
      G.done >= G.total && G.total > 0 && !G.exitOpen && G.cfg.mode !== 'survival' && openExit(),
      p.role === 'killer')
    ) {
      endGame('crew');
      return;
    }
    checkAndEnd();
  }
}
function drawMini() {
  let cv = $('mini');
  let c = cv.getContext('2d');
  if ((c.clearRect(0, 0, cv.width, cv.height), (c.fillStyle = '#10131a'), c.fillRect(0, 0, cv.width, cv.height), !secret)) {
    c.fillStyle = '#7b8494';
    c.font = '14px sans-serif';
    c.textAlign = 'center';
    c.fillText('Secret view is OFF', cv.width / 2, cv.height / 2);
    return;
  }
  let k = cv.width / 48;
  for (let r of G.map.rooms)
    ((c.strokeStyle = '#3a4357'),
      c.strokeRect(r.x0 * k, r.z0 * k, 16 * k, 16 * k),
      (c.fillStyle = '#5c6679'),
      (c.font = '9px sans-serif'),
      (c.textAlign = 'center'),
      c.fillText(r.name, r.cx * k, r.cz * k));
  for (let b of G.bodies) ((c.fillStyle = '#ff3b3b'), c.fillRect(b.x * k - 3, b.z * k - 3, 6, 6));
  for (let p of plist())
    p.removed ||
      ((c.fillStyle = p.role === 'killer' ? '#ff3b3b' : p.alive ? '#5ee27e' : '#6a7080'),
      c.beginPath(),
      c.arc(p.x * k, p.z * k, 4, 0, 7),
      c.fill(),
      (c.fillStyle = '#fff'),
      (c.font = '9px sans-serif'),
      c.fillText(p.name, p.x * k, p.z * k - 6));
}
function renderEnd() {
  let r = G.result;
  r &&
    (($('endBanner').innerHTML =
      (r.winner === 'crew' ? '\u{1F389} THE CREW WINS' : '\u{1F52A} THE KILLER WINS') +
      '<small>' +
      (r.reason === 'time' ? '\u23F0 Time ran out. ' : '') +
      'The killer was ' +
      jobById(r.killer.job).emoji +
      ' ' +
      esc(r.killer.name) +
      '</small>'),
    ($('endBanner').className = 'endb ' + r.winner),
    r.mode === 'survival' &&
      ($('endBanner').innerHTML +=
        '<small>\u{1F3C3} Escape Champion: <b>' +
        esc(r.champ || '\u2014') +
        '</b> &nbsp;\xB7&nbsp; \u2B50 Top Scorer: <b>' +
        esc(r.top || '\u2014') +
        '</b></small>'),
    ($('endTable').innerHTML =
      '<tr><th>Student</th><th>Job</th><th>Role</th><th>Result</th><th>Tasks</th><th>Correct</th><th>Wrong</th>' +
      (r.mode === 'survival' ? '<th>\u2B50 Points</th><th>Escape #</th>' : '') +
      '</tr>' +
      (r.mode === 'survival' ? r.stats.slice().sort((t, n) => n.score - t.score) : r.stats)
        .map(
          (s) =>
            '<tr><td><b>' +
            esc(s.name) +
            '</b></td><td>' +
            jobById(s.job).emoji +
            ' ' +
            jobById(s.job).name +
            '</td><td>' +
            (s.role === 'killer' ? '<span class="tag r">KILLER</span>' : 'crew') +
            '</td><td>' +
            s.status +
            '</td><td>' +
            s.done +
            '/' +
            s.total +
            '</td><td>' +
            s.correct +
            '</td><td>' +
            s.wrong +
            '</td>' +
            (r.mode === 'survival' ? '<td>' + s.score + '</td><td>' + (s.order || '\u2014') + '</td>' : '') +
            '</tr>',
        )
        .join('')));
}
function downloadCSV() {
  let r = G.result;
  if (!r) return;
  let sub = G.subject === '*' ? 'Mixed' : G.subject;
  let lines = [
    [
      'Date',
      'Map',
      'Subject',
      'Student',
      'Job',
      'Role',
      'Result',
      'Tasks done',
      'Tasks total',
      'Correct answers',
      'Wrong answers',
      'Points',
      'Escape order',
      'Winner',
    ].join(','),
  ];
  let d = new Date().toISOString().slice(0, 10);
  for (let s of r.stats)
    lines.push(
      [d, G.map.name, sub, s.name, s.job, s.role, s.status, s.done, s.total, s.correct, s.wrong, s.score || 0, s.order || '', r.winner]
        .map((v) => '"' + String(v).replace(/"/g, '""') + '"')
        .join(','),
    );
  let a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob(
      [
        lines.join(`
`),
      ],
      {
        type: 'text/csv',
      },
    ),
  );
  a.download = 'shadow-escape-' + d + '.csv';
  a.click();
}
function boot() {
  $('mapPick').innerHTML = MAP_LIST.map(
    (m) =>
      '<label class="mapcard"><input type="radio" name="map" value="' +
      m.id +
      '"' +
      (m.id === 'school' ? ' checked' : '') +
      '><span>' +
      m.emoji +
      '<br><b>' +
      m.name +
      '</b></span></label>',
  ).join('');
  document.querySelectorAll('input[name=map]').forEach((r) =>
    r.addEventListener('change', () => {
      G.mapId = r.value;
    }),
  );
  $('subjectSel').addEventListener('change', renderTopics);
  $('cfgMode').addEventListener('change', () => {
    $('cluesRow').style.display = $('cfgMode').value === 'detective' ? '' : 'none';
    let sv = $('cfgMode').value === 'survival';
    sv && $('cfgTasks').value === '3' && ($('cfgTasks').value = '6');
    !sv && $('cfgTasks').value === '6' && ($('cfgTasks').value = '3');
    !sv && $('cfgLimit').value === '20' && ($('cfgLimit').value = '15');
  });
  $('btnPickKiller').addEventListener('click', () => {
    $('killerList').innerHTML = plist()
      .map((p) => '<button data-k="' + p.id + '">' + jobById(p.job).emoji + ' ' + esc(p.name) + '</button>')
      .join('');
    $('killerList')
      .querySelectorAll('button')
      .forEach((b) =>
        b.addEventListener('click', () => {
          killerPick = +b.dataset.k;
          $('killerModal').style.display = 'none';
          renderLobby();
        }),
      );
    $('killerModal').style.display = 'flex';
  });
  $('killerCancel').addEventListener('click', () => {
    $('killerModal').style.display = 'none';
  });
  $('btnRandomKiller').addEventListener('click', () => {
    killerPick = 'random';
    renderLobby();
  });
  $('revealHide').addEventListener('click', hideReveal);
  $('btnStart').addEventListener('click', startGame);
  $('btnCopy').addEventListener('click', () => {
    $('link').select();
    document.execCommand('copy');
    $('btnCopy').textContent = 'Copied!';
    setTimeout(() => ($('btnCopy').textContent = 'Copy link'), 1500);
  });
  $('btnOff').addEventListener('click', () => setOff(!G.off));
  $('btnPause').addEventListener('click', () => {
    G.off || pause(!G.paused);
  });
  $('btnEnd').addEventListener('click', () => {
    confirm('End this round now?') && (pause(false), endGame(G.killer && G.killer.alive ? 'killer' : 'crew'));
  });
  $('btnMeet').addEventListener('click', () => {
    G.phase === 'play' &&
      startMeeting(
        {
          name: 'Teacher',
        },
        'emergency',
        null,
      );
  });
  $('evBtns').innerHTML = Object.entries(EVENTS)
    .map(([k, name]) => '<button class="btn alt" data-ev="' + k + '">' + name + '</button>')
    .join(' ');
  document.querySelectorAll('[data-ev]').forEach((b) => b.addEventListener('click', () => (fun.startEvent(b.dataset.ev, true), renderEvents())));
  $('evAuto').addEventListener('change', () => {
    G.cfg.events = $('evAuto').checked;
    renderEvents();
  });
  $('btnAddTime').addEventListener('click', () => {
    G.limitSec > 0 && (G.phase === 'play' || G.phase === 'meeting') && ((G.limitSec += 120), logEv('Teacher added 2 minutes'), renderGame());
  });
  $('btnSkip').addEventListener('click', () => {
    G.phase === 'meeting' && G.mt && G.mt.stage === 'discuss' && (G.mt.end = G.now);
  });
  $('liveScare').addEventListener('change', () => {
    G.cfg.scare = +$('liveScare').value;
    bcast({
      t: 'cfg',
      scare: G.cfg.scare,
      look: G.cfg.look,
    });
  });
  $('liveLook').addEventListener('change', () => {
    G.cfg.look = $('liveLook').value;
    bcast({
      t: 'cfg',
      scare: G.cfg.scare,
      look: G.cfg.look,
    });
  });
  $('secretChk').addEventListener('change', () => {
    secret = $('secretChk').checked;
    renderGame();
    clearTimeout(secretTimer);
    secret &&
      (secretTimer = setTimeout(() => {
        $('secretChk').checked = false;
        secret = false;
        renderGame();
      }, 15e3));
  });
  $('btnCSV').addEventListener('click', downloadCSV);
  $('btnAgain').addEventListener('click', toLobby);
  let saved = localStorage.getItem('se_sheet') || '';
  $('sheetUrl').value = saved;
  $('btnLoad').addEventListener('click', async () => {
    let url = $('sheetUrl').value.trim();
    if (!url) {
      G.allQ = sampleQuestions();
      $('sheetStatus').textContent = 'Using the built-in sample questions.';
      renderSubjects();
      return;
    }
    $('sheetStatus').textContent = 'Loading\u2026';
    $('sheetStatus').className = 'muted';
    try {
      let qs2 = await loadSheet(url);
      if (!qs2.length) throw new Error('no questions found - check the column names');
      G.allQ = qs2;
      localStorage.setItem('se_sheet', url);
      $('sheetStatus').textContent = 'Loaded ' + qs2.length + ' questions from your sheet.';
      $('sheetStatus').className = 'ok';
      renderSubjects();
    } catch (e) {
      $('sheetStatus').textContent = 'Could not load: ' + e.message;
      $('sheetStatus').className = 'bad';
    }
  });
  window.addEventListener('beforeunload', (e) => {
    G.phase !== 'lobby' && G.phase !== 'ended' && (e.preventDefault(), (e.returnValue = ''));
  });
  renderSubjects();
  renderLobby();
  showView('lobby');
  openRoom();
  saved && $('btnLoad').click();
  qp.get('debug') &&
    (window.__host = {
      G: G,
      startGame: startGame,
      plist: plist,
      buildMap: buildMap,
      bcast: bcast,
      fun: fun,
      intense: intense,
    });
}
boot();

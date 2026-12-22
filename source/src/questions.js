const SAMPLE = [
  ['Math', 'Addition', 'What is 7 + 8?', ['13', '14', '15', '16'], 2],
  ['Math', 'Addition', 'What is 25 + 17?', ['32', '42', '52', '41'], 1],
  ['Math', 'Subtraction', 'What is 20 - 9?', ['11', '12', '10', '9'], 0],
  ['Math', 'Subtraction', 'What is 50 - 18?', ['42', '28', '32', '38'], 2],
  ['Math', 'Multiplication', 'What is 6 x 4?', ['20', '24', '28', '26'], 1],
  ['Math', 'Multiplication', 'What is 9 x 3?', ['27', '24', '29', '21'], 0],
  ['Math', 'Shapes', 'How many sides does a triangle have?', ['2', '3', '4', '5'], 1],
  ['Math', 'Shapes', 'How many sides does a hexagon have?', ['5', '8', '6', '7'], 2],
  ['English', 'Opposites', 'What is the opposite of "hot"?', ['warm', 'cold', 'big', 'fast'], 1],
  ['English', 'Opposites', 'What is the opposite of "happy"?', ['sad', 'glad', 'loud', 'tall'], 0],
  ['English', 'Grammar', 'Choose the correct word: She ___ to school every day.', ['go', 'going', 'goes', 'gone'], 2],
  ['English', 'Grammar', 'Choose the correct word: They ___ playing football.', ['is', 'are', 'am', 'be'], 1],
  ['English', 'Vocabulary', 'Which one is a fruit?', ['carrot', 'apple', 'chair', 'spoon'], 1],
  ['English', 'Vocabulary', 'A place where you borrow books is a ___.', ['kitchen', 'garden', 'library', 'garage'], 2],
  ['Bahasa Malaysia', 'Kata Nama', 'Yang manakah haiwan?', ['kucing', 'meja', 'buku', 'kasut'], 0],
  ['Bahasa Malaysia', 'Kata Nama', 'Apakah maksud "rumah"?', ['house', 'car', 'tree', 'book'], 0],
  ['Bahasa Malaysia', 'Lawan Kata', 'Lawan kata bagi "besar" ialah ___.', ['kecil', 'tinggi', 'panjang', 'luas'], 0],
  ['Bahasa Malaysia', 'Lawan Kata', 'Lawan kata bagi "siang" ialah ___.', ['pagi', 'malam', 'petang', 'subuh'], 1],
  ['Bahasa Malaysia', 'Ejaan', 'Yang manakah ejaan yang betul?', ['sekolah', 'sekola', 'skolah', 'sekolha'], 0],
  ['Bahasa Malaysia', 'Ejaan', 'Yang manakah ejaan yang betul?', ['pensel', 'pensil', 'pencel', 'pensal'], 1],
  ['Science', 'Living things', 'What do plants need to grow?', ['sunlight and water', 'candy', 'plastic', 'sand only'], 0],
  ['Science', 'Living things', 'Which animal is a mammal?', ['shark', 'frog', 'cat', 'snake'], 2],
  ['Science', 'Body', 'Which body part do we use to see?', ['ears', 'eyes', 'nose', 'hands'], 1],
  ['Science', 'Weather', 'What do we call water falling from clouds?', ['sunshine', 'rain', 'wind', 'dust'], 1],
  ['Science', 'Matter', 'Ice is water in its ___ form.', ['gas', 'liquid', 'solid', 'sound'], 2],
  ['Sejarah', 'Malaysia', 'Siapakah Perdana Menteri Malaysia yang pertama?', ['Tunku Abdul Rahman', 'Tun Razak', 'Tun Hussein Onn', 'Mahathir'], 0],
  ['Sejarah', 'Malaysia', 'Hari Kebangsaan Malaysia disambut pada ___.', ['16 September', '31 Ogos', '1 Mei', '25 Disember'], 1],
  ['Sejarah', 'Melaka', 'Siapakah pengasas Kesultanan Melayu Melaka?', ['Parameswara', 'Hang Tuah', 'Raja Ali', 'Tun Perak'], 0],
  ['Sejarah', 'Melaka', 'Melaka jatuh ke tangan Portugis pada tahun ___.', ['1411', '1511', '1611', '1957'], 1],
  ['Geography', 'Malaysia', 'What is the capital city of Malaysia?', ['Johor Bahru', 'Penang', 'Kuala Lumpur', 'Ipoh'], 2],
  ['Geography', 'World', 'Which is the largest ocean?', ['Atlantic', 'Pacific', 'Indian', 'Arctic'], 1],
];
function sampleQuestions() {
  return SAMPLE.map(([subject, topic, q, opts, ans]) => ({
    subject: subject,
    topic: topic,
    q: q,
    opts: opts,
    ans: ans,
  }));
}
function parseCSV(text) {
  let rows = [];
  let row = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    let ch = text[i];
    q
      ? ch === '"'
        ? text[i + 1] === '"'
          ? ((cur += '"'), i++)
          : (q = false)
        : (cur += ch)
      : ch === '"'
        ? (q = true)
        : ch === ','
          ? (row.push(cur), (cur = ''))
          : ch ===
                `
` || ch === '\r'
            ? (ch === '\r' &&
                text[i + 1] ===
                  `
` &&
                i++,
              row.push(cur),
              rows.push(row),
              (row = []),
              (cur = ''))
            : (cur += ch);
  }
  return ((cur !== '' || row.length) && (row.push(cur), rows.push(row)), rows.filter((r) => r.some((c) => c.trim() !== '')));
}
function rowsToQuestions(rows) {
  if (rows.length < 2) return [];
  let head = rows[0].map((h) => h.trim().toLowerCase());
  let optRe = /^(?:opt(?:ion)?|choice|pilihan|jawapan)?[\s_\-.]*\(?([a-d1-4])\)?$/;
  let idx = {
    subject: -1,
    topic: -1,
    q: -1,
    ans: -1,
    opts: [-1, -1, -1, -1],
  };
  head.forEach((h, i) => {
    let m = h.match(optRe);
    if (m && !/^(jawapan|answer)$/.test(h)) {
      let k = 'abcd'.includes(m[1]) ? 'abcd'.indexOf(m[1]) : +m[1] - 1;
      idx.opts[k] < 0 && (idx.opts[k] = i);
    } else
      /subject|subjek|mata pelajaran/.test(h)
        ? (idx.subject = i)
        : /topic|chapter|bab|tajuk|unit|lesson/.test(h)
          ? (idx.topic = i)
          : /question|soalan|^q$/.test(h)
            ? (idx.q = i)
            : /answer|correct|jawapan|kunci/.test(h) && (idx.ans = i);
  });
  let start = 1;
  (idx.q < 0 || idx.opts.some((o) => o < 0) || idx.ans < 0) &&
    ((idx.subject = 0), (idx.topic = 1), (idx.q = 2), (idx.opts = [3, 4, 5, 6]), (idx.ans = 7), (start = 0));
  let out = [];
  for (let r = start; r < rows.length; r++) {
    let row = rows[r];
    let g = (i) => (i >= 0 && row[i] != null ? String(row[i]).trim() : '');
    let q = g(idx.q);
    let opts = idx.opts.map(g).filter((o) => o !== '');
    if (!q || opts.length < 2) continue;
    let raw = g(idx.ans);
    let ans = -1;
    /^[a-d]$/i.test(raw)
      ? (ans = 'abcd'.indexOf(raw.toLowerCase()))
      : /^[1-4]$/.test(raw)
        ? (ans = +raw - 1)
        : (ans = opts.findIndex((o) => o.toLowerCase() === raw.toLowerCase()));
    !(ans < 0 || ans >= opts.length) &&
      out.push({
        subject: g(idx.subject) || 'General',
        topic: g(idx.topic) || 'General',
        q: q,
        opts: opts,
        ans: ans,
      });
  }
  return out;
}
async function loadSheet(url) {
  let res = await fetch(url, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return rowsToQuestions(parseCSV(await res.text()));
}
function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const QuestionDeck = class {
  constructor(pool) {
    this.pool = pool;
    this.queue = [];
    this.last = null;
  }
  next() {
    if (!this.pool.length) return null;
    this.queue.length || (this.queue = shuffle(this.pool));
    let q = this.queue.pop();
    q === this.last && this.pool.length > 1 && (this.queue.unshift(q), (q = this.queue.pop()));
    this.last = q;
    let order = shuffle(q.opts.map((_, i) => i));
    return {
      text: q.q,
      opts: order.map((i) => q.opts[i]),
      ans: order.indexOf(q.ans),
      subject: q.subject,
      topic: q.topic,
    };
  }
};
const $ = (id) => document.getElementById(id);
export { $, sampleQuestions, QuestionDeck, shuffle, loadSheet };

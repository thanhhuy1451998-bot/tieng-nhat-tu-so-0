{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { LINES, LESSONS, KANA, KANJI, STROKES, CONFUSE } = window;
const V = $('#view'), HOME = $('#home');

/* ── Romaji ── */
const R = {};
'あa いi うu えe おo かka きki くku けke こko がga ぎgi ぐgu げge ごgo さsa しshi すsu せse そso ざza じji ずzu ぜze ぞzo たta ちchi つtsu てte とto だda ぢji づzu でde どdo なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をwo んn'
  .split(' ').forEach(p => R[p[0]] = p.slice(1));
const FOREIGN = { ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', とぅ: 'tu', うぃ: 'wi', うぇ: 'we', うぉ: 'wo', しぇ: 'she', じぇ: 'je', ちぇ: 'che' };
const hira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
const kata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const PART = { は: 'wa', へ: 'e', を: 'o', こんにちは: 'konnichiwa', こんばんは: 'konbanwa', じゃありません: 'ja arimasen', おはようございます: 'ohayou gozaimasu', ありがとうございます: 'arigatou gozaimasu', リンさん: 'rin-san', やまださん: 'yamada-san', きれいな: 'kirei na' };
function word(t) {
  if (PART[t]) return PART[t];
  const s = hira(t); let o = '', dbl = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i], two = s.slice(i, i + 2), b = R[c]; let x;
    if (c === 'っ') { dbl = true; continue; }
    if (c === 'ー') { o += o.slice(-1); continue; }
    if (FOREIGN[two]) { x = FOREIGN[two]; i++; }
    else if (b && 'ゃゅょ'.includes(s[i + 1] || '?')) { const y = { ゃ: 'a', ゅ: 'u', ょ: 'o' }[s[i + 1]], st = b.slice(0, -1); x = st + (/^(sh|ch|j)$/.test(st) ? '' : 'y') + y; i++; }
    else if (c === 'ん') x = 'n' + (/[あいうえおやゆよ]/.test(s[i + 1] || '') ? '’' : '');
    else x = b || ({ '。': '.', '、': ', ', '？': '?' })[c] || c;
    if (dbl) { x = (x.startsWith('ch') ? 't' : x[0]) + x; dbl = false; }
    o += x;
  }
  return o;
}
const romaji = s => s.split(' ').map(t => { const m = t.match(/^(.*?)([。、！？]?)$/); return word(m[1]) + ({ '。': '.', '、': ',', '！': '!', '？': '?' }[m[2]] || ''); }).join(' ');

/* ── Số đếm ── */
const D1 = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
const HU = ['', 'ひゃく', 'にひゃく', 'さんびゃく', 'よんひゃく', 'ごひゃく', 'ろっぴゃく', 'ななひゃく', 'はっぴゃく', 'きゅうひゃく'];
const TH = ['', 'せん', 'にせん', 'さんぜん', 'よんせん', 'ごせん', 'ろくせん', 'ななせん', 'はっせん', 'きゅうせん'];
const num = n => [TH[n / 1000 | 0], HU[(n / 100 | 0) % 10], (t => t ? (t > 1 ? D1[t] : '') + 'じゅう' : '')((n / 10 | 0) % 10), D1[n % 10]].filter(Boolean).join(' ');
const HOUR = ['', 'いちじ', 'にじ', 'さんじ', 'よじ', 'ごじ', 'ろくじ', 'しちじ', 'はちじ', 'くじ', 'じゅうじ', 'じゅういちじ', 'じゅうにじ'];

/* ── Thẻ học ── */
const BY = {}, ITEMS = {}, count = {};
const add = (id, o) => { ITEMS[id] ??= { id, ...o }; return id; };
for (const l of LESSONS) {
  l.line = l.id[0]; count[l.line] = (count[l.line] || 0) + 1; l.no = count[l.line]; BY[l.id] = l; l.items = [];
  l.ro = romaji(l.read || l.sign);
  const chars = [...(l.kana || l.chars || '')];
  for (const c of chars) l.items.push(add('k:' + c, { t: 'k', c, r: R[hira(c)], l: l.id }));
  if (l.kana) for (const c of chars) { const k = KANA[c]; if (k.w && c !== 'を') l.items.push(add('w:' + k.w, { t: 'w', k: k.w, j: k.kj, v: k.vi, l: l.id })); }
  if (l.kanji) for (const c of l.kanji) l.items.push(add('n:' + c, { t: 'n', c, ...KANJI[c], l: l.id }));
  for (const v of l.vocab || []) { l.items.push(add('w:' + v.k, { t: 'w', ...v, l: l.id })); if (v.hv) ITEMS['w:' + v.k].hv ??= v.hv; }
  l.sents = (l.body || []).flatMap(b => b.ex || []).filter(s => s.k.includes(' '));
}
LESSONS.forEach((l, i) => { l.prev = LESSONS[i - 1]; l.next = LESSONS[i + 1]; });

/* ── Bài mỗi ngày: đọc từ daily.json, bài nào tới ngày thì mở ── */
const esc = x => String(x ?? '').trim().replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const str = (x, n) => typeof x === 'string' && x.trim() && x.length <= n ? esc(x) : '';
const KW = /^[ぁ-ゖァ-ヶー ]{1,40}$/, KS = /^[ぁ-ゖァ-ヶー 。、！？]{2,90}$/;
const DL = { code: 'D', name: 'Bài mới mỗi ngày', sub: 'Mỗi ngày một bài ngắn về chuyện đời thường ở Nhật: vài từ, một mẫu câu, một mẹo sống. Không cần học theo thứ tự.' };
let DAILY = [], RAW = [], dst = 'load', more = false;
const dstr = n => new Date(n * 864e5).toISOString().slice(0, 10);
function readDaily(id, d) {
  if (!/^\d{4}-\d\d-\d\d$/.test(id) || !d) return null; const list = x => Array.isArray(x) ? x : [];
  const words = list(d.words).filter(w => w && KW.test(w.k)).map(w => ({ k: w.k.trim(), j: str(w.j, 40) || w.k.trim(), v: str(w.v, 90), hv: str(w.hv, 40) || undefined })).filter(w => w.v).slice(0, 10);
  const sents = list(d.sentences).filter(w => w && KS.test(w.k)).map(w => ({ k: w.k.trim(), j: str(w.j, 90) || w.k.replace(/ /g, ''), v: str(w.v, 160) })).filter(w => w.v).slice(0, 8);
  const name = str(d.title, 60), sg = KW.test(d.sign) ? d.sign.trim() : words[0]?.k; if (!name || words.length < 3 || sents.length < 2) return null;
  const p = d.pattern || {}, parts = list(p.parts).map(x => str(x, 20)).filter(Boolean).slice(0, 8), body = [];
  if (str(d.intro, 700)) body.push({ p: str(d.intro, 700) }); if (parts.length > 1) body.push({ pat: parts, vi: str(p.vi, 90) }); if (str(p.explain, 700)) body.push({ p: str(p.explain, 700) });
  body.push({ ex: sents }, { h: 'Từ mới', vocab: 1 }); if (str(d.culture, 700)) body.push({ h: 'Ở Nhật', p: str(d.culture, 700) });
  return { id: 'd' + id, date: id, line: 'd', no: +id.slice(8), kind: 'text', sign: sg, name, ro: romaji(sg), vocab: words, sents: sents.filter(x => x.k.includes(' ')), body, items: [] };
}
function openDaily() {
  const t = dstr(today()); DAILY = RAW.filter(([id]) => id <= t).map(([id, d]) => readDaily(id, d)).filter(Boolean).sort((a, b) => a.date < b.date ? -1 : 1);
  DAILY.forEach((l, i) => { l.prev = DAILY[i - 1]; l.next = DAILY[i + 1]; BY[l.id] = l; l.items = l.vocab.map(v => add('w:' + v.k, { t: 'w', ...v, l: l.id })); });
}
const dayName = d => { const t = today(); return d === dstr(t) ? 'Hôm nay' : d === dstr(t - 1) ? 'Hôm qua' : `${d.slice(8)}/${d.slice(5, 7)}`; };

/* ── Tiến độ: lưu trong localStorage của trình duyệt ── */
const KEY = 'nihongo-so-0', DAY = 864e5, GAP = [0, 1, 3, 7, 16, 35, 90];
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / DAY); };
const blank = () => ({ v: 1, reset: 0, done: {}, srs: {}, days: {}, ui: { romaji: true, slow: false, ts: 0 } });
function merge(a, b) {
  const o = blank(); o.reset = Math.max(+a.reset || 0, +b.reset || 0);
  for (const s of [a, b]) {
    for (const [k, t] of Object.entries(s.done || {})) if (/^[a-z][\w-]{1,20}$/.test(k) && t > o.reset) o.done[k] = Math.min(o.done[k] || Infinity, t);
    for (const [k, e] of Object.entries(s.srs || {})) if (/^[knw]:.{1,60}$/.test(k) && Array.isArray(e) && e[2] > o.reset && !(o.srs[k]?.[2] >= e[2])) o.srs[k] = [+e[0] || 0, +e[1] || 0, +e[2]];
    for (const [k, t] of Object.entries(s.days || {})) if (t > o.reset) o.days[k] = Math.max(o.days[k] || 0, t);
    if (s.ui && (s.ui.ts || 0) >= o.ui.ts) o.ui = { romaji: s.ui.romaji !== false, slow: !!s.ui.slow, ts: s.ui.ts || 0 };
  }
  return o;
}
const canon = x => JSON.stringify(x, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a < b ? -1 : 1)) : v);
let S = blank();
try { S = merge(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { }
const store = () => { try { localStorage.setItem(KEY, canon(S)); } catch { } };
const save = store;
async function loadDaily(again) {
  try {
    const f = await fetch('daily.json'); if (!f.ok) throw 0; const a = await f.json();
    RAW = a.filter(x => x && typeof x.date === 'string').map(x => [x.date, x]); openDaily(); dst = 'ok';
  } catch { if (!again) return setTimeout(loadDaily, 2500, true); dst = 'err'; }
  chrome(); if (wait) route(true);
}
const dueList = () => Object.entries(S.srs).filter(([k, e]) => ITEMS[k] && e[1] <= today()).sort((a, b) => a[1][1] - b[1][1]).map(([k]) => k);
const knows = id => !!S.srs[id];

/* ── Giọng đọc ── */
let voice = null, utter = null, heard = 0; const TTS = window.speechSynthesis;
const pick = () => { const v = (TTS?.getVoices() || []).filter(v => /^ja/i.test(v.lang)); voice = v.find(x => /natural|google|nanami|kyoko|o-ren/i.test(x.name)) || v[0] || null; };
pick(); try { TTS?.addEventListener('voiceschanged', pick); } catch { }
function say(t) {
  pick();
  if (!TTS) { if (!heard++) toast('Trình duyệt này không phát được giọng đọc. Mở trang bằng Chrome hoặc Safari sẽ nghe được. Trong lúc đó cứ học theo romaji.'); return; }
  if (!voice && TTS.getVoices().length) { if (!heard++) toast('Máy này chưa có giọng đọc tiếng Nhật. Bạn thêm giọng “Japanese” trong phần ngôn ngữ hoặc giọng nói của máy, rồi mở lại trang. Trong lúc đó cứ học theo romaji.'); return; }
  t = t.replace(/ /g, ''); if (t.length === 1 || /^[ぁ-ん][ゃゅょ]$/.test(t)) t = kata(t);
  TTS.cancel(); utter = new SpeechSynthesisUtterance(t); utter.lang = 'ja-JP'; if (voice) utter.voice = voice; utter.rate = S.ui.slow ? .6 : .9; TTS.speak(utter);
}
let tt; function toast(m) { $('#toast').textContent = m; clearTimeout(tt); tt = setTimeout(() => $('#toast').textContent = '', 7000); }

/* ── Mảnh giao diện ── */
const I = {
  spk: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9.5v5h3.6L12 19V5L6.600 9.500Z"/><path d="M15 8.600a5 5 0 0 1 0 6.800M17.600 6a8.600 8.600 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 13 5 5 9-11"/></svg>',
  go: '<svg viewBox="0 0 26 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8h21M16 2l7 6-7 6"/></svg>',
  train: '<svg viewBox="0 0 62 26" aria-hidden="true"><path d="M2 21V7q0-5 5-5h34c12 0 17 7 19 15q1 4-3 4Z" fill="#fdfdfb" stroke="#12161c" stroke-width="2"/><path d="M3 14h55q2 3 1 6H3Z" fill="var(--c)"/><path d="M7 6h8v6H7zM19 6h8v6h-8zM31 6h8v6h-8zM43 6q8 1 11 6H43Z" fill="#4d6a80"/><circle cx="14" cy="22" r="3.500" fill="#12161c"/><circle cx="46" cy="22" r="3.500" fill="#12161c"/></svg>'
};
const J = (t, c = '') => `<span lang="ja" class="${c}">${t}</span>`;
const spk = (t, c = '') => `<button type="button" class="spk ${c}" data-say="${t}" aria-label="Nghe ${t}">${I.spk}</button>`;
const plain = s => s.replace(/ /g, '');
const wordRow = w => `<div class="row">${spk(w.k)}<div><div><span class="jt" lang="ja">${w.k}</span>${w.j && plain(w.k) !== w.j ? `<span class="kj" lang="ja">${w.j}</span>` : ''} <span class="rm">${romaji(w.k)}</span></div><div class="vi">${w.v}${w.hv ? ` <span class="hv">Hán Việt: ${w.hv}</span>` : ''}</div></div></div>`;
const sentRow = s => `<div class="row">${spk(s.j)}<div><div class="jt" lang="ja">${s.k}</div><div class="rm">${romaji(s.k)}</div><div class="vi">${s.v}</div>${/[一-龯]/.test(s.j) ? `<div class="hv" lang="ja">${s.j}</div>` : ''}</div></div>`;
const ring = l => `<span class="ring">${(LINES[l.line] || DL).code}<i>${String(l.no).padStart(2, '0')}</i></span>`;
const sign = (l, head) => `<div class="sign" data-l="${l.line}">${ring(l)}<span class="kana" lang="ja">${l.sign}</span><span class="nm">${l.name}</span><span class="ro">${l.ro}</span><a class="go" href="#bai-${l.id}">${head} ${I.go}</a><div class="nb"><span>${l.prev ? 'Ga trước: ' + l.prev.name : ''}</span><span>${l.next ? 'Ga sau: ' + l.next.name : l.line === 'd' ? 'Ngày mai có bài mới' : 'Ga cuối'}</span></div></div>`;
const nextLesson = () => { const at = LESSONS.reduce((m, l, i) => S.done[l.id] > (S.done[LESSONS[m]?.id] || 0) ? i : m, -1); return LESSONS.slice(at + 1).find(l => !S.done[l.id]) || LESSONS.find(l => !S.done[l.id]); };

/* ── Lộ trình ── */
function home() {
  const n = nextLesson(), l = n || LESSONS[0], nd = LESSONS.filter(x => S.done[x.id]).length, du = dueList().length, dy = Object.keys(S.days).length;
  $('#stage').dataset.l = l.line;
  $('#sign').outerHTML = sign(l, n ? (nd ? 'Vào ga tiếp theo' : 'Vào bài này') : 'Đi lại từ đầu').replace('class="sign"', 'class="sign" id="sign"');
  $('#facts').innerHTML = `<li><b>${nd}/${LESSONS.length}</b>ga đã tới</li>` + (dy ? `<li><b>${dy}</b>ngày đã học</li>` : '') + (du ? `<li><a href="#on-tap"><b>${du}</b>thẻ cần ôn hôm nay</a></li>` : '');
  const dl = [...DAILY].reverse(), show = more ? dl : dl.slice(0, 5), dn = dl.filter(x => S.done[x.id]).length;
  $('#daily').innerHTML = `<div class="w"><header><span class="ring">${DL.code}</span><h2>${DL.name}</h2><strong class="cnt">${dl.length ? `${dn}/${dl.length} bài đã học` : ''}</strong><p>${DL.sub}</p></header><div>${dl.length ? `<ol class="rail">${show.map(x => { const now = x.date === dstr(today()), ok = S.done[x.id]; return `<li class="${ok ? 'done' : now ? 'now' : ''}"><a href="#bai-${x.id}"><span class="dot">${I.ok}</span><span class="k" lang="ja">${x.sign}</span><span class="n">${x.name}</span><span class="st">${ok && now ? 'Xong hôm nay' : dayName(x.date)}</span></a></li>`; }).join('')}</ol>${dl.length > 5 ? `<button type="button" class="btn" data-do="more" style="margin:14px 0 0 44px">${more ? 'Thu gọn' : `Xem cả ${dl.length} bài`}</button>` : ''}` : `<p class="note">${{ load: 'Đang tải bài hôm nay…', err: 'Chưa tải được bài mới. Kiểm tra mạng rồi mở lại trang. Lộ trình bên dưới vẫn học được bình thường.', ok: 'Bài đầu tiên sắp mở.' }[dst]}</p>`}</div></div>`;
  $('#lines').innerHTML = Object.entries(LINES).map(([k, L]) => {
    const ls = LESSONS.filter(x => x.line === k), d = ls.filter(x => S.done[x.id]).length;
    return `<section class="line" data-l="${k}"><div class="w"><header><span class="ring">${L.code}</span><h2>${L.name}</h2><strong class="cnt">${d ? `${d}/${ls.length} ga đã tới` : `${ls.length} ga`}</strong><p>${L.sub}</p></header><ol class="rail">${ls.map(x => `<li class="${S.done[x.id] ? 'done' : x === n ? 'now' : ''}"><a href="#bai-${x.id}"><span class="dot">${I.ok}</span><span class="k" lang="ja">${x.sign}</span><span class="n">${x.name}</span><span class="st">${S.done[x.id] ? 'Đã tới' : x === n ? 'Ga kế tiếp' : ''}</span></a></li>`).join('')}</ol></div></section>`;
  }).join('');
}

/* ── Ô chữ: xem nét và tập viết ── */
const NS = 'http://www.w3.org/2000/svg';
const GRID = '<path class="gd" d="M54.5 0V109M0 54.500H109"/>';
const start = d => d.match(/M\s*([\d.]+)[ ,]+([\d.]+)/).slice(1).map(Number);
function cell(el, c, sayT) {
  const P = STROKES[c]; let mode = 'xem', n = 0, gh = true;
  el.innerHTML = `<svg class="cell" viewBox="0 0 109 109" role="img" aria-label="Thứ tự nét chữ ${c}"></svg><div class="tools"></div><p class="msg" aria-live="polite"></p>`;
  const svg = $('svg', el), tools = $('.tools', el), msg = m => $('.msg', el).textContent = m;
  const T = () => {
    tools.innerHTML = `<button type="button" class="btn" data-a="xem" aria-pressed="${mode === 'xem'}">${mode === 'xem' ? 'Xem lại nét' : 'Xem nét'}</button><button type="button" class="btn" data-a="viet" aria-pressed="${mode === 'viet'}">${mode === 'viet' ? 'Viết lại' : 'Tập viết'}</button>` + (mode === 'viet' ? `<button type="button" class="btn" data-a="mo">${gh ? 'Ẩn mẫu' : 'Hiện mẫu'}</button>` : '') + `<button type="button" class="btn" data-a="nghe">Nghe</button>`;
  };
  const labels = () => { const o = []; for (const d of P) { const [x, y] = start(d); let p = [Math.max(5, x - 5), Math.max(7, y - 1.5)]; for (const t of [[5, -5], [-6, 8], [7, 10]]) { if (!o.some(q => Math.hypot(q[0] - p[0], q[1] - p[1]) < 7)) break; p = [x + t[0], Math.max(7, y + t[1])]; } o.push(p); } return o; };
  const draw = () => {
    svg.classList.toggle('wr', mode === 'viet');
    svg.innerHTML = GRID + (mode === 'xem'
      ? P.map(d => `<path class="gh" d="${d}"/>`).join('') + P.map((d, i) => `<path class="an" pathLength="1" style="--i:${i}" d="${d}"/>`).join('') + labels().map(([x, y], i) => `<text x="${x}" y="${y}">${i + 1}</text>`).join('')
      : (gh ? P.map(d => `<path class="gh" d="${d}"/>`).join('') : '') + P.slice(0, n).map(d => `<path class="in" d="${d}"/>`).join('') + (gh && P[n] ? (([x, y]) => `<circle cx="${x}" cy="${y}" r="4.200" fill="var(--c)"/>`)(start(P[n])) : ''));
  };
  const shape = d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); const L = p.getTotalLength(), q = t => { const a = p.getPointAtLength(L * t); return [a.x, a.y]; }; return { L, a: q(0), m: q(.5), z: q(1) }; };
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const fits = (u, s) => far(u.a, s.a) < 25 && far(u.z, s.z) < 27 && far(u.m, s.m) < 25;
  const judge = pts => {
    let L = 0; const acc = [0]; for (let i = 1; i < pts.length; i++) acc.push(L += far(pts[i], pts[i - 1]));
    const s = shape(P[n]); if (L < Math.min(5, s.L / 3)) return msg('Nét hơi ngắn, thử kéo dài hơn.');
    const u = { a: pts[0], m: pts[acc.findIndex(x => x >= L / 2)], z: pts.at(-1) };
    if (fits(u, s)) { n++; msg(n === P.length ? 'Đúng hết các nét. Thử ẩn mẫu rồi viết lại xem.' : `Đúng. Còn ${P.length - n} nét.`); if (n === P.length && !gh) msg('Viết được không cần mẫu. Giỏi lắm!'); return; }
    if (fits({ a: u.z, m: u.m, z: u.a }, s)) return msg('Đúng nét nhưng ngược chiều. Bắt đầu từ đầu kia.');
    const j = P.findIndex((d, i) => i > n && fits(u, shape(d)));
    msg(j > 0 ? `Đó là nét thứ ${j + 1}. Giờ đang là nét thứ ${n + 1}.` : gh ? 'Chưa khớp. Bắt đầu từ chấm màu rồi đi theo nét mờ.' : 'Chưa khớp. Bấm “Hiện mẫu” nếu quên.');
  };
  let pts = null, me = null;
  const at = e => { const b = svg.getBoundingClientRect(), k = 109 / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
  svg.onpointerdown = e => { if (mode !== 'viet' || n >= P.length) return; e.preventDefault(); try { svg.setPointerCapture(e.pointerId); } catch { } pts = [at(e)]; me = document.createElementNS(NS, 'polyline'); me.setAttribute('style', 'fill:none;stroke:var(--c);stroke-width:4;stroke-linecap:round;stroke-linejoin:round'); svg.append(me); };
  svg.onpointermove = e => { if (!pts) return; const p = at(e); if (far(p, pts.at(-1)) > .7) { pts.push(p); me.setAttribute('points', pts.map(q => q.map(v => v.toFixed(1)).join()).join(' ')); } };
  svg.onpointerup = svg.onpointercancel = e => { if (!pts) return; const p = pts; pts = null; if (e.type === 'pointerup') judge(p); draw(); };
  tools.onclick = e => {
    const a = e.target.closest('button')?.dataset.a; if (!a) return;
    if (a === 'nghe') return say(sayT); if (a === 'mo') { gh = !gh; n = 0; msg(gh ? '' : `Viết theo trí nhớ: ${P.length} nét.`); }
    if (a === 'xem') { mode = 'xem'; msg(''); } if (a === 'viet') { mode = 'viet'; n = 0; msg(gh ? 'Vẽ bằng ngón tay hoặc chuột, bắt đầu từ chấm màu.' : `Viết theo trí nhớ: ${P.length} nét.`); }
    T(); draw(); $(`[data-a=${a}]`, tools)?.focus({ preventScroll: true });
  };
  T(); draw();
}
function info(c) {
  if (KANJI[c]) { const k = KANJI[c]; return `<div class="rd">${k.hv}</div><dl><div><dt>Nghĩa</dt><dd>${k.m}</dd></div><div><dt>Cách đọc</dt><dd>${J(k.rd)} <span class="rm">${romaji(k.rd.replace(/・/g, ' ')).replace(/ /g, ', ')}</span></dd></div><div><dt>Cách nhớ</dt><dd>${k.tip}</dd></div></dl>${wordRow({ k: k.w, j: k.kj, v: k.vi })}`; }
  const k = KANA[c]; if (!k) { const h = hira(c); return `<div class="rd">${R[h]}</div>`; }
  return `<div class="rd">${R[hira(c)]}</div><dl><div><dt>Đọc gần giống</dt><dd>${k.vn}</dd></div><div><dt>Cách nhớ</dt><dd>${k.tip}</dd></div></dl>${k.w ? wordRow({ k: k.w, j: k.kj, v: k.vi }) : ''}`;
}

/* ── Khối nội dung bài ── */
const block = (b, l) => {
  const three = b.grid && b.grid.every(r => r.split(' ').length === 3);
  let o = b.h ? `<h2>${b.h}</h2>` : ''; if (b.p) o += `<p>${b.p}</p>`;
  if (b.list) o += `<ul>${b.list.map(x => `<li>${x}</li>`).join('')}</ul>`;
  if (b.note) o += `<p class="note">${b.note}</p>`;
  if (b.gloss) o += `<div class="gl">${b.gloss.map(([j, r, v, k]) => `<div class="${k}"><b lang="ja">${j}</b><span>${r}</span><span>${v}</span><span class="mut">${k}</span></div>`).join('')}</div>`;
  if (b.order) o += `<div class="od">${b.order.map(([n, ...w]) => `<div><span>${n}</span>${w.map(([t, i]) => `<b class="p${i}">${t}</b>`).join('')}</div>`).join('')}</div>`;
  if (b.pat) o += `<div class="pat">${b.pat.map(t => PATP.has(t) ? `<i lang="ja">${t}</i>` : `<b lang="ja">${t}</b>`).join('')}<span>${b.vi}</span></div>`;
  if (b.ex) o += `<div>${b.ex.map(s => s.k.includes(' ') || /。/.test(s.k) ? sentRow(s) : wordRow(s)).join('')}</div>`;
  if (b.vocab) o += `<div>${l.vocab.map(wordRow).join('')}</div>`;
  if (b.grid) o += `<div class="gk ${three ? 'c3' : ''}">${b.grid.map(r => `<div>${(r.includes(' ') ? r.split(' ') : [...r]).map(c => `<button type="button" lang="ja" data-say="${c}">${c}<span class="rm">${word(c)}</span></button>`).join('')}</div>`).join('')}</div>`;
  if (b.shift) o += `<div class="sh">${b.shift.map(([a, z, t]) => `<div><b lang="ja">${a} → ${z}</b><span>${t}</span></div>`).join('')}</div>`;
  if (b.forms) o += `<div class="fm">${b.forms.map(([a, z]) => `<div><b lang="ja">${a}</b><span class="rm">${romaji(a)}</span><br>${z}</div>`).join('')}</div>`;
  if (b.two) o += `<div class="fm">${b.two.map(([h, r]) => `<div><h3>${h}</h3>${r.map(([a, z]) => `<b lang="ja">${a}</b><span class="rm">${romaji(a)}</span><p style="margin-bottom:10px">${z}</p>`).join('')}</div>`).join('')}</div>`;
  if (b.dist) o += `<div class="ds">${b.dist.map(([a, d, v]) => `<div><b lang="ja">${a}</b><span>${d}</span><span>${v}</span></div>`).join('')}</div>`;
  if (b.num) o += `<div class="nu"><label for="so">Gõ một số từ 1 đến 9999 để xem cách đọc</label><input id="so" type="text" inputmode="numeric" maxlength="4" value="35" autocomplete="off"><output for="so" id="so-ra"></output></div>`;
  if (b.hours) o += `<div class="hr">${HOUR.slice(1).map((h, i) => `<button type="button" class="${[4, 7, 9].includes(i + 1) ? 'odd' : ''}" data-say="${h}"><small>${i + 1} giờ</small>${J(h)} <span class="rm">${romaji(h)}</span></button>`).join('')}</div>`;
  return o;
};
const PATP = new Set(['ね', 'よ', 'も', 'と', 'から', 'まで', 'は', 'です', 'か', 'の', 'を', 'へ', 'で', 'に', 'が', 'じゃありません', 'ください', 'たい', 'あります', 'いきます']);
function readNum() { const i = $('#so'), n = +i.value.replace(/\D/g, ''), k = n > 0 && n < 10000 ? num(n) : ''; $('#so-ra').innerHTML = k ? spk(k) + `<span>${J(k)}<span class="rm">${romaji(k)}</span></span>` : '<span class="mut" style="font-size:16px;font-weight:500">Nhập số từ 1 đến 9999.</span>'; }

/* ── Bài học ── */
let sess = null, card = {};
function lesson(l) {
  V.dataset.l = l.line;
  if (sess && sess.lid === l.id) return sess.i >= sess.qs.length ? finish() : quiz();
  const cs = [...(l.kana || l.kanji || '')], i = Math.min(card[l.id] || 0, cs.length - 1);
  const head = `<a class="back" href="#lo-trinh">Về lộ trình</a><div class="lh">${ring(l)}<h1>${l.name}</h1>${l.kana && cs.length > 6 ? '' : `<span class="jj" lang="ja">${l.sign}</span>`}</div>`;
  if (l.kind === 'text') {
    V.innerHTML = head + `<div class="prose">${l.body.map(b => block(b, l)).join('')}</div><div class="act"><button type="button" class="btn pri" data-do="quiz">Làm bài tập</button></div>`;
    if ($('#so')) { readNum(); $('#so').oninput = readNum; }
    return;
  }
  const c = cs[i], last = i === cs.length - 1;
  V.innerHTML = head + (l.note ? `<p class="note" style="margin-bottom:22px">${l.note}</p>` : '') + `<div class="study"><div id="cell"></div><div class="info">${info(c)}
  <div class="chips" role="group" aria-label="Các chữ trong bài">${cs.map((x, k) => `<button type="button" lang="ja" data-card="${k}" ${k === i ? 'aria-current="true"' : ''}>${x}</button>`).join('')}</div>
  <div class="act">${i ? `<button type="button" class="btn" data-card="${i - 1}">Chữ trước</button>` : ''}${last ? '' : `<button type="button" class="btn pri" data-card="${i + 1}">Chữ tiếp theo</button>`}<button type="button" class="btn ${last ? 'pri' : ''}" data-do="quiz">Làm bài tập</button></div></div></div>`;
  cell($('#cell'), c, KANJI[c] ? KANJI[c].rd.split('・')[0] : c);
}

/* ── Câu hỏi ── */
const rnd = n => Math.floor(Math.random() * n);
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];
const mc = (q, right, wrong) => { const o = mix([right, ...uniq(wrong).filter(x => x !== right).slice(0, 3)]); return { t: 'mc', ...q, o, a: o.indexOf(right) }; };
function kanaQ(it, m) {
  const c = it.c, isK = c >= 'ァ', dak = /[がぎぐげござじずぜぞだでどばびぶべぼぱぴぷぺぽ]/.test(hira(c));
  const near = mix(CONFUSE.filter(g => g.includes(c)).flatMap(g => [...g])), row = BY[it.l].kana || BY[it.l].chars, all = Object.keys(KANA).filter(k => (k >= 'ァ') === isK);
  const wr = uniq([...near.slice(0, 2), ...mix([...row]), ...(dak ? [] : mix(all))]).filter(x => x !== c && R[hira(x)] !== it.r);
  const ans = { k: c, r: it.r, v: KANA[c] ? KANA[c].tip : '' };
  if (m === 0) return mc({ id: it.id, ask: 'Chữ này đọc là gì?', big: c, one: 1, say: c, ans }, it.r, wr.map(x => R[hira(x)]));
  if (m === 2 && voice && !/[をヲ]/.test(c)) return mc({ id: it.id, ask: 'Nghe và chọn chữ đúng', hear: c, say: c, j: 2, ans }, c, wr);
  return mc({ id: it.id, ask: `Chữ nào đọc là “${it.r}”?`, say: c, j: 2, ans }, c, wr);
}
const allWords = () => Object.values(ITEMS).filter(x => x.t === 'w');
function wordQ(it, m) {
  const own = BY[it.l].items.map(k => ITEMS[k]).filter(x => x.t === 'w'), isKt = /[ァ-ヶ]/.test(it.k);
  const pool = uniq([...mix(own), ...mix(allWords().filter(x => /[ァ-ヶ]/.test(x.k) === isKt))]).filter(x => x.k !== it.k && x.v !== it.v && !x.v.includes(it.v) && !it.v.includes(x.v));
  const ans = { k: it.k, j: it.j, r: romaji(it.k), v: it.v }, b = { id: it.id, say: it.k, ans };
  if (m === 0) return mc({ ...b, ask: 'Từ này nghĩa là gì?', big: it.k }, it.v, pool.map(x => x.v));
  if (m === 2 && voice) return mc({ ...b, ask: 'Nghe và chọn nghĩa', hear: it.k }, it.v, pool.map(x => x.v));
  if (m === 3 && it.hv && /[一-龯]/.test(it.j)) return mc({ ...b, ask: `Từ nào mang âm Hán Việt “${it.hv}”?`, j: 1, rm: 1 }, it.k, pool.filter(x => x.hv && x.hv !== it.hv).map(x => x.k));
  return mc({ ...b, ask: `“${it.v}” là từ nào?`, j: 1, rm: 1 }, it.k, pool.map(x => x.k));
}
function kanjiQ(it, m) {
  const pool = mix([...Object.values(ITEMS).filter(x => x.t === 'n' && x.l === it.l)]).concat(mix(Object.values(ITEMS).filter(x => x.t === 'n'))).filter(x => x.c !== it.c && x.m !== it.m);
  const ans = { k: it.c, r: it.hv, v: `${it.m} · ${it.rd}` }, b = { id: it.id, say: it.rd.split('・')[0], ans };
  if (m === 0) return mc({ ...b, ask: 'Chữ này nghĩa là gì?', big: it.c, one: 1 }, it.m, pool.map(x => x.m));
  if (m === 1) return mc({ ...b, ask: `Chữ nào là “${it.hv}” trong âm Hán Việt?`, j: 2 }, it.c, pool.map(x => x.c));
  return mc({ ...b, ask: 'Chữ này đọc thế nào?', big: it.c, one: 1, j: 1 }, it.rd, pool.filter(x => !x.rd.split('・').some(r => it.rd.split('・').includes(r))).map(x => x.rd));
}
const itemQ = (id, m = rnd(4)) => { const it = ITEMS[id]; return it.t === 'k' ? kanaQ(it, m % 3) : it.t === 'n' ? kanjiQ(it, m % 3) : wordQ(it, m); };
const toks = s => s.k.split(' ').map(t => t.replace(/[。、！？]/g, ' ').trim()).flatMap(t => t.split(' '));
function orderQ(s) { const a = toks(s), extra = mix(['は', 'を', 'の', 'に', 'で', 'へ', 'が'].filter(p => !a.includes(p))).slice(0, 1); return { t: 'ord', ask: 'Xếp thành câu', vi: s.v, right: a, bank: mix([...a, ...extra]), say: s.j, ans: { k: s.k, j: s.j, r: romaji(s.k), v: s.v } }; }
const FREE = ['まいにち', 'きのう', 'らいねん', 'いま'];
const chunks = a => { const o = [[]]; a.forEach((t, i) => { o.at(-1).push(t); const stop = FREE.includes(t) || 'はをへでにがと'.includes(t); if (stop && i < a.length - 1) o.push([]); }); return o.map(x => x.join(' ')); };
const sameOrder = (u, a) => { if (u.join(' ') === a.join(' ')) return true; const x = chunks(u), y = chunks(a); return x.at(-1) === y.at(-1) && x.slice().sort().join('|') === y.slice().sort().join('|'); };
function numQ() { let n; do n = rnd(3) ? 11 + rnd(89) : (1 + rnd(9)) * 100 + (rnd(2) ? rnd(10) * 10 : 0); while (n % 11 === 0); const sw = n < 100 ? +[...String(n)].reverse().join('') : n + 10, w = [sw, n + 1, n + 10, n + 100, n - 1].filter(x => x > 10 && x !== n).map(num); return mc({ ask: 'Số này đọc là gì?', big: n.toLocaleString('vi-VN'), say: num(n), j: 1, rm: 1, ans: { k: num(n), r: romaji(num(n)), v: n.toLocaleString('vi-VN') } }, num(n), w); }
function timeQ(h) { const half = rnd(2), f = x => HOUR[x] + (half ? ' はん' : ''), o = mix([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== h)); return mc({ ask: 'Mấy giờ đây?', big: `${h}:${half ? '30' : '00'}`, say: f(h), j: 1, rm: 1, ans: { k: f(h), r: romaji(f(h)), v: `${h} giờ${half ? ' rưỡi' : ''}` } }, f(h), o.map(f)); }
function build(l) {
  const it = l.items.map(k => ITEMS[k]), ks = it.filter(x => x.t === 'k'), ws = it.filter(x => x.t === 'w'), ns = it.filter(x => x.t === 'n'); let q = [];
  if (l.kana) { const few = ks.length < 7; q = [...mix(ks).map(x => kanaQ(x, 0)), ...mix(ks).slice(0, few ? 9 : 6).map((x, i) => kanaQ(x, i % 2 ? 1 : 2)), ...mix(ws).slice(0, 4).map((x, i) => wordQ(x, i % 3))]; q = [...mix(q.slice(0, ks.length)), ...mix(q.slice(ks.length))]; }
  else if (l.kanji) q = [...mix(ns).map((x, i) => kanjiQ(x, i % 2)), ...mix(ns).slice(0, 6).map((x, i) => kanjiQ(x, i % 2 ? 0 : 2))];
  else {
    const own = (l.quiz || []).map(([ask, r, w, j]) => mc({ ask, j: j ? 1 : 0, rm: j, say: j ? r : '', ans: j ? { k: r, r: romaji(r), v: '' } : { v: r } }, r, w));
    q = [...own, ...mix(ks).slice(0, 7).map((x, i) => kanaQ(x, i % 3)), ...(l.combos ? mix(l.combos.split(' ')).slice(0, 5).map(c => { const r = word(c), o = l.combos.split(' ').filter(x => word(x) !== r); return mc({ ask: 'Âm ghép này đọc là gì?', big: c, one: 1, say: c, ans: { k: c, r, v: '' } }, r, [...mix(o.filter(x => x[0] === c[0])), ...mix(o)].slice(0, 3).map(word)); }) : []),
      ...(l.gen === 'num' ? [1, 2, 3, 4].map(numQ) : l.gen === 'time' ? [4, 7, 9, 1 + rnd(3)].map(timeQ) : []),
      ...mix(ws).slice(0, l.sents.length ? 6 : 8).map((x, i) => wordQ(x, l.hv ? (i % 2 ? 0 : 3) : i % 3)), ...mix(l.sents.filter(s => { const n = toks(s).length; return n > 2 && n < 9; })).slice(0, 4).map(orderQ)];
  }
  return q;
}
function begin(lid, qs) { sess = { lid, qs, n: qs.length, i: 0, ok: 0, miss: [], res: null, sel: [] }; quiz(true); scrollTo(0, 0); }
function quiz(fresh) {
  const q = sess.qs[sess.i], done = sess.res, l = BY[sess.lid]; V.dataset.l = l ? l.line : 'c';
  const pct = (sess.i + (done ? 1 : 0)) / sess.qs.length * 100, an = q.ans;
  let h = `<div class="q"><div class="qh"><strong>${l ? l.name : 'Ôn tập'}</strong><button type="button" class="btn" data-do="quit">${l ? 'Xem lại bài' : 'Dừng'}</button></div><div class="trk" role="progressbar" aria-label="Tiến độ" aria-valuemin="0" aria-valuemax="${sess.qs.length}" aria-valuenow="${sess.i}"><i style="width:calc(${pct}% + ${pct / 5}px)"></i><span style="position:absolute;inset:0"></span>${I.train.replace('<svg', `<svg style="left:${pct}%"`)}</div><p class="ask" style="max-width:none">${q.ask}</p>`;
  if (q.t === 'mc') {
    if (q.big) h += `<span class="big ${q.one ? 'one' : ''}" lang="ja">${q.big}</span>`; if (q.big && done && !q.one && /[ぁ-ヶ]/.test(q.big)) h += `<span class="rm c">${romaji(q.big)}</span>`;
    if (q.hear) h += spk(q.hear, 'lg');
    const long = !q.j && q.o.some(x => x.length > 16) || q.j === 1 && q.o.some(x => x.length > 9);
    h += `<div class="ops ${long ? 'long' : ''}">${q.o.map((x, i) => `<button type="button" data-o="${i}" class="${q.j === 2 ? 'j1' : q.j ? 'j' : ''} ${done ? i === q.a ? 'y' : i === done.p ? 'x' : '' : ''}" ${done ? 'disabled' : ''} ${q.j ? 'lang="ja"' : ''}>${x}${q.rm ? `<span class="rm">${romaji(x)}</span>` : ''}</button>`).join('')}</div>`;
  } else {
    const chip = (i, a) => `<button type="button" class="tk" lang="ja" data-${a}="${i}" ${done ? 'disabled' : ''}>${q.bank[i]}<span class="rm">${word(q.bank[i])}</span></button>`;
    h += `<p class="big" style="max-width:none;font-size:clamp(23px,4vw,30px)">${q.vi}</p><div class="slot" aria-label="Câu của bạn">${sess.sel.map(i => chip(i, 'out')).join('')}</div>` + (done ? '' : `<div class="bank" aria-label="Các mảnh từ">${q.bank.map((_, i) => sess.sel.includes(i) ? '' : chip(i, 'in')).join('')}</div><div class="act"><button type="button" class="btn pri" data-do="check" ${sess.sel.length ? '' : 'disabled'}>Kiểm tra</button></div>`);
  }
  if (done) h += `<div class="fb ${done.ok ? '' : 'no'}"><div aria-live="polite"><strong>${done.ok ? (done.alt ? 'Cũng đúng' : 'Đúng rồi') : 'Chưa đúng'}</strong>${an.k ? `<div><span class="jt" lang="ja" style="font-size:21px;font-weight:700">${an.k}</span> <span class="mut">${an.r || ''}</span></div>` : ''}${an.v ? `<div>${an.v}</div>` : ''}</div>${q.say ? spk(q.say) : ''}<button type="button" class="btn pri" data-do="next">${sess.i + 1 < sess.qs.length ? 'Câu tiếp' : 'Xem kết quả'}</button></div>`;
  V.innerHTML = h + '</div>';
  if (done) $('[data-do=next]').focus({ preventScroll: true });
  else if (fresh && q.hear) say(q.hear);
}
function answer(ok, p, alt) {
  const q = sess.qs[sess.i]; sess.res = { ok, p, alt };
  if (!q.re) { if (ok) sess.ok++; else sess.miss.push(q.ans.k || q.ans.v); }
  if (!ok) sess.qs.push({ ...q, re: 1, ...(q.t === 'mc' ? (o => ({ o, a: o.indexOf(q.o[q.a]) }))(mix(q.o)) : { bank: mix(q.bank) }) });
  if (!sess.lid && !q.re && S.srs[q.id]) { const b = S.srs[q.id][0], nb = ok ? Math.min(b + 1, GAP.length - 1) : 1; S.srs[q.id] = [nb, today() + GAP[nb], Date.now()]; S.days[today()] = Date.now(); if (sess.free && ok) S.srs[q.id] = [b, today() + GAP[b], Date.now()]; save(); chrome(); }
  quiz(); if (q.say) say(q.say);
}
function next() { sess.i++; sess.res = null; sess.sel = []; if (sess.i >= sess.qs.length) { if (sess.lid) complete(); finish(); } else { quiz(true); } scrollTo(0, 0); }
function complete() {
  const l = BY[sess.lid], t = Date.now(); S.done[l.id] ??= t; S.days[today()] = t;
  for (const id of l.items) S.srs[id] ??= [1, today() + 1, t]; save(); chrome();
}
function finish() {
  const l = BY[sess.lid], x = l ? (nextLesson() || null) : null, miss = uniq(sess.miss); V.dataset.l = l ? l.line : 'c';
  V.innerHTML = `<div class="end"><div><h1>${l ? 'Đã tới ga ' + J(l.sign) : 'Ôn xong lượt này'}</h1><p class="score" style="margin:22px 0 6px">${sess.ok}/${sess.n}</p><p>câu đúng ngay lần đầu</p>${miss.length ? `<h3 style="margin:26px 0 6px">Nên xem lại</h3><p style="font-size:22px;font-weight:700" lang="ja">${miss.join('　')}</p>` : '<p style="margin-top:20px">Không sai câu nào.</p>'}
  <p class="mut" style="margin-top:20px">${l ? `${l.items.length} thẻ của bài này đã vào phần Ôn tập, bắt đầu ôn từ ngày mai.` : 'Thẻ đúng sẽ giãn dần: 3, 7, 16, 35 rồi 90 ngày. Thẻ sai quay lại vào ngày mai.'}</p>
  <div class="act">${l ? '<button type="button" class="btn" data-do="again">Làm lại bài tập</button>' : ''}<a class="btn" href="#lo-trinh" data-do="home">Về lộ trình</a>${l ? '<button type="button" class="btn" data-do="fbk">Góp ý bài này</button>' : ''}</div></div>${x ? `<div>${sign(x, 'Đi ga tiếp theo')}</div>` : ''}</div>`;
  V.focus({ preventScroll: true });
}

/* ── Bảng chữ ── */
let script = 'h';
function chart() {
  V.dataset.l = script === 'h' ? 'h' : 'k'; const f = script === 'h' ? x => x : kata;
  const rowsB = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わ   を', 'ん    '], rowsD = ['がぎぐげご', 'ざじずぜぞ', 'だぢづでど', 'ばびぶべぼ', 'ぱぴぷぺぽ'];
  const tb = rs => `<div class="tb">${rs.flatMap(r => [...r]).map(c => c === ' ' ? '<span></span>' : `<button type="button" lang="ja" data-ch="${f(c)}" class="${knows('k:' + f(c)) ? 'kn' : ''}">${f(c)}<span class="rm">${R[c]}</span></button>`).join('')}</div>`;
  const mixR = script === 'h' ? [['さ き', 'さ một gạch ngang, き hai gạch.'], ['さ ち', 'さ bụng cong sang trái, ち bụng cong sang phải.'], ['は ほ', 'ほ có thêm một nắp ngang.'], ['ぬ め', 'ぬ có nút ở cuối, め thì không.'], ['ね れ わ', 'ね cuộn vòng, れ hất ra ngoài, わ cong vào trong.'], ['る ろ', 'る có vòng ở cuối, ろ thì không.'], ['い り', 'い bên trái dài hơn, り bên phải dài hơn.']]
    : [['シ ツ', 'シ chấm xếp dọc, nét dài hất lên. ツ chấm xếp ngang, nét dài kéo xuống.'], ['ン ソ', 'ン hất lên. ソ kéo xuống.'], ['ク タ ケ', 'タ có gạch bên trong ク. ケ có nét ngang thò ra bên phải.'], ['ア マ', 'ア đuôi là nét dài. マ đuôi là chấm ngắn.'], ['ウ ワ フ', 'ウ có chấm trên đầu. ワ có cạnh trái. フ chỉ có một nét.'], ['コ ユ', 'ユ có vạch đáy dài thò ra ngoài.'], ['ル レ', 'ル hai nét rời, レ một nét.']];
  V.innerHTML = `<h1>Bảng chữ</h1><p style="margin-top:10px">Bấm vào một chữ để nghe, xem thứ tự nét và tập viết. Ô tô màu là chữ bạn đã học.</p>
  <div class="seg" role="group" aria-label="Loại chữ"><button type="button" data-sc="h" aria-pressed="${script === 'h'}">Hiragana</button><button type="button" data-sc="k" aria-pressed="${script === 'k'}">Katakana</button></div>
  <div class="cols"><section><h2>46 chữ cơ bản</h2>${tb(rowsB)}</section><section><h2>Thêm hai phẩy, khuyên tròn</h2>${tb(rowsD)}<h2 style="margin-top:36px">Những chữ hay nhầm</h2><div class="mix">${mixR.map(([a, t]) => `<b lang="ja">${a}</b><p>${t}</p>`).join('')}</div></section></div>
  <h2 style="margin:40px 0 12px">Âm ghép</h2>${block({ grid: ['き', 'し', 'ち', 'に', 'ひ', 'み', 'り', 'ぎ', 'じ', 'び', 'ぴ'].map(c => ['ゃ', 'ゅ', 'ょ'].map(y => f(c + y)).join(' ')) })}`;
}
function openChar(c) {
  const d = $('#dlg'); d.dataset.l = c >= 'ァ' ? 'k' : 'h';
  d.innerHTML = `<div class="dh"><h2>Chữ ${J(c)}</h2><button class="btn" type="button" data-close>Đóng</button></div><div class="study"><div id="dcell"></div><div class="info">${info(c)}</div></div>`;
  cell($('#dcell'), c, c); d.showModal(); say(c);
}

/* ── Ôn tập ── */
function review() {
  V.dataset.l = 'c'; if (sess && !sess.lid) return sess.i >= sess.qs.length ? finish() : quiz();
  const ids = Object.keys(S.srs).filter(k => ITEMS[k]), mine = ids.map(k => S.srs[k]), d = dueList(), n = nextLesson(), all = ids.length || 1, g = [['Mới học', e => e[0] < 2], ['Đang nhớ dần', e => e[0] >= 2 && e[0] < 4], ['Nhớ lâu', e => e[0] >= 4]].map(([t, f]) => [t, mine.filter(f).length]);
  if (!ids.length) { V.innerHTML = `<div class="end"><div><h1>Chưa có thẻ nào để ôn</h1><p style="margin-top:16px">Học xong một ga, các chữ và từ ở đó tự vào đây. Mỗi thẻ sẽ quay lại đúng lúc bạn sắp quên: sau 1 ngày, 3 ngày, 7 ngày, rồi xa dần.</p></div><div>${sign(n || LESSONS[0], 'Vào bài này')}</div></div>`; return; }
  const soon = Math.min(...mine.map(e => e[1])) - today();
  V.innerHTML = `<div class="end"><div><h1>${d.length ? 'Thẻ cần ôn hôm nay' : 'Hôm nay không còn thẻ nào'}</h1><p class="score" style="margin:20px 0 10px">${d.length}</p><p>${d.length ? 'Mỗi lượt tối đa 20 thẻ. Ôn trước khi học bài mới sẽ nhớ chắc hơn.' : `Lượt ôn kế tiếp: ${soon === 1 ? 'ngày mai' : `sau ${soon} ngày`}. Bạn có thể học ga mới hoặc luyện thêm.`}</p>
  <div class="act">${d.length ? '<button type="button" class="btn pri" data-do="rev">Bắt đầu ôn</button>' : n ? `<a class="btn pri" href="#bai-${n.id}">Học ga mới</a>` : ''}<button type="button" class="btn" data-do="free">Luyện thêm 10 câu</button></div></div>
  <div><h2>${ids.length} thẻ của bạn</h2><div class="bars" style="margin-top:20px">${g.map(([t, k]) => `<div><span>${t}</span><b>${k}</b><i style="--p:${k / all * 100}%"></i></div>`).join('')}</div></div></div>`;
}

/* ── Sổ từ ── */
let bookTab = 'tu', find = '';
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
function book() {
  V.dataset.l = 'c';
  V.innerHTML = `<h1>Sổ từ</h1><div class="seg" role="group" aria-label="Hiển thị"><button type="button" data-bk="tu" aria-pressed="${bookTab === 'tu'}">Từ vựng</button><button type="button" data-bk="hoc" aria-pressed="${bookTab === 'hoc'}">Từ đã học</button><button type="button" data-bk="cau" aria-pressed="${bookTab === 'cau'}">Mẫu câu</button></div><label for="find" style="font-weight:600;display:block;margin-bottom:6px">Tìm bằng tiếng Việt, romaji hoặc kana</label><input id="find" type="search" autocomplete="off" placeholder="nhà ga"><p class="mut" id="cnt" aria-live="polite" style="margin:12px 0"></p><div class="wl" id="wl"></div>`;
  $('#find').value = find; $('#find').oninput = e => { find = e.target.value; list(); }; list();
}
function list() {
  const q = fold(find.trim()), hit = x => !q || fold([x.v, x.hv || '', romaji(x.k), romaji(x.k).replace(/ /g, '')].join(' ')).includes(q) || (plain(x.k) + (x.j || '')).includes(find.trim());
  let a = bookTab === 'cau' ? [...LESSONS, ...DAILY].flatMap(l => l.sents) : allWords(); if (bookTab === 'hoc') a = a.filter(w => knows(w.id)); a = a.filter(hit);
  $('#cnt').textContent = a.length ? `${a.length} ${bookTab === 'cau' ? 'câu' : 'từ'}` : bookTab === 'hoc' && !q ? 'Bạn chưa học xong ga nào. Từ sẽ hiện ở đây sau bài đầu tiên.' : 'Không tìm thấy. Thử từ ngắn hơn hoặc bỏ dấu.';
  $('#wl').innerHTML = a.map(bookTab === 'cau' ? sentRow : wordRow).join('');
}

/* ── Điều hướng ── */
const VIEWS = { 'bang-chu': chart, 'on-tap': review, 'so-tu': book };
let cur = '', wait = false;
function chrome() { const n = dueList().length; $('#due').textContent = n ? (n > 99 ? '99+' : n) : ''; document.body.classList.toggle('norm', !S.ui.romaji); if (!HOME.hidden) home(); }
function route(stay) {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch { }
  let l = BY[h.replace(/^bai-/, '')]; const v = VIEWS[h]; if (l?.date > dstr(today())) l = null; wait = !l && /^bai-d\d/.test(h) && dst === 'load';
  if (wait) { HOME.hidden = true; V.hidden = false; V.innerHTML = '<p class="note">Đang tải bài…</p>'; return; }
  const at = l || v ? h : 'lo-trinh'; if (sess && at !== cur && cur && sess.i >= sess.qs.length) sess = null;
  if (sess && l && sess.lid !== l.id) sess = null; if (sess && h === 'on-tap' && sess.lid) sess = null; if (sess && l && !sess.lid) sess = null;
  HOME.hidden = !!(l || v); V.hidden = !HOME.hidden;
  $$('.top nav a').forEach(a => a.getAttribute('href') === '#' + (l ? 'lo-trinh' : at) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (l) lesson(l); else if (v) v(); else { V.innerHTML = ''; home(); }
  if (stay !== true && at !== cur) scrollTo(0, 0); cur = at;
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if (d.say) return say(d.say); if ('close' in d) return b.closest('dialog').close(); if (d.ch) return openChar(d.ch);
  if (d.card) { const l = BY[location.hash.slice(5)]; card[l.id] = +d.card; const y = scrollY; lesson(l); const top = V.offsetTop; scrollTo(0, Math.min(y, innerWidth < 720 ? $('#cell').getBoundingClientRect().top + scrollY - 12 : top + 9999)); return say(KANJI[(l.kana || l.kanji)[+d.card]]?.rd.split('・')[0] || [...(l.kana || l.kanji)][+d.card]); }
  if (d.sc) { script = d.sc; chart(); return } if (d.bk) { bookTab = d.bk; book(); return }
  if (d.o) return sess.res || answer(+d.o === sess.qs[sess.i].a, +d.o);
  if (d.in) { sess.sel.push(+d.in); say(sess.qs[sess.i].bank[+d.in]); return quiz(); } if (d.out) { sess.sel = sess.sel.filter(i => i !== +d.out); return quiz(); }
  const l = BY[location.hash.slice(5)];
  switch (d.do) {
    case 'quiz': case 'again': return begin(l.id, build(l));
    case 'quit': sess = null; return route();
    case 'check': { const q = sess.qs[sess.i], u = sess.sel.map(i => q.bank[i]); return answer(sameOrder(u, q.right), -1, u.join() !== q.right.join()); }
    case 'next': return next();
    case 'home': sess = null; return;
    case 'more': more = !more; return home();
    case 'fbk': return openFb(l);
    case 'rev': return begin(null, dueList().slice(0, 20).map(id => itemQ(id)));
    case 'free': begin(null, mix(Object.keys(S.srs).filter(k => ITEMS[k])).slice(0, 10).map(id => itemQ(id))); sess.free = 1; return
  }
});
document.addEventListener('keydown', e => {
  if (!sess || V.hidden || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]')) return; const q = sess.qs[sess.i]; if (!q) return;
  if (!sess.res && q.t === 'mc' && /^[1-4]$/.test(e.key) && q.o[e.key - 1]) { e.preventDefault(); answer(e.key - 1 === q.a, e.key - 1); }
});
for (const d of $$('dialog')) d.addEventListener('click', e => { if (e.target === d) d.close(); });

/* ── Cài đặt ── */
const rsBtn = () => $('#rs').innerHTML = '<button type="button" class="btn" id="rs1">Xoá tiến độ, học lại từ đầu</button>';
$('#open-set').onclick = () => { $('#o-rm').checked = S.ui.romaji; $('#o-sl').checked = S.ui.slow; $('#where').textContent = 'Tiến độ lưu ngay trên trình duyệt này. Lần sau mở lại đúng trình duyệt này để học tiếp.'; rsBtn(); $('#set').showModal(); };
const ui = (k, v) => { S.ui = { ...S.ui, [k]: v, ts: Date.now() }; save(); chrome(); };
$('#o-rm').onchange = e => ui('romaji', e.target.checked); $('#o-sl').onchange = e => ui('slow', e.target.checked);
$('#rs').onclick = e => {
  if (e.target.id === 'rs1') $('#rs').innerHTML = '<div><b>Xoá hết bài đã học và thẻ ôn?</b><span>Không lấy lại được.</span></div><button type="button" class="btn" id="rs2">Xoá</button><button type="button" class="btn" id="rs3">Giữ lại</button>';
  if (e.target.id === 'rs3') rsBtn();
  if (e.target.id === 'rs2') { const u = S.ui; S = blank(); S.reset = Date.now(); S.ui = u; sess = null; card = {}; save(); chrome(); $('#set').close(); route(); }
};

/* ── Góp ý ── */
const RATE = ['', 'Chưa ổn', 'Tạm được', 'Khá ổn', 'Rất hữu ích']; let fbAt = '';
const fbVal = () => ({ rate: +($('#fbf [name=rate]:checked')?.value || 0), text: $('#fb-t').value.trim(), name: $('#fb-n').value.trim() });
const fbText = x => [`Góp ý ứng dụng Tiếng Nhật từ số 0${x.name ? ` từ ${x.name}` : ''}`, x.rate ? `Đánh giá: ${RATE[x.rate]}` : '', x.at ? `Bài: ${x.at}` : '', x.text].filter(Boolean).join('\n');
try { $('#fb-n').value = localStorage.getItem(KEY + '-ten') || ''; } catch { }
function openFb(l) {
  fbAt = l ? `${(LINES[l.line] || DL).code}${l.line === 'd' ? ' ' + l.date : String(l.no).padStart(2, '0')} ${l.name}`.replace(/&[#\w]+;/g, '') : '';
  $('#fb-at').textContent = fbAt ? `Gửi kèm tên bài: ${fbAt}` : ''; $('#fb-m').textContent = ''; $('#fbk').showModal();
}
$('#open-fb').onclick = () => openFb(BY[location.hash.slice(5)]);
$('#fbf').onsubmit = async e => {
  e.preventDefault(); const x = { ...fbVal(), at: fbAt }, m = $('#fb-m'); if (!x.rate && !x.text) { m.textContent = 'Chọn một mức hoặc viết vài chữ rồi chép.'; return; }
  try { localStorage.setItem(KEY + '-ten', x.name); } catch { }
  try { await navigator.clipboard.writeText(fbText(x)); m.textContent = 'Đã chép. Mở Zalo, LINE hoặc Messenger rồi dán vào tin nhắn.'; }
  catch { $('#fb-t').value = fbText(x); $('#fb-t').select(); m.textContent = 'Không chép tự động được. Phần chữ đã được bôi đen, bạn chép bằng tay nhé.'; }
};

let day = today(); document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== day) { day = today(); openDaily(); chrome(); if (!sess && !$('dialog[open]')) route(true); } });

if (/FBAN|FBAV|FB_IAB|Zalo|Line\/|Instagram|MicroMessenger|KAKAOTALK/i.test(navigator.userAgent)) $('#inapp').hidden = false;

chrome(); route(true); addEventListener('hashchange', () => route()); loadDaily();
}

/* MBSE Expert: one study app for the OCSMP (SysML v1), SysML v2, OCUP 2 (UML) and UAF question banks.
   Progress is kept in this browser's local storage and can be backed up to a file on the phone. */
(function () {
'use strict';

const KEY = 'mbse-expert.v1', DAY = 864e5, MIN = 6e4, MOCK_N = 90;
const $ = s => document.querySelector(s);
const app = $('#app');
const now = () => Date.now();
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

let META = null, BANKS = {}, FAM = {}, Q = null, view = 'home', timerI = null;

// ---------------- state ----------------
function blank() {
  return { v: 1, track: 'sysml:U', cards: {}, mocks: [], days: {}, answered: 0,
    settings: { theme: 'auto', session: 20, confidence: true }, backup: { last: 0, atAnswered: 0 }, updatedAt: 0 };
}
function load() {
  try { const r = localStorage.getItem(KEY); if (r) { const o = JSON.parse(r); if (o && o.cards) return Object.assign(blank(), o, { settings: Object.assign(blank().settings, o.settings || {}), backup: Object.assign(blank().backup, o.backup || {}) }); } } catch (e) {}
  return blank();
}
let S = load();
let storageOK = true;
function save() {
  S.updatedAt = now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOK = true; } catch (e) { storageOK = false; }
}
async function askPersist() {
  try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) await navigator.storage.persist(); } catch (e) {}
}

// ---------------- theme ----------------
function applyTheme() {
  const t = S.settings.theme;
  const dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
}
if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
applyTheme();

// ---------------- data ----------------
async function loadData() {
  const r = await fetch('data/meta.json', { cache: 'no-cache' }); META = await r.json();
  META.families.forEach(f => FAM[f.id] = f);
  await Promise.all(META.families.map(async f => { const x = await fetch('data/' + f.bank + '.json'); BANKS[f.bank] = await x.json(); }));
  if (!trackValid(S.track)) S.track = 'sysml:U';
}
const trackValid = t => { const [f, x] = String(t).split(':'); return FAM[f] && FAM[f].exams[x]; };
const cur = () => { const [f, x] = S.track.split(':'); return { fam: FAM[f], x, E: FAM[f].exams[x] }; };
const cid = (bank, q) => bank + ':' + q.id;
const topicOf = (q, x) => q.tm ? q.tm[x] : q.t;
function examQs(famId, x) {
  const f = FAM[famId];
  const w = f.exams[x].w;
  return BANKS[f.bank].filter(q => q.l.includes(x) && f.topics[topicOf(q, x)] && w[topicOf(q, x)] != null);
}
function topicsFor(famId, x) {
  const f = FAM[famId], w = f.exams[x].w, o = {};
  Object.keys(w).forEach(k => { if (f.topics[k]) o[k] = { n: f.topics[k].n, c: f.topics[k].c, w: w[k] }; });
  return o;
}

// ---------------- spaced repetition (SM-2 with confidence-graded quality) ----------------
function card(id) { return S.cards[id] || (S.cards[id] = { n: 0, ef: 2.5, iv: 0, due: 0, l: 0, h: [], c: [], t: 0 }); }
function startOfDay(t) { const d = new Date(t); d.setHours(4, 0, 0, 0); return d.getTime(); }
function grade(id, correct, conf) {
  const c = card(id);
  const q = !correct ? 1 : conf === 'guess' ? 3 : conf === 'unsure' ? 4 : 5;
  c.h.push(correct ? 1 : 0); if (c.h.length > 6) c.h.shift();
  c.c.push((conf || 'u')[0]); if (c.c.length > 6) c.c.shift();
  c.t = now();
  if (q < 3) { c.n = 0; c.l++; c.iv = 0; c.due = now() + 10 * MIN; c.ef = Math.max(1.3, c.ef - 0.2); }
  else {
    c.n++;
    if (c.n === 1) c.iv = q === 5 ? 2 : 1;
    else if (c.n === 2) c.iv = q === 3 ? 2 : (q === 4 ? 4 : 6);
    else c.iv = Math.round(c.iv * (q === 3 ? 1.2 : c.ef) * (0.92 + Math.random() * 0.16));
    c.iv = Math.max(1, Math.min(c.iv, 120));
    c.ef = Math.max(1.3, c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    c.due = startOfDay(now() + c.iv * DAY);
  }
  S.days[today()] = (S.days[today()] || 0) + 1;
  S.answered++;
}
const seen = id => !!S.cards[id] && S.cards[id].h.length > 0;
const mastered = id => { const c = S.cards[id]; return !!c && c.iv >= 21; };
function stats(famId, x) {
  const f = FAM[famId], qs = examQs(famId, x), T = topicsFor(famId, x), t = now();
  const st = {}; Object.keys(T).forEach(k => st[k] = { total: 0, seen: 0, ok: 0, att: 0, mast: 0 });
  let seenN = 0, mast = 0, due = 0;
  qs.forEach(q => {
    const id = cid(f.bank, q), s = st[topicOf(q, x)];
    s.total++;
    const c = S.cards[id];
    if (c && c.h.length) { seenN++; s.seen++; const r = c.h.slice(-3); s.att += r.length; s.ok += r.reduce((a, b) => a + b, 0); if (c.due <= t) due++; if (mastered(id)) { mast++; s.mast++; } }
  });
  let tot = 0, w = 0, att = 0;
  for (const k in st) { const s = st[k]; att += s.att; if (!s.total) continue; const p = (s.ok + 1) / (s.att + 2); const cover = s.seen / s.total; tot += T[k].w * (p * cover + 0.3 * (1 - cover)); w += T[k].w; }
  return { qs, T, st, seen: seenN, mast, due, total: qs.length, pct: w ? Math.round(tot / w * 100) : 0, att };
}

function buildSession() {
  const { fam, x } = cur(), N = S.settings.session, bank = fam.bank, t = now();
  const qs = examQs(fam.id, x), T = topicsFor(fam.id, x), st = stats(fam.id, x).st;
  const due = qs.filter(q => seen(cid(bank, q)) && S.cards[cid(bank, q)].due <= t).sort((a, b) => S.cards[cid(bank, a)].due - S.cards[cid(bank, b)].due);
  const failed = due.filter(q => S.cards[cid(bank, q)].n === 0), others = due.filter(q => S.cards[cid(bank, q)].n !== 0);
  let newN = due.length >= N ? Math.min(3, N) : N - due.length;
  const fromDue = [...failed, ...others].slice(0, N - newN);
  newN = N - fromDue.length;
  const unseen = shuffle(qs.filter(q => !seen(cid(bank, q))));
  const weight = {}; for (const k in T) { const s = st[k]; const acc = s.att ? s.ok / s.att : 0.5; weight[k] = T[k].w * (1.4 - acc) * (s.seen < s.total ? 1 : 0); }
  const byT = {}; unseen.forEach(q => (byT[topicOf(q, x)] = byT[topicOf(q, x)] || []).push(q));
  const picks = [];
  for (let i = 0; i < newN; i++) {
    const ks = Object.keys(weight).filter(k => byT[k] && byT[k].length && weight[k] > 0); if (!ks.length) break;
    let r = Math.random() * ks.reduce((a, k) => a + weight[k], 0), k = ks[0];
    for (const kk of ks) { r -= weight[kk]; if (r <= 0) { k = kk; break; } }
    picks.push(byT[k].shift());
  }
  if (!fromDue.length && !picks.length) { // everything seen and nothing due: practise the weakest
    picks.push(...shuffle(qs.slice()).sort((a, b) => (S.cards[cid(bank, a)].iv || 0) - (S.cards[cid(bank, b)].iv || 0)).slice(0, N));
  }
  const all = shuffle([...fromDue, ...picks]), out = [];
  while (all.length) { const last = out[out.length - 1]; let i = all.findIndex(q => !last || topicOf(q, x) !== topicOf(last, x)); if (i < 0) i = 0; out.push(all.splice(i, 1)[0]); }
  return out;
}

// ---------------- rendering helpers ----------------
function frameTab(kind, title, tag) { return '<div class="tab"><span class="k">' + esc(kind) + '</span><' + (tag || 'h2') + '>' + esc(title) + '</' + (tag || 'h2') + '></div>'; }
function rich(s) { // inline: `code`, emphasise NOT / EXCEPT
  return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\b(NOT|EXCEPT|FALSE)\b/g, '<strong>$1</strong>');
}
function stemHTML(s) {
  const i = s.indexOf('\n');
  if (i < 0) return rich(s);
  const head = s.slice(0, i), rest = s.slice(i + 1);
  if (/^“/.test(rest.trim())) return rich(head) + '<blockquote>' + rich(rest) + '</blockquote>';
  return rich(head) + '<pre>' + esc(rest) + '</pre>';
}
function topicRow(t, val, label) {
  return '<div class="trow"><span class="nm"><span class="sw" style="background:' + t.c + '"></span>' + esc(t.n) + '</span><span class="pc">' + label + '</span><div class="bar"><i style="width:' + Math.round(val * 100) + '%;background:' + t.c + '"></i></div></div>';
}
function toast(msg) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }
function streak() { let s = 0; const d = new Date(); if (!S.days[today()]) d.setDate(d.getDate() - 1); for (;;) { const k = d.toISOString().slice(0, 10); if (S.days[k]) { s++; d.setDate(d.getDate() - 1); } else break; } return s; }
function backupDue() { return S.answered - S.backup.atAnswered >= 40 && now() - (S.backup.last || 0) > 7 * DAY; }

// ---------------- navigation ----------------
function nav(v) {
  view = v;
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-current', b.dataset.v === v ? 'page' : 'false'));
  $('#tabs').style.display = (v === 'quiz' || v === 'mock') ? 'none' : 'flex';
  render(); window.scrollTo(0, 0);
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) nav(b.dataset.v); });
function render() {
  if (timerI && view !== 'mock') { clearInterval(timerI); timerI = null; }
  ({ home: renderHome, progress: renderProgress, settings: renderSettings, quiz: renderQuiz, summary: renderSummary, mock: renderMock, mockres: renderMockRes })[view]();
}

// ---------------- home ----------------
function renderHome() {
  const { fam, x, E } = cur(), s = stats(fam.id, x);
  let h = '<header class="masthead"><h1 class="brand">MBSE Expert<span>Independent study for OMG modelling certifications</span></h1><span class="save-state">' + (storageOK ? 'Progress saved on this phone' : 'Progress cannot be saved in this browser mode') + '</span></header>';
  if (backupDue()) h += '<div class="banner"><p>You have answered ' + (S.answered - S.backup.atAnswered) + ' questions since your last backup.</p><button class="btn amber" id="bkNow">Back up</button></div>';
  h += '<section class="frame">' + frameTab('act', 'Study now') +
    '<p class="exam-name">' + esc(E.n) + '</p><p class="exam-code">' + esc(fam.name) + ', exam ' + esc(E.code) + '</p>' +
    '<div class="figures"><div class="due"><b>' + s.due + '</b><span>due</span></div><div><b>' + s.seen + '</b><span>of ' + s.total + ' seen</span></div><div><b>' + s.mast + '</b><span>mastered</span></div><div><b>' + streak() + '</b><span>day streak</span></div></div>' +
    '<button class="btn" id="go">Study ' + S.settings.session + ' questions</button><button class="btn ghost" id="mockGo">Mock exam: ' + MOCK_N + ' questions, ' + E.min + ' minutes</button></section>';
  h += '<section class="frame">' + frameTab('par', 'Exam readiness');
  if (s.att >= 60) {
    h += '<p><b style="font-family:var(--cond);font-size:30px">' + s.pct + '%</b> <span class="muted small">estimated score. Pass mark ' + E.pct + '%.</span></p>' +
      '<div class="gauge" aria-hidden="true"><i style="width:' + s.pct + '%"></i><span class="pm" style="left:' + E.pct + '%"></span></div><div class="gauge-l"><span>0</span><span>pass ' + E.pct + '%</span><span>100</span></div>';
  } else h += '<p class="muted small">An estimate appears after about 60 answers in this exam (' + s.att + ' so far). Bars show recent accuracy per topic, weighted by the exam syllabus.</p>';
  Object.keys(s.T).forEach(k => { const st = s.st[k], acc = st.att ? st.ok / st.att : 0; h += topicRow(s.T[k], acc, (st.att ? Math.round(acc * 100) + '%' : 'not started') + ', ' + s.T[k].w + '% of exam'); });
  h += '</section>';
  h += '<section class="frame">' + frameTab('pkg', 'Certifications');
  META.families.forEach(f => {
    h += '<div class="fam"><h3>' + esc(f.name) + '</h3><p>' + esc(f.sub) + '</p>';
    Object.keys(f.exams).forEach(k => {
      const e = f.exams[k], t = f.id + ':' + k, ss = stats(f.id, k);
      const mp = ss.total ? ss.mast / ss.total * 100 : 0, sp = ss.total ? (ss.seen - ss.mast) / ss.total * 100 : 0;
      h += '<button class="exrow" data-t="' + t + '" aria-pressed="' + (S.track === t) + '"><span><span class="nm">' + esc(e.n) + '</span><br><span class="cd">' + esc(e.code) + ', ' + ss.total + ' questions</span></span><span class="st">' + (ss.due ? ss.due + ' due<br>' : '') + Math.round((ss.seen / (ss.total || 1)) * 100) + '% seen</span><span class="bar"><i class="m" style="width:' + mp + '%"></i><i class="s" style="width:' + sp + '%"></i></span></button>';
    });
    h += '</div>';
  });
  h += '</section><footer class="small muted"><p>Practice questions written from published specifications. MBSE Expert is independent of Object Management Group (OMG).</p><a href="about.html">About and credits</a></footer>';
  app.innerHTML = h;
  $('#go').onclick = startSession; $('#mockGo').onclick = startMock;
  const bk = $('#bkNow'); if (bk) bk.onclick = () => saveBackup();
  app.querySelectorAll('.exrow').forEach(b => b.onclick = () => { S.track = b.dataset.t; save(); renderHome(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

// ---------------- study session ----------------
function startSession() {
  const list = buildSession(); if (!list.length) { toast('No questions available for this exam.'); return; }
  Q = { mode: 'learn', list, i: 0, results: [], inRelearn: false };
  prep(); nav('quiz'); askPersist();
}
function prep() { const q = Q.list[Q.i]; Q.order = shuffle(q.o.map((_, i) => i)); Q.sel = []; Q.conf = S.settings.confidence ? null : 'unsure'; Q.checked = false; }
const isCorrect = (q, sel) => sel.length === q.a.length && sel.every(i => q.a.includes(i));
function renderQuiz() {
  const { fam, x } = cur(), q = Q.list[Q.i], multi = q.a.length > 1, id = cid(fam.bank, q), T = fam.topics[topicOf(q, x)] || { n: '', c: '#888' };
  const pos = Q.inRelearn ? 'again ' + (Q.i + 1) + '/' + Q.list.length : (Q.i + 1) + '/' + Q.list.length;
  let h = '<div class="qtop"><button class="xbtn" id="quit">End</button><div class="bar"><i style="width:' + (Q.i / Q.list.length * 100) + '%"></i></div><span class="count">' + pos + '</span></div>';
  h += '<section class="frame">' + frameTab(Q.inRelearn ? 'stm' : 'act', Q.inRelearn ? 'Second look' : 'Question');
  h += '<div class="chips"><span class="chip"><span class="sw" style="background:' + T.c + '"></span>' + esc(T.n) + '</span>' + (!seen(id) && !Q.inRelearn ? '<span class="chip">new</span>' : '') + '</div>';
  h += '<div class="stem">' + stemHTML(q.q) + '</div><p class="hint">' + (multi ? 'Select ' + q.a.length + ' answers.' : 'Select one answer.') + '</p>';
  Q.order.forEach((oi, pi) => {
    let cls = 'opt' + (multi ? ' multi' : '');
    if (Q.checked) { const A = q.a.includes(oi), Se = Q.sel.includes(oi); if (A && Se) cls += ' right'; else if (Se) cls += ' wrong'; else if (A) cls += ' right missed'; }
    h += '<button class="' + cls + '" data-oi="' + oi + '" aria-pressed="' + Q.sel.includes(oi) + '"' + (Q.checked ? ' disabled' : '') + '><span class="mk">' + 'ABCDEF'[pi] + '</span><span>' + rich(q.o[oi]) + '</span></button>';
  });
  if (!Q.checked) {
    if (S.settings.confidence) h += '<div class="conf"><p>How sure are you?</p><div class="seg" role="group" aria-label="Confidence">' + [['guess', 'Guessing'], ['unsure', 'Unsure'], ['sure', 'Confident']].map(([k, l]) => '<button data-c="' + k + '" aria-pressed="' + (Q.conf === k) + '">' + l + '</button>').join('') + '</div></div>';
    const ready = Q.sel.length === q.a.length && Q.conf;
    h += '<button class="btn" id="check"' + (ready ? '' : ' disabled') + '>' + (Q.sel.length !== q.a.length ? (multi ? 'Select ' + q.a.length + ' answers' : 'Select an answer') : !Q.conf ? 'Rate your confidence' : 'Check answer') + '</button>';
  } else {
    const ok = isCorrect(q, Q.sel);
    let cls = ok ? 'ok' : 'bad', title = ok ? 'Correct' : 'Not quite', extra = '';
    if (!ok && Q.conf === 'sure') { cls = 'warn'; title = 'Confident, but wrong'; extra = '<p>Confident mistakes are the ones most worth a pause. Read why, then say the right answer to yourself.</p>'; }
    if (ok && Q.conf === 'guess') extra = '<p>A lucky guess counts as weak recall, so this comes back soon.</p>';
    h += '<button class="btn" id="next">' + (Q.i + 1 < Q.list.length ? 'Next question' : (Q.inRelearn || !Q.results.some(r => !r.ok) ? 'Finish' : 'Review missed questions')) + '</button>';
    h += '<div class="fb ' + cls + '"><h3>' + title + '</h3>' + extra + '<p>' + rich(q.e) + '</p>' + (q.r ? '<p class="ref">Source: ' + esc(q.r) + '</p>' : '') + '</div>';
  }
  h += '</section>';
  app.innerHTML = h;
  $('#quit').onclick = () => { if (Q.results.length) nav('summary'); else nav('home'); };
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (Q.checked) return; const oi = +b.dataset.oi;
    if (multi) { Q.sel = Q.sel.includes(oi) ? Q.sel.filter(v => v !== oi) : (Q.sel.length < q.a.length ? [...Q.sel, oi] : Q.sel); } else Q.sel = [oi];
    renderQuiz();
  });
  app.querySelectorAll('.seg button').forEach(b => b.onclick = () => { Q.conf = b.dataset.c; renderQuiz(); });
  const c = $('#check'); if (c) c.onclick = () => {
    Q.checked = true; const ok = isCorrect(q, Q.sel);
    if (!Q.inRelearn) { grade(id, ok, Q.conf); Q.results.push({ q, ok, conf: Q.conf }); }
    else if (ok) { const cc = card(id); cc.due = now() + 10 * MIN; }
    save(); renderQuiz();
    const next = $('#next');
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
  };
  const n = $('#next'); if (n) n.onclick = () => {
    if (Q.i + 1 < Q.list.length) { Q.i++; prep(); renderQuiz(); window.scrollTo(0, 0); return; }
    const missed = Q.results.filter(r => !r.ok).map(r => r.q);
    if (!Q.inRelearn && missed.length) { Q.inRelearn = true; Q.list = shuffle(missed.slice()); Q.i = 0; prep(); renderQuiz(); window.scrollTo(0, 0); return; }
    nav('summary');
  };
}
function renderSummary() {
  const r = Q.results, ok = r.filter(x => x.ok).length, sureWrong = r.filter(x => !x.ok && x.conf === 'sure').length;
  let h = '<section class="frame">' + frameTab('act', 'Session complete', 'h1') + '<p class="score">' + ok + '<small> / ' + r.length + ' correct</small></p>';
  if (sureWrong) h += '<p class="small">' + sureWrong + ' confident ' + (sureWrong === 1 ? 'mistake is' : 'mistakes are') + ' scheduled to return in about 10 minutes.</p>';
  const missed = r.filter(x => !x.ok);
  if (missed.length) { h += '<details><summary>Missed questions (' + missed.length + ')</summary>'; missed.forEach(x => { h += '<div class="miss"><div class="stem">' + stemHTML(x.q.q) + '</div><p><b>Answer:</b> ' + x.q.a.map(i => rich(x.q.o[i])).join('; ') + '</p></div>'; }); h += '</details>'; }
  h += '<div style="margin-top:14px"><button class="btn" id="again">Study another ' + S.settings.session + '</button><button class="btn ghost" id="home">Back to overview</button></div></section>';
  app.innerHTML = h;
  $('#again').onclick = startSession; $('#home').onclick = () => nav('home');
}

// ---------------- mock exam ----------------
function startMock() {
  const { fam, x, E } = cur(), qs = examQs(fam.id, x), T = topicsFor(fam.id, x);
  const byT = {}; shuffle(qs.slice()).forEach(q => (byT[topicOf(q, x)] = byT[topicOf(q, x)] || []).push(q));
  const W = Object.keys(T).reduce((a, k) => a + T[k].w, 0), list = [];
  const quota = {}; Object.keys(T).forEach(k => quota[k] = Math.round(T[k].w / W * MOCK_N));
  Object.keys(T).forEach(k => { const take = (byT[k] || []).splice(0, quota[k]); list.push(...take); });
  const rest = shuffle(Object.values(byT).flat()); while (list.length < MOCK_N && rest.length) list.push(rest.pop());
  list.length = Math.min(list.length, MOCK_N);
  Q = { mode: 'mock', list: shuffle(list), i: 0, ans: list.map(() => []), flags: list.map(() => false), orders: list.map(q => shuffle(q.o.map((_, i) => i))), end: now() + E.min * MIN, grid: false };
  nav('mock'); askPersist();
}
function fmtT(ms) { ms = Math.max(0, ms); const m = Math.floor(ms / MIN), s = Math.floor(ms % MIN / 1000); return m + ':' + String(s).padStart(2, '0'); }
function renderMock() {
  const q = Q.list[Q.i], multi = q.a.length > 1, left = Q.end - now();
  let h = '<div class="qtop"><button class="xbtn" id="grid">' + (Q.grid ? 'Hide map' : 'Map') + '</button><div class="bar"><i style="width:' + (Q.ans.filter(a => a.length).length / Q.list.length * 100) + '%"></i></div><span class="timer" id="tm" aria-label="Time left">' + fmtT(left) + '</span></div>';
  if (Q.grid) { h += '<section class="frame">' + frameTab('sd', 'All questions') + '<div class="grid90">' + Q.list.map((_, i) => '<button data-g="' + i + '" class="' + (Q.ans[i].length ? 'ans ' : '') + (Q.flags[i] ? 'fl ' : '') + (i === Q.i ? 'cur' : '') + '" aria-label="Question ' + (i + 1) + '">' + (i + 1) + '</button>').join('') + '</div><button class="btn amber" id="submit" style="margin-top:14px">Submit exam</button></section>'; }
  h += '<section class="frame">' + frameTab('sd', 'Question ' + (Q.i + 1) + ' of ' + Q.list.length);
  h += '<div style="display:flex;justify-content:flex-end"><button class="flag" id="flag" aria-pressed="' + Q.flags[Q.i] + '">' + (Q.flags[Q.i] ? 'Flagged' : 'Flag for review') + '</button></div>';
  h += '<div class="stem">' + stemHTML(q.q) + '</div><p class="hint">' + (multi ? 'Select ' + q.a.length + ' answers.' : 'Select one answer.') + '</p>';
  Q.orders[Q.i].forEach((oi, pi) => { h += '<button class="opt' + (multi ? ' multi' : '') + '" data-oi="' + oi + '" aria-pressed="' + Q.ans[Q.i].includes(oi) + '"><span class="mk">' + 'ABCDEF'[pi] + '</span><span>' + rich(q.o[oi]) + '</span></button>'; });
  h += '<div class="btnrow" style="margin-top:6px"><button class="btn ghost" id="prev"' + (Q.i ? '' : ' disabled') + '>Previous</button><button class="btn" id="nxt">' + (Q.i + 1 < Q.list.length ? 'Next' : 'Review and submit') + '</button></div></section>';
  app.innerHTML = h;
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => { const oi = +b.dataset.oi; let a = Q.ans[Q.i]; if (multi) a = a.includes(oi) ? a.filter(v => v !== oi) : (a.length < q.a.length ? [...a, oi] : a); else a = [oi]; Q.ans[Q.i] = a; renderMock(); });
  $('#flag').onclick = () => { Q.flags[Q.i] = !Q.flags[Q.i]; renderMock(); };
  $('#prev').onclick = () => { if (Q.i) { Q.i--; renderMock(); window.scrollTo(0, 0); } };
  $('#nxt').onclick = () => { if (Q.i + 1 < Q.list.length) { Q.i++; renderMock(); window.scrollTo(0, 0); } else { Q.grid = true; renderMock(); window.scrollTo(0, 0); } };
  $('#grid').onclick = () => { Q.grid = !Q.grid; renderMock(); };
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { Q.i = +b.dataset.g; Q.grid = false; renderMock(); window.scrollTo(0, 0); });
  const sb = $('#submit'); if (sb) sb.onclick = () => { const un = Q.ans.filter(a => !a.length).length, fl = Q.flags.filter(Boolean).length; if (confirm('Submit the exam?' + (un ? ' ' + un + ' unanswered.' : '') + (fl ? ' ' + fl + ' flagged.' : ''))) finishMock(); };
  if (!timerI) timerI = setInterval(() => { const el = $('#tm'); const l = Q.end - now(); if (l <= 0) { clearInterval(timerI); timerI = null; finishMock(); return; } if (el) el.textContent = fmtT(l); }, 1000);
}
function finishMock() {
  if (timerI) { clearInterval(timerI); timerI = null; }
  const { fam, x, E } = cur(), T = topicsFor(fam.id, x);
  const per = {}; let score = 0;
  Q.list.forEach((q, i) => { const ok = isCorrect(q, Q.ans[i]); if (ok) score++; const k = topicOf(q, x); per[k] = per[k] || [0, 0]; per[k][1]++; if (ok) per[k][0]++; if (Q.ans[i].length) grade(cid(fam.bank, q), ok, 'unsure'); });
  const total = Q.list.length, passN = Math.ceil(E.pct / 100 * total);
  Q.result = { score, total, per, pass: score >= passN, passN };
  S.mocks.push({ track: S.track, code: E.code, date: now(), score, total, pass: score >= passN, mins: Math.round((E.min * MIN - Math.max(0, Q.end - now())) / MIN) });
  save(); Q.mode = 'mockres'; nav('mockres');
}
function renderMockRes() {
  const { fam, x, E } = cur(), r = Q.result, T = topicsFor(fam.id, x);
  let h = '<section class="frame">' + frameTab('sd', 'Mock exam result', 'h1') + '<p class="score">' + r.score + '<small> / ' + r.total + '</small></p><span class="verdict ' + (r.pass ? 'pass' : 'fail') + '">' + (r.pass ? 'Pass' : 'Below the pass mark') + '</span><p class="small muted">Pass mark ' + E.pct + '%, so ' + r.passN + ' of ' + r.total + '. Answered questions also update your study schedule.</p>';
  Object.keys(T).forEach(k => { const p = r.per[k]; if (p) h += topicRow(T[k], p[0] / p[1], p[0] + '/' + p[1]); });
  h += '</section><section class="frame">' + frameTab('sd', 'Answers') + '<div class="grid90">' + Q.list.map((q, i) => '<button data-g="' + i + '" class="' + (isCorrect(q, Q.ans[i]) ? 'r' : 'w') + '">' + (i + 1) + '</button>').join('') + '</div><div id="rev"></div></section>';
  h += '<button class="btn" id="home">Back to overview</button>';
  app.innerHTML = h;
  $('#home').onclick = () => nav('home');
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
    const i = +b.dataset.g, q = Q.list[i], ok = isCorrect(q, Q.ans[i]);
    $('#rev').innerHTML = '<div class="miss"><p><b>Question ' + (i + 1) + '</b></p><div class="stem">' + stemHTML(q.q) + '</div><p><b>Your answer:</b> ' + (Q.ans[i].length ? Q.ans[i].map(o => rich(q.o[o])).join('; ') : 'none') + '</p><p><b>Correct:</b> ' + q.a.map(o => rich(q.o[o])).join('; ') + '</p><div class="fb ' + (ok ? 'ok' : 'bad') + '"><p>' + rich(q.e) + '</p>' + (q.r ? '<p class="ref">Source: ' + esc(q.r) + '</p>' : '') + '</div></div>';
    $('#rev').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

// ---------------- progress ----------------
function renderProgress() {
  const { fam, x, E } = cur(), s = stats(fam.id, x);
  let h = '<section class="frame">' + frameTab('bdd', 'Progress: ' + E.code, 'h1');
  h += '<div class="figures"><div><b>' + s.seen + '</b><span>seen</span></div><div><b>' + s.mast + '</b><span>mastered</span></div><div class="due"><b>' + s.due + '</b><span>due</span></div><div><b>' + s.total + '</b><span>in bank</span></div></div>';
  h += '<p class="small muted">Mastered means the next review is at least three weeks away.</p>';
  Object.keys(s.T).forEach(k => { const st = s.st[k]; h += topicRow(s.T[k], st.total ? st.mast / st.total : 0, st.mast + ' mastered, ' + st.seen + '/' + st.total + ' seen'); });
  h += '</section>';
  // last 21 days
  const days = []; for (let i = 20; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(S.days[d.toISOString().slice(0, 10)] || 0); }
  const mx = Math.max(10, ...days);
  h += '<section class="frame">' + frameTab('act', 'Answers per day, last 3 weeks') + '<div class="cal" aria-label="Answers per day">' + days.map(v => '<div class="' + (v ? '' : 'z') + '" style="height:' + Math.max(2, v / mx * 100) + '%" title="' + v + '"></div>').join('') + '</div><div class="cal-l"><span>3 weeks ago</span><span>today</span></div><p class="small muted" style="margin-top:8px">' + S.answered + ' answers in total, streak ' + streak() + ' days.</p></section>';
  h += '<section class="frame">' + frameTab('sd', 'Mock exams');
  if (!S.mocks.length) h += '<p class="muted small">No mock exams yet. A mock uses 90 questions spread by the syllabus weights and the real time limit.</p>';
  else h += '<table class="hist"><tr><th>Date</th><th>Exam</th><th>Score</th><th></th></tr>' + S.mocks.slice().reverse().slice(0, 20).map(m => '<tr><td>' + fmtDate(m.date) + '</td><td>' + esc(m.code) + '</td><td>' + m.score + '/' + m.total + '</td><td>' + (m.pass ? 'pass' : '') + '</td></tr>').join('') + '</table>';
  h += '</section>';
  h += '<section class="frame">' + frameTab('pkg', 'All certifications');
  META.families.forEach(f => Object.keys(f.exams).forEach(k => { const ss = stats(f.id, k); h += topicRow({ n: f.exams[k].code, c: f.topics[Object.keys(f.topics)[0]].c }, ss.total ? ss.seen / ss.total : 0, ss.seen + '/' + ss.total + ' seen, ' + ss.mast + ' mastered'); }));
  h += '</section>';
  app.innerHTML = h;
}

// ---------------- backup and settings ----------------
function backupPayload() { return { app: 'mbse-expert', format: 1, exported: new Date().toISOString(), state: S }; }
function markBackedUp() { S.backup.last = now(); S.backup.atAnswered = S.answered; save(); }
async function saveBackup() {
  const name = 'mbse-expert-backup-' + today() + '.json';
  const blob = new Blob([JSON.stringify(backupPayload())], { type: 'application/json' });
  try {
    const file = new File([blob], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'MBSE Expert backup' });
      markBackedUp(); toast('Backup shared. Choose Save to Files to keep it on the phone.'); render(); return;
    }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  markBackedUp(); toast('Backup saved to your downloads.'); render();
}
function mergeState(inc) {
  if (!inc || !inc.cards) throw new Error('not a backup');
  for (const id in inc.cards) { const a = S.cards[id], b = inc.cards[id]; if (!a || (b.t || 0) > (a.t || 0)) S.cards[id] = b; }
  const seenM = new Set(S.mocks.map(m => m.date + m.track));
  (inc.mocks || []).forEach(m => { if (!seenM.has(m.date + m.track)) S.mocks.push(m); });
  S.mocks.sort((p, q) => p.date - q.date);
  for (const d in inc.days || {}) S.days[d] = Math.max(S.days[d] || 0, inc.days[d]);
  S.answered = Math.max(S.answered, inc.answered || 0);
  if (inc.settings) S.settings = Object.assign(S.settings, inc.settings);
  if (inc.track && trackValid(inc.track)) S.track = inc.track;
}
function restoreFrom(text) {
  let o; text = text.trim();
  try { o = JSON.parse(text); } catch (e) { try { o = JSON.parse(decodeURIComponent(escape(atob(text)))); } catch (e2) { throw new Error('That is not a backup file or code from MBSE Expert.'); } }
  if (o && o.app === 'mbse-expert' && o.state) { mergeState(o.state); return 'Backup restored and merged with this phone’s progress.'; }
  if (o && o.cards && o.v === 1 && o.backup) { mergeState(o); return 'Backup restored.'; }
  if (o && o.cards) return importLegacy(o);
  throw new Error('That is not a backup file or code from MBSE Expert.');
}
// Codes from the four earlier trainers stored cards by bare question id
function importLegacy(o, forced) {
  const sel = forced || ($('#legacyBank') && $('#legacyBank').value) || 'auto';
  let bank = sel;
  if (sel === 'auto') { bank = o.exam === 'M' ? 'v2' : o.exam === 'U' ? 'sysml' : !o.exam ? 'uaf' : null; }
  if (!bank) throw new Error('This code could come from the SysML or the UML trainer. Pick which one under “Codes from the old trainers”, then restore again.');
  const ids = new Set(BANKS[bank].map(q => String(q.id))); let n = 0;
  for (const id in o.cards) { if (!ids.has(String(id))) continue; const k = bank + ':' + id, a = S.cards[k], b = o.cards[id]; if (!a || (b.t || 0) > (a.t || 0)) { S.cards[k] = b; n++; } }
  const famId = META.families.find(f => f.bank === bank).id;
  (o.mocks || []).forEach(m => {
    const ex = FAM[famId].exams[m.exam] ? m.exam : (FAM[famId].exams[o.exam] ? o.exam : Object.keys(FAM[famId].exams)[0]), E = FAM[famId].exams[ex];
    const date = m.ts || m.date || now(), total = m.n || m.total || 90;
    if (S.mocks.some(x => x.date === date)) return;
    S.mocks.push({ track: famId + ':' + ex, code: E.code, date, score: m.score, total, pass: m.score >= Math.ceil(E.pct / 100 * total) });
  });
  S.mocks.sort((p, q) => p.date - q.date);
  for (const d in o.days || {}) S.days[d] = Math.max(S.days[d] || 0, o.days[d]);
  return 'Imported ' + n + ' questions of progress from the old ' + ({ sysml: 'SysML', uml: 'UML', v2: 'SysML v2', uaf: 'UAF' })[bank] + ' trainer.';
}
function renderSettings() {
  const st = S.settings, last = S.backup.last ? fmtDate(S.backup.last) : 'never';
  let h = '<section class="frame">' + frameTab('req', 'Backup', 'h1');
  h += '<div class="set"><p style="color:var(--ink)">Your progress lives in this browser on this phone. Save a backup file now and then, so a cleared browser or a new phone does not lose it.</p><p>Last backup: ' + last + '. ' + (S.answered - S.backup.atAnswered) + ' ' + ((S.answered - S.backup.atAnswered) === 1 ? 'answer' : 'answers') + ' since.</p><button class="btn" id="bkSave">Save backup file</button><button class="btn ghost" id="bkLoad">Restore from backup file</button></div>';
  h += '<div class="set"><h3>Move progress with a code</h3><p>Copy a text code to paste into this app on another device, or paste a code here. Restoring merges: for each question the more recent progress wins.</p><textarea id="code" aria-label="Backup code" placeholder="Paste a backup code here"></textarea><div class="btnrow" style="margin-top:10px"><button class="btn ghost" id="cpy">Copy my code</button><button class="btn ghost" id="rst">Restore pasted code</button></div></div>';
  h += '<div class="set"><h3>Codes from the old trainers</h3><p>Backup codes from the separate SysML, UML, SysML v2 and UAF trainers work here too. Paste one above and restore. For SysML and UML codes, say which trainer it came from.</p><select id="legacyBank"><option value="auto">Work it out from the code</option><option value="sysml">SysML certification trainer</option><option value="uml">UML certification trainer</option><option value="v2">SysML v2 Model User trainer</option><option value="uaf">UAF Model User trainer</option></select></div>';
  h += '</section><section class="frame">' + frameTab('stm', 'Study settings');
  h += '<div class="set"><h3>Questions per session</h3><div class="seg" role="group" aria-label="Session length">' + [10, 20, 30].map(n => '<button data-n="' + n + '" aria-pressed="' + (st.session === n) + '">' + n + '</button>').join('') + '</div></div>';
  h += '<div class="set"><h3>Confidence rating</h3><p>Rating how sure you are before checking makes lucky guesses come back sooner.</p><div class="seg" role="group" aria-label="Confidence rating">' + [[true, 'On'], [false, 'Off']].map(([v, l]) => '<button data-cf="' + v + '" aria-pressed="' + (st.confidence === v) + '">' + l + '</button>').join('') + '</div></div>';
  h += '<div class="set"><h3>Appearance</h3><div class="seg" role="group" aria-label="Theme">' + [['auto', 'Match phone'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => '<button data-th="' + v + '" aria-pressed="' + (st.theme === v) + '">' + l + '</button>').join('') + '</div></div>';
  h += '<div class="set"><h3>Install on your phone</h3><p>iPhone: open in Safari, tap Share, then Add to Home Screen. Android: open in Chrome, tap the menu, then Install app. Once installed it works offline.</p></div>';
  h += '</section><section class="frame">' + frameTab('uc', 'Reset');
  const { E } = cur();
  h += '<div class="set"><p>Reset clears progress on this phone only. Save a backup first if you may want it back.</p><div class="btnrow"><button class="btn ghost" id="rsE">Reset ' + esc(E.code) + '</button><button class="btn ghost" id="rsA">Reset everything</button></div></div>';
  h += '</section><section class="frame">' + frameTab('pkg', 'Versions') +
    '<p>App version <strong>' + esc(APP_VERSION) + '</strong></p>' +
    '<button type="button" id="refreshNow" class="btn">Refresh now</button> <span role="status" id="appUpdateStatus"></span>' +
    '<p>Question bank version <strong>' + esc(META.version) + '</strong></p></section>';
  app.innerHTML = h;
  $('#bkSave').onclick = saveBackup;
  $('#bkLoad').onclick = () => { const f = $('#fileIn'); f.value = ''; f.click(); };
  $('#cpy').onclick = async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(backupPayload())))); $('#code').value = code; try { await navigator.clipboard.writeText(code); toast('Code copied.'); } catch (e) { $('#code').select(); toast('Code shown above. Copy it from the box.'); } markBackedUp(); };
  $('#rst').onclick = () => { const t = $('#code').value; if (!t.trim()) { toast('Paste a code first.'); return; } try { const m = restoreFrom(t); save(); toast(m); $('#code').value = ''; } catch (e) { toast(e.message); } };
  app.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { st.session = +b.dataset.n; save(); renderSettings(); });
  app.querySelectorAll('[data-cf]').forEach(b => b.onclick = () => { st.confidence = b.dataset.cf === 'true'; save(); renderSettings(); });
  app.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { st.theme = b.dataset.th; save(); applyTheme(); renderSettings(); });
  $('#rsE').onclick = () => { const { fam, x, E } = cur(); if (!confirm('Clear all progress for ' + E.code + ' on this phone?')) return; examQs(fam.id, x).forEach(q => delete S.cards[cid(fam.bank, q)]); S.mocks = S.mocks.filter(m => m.track !== S.track); save(); toast('Progress for ' + E.code + ' cleared.'); };
  $('#rsA').onclick = () => { if (!confirm('Clear all progress for every exam on this phone?')) return; const keep = S.settings, tr = S.track; S = blank(); S.settings = keep; S.track = tr; save(); toast('All progress cleared.'); };
}
$('#fileIn').addEventListener('change', async e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  try { const m = restoreFrom(await f.text()); save(); toast(m); render(); } catch (err) { toast(err.message); }
});


// A manual check never reloads a tab or clears the user's offline data.
document.addEventListener("click", async event => {
  const button = event.target.closest?.("#refreshNow");
  if (!button || button.disabled) return;
  const status = document.getElementById("appUpdateStatus");
  if (!/^https?:$/.test(location.protocol)) {
    status.textContent = "Open the hosted app to check for updates.";
    return;
  }
  const controller = new AbortController();
  const deadline = setTimeout(() => controller.abort(), 20000);
  button.disabled = true;
  status.textContent = "Checking for updates…";
  try {
    const current = APP_VERSION;
    async function readVersion(token) {
      const url = new URL("version.js", location.href);
      url.searchParams.set("app-check", token);
      const response = await fetch(url, {
        cache: "no-store", redirect: "error", mode: "same-origin", signal: controller.signal
      });
      if (!response.ok) throw Error("App unavailable");
      const text = await response.text();
      const version = text.match(/const APP_VERSION = '(\d+\.\d+\.\d+)'/)?.[1];
      if (!version) throw Error("Unrecognised release");
      return version;
    }
    const latest = await readVersion(String(Date.now()));
    if (latest === current) {
      status.textContent = "Up to date · v" + current;
      return;
    }
    if (latest.localeCompare(current, "en", {numeric: true}) < 0) {
      status.textContent = "This copy is newer than the hosted version.";
      return;
    }
    if (!button.isConnected) return;
    if (navigator.serviceWorker?.controller) {
      status.textContent = "Preparing v" + latest + "…";
      const registration = await navigator.serviceWorker.getRegistration();
      if (!registration.installing && !registration.waiting) await registration.update();
      // A download can fail after update() resolves. Check the active offline copy as well.
      while (registration.installing || registration.waiting || registration.active?.state === "activating") {
        if (controller.signal.aborted) throw Error("Timed out");
        if (!button.isConnected) return;
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      if (await readVersion("installed") !== latest) {
        status.textContent = "The update isn’t ready yet. Try again shortly.";
        return;
      }
    }
    if (!button.isConnected || controller.signal.aborted) return;
    status.textContent = "Version " + latest + " is available. Save any changes before opening it. ";
    const open = document.createElement("button");
    open.type = "button";
    open.className = button.className;
    open.textContent = "Open update";
    open.onclick = async () => {
      if (open.isConnected) location.reload();
    };
    status.append(open);
  } catch {
    status.textContent = "Couldn’t check for updates. Check your connection and try again.";
  } finally {
    clearTimeout(deadline);
    button.disabled = false;
  }
});

// ---------------- start ----------------
window.addEventListener('beforeunload', save);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });
loadData().then(() => { render(); }).catch(err => { console.error(err);
  app.innerHTML = '<section class="frame">' + frameTab('req', 'Questions could not load') + '<p>The question files did not load. Check the connection and reload. If you opened index.html straight from a folder, serve it from GitHub Pages or a local web server instead, because browsers block reading the data files from disk.</p></section>';
});
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
})();

// iOS can restore a layout viewport taller than the visible screen.
// Measure the unshifted edge so repeated events never accumulate offsets.
;(function keepNavigationVisible() {
  const viewport = window.visualViewport;
  if (!viewport) return;
  const root = document.documentElement;
  let settle;
  function measure() {
    if (document.hidden || !viewport.height) return;
    const edge = root.clientHeight;
    const gap = Math.ceil(edge - viewport.height - Math.max(0, viewport.offsetTop));
    // Ignore pinch zoom and stale keyboard-sized gaps after returning to the app.
    const lift = viewport.scale === 1 && gap > 0 && gap <= 120 ? gap : 0;
    root.style.setProperty('--nav-lift', lift + 'px');
  }
  function resume() {
    measure();
    clearTimeout(settle);
    settle = setTimeout(measure, 500);
  }
  viewport.addEventListener('resize', measure);
  viewport.addEventListener('scroll', measure);
  window.addEventListener('resize', resume);
  window.addEventListener('pageshow', resume);
  document.addEventListener('visibilitychange', resume);
  resume();
})();

// app.js: Lale Turks, de cursus-app
{
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const dayNum = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const dayStr = n => { const d = new Date(n * 864e5); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); };
const NLM = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
const fmtDate = s => { const [y, m, d] = s.split('-').map(Number); return d + ' ' + NLM[m - 1] + ' ' + y; };
const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1a7 7 0 0 0 6-6.9h-2z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
};
const playBtn = (t, cls = '') => `<button class="play ${cls}" data-say="${esc(t)}" aria-label="Beluister: ${esc(t)}">${ICON.play}</button>`;
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toastT); toastT = setTimeout(() => t.style.display = 'none', 3500); }

// ---------- inhoud voorbereiden ----------
LESSONS.forEach(l => {
  l.W = (l.words || '').split(';').filter(Boolean).map(x => { const [tr, nl] = x.split('|'); return { tr: tr.trim(), nl: nl.trim(), u: l.n }; });
});
const ALLW = LESSONS.flatMap(l => l.W);
// ---------- eigen naam in dialogen ----------
// In de lesstof heet de cursist "Daan"; in de app wordt dat de voornaam van wie er ingelogd is.
const ORIG = JSON.stringify(LESSONS.map(l => ({ dialog: l.dialog, phrases: l.phrases, ex: l.ex, chat: l.chat, grammar: l.grammar, write: l.write })));
const ME = () => (S.name || (IN_CLAUDE && who ? who.trim().split(/\s+/)[0] : '') || 'Daan').trim();
let persKey = '';
function personalize() {
  const n = ME(), f = S.sex === 'v', key = n + f;
  if (key === persKey) return; persKey = key;
  const fix = t => t.replace(/Daan Bey/g, n + (f ? ' Hanım' : ' Bey')).replace(/meneer Daan/g, (f ? 'mevrouw ' : 'meneer ') + n).replace(/\bDaan\b/g, n);
  const walk = v => typeof v === 'string' ? fix(v) : Array.isArray(v) ? v.map(walk) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : v;
  JSON.parse(ORIG).forEach((o, i) => Object.assign(LESSONS[i], walk(o)));
}
function setName(name, sex) { S.name = name.trim().split(/\s+/)[0] || ''; S.name = S.name.charAt(0).toLocaleUpperCase('tr') + S.name.slice(1); S.sex = sex; S.nameT = Date.now(); save(); route(); }
function nameForm(compact) {
  return `<form class="${compact ? 'note' : 'card'}" id="nmf" style="max-width:560px${compact ? ';margin:0 auto 16px' : ';margin-top:14px'}"><h3 style="margin-top:0">${compact ? 'Hoe heet je?' : 'Jouw naam in de lessen'}</h3>
    <p class="small mute">In de dialogen speel jij een rol. Daar gebruiken we je voornaam, en in het Turks spreken anderen je aan met Bey (meneer) of Hanım (mevrouw).</p>
    <div class="row"><input class="inp" id="nmi" autocomplete="given-name" placeholder="Voornaam" aria-label="Voornaam" value="${esc(S.name || (IN_CLAUDE ? ME() : ''))}" required style="flex:1;min-width:140px">
    <select id="nms" aria-label="Aanspreekvorm"><option value="m" ${S.sex !== 'v' ? 'selected' : ''}>Bey (meneer)</option><option value="v" ${S.sex === 'v' ? 'selected' : ''}>Hanım (mevrouw)</option></select><button class="btn">Opslaan</button></div></form>`;
}
document.addEventListener('submit', e => { if (e.target.id !== 'nmf') return; e.preventDefault(); const v = e.target.querySelector('#nmi').value.trim(); if (!v) return; setName(v, e.target.querySelector('#nms').value); toast('Opgeslagen. In de lessen heet je nu ' + ME() + '.'); });
const wordsFor = l => l.review ? l.review.flatMap(n => LESSONS[n - 1].W) : l.exam ? ALLW : l.W;
const altsOf = tr => tr.split(' / ').map(s => s.trim());
const LV = TR.PRON, PNL = TR.PRON_NL;

// ---------- opslag ----------
const LS = 'lale-turks-v1';
const blank = () => ({ start: today(), startT: 1, done: {}, cnt: {}, mins: {}, srs: {}, cando: {}, exam: {}, chats: {}, dev: Math.random().toString(36).slice(2, 8), owner: '' });
const S = blank();
let LSK = LS;
try { Object.assign(S, JSON.parse(localStorage.getItem(LS)) || {}); } catch (e) {}
let db = null, uid = null, synced = false, dirty = { profile: 0, srs: 0 }, saveT, syncState = 'local', who = '';
function saveLocal() { try { localStorage.setItem(LSK, JSON.stringify(S)); } catch (e) {} }
// Elke ingelogde persoon heeft een eigen voortgang, ook op een gedeeld apparaat.
function useAccount(id) {
  let mine = null;
  try { mine = JSON.parse(localStorage.getItem(LS + ':' + id)); } catch (e) {}
  if (mine || (S.owner && S.owner !== id)) { for (const k of Object.keys(S)) delete S[k]; Object.assign(S, blank(), mine || {}); }
  else { try { localStorage.removeItem(LS); } catch (e) {} }
  S.owner = id; LSK = LS + ':' + id; saveLocal();
}
function save(which = 'profile') { saveLocal(); dirty[which] = 1; clearTimeout(saveT); saveT = setTimeout(flush, 1500); }
const profileOf = () => ({ name: S.name || '', sex: S.sex || '', nameT: S.nameT || 0, start: S.start, startT: S.startT, done: S.done, cnt: S.cnt, mins: S.mins, cando: S.cando, exam: S.exam, t: Date.now() });
async function flush() {
  if (SB) return sbFlush();
  if (!db || !uid || !synced) return;
  for (const k of ['profile', 'srs']) if (dirty[k]) {
    dirty[k] = 0;
    try { await db.doc(`data/users/${uid}/${k}`).set(k === 'srs' ? { srs: S.srs, t: Date.now() } : profileOf()); setSync('ok'); }
    catch (e) { dirty[k] = 1; setSync('err'); }
  }
}
function setSync(s) {
  syncState = s;
  const m = { local: 'Voortgang op dit apparaat', ok: 'Voortgang gesynchroniseerd', slow: 'Verbinden…', err: 'Synchroniseren mislukt, lokaal bewaard', out: 'Niet ingelogd · Inloggen', nocfg: 'Voortgang op dit apparaat', offline: 'Offline · wordt later gesynchroniseerd' };
  $('#sync').textContent = (who ? who + ' · ' : '') + (m[s] || '');
}
function merge(p, s) {
  if (p) {
    if ((p.startT || 0) > (S.startT || 0) && p.start) { S.start = p.start; S.startT = p.startT; }
    if ((p.nameT || 0) > (S.nameT || 0)) { S.name = p.name; S.sex = p.sex; S.nameT = p.nameT; }
    for (const [u, o] of Object.entries(p.done || {})) S.done[u] = { ...o, ...(S.done[u] || {}) };
    for (const [u, o] of Object.entries(p.cnt || {})) { S.cnt[u] = S.cnt[u] || {}; for (const [k, v] of Object.entries(o)) S.cnt[u][k] = Math.max(v, S.cnt[u][k] || 0); }
    for (const [d, o] of Object.entries(p.mins || {})) { if (typeof o !== 'object') continue; S.mins[d] = S.mins[d] || {}; for (const [k, v] of Object.entries(o)) S.mins[d][k] = Math.max(v, S.mins[d][k] || 0); }
    for (const [i, v] of Object.entries(p.cando || {})) if (!S.cando[i] || v[1] > S.cando[i][1]) S.cando[i] = v;
    for (const [k, v] of Object.entries(p.exam || {})) S.exam[k] = Math.max(v, S.exam[k] || 0);
  }
  if (s && s.srs) for (const [k, v] of Object.entries(s.srs)) { const m = S.srs[k]; if (!m || v[2] > m[2]) S.srs[k] = v; }
  saveLocal();
}
const C = window.claude;
const IN_CLAUDE = !!C?.use;
const CFG = window.LALE_CONFIG || {};
const TUTOR_URL = 'https://claude.ai/artifact/9XruXE8i1QX4sisx2GjCCJ';

// ---------- losse app: inloggen en synchroniseren via Supabase ----------
let SB = null, flushing = false;
const loadScript = src => new Promise((res, rej) => { const el = document.createElement('script'); el.src = src; el.onload = res; el.onerror = rej; document.head.appendChild(el); });
async function sbBoot() {
  if (!CFG.url || !CFG.key) return setSync('nocfg');
  try { await loadScript('vendor/supabase.js'); } catch (e) { return setSync('err'); }
  SB = window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'lale-auth' } });
  SB.auth.onAuthStateChange(ev => { if (ev === 'PASSWORD_RECOVERY') location.hash = 'account-nieuw'; });
  try {
    const { data } = await SB.auth.getSession();
    if (!data.session) { setSync('out'); if (/account/.test(location.hash)) route(); return; }
    await sbStart(data.session.user);
  } catch (e) { setSync(navigator.onLine === false ? 'offline' : 'err'); }
}
async function sbStart(user) {
  uid = user.id; who = user.email || ''; useAccount(uid); setSync('slow');
  try { await sbPull(); synced = true; dirty = { profile: 1, srs: 1 }; await sbFlush(); }
  catch (e) { setSync(navigator.onLine === false ? 'offline' : 'err'); synced = true; }
  route();
}
async function sbPull() {
  const { data, error } = await SB.from('progress').select('profile,srs').eq('user_id', uid).maybeSingle();
  if (error) throw error;
  if (data) merge(data.profile, { srs: data.srs || {} });
}
async function sbFlush() {
  if (!uid || !synced || flushing || (!dirty.profile && !dirty.srs)) return;
  flushing = true; dirty = { profile: 0, srs: 0 };
  try {
    await sbPull();
    const { error } = await SB.from('progress').upsert({ user_id: uid, profile: profileOf(), srs: S.srs, updated_at: new Date().toISOString() });
    if (error) throw error;
    setSync('ok');
  } catch (e) { dirty = { profile: 1, srs: 1 }; setSync(navigator.onLine === false ? 'offline' : 'err'); }
  flushing = false;
}
async function sbLogout() {
  try { await SB.auth.signOut(); } catch (e) {}
  uid = null; synced = false; who = ''; LSK = LS;
  for (const k of Object.keys(S)) delete S[k];
  Object.assign(S, blank());
  setSync('out'); location.hash = 'account';
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') { flush(); return; }
  if (SB && uid && synced) sbPull().then(() => { if (/^(vandaag|cursus|voortgang|)$/.test(location.hash.slice(1))) route(); }).catch(() => {});
});
addEventListener('online', () => { dirty = { profile: 1, srs: 1 }; flush(); });

async function boot() {
  if (!IN_CLAUDE) return sbBoot();
  try {
    const [d, u] = await Promise.all([C.use('db'), C.use('user')]);
    if (!d || !u) return setSync('local');
    setSync('slow');
    uid = await u.id(); useAccount(uid); db = d;
    try { const ps = await u.profiles([uid]); who = ps?.[uid]?.name || ''; } catch (e) {}
    route();
    const [p, s] = await Promise.all([db.doc(`data/users/${uid}/profile`).get(), db.doc(`data/users/${uid}/srs`).get()]);
    const cached = (!p.exists && p.metadata?.fromCache) || (!s.exists && s.metadata?.fromCache);
    merge(p.exists ? p.data() : null, s.exists ? s.data() : null);
    if (cached) { setSync('local'); return; }
    synced = true; dirty = { profile: 1, srs: 1 }; await flush(); setSync('ok'); route();
  } catch (e) { setSync('err'); }
}

// ---------- tijd bijhouden ----------
let lastAct = Date.now();
['pointerdown', 'keydown', 'scroll'].forEach(e => addEventListener(e, () => lastAct = Date.now(), { passive: true, capture: true }));
setInterval(() => {
  if (document.visibilityState !== 'visible' || Date.now() - lastAct > 120000) return;
  const d = today(); S.mins[d] = S.mins[d] || {}; S.mins[d][S.dev] = (S.mins[d][S.dev] || 0) + 0.5;
  saveLocal(); if (Math.round(S.mins[d][S.dev] * 2) % 4 === 0) save('profile');
}, 30000);
const minsOn = d => Object.values(S.mins[d] || {}).reduce((a, b) => a + b, 0);
const curWeek = () => Math.min(26, Math.max(1, Math.floor((dayNum(today()) - dayNum(S.start)) / 7) + 1));
const weekMins = w => { let t = 0; const s = dayNum(S.start) + (w - 1) * 7; for (let i = 0; i < 7; i++) t += minsOn(dayStr(s + i)); return t; };
const totalMins = () => Object.keys(S.mins).reduce((a, d) => a + minsOn(d), 0);

// ---------- spraak: uitspreken ----------
let ttsCap = null, dict = null, sampleCap = null, dTarget = null;
if (C?.use) {
  C.use('tts').then(t => ttsCap = t).catch(() => {});
  C.use('sample').then(s => { sampleCap = s; if (/gesprek|les-/.test(location.hash)) route(); }).catch(() => {});
  C.use('dictation').then(d => {
    if (!d) return;
    try { d.onPartial(({ text }) => dTarget?.partial?.(text));
    d.onFinal(({ text }) => dTarget?.final?.(text));
    d.onState(({ state, reason }) => dTarget?.state?.(state, reason)); dict = d; } catch (e) { return; }
    if (/spreken|gesprek|les-/.test(location.hash)) route();
  }).catch(() => {});
}
function webDict() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  const h = {}; let cur = null;
  return {
    web: true,
    start() {
      return new Promise((res, rej) => {
        const r = new SR(); cur = r; r.lang = 'tr-TR'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
        r.onstart = () => { h.s?.({ state: 'listening' }); res(); };
        r.onresult = e => { let fin = '', par = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t; else par += t; } if (par) h.p?.({ text: par }); if (fin) h.f?.({ text: fin }); };
        r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') rej({ code: 'not_granted' }); };
        r.onend = () => h.s?.({ state: 'idle', reason: 'stopped' });
        try { r.start(); } catch (e) { rej(e); }
      });
    },
    stop() { try { cur?.stop(); } catch (e) {} return Promise.resolve(); },
    onPartial(f) { h.p = f; }, onFinal(f) { h.f = f; }, onState(f) { h.s = f; }
  };
}
if (!IN_CLAUDE) {
  const d = webDict();
  if (d) { d.onPartial(({ text }) => dTarget?.partial?.(text)); d.onFinal(({ text }) => dTarget?.final?.(text)); d.onState(({ state, reason }) => dTarget?.state?.(state, reason)); dict = d; }
}
let rate = 1;
function speakFallback(text) {
  const ss = window.speechSynthesis;
  if (!ss) return toast('Uitspraak is niet beschikbaar in deze browser.');
  const v = ss.getVoices().find(v => /^tr/i.test(v.lang));
  if (!v && !speakFallback.warned) { speakFallback.warned = 1; toast('Geen Turkse stem gevonden. Voeg er een toe in de spraakinstellingen van je apparaat.'); }
  const u = new SpeechSynthesisUtterance(text); u.lang = 'tr-TR'; if (v) u.voice = v; u.rate = 0.9 * rate;
  ss.cancel(); ss.speak(u);
}
async function say(text) {
  if (!text) return;
  if (ttsCap) {
    try { await ttsCap.speak(text, { language: 'tr', rate }); return; }
    catch (e) { if (e?.code === 'viewer_stopped' || e?.code === 'busy') return; if (e?.code === 'not_granted') ttsCap = null; }
  }
  speakFallback(text);
}
async function sayLines(lines) { // [{text, who}]
  const voices = ['airy', 'rounded', 'buttery', 'glassy'], who = [...new Set(lines.map(l => l.who))];
  if (ttsCap) {
    try { await ttsCap.speak(lines.map(l => ({ text: l.text, voice: voices[who.indexOf(l.who) % 4], language: 'tr' })), { rate }); return; } catch (e) { if (e?.code !== 'not_granted') return; ttsCap = null; }
  }
  const ss = window.speechSynthesis; if (!ss) return;
  ss.cancel(); const v = ss.getVoices().find(v => /^tr/i.test(v.lang));
  lines.forEach(l => { const u = new SpeechSynthesisUtterance(l.text); u.lang = 'tr-TR'; if (v) u.voice = v; u.rate = 0.9 * rate; ss.speak(u); });
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-say],[say]');
  if (!el) return;
  if (el.closest('.hidetr .ln.me .trtxt') && !el.dataset.shown) { el.dataset.shown = 1; el.style.filter = 'none'; }
  say(el.dataset.say || el.textContent.replace(/[…]/g, ''));
});

// ---------- antwoorden controleren ----------
const norm = s => TR.lc(s).replace(/[’`´‘]/g, "'").replace(/[.,!?;:"“”()¿¡…]/g, '').replace(/'/g, '').replace(/\s+/g, ' ').trim().replace(/^saat /, '');
const deacc = s => s.replace(/[çğıöşüâîû]/g, c => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }[c]));
function check(input, answers) {
  const n = norm(input); if (!n) return 0;
  if (answers.some(a => norm(a) === n)) return 2;
  if (answers.some(a => deacc(norm(a)) === deacc(n))) return 1;
  return 0;
}
function lev(a, b) { const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; }
function compareSpeech(target, said) {
  const t = norm(target).split(' ').filter(Boolean), s = deacc(norm(said)).split(' ').filter(Boolean);
  const res = t.map(w => { const dw = deacc(w); return { w, ok: s.some(x => x === dw || (dw.length > 4 && lev(x, dw) <= 1)) }; });
  return { res, pct: t.length ? Math.round(100 * res.filter(r => r.ok).length / t.length) : 0 };
}

// ---------- woorden: herhalen met intervallen ----------
const INT = [0, 1, 3, 7, 14, 30];
const box = tr => S.srs[tr]?.[0] || 0;
function grade(tr, ok) {
  const b = ok ? Math.min(5, box(tr) + 1) : 1;
  S.srs[tr] = [b, dayNum(today()) + (ok ? INT[b] : 0), Date.now()];
  save('srs');
  const m = location.hash.match(/^#les-(\d+)/); if (m) celebrate(+m[1]);
}
const learned = ws => ws.filter(w => box(w.tr) >= 2).length;
const dueWords = () => ALLW.filter(w => S.srs[w.tr] && S.srs[w.tr][1] <= dayNum(today()));

// ---------- voortgang per les ----------
const cnt = (n, k) => S.cnt[n]?.[k] || 0;
function bump(n, k, by = 1) { S.cnt[n] = S.cnt[n] || {}; S.cnt[n][k] = (S.cnt[n][k] || 0) + by; save(); celebrate(n); }
function mark(n, k) { S.done[n] = S.done[n] || {}; S.done[n][k] = 1; save(); celebrate(n); }
// Felicitatie zodra alle onderdelen van een les af zijn
function celebrate(n) {
  const l = LESSONS[n - 1];
  if (!l || (S.done[n] || {}).cel || lpct(l) < 100) return;
  S.done[n] = S.done[n] || {}; S.done[n].cel = 1; save();
  const last = n === 26;
  const ov = document.createElement('div');
  ov.className = 'cele'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Les voltooid');
  ov.innerHTML = `<div class="card"><img src="icons/aferin.svg" alt="Cartoon van een man met een enorme snor die zijn duim opsteekt en zegt: Aferin! Ders tamamlandı!">
    <h3>${last ? 'Cursus voltooid!' : 'Les ' + n + ' voltooid!'}</h3>
    <p>${last ? 'Tebrikler! Je hebt alle 26 weken afgerond. Blijf Turks praten met je schoonfamilie en collega\'s.' : 'Çok güzel! Je hebt alle onderdelen van week ' + n + ' gedaan.'}</p>
    <div class="row" style="justify-content:center">${last ? '' : `<a class="btn" href="#les-${n + 1}" data-close>Naar les ${n + 1}</a>`}<button class="btn soft" data-close>Sluiten</button></div></div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); removeEventListener('keydown', esc); } });
  ov.querySelector('[data-close]').focus({ preventScroll: true });
  say('Aferin! Ders tamamlandı!');
}
function tasks(l) {
  const n = l.n, d = S.done[n] || {}, ws = wordsFor(l);
  if (l.exam) return [
    { k: 'toets', name: 'Toets: woordenschat, grammatica en luisteren', ok: (S.exam.total || 0) >= 60, tab: 'oefenen', min: 50 },
    { k: 'schrijf', name: 'Schrijfopdracht laten nakijken', ok: !!d.write, tab: 'gesprek', min: 30 },
    { k: 'gesprek', name: 'Spreekexamen: 10 beurten', ok: cnt(n, 'gesprek') >= 10, tab: 'gesprek', min: 20 },
    { k: 'herhaal', name: 'Alle woorden herhalen', ok: learned(ws) / ws.length >= .8, tab: 'woorden', min: 140 }];
  return [
    { k: 'les', name: PLAN[0].name, ok: !!d.les, tab: 'uitleg', min: 40 },
    { k: 'woorden', name: PLAN[1].name, ok: ws.length ? learned(ws) / ws.length >= .8 : true, tab: 'woorden', min: 50, info: ws.length ? `${learned(ws)}/${ws.length}` : '' },
    { k: 'drill', name: PLAN[2].name, ok: cnt(n, 'drill') >= 30, tab: 'oefenen', min: 40, info: `${Math.min(30, cnt(n, 'drill'))}/30` },
    { k: 'dialoog', name: PLAN[3].name, ok: !!d.dialoog, tab: 'dialoog', min: 30 },
    { k: 'spreken', name: PLAN[4].name, ok: cnt(n, 'spreken') >= 10, tab: 'spreken', min: 30, info: `${Math.min(10, cnt(n, 'spreken'))}/10` },
    { k: 'gesprek', name: PLAN[5].name, ok: cnt(n, 'gesprek') >= 6 || !!d.write, tab: 'gesprek', min: 30, info: `${Math.min(6, cnt(n, 'gesprek'))}/6` }];
}
const lpct = l => { const t = tasks(l); return Math.round(100 * t.filter(x => x.ok).length / t.length); };

// ---------- oefeningen genereren ----------
const POSS = { p1s: 'mijn', p2s: 'jouw', p3s: 'zijn/haar', p1p: 'ons/onze', p2p: 'jullie/uw', p3p: 'hun' };
const TENSE = { prog: 'tegenwoordige tijd (-iyor)', past: 'verleden tijd (-di)', fut: 'toekomende tijd (-ecek)', aor: 'geniş zaman', abil: 'kunnen (-ebil)', meli: 'moeten (-meli)' };
const plainNouns = NOUNS.filter(n => !n.prop);
const nlFirst = s => s.split(' / ')[0];
function vq(v, t, neg, q) {
  const p = ri(0, 5), f = TR.conj(v, t, p, neg, q);
  return { q: `${v.i} · ${LV[p]}`, h: `${nlFirst(v.nl)} — ${TENSE[t]}${neg ? ', ontkennend' : ''}${q ? ', vraag' : ''}`, a: [f, LV[p] + ' ' + f], say: f };
}
function gen(type, l) {
  switch (type) {
    case 'listen': { const w = rnd(wordsFor(l || LESSONS[0])); return { q: 'Luister en typ wat je hoort', h: 'Betekenis: ' + w.nl, a: altsOf(w.tr), say: w.tr, auto: true }; }
    case 'cop': {
      const w = rnd(COPW), p = ri(0, 5), neg = Math.random() < .25, f = TR.cop(w.w, p, neg), a = [f, LV[p] + ' ' + f];
      if (p === 5) a.push(neg ? w.w + ' değil' : w.w, 'onlar ' + (neg ? w.w + ' değil' : w.w));
      return { q: `${LV[p]} … ${w.w}`, h: `${PNL[p]} ${neg ? 'niet ' : ''}${w.nl} (zijn${neg ? ', ontkennend' : ''})`, a, say: f };
    }
    case 'mi': {
      const w = rnd(COPW), p = ri(0, 4), i = TR.h4(w.w);
      const f = w.w + ' ' + ['m' + i + 'y' + i + 'm', 'm' + i + 's' + i + 'n', 'm' + i, 'm' + i + 'y' + i + 'z', 'm' + i + 's' + i + 'n' + i + 'z'][p];
      return { q: `Maak een vraag: ${LV[p]} + ${w.w}`, h: `Ben/is ${PNL[p]} ${w.nl}?`, a: [f, LV[p] + ' ' + f], say: f + '?' };
    }
    case 'num100': case 'num1000': case 'numbig': {
      const n = type === 'num100' ? ri(0, 100) : type === 'num1000' ? ri(100, 10000) : (Math.random() < .5 ? ri(1950, 2035) : ri(10000, 2000000));
      if (Math.random() < .5) return { q: `Schrijf voluit: ${n.toLocaleString('nl-NL')}`, h: 'In het Turks, zonder cijfers', a: [TR.num(n)], say: TR.num(n) };
      return { q: 'Welk getal hoor je?', h: 'Typ het in cijfers', a: [String(n)], say: TR.num(n), auto: true, digits: true };
    }
    case 'ord': { const n = ri(1, 100); return { q: `Rangtelwoord: de ${n}e`, h: 'bv. birinci = eerste', a: [TR.ord(n)], say: TR.ord(n) }; }
    case 'pl': { const n = rnd(plainNouns); return { q: `Meervoud van ${n.w}`, h: n.nl, a: [TR.noun(n).pl], say: TR.noun(n).pl }; }
    case 'p1s': case 'poss': {
      const n = rnd(plainNouns), k = type === 'p1s' ? 'p1s' : rnd(Object.keys(POSS)), f = TR.noun(n)[k];
      return { q: `${POSS[k]} ${nlFirst(n.nl)}`, h: `${n.w} + bezitsuitgang`, a: [f], say: f };
    }
    case 'loc': case 'dat': case 'abl': case 'acc': case 'gen': {
      const n = rnd(NOUNS), f = TR.noun(n)[type];
      const lab = { loc: 'in / op / bij', dat: 'naar', abl: 'van / uit', acc: 'lijdend voorwerp: … görüyorum (ik zie de/het)', gen: 'van (bezitter): … …' }[type];
      return { q: `${n.w} → ${{ loc: 'locatief', dat: 'datief', abl: 'ablatief', acc: 'accusatief', gen: 'genitief' }[type]}`, h: `${lab} ${type === 'acc' || type === 'gen' ? '' : nlFirst(n.nl)}`.trim() + (type === 'acc' || type === 'gen' ? ' — ' + nlFirst(n.nl) : ''), a: [f], say: f };
    }
    case 'izafet': {
      const n = rnd(plainNouns.filter(x => x.w !== 'yemek'));
      if (Math.random() < .35) {
        const p = ri(0, 5), pg = ['benim', 'senin', 'onun', 'bizim', 'sizin', 'onların'][p];
        const f = pg + ' ' + TR.noun(n)[['p1s', 'p2s', 'p3s', 'p1p', 'p2p', 'p3s'][p]], a = [f];
        if (p === 5) a.push(pg + ' ' + TR.noun(n).p3p);
        return { q: `${pg} + ${n.w}`, h: `${['mijn', 'jouw', 'zijn/haar', 'ons/onze', 'jullie/uw', 'hun'][p]} ${nlFirst(n.nl)}`, a, say: f };
      }
      const o = rnd(OWNERS.filter(x => x.w !== n.w)), f = TR.noun(o).gen + ' ' + TR.noun(n).p3s;
      return { q: `${o.w} + ${n.w}`, h: `${nlFirst(n.nl)} van ${o.nl ? 'de ' + o.nl : o.w}`, a: [f], say: f };
    }
    case 'prog': return vq(rnd(VERBS), 'prog', false, false);
    case 'progneg': return vq(rnd(VERBS), 'prog', true, false);
    case 'progq': return vq(rnd(VERBS), 'prog', Math.random() < .2, true);
    case 'past': return vq(rnd(VERBS), 'past', false, false);
    case 'pastneg': { const r = Math.random(); return vq(rnd(VERBS), 'past', r < .5, r >= .35); }
    case 'fut': { const r = Math.random(); return vq(rnd(VERBS), 'fut', r < .25, r > .8); }
    case 'aor': return vq(rnd(VERBS), 'aor', false, Math.random() < .25);
    case 'aorneg': return vq(rnd(VERBS), 'aor', true, Math.random() < .15);
    case 'abil': { const r = Math.random(); return vq(rnd(VERBS), 'abil', r < .3, r > .75); }
    case 'meli': return vq(rnd(VERBS), 'meli', Math.random() < .25, false);
    case 'imp': {
      const v = rnd(VERBS), p = rnd([1, 4]), neg = Math.random() < .3, f = TR.conj(v, 'imp', p, neg), a = [f];
      if (p === 4 && !neg) a.push(f + TR.h4(f) + 'z');
      return { q: `${v.i} → gebiedende wijs`, h: `${p === 1 ? 'tegen jij' : 'tegen u / jullie'}${neg ? ', ontkennend (niet …)' : ''} — ${nlFirst(v.nl)}`, a, say: f };
    }
    case 'clock': case 'clockat': {
      const h = ri(1, 12), m = 5 * ri(0, 11), at = type === 'clockat';
      const a = [TR.clock(h, m, at)]; if (!at) a.push(TR.clockOfficial(h, m), TR.clockOfficial(h + 12, m)); else a.push(TR.clockOfficial(h, m) + (m ? '' : ''));
      return { q: at ? `Om ${h}:${pad(m)} (Saat kaçta?)` : `Hoe laat is het? ${h}:${pad(m)}`, h: at ? 'Met -de / geçe / kala / buçukta' : 'Met geçiyor / var / buçuk (24-uursvorm mag ook)', a, say: a[0] };
    }
    case 'price': { const l = ri(3, 2500), k = rnd([0, 0, 0, 25, 50, 75, 90]), f = TR.price(l, k); return { q: `${l}${k ? ',' + pad(k) : ''} TL`, h: 'Voluit: … lira … kuruş', a: [f], say: f }; }
    case 'date': { const d = ri(1, 28), m = ri(0, 11), y = Math.random() < .5 ? ri(1950, 2035) : 0, f = TR.date(d, m, y); return { q: `${d} ${NLM[m]}${y ? ' ' + y : ''}`, h: 'Schrijf de datum voluit', a: [f], say: f }; }
    case 'agri': {
      const b = rnd(BODY);
      if (Math.random() < .7) { const f = TR.noun(b).p1s + ' ağrıyor'; return { q: `Mijn ${b.nl} doet pijn`, h: `${b.w} + ağrımak`, a: [f], say: f }; }
      const f = TR.noun(b).p2s + ' ağrıyor mu'; return { q: `Doet je ${b.nl} pijn?`, h: `${b.w} + ağrımak, vraag`, a: [f], say: f + '?' };
    }
    case 'li': {
      const w = rnd(LISIZ), siz = w.w === 'iş' || Math.random() < .5, f = TR.noun(w)[siz ? 'siz' : 'li'];
      return { q: `${siz ? 'zonder' : 'met'} ${w.nl}`, h: `${w.w} + ${siz ? '-siz' : '-li'}`, a: [f], say: f };
    }
    case 'ile': { const w = rnd(ILE), f = TR.noun(w).ile; return { q: `met ${w.nl}`, h: `${w.w} + -(y)le`, a: [f, w.w + ' ile'], say: f }; }
    case 'inf': {
      const v = rnd(VERBS);
      if (Math.random() < .5) { const f = v.i + ' istiyorum'; return { q: `Ik wil ${nlFirst(v.nl)}`, h: `${v.i} + istemek`, a: [f], say: f }; }
      const f = TR.conj(v, 'inf_acc', 0) + ' seviyorum'; return { q: `Ik hou van ${nlFirst(v.nl)} (graag doen)`, h: `${v.i} + sevmek`, a: [f], say: f };
    }
    case 'mix': {
      const pool = ['cop', 'mi', 'pl', 'poss', 'loc', 'dat', 'abl', 'acc', 'izafet', 'prog', 'progneg', 'progq', 'past', 'pastneg', 'fut', 'imp', 'aor', 'aorneg', 'abil', 'meli', 'agri', 'li', 'ile', 'inf', 'clock', 'price', 'date', 'num1000'];
      return gen(rnd(pool), l);
    }
  }
}

// ---------- oefenkaart (typen of meerkeuze) ----------
let keyTarget = null;
const KEYS = ['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü', 'â'];
function quiz(host, next, opt = {}) {
  { const h = host.cloneNode(false); host.replaceWith(h); host = h; }
  let item, state = 'ask', good = 0, bad = 0, n = 0;
  const draw = () => {
    const sc = `<div class="score"><span>Goed: <b>${good}</b></span><span>Fout: <b>${bad}</b></span>${opt.total ? `<span>Vraag ${Math.min(n + 1, opt.total)} van ${opt.total}</span>` : ''}${opt.extra ? opt.extra() : ''}</div>`;
    if (opt.total && n >= opt.total) { host.innerHTML = sc + `<div class="qcard"><div class="q">Klaar! ${good} van ${n} goed.</div><div class="row" style="margin-top:14px"><button class="btn" data-a="again">Nog een ronde</button></div></div>`; opt.onEnd?.(good, n); host.querySelector('[data-a=again]').onclick = () => { good = bad = n = 0; fresh(); }; return; }
    if (item.intro) {
      host.innerHTML = sc + `<div class="qcard"><span class="pill">Nieuw woord</span><div class="row" style="margin-top:10px">${playBtn(item.say, 'big')}<div><div class="q">${esc(item.say)}</div><div class="h">${esc(item.nl)}</div></div></div>${item.w && noteOf(item.w) ? `<p class="small note" style="margin:12px 0 0"><b>Wanneer gebruik je dit?</b> ${esc(noteOf(item.w))}</p>` : ''}<div class="row" style="margin-top:16px"><button class="btn" data-a="go">Oefenen</button>${item.w ? `<button class="btn soft" data-wi="${esc(item.w.tr)}">Uitleg en vormen</button>` : ''}</div></div>`;
      host.querySelector('[data-a=go]').onclick = () => { item.intro = false; draw(); };
      say(item.say); return;
    }
    const mc = !!item.opts;
    host.innerHTML = sc + `<div class="qcard">
      ${item.say && (item.auto || mc) ? `<div class="row">${playBtn(item.say, 'big')}<span class="mute small">Opnieuw beluisteren</span></div>` : ''}
      <div class="q">${esc(item.q)}</div><div class="h">${esc(item.h || '')}</div>
      ${mc ? `<div class="opts">${item.opts.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('')}</div>` :
      `<form class="ans" autocomplete="off"><input id="qa" aria-label="Je antwoord" autocapitalize="off" autocorrect="off" spellcheck="false" ${item.digits ? 'inputmode="numeric"' : 'lang="tr"'} placeholder="Typ je antwoord"><button class="btn">Controleer</button></form>
      ${item.digits ? '' : `<div class="keys">${KEYS.map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div>`}`}
      <div id="fb"></div></div>`;
    if (item.say && item.auto) say(item.say);
    if (mc) {
      host.querySelectorAll('.opts button').forEach(b => b.onclick = () => { if (state !== 'ask') return; const i = +b.dataset.i, ok = i === item.right; b.classList.add(ok ? 'right' : 'wrong'); host.querySelectorAll('.opts button')[item.right].classList.add('right'); done(ok ? 2 : 0); });
    } else {
      const inp = host.querySelector('#qa'); keyTarget = inp;
      setTimeout(() => inp.focus({ preventScroll: true }), 30);
      host.querySelector('form').onsubmit = e => { e.preventDefault(); if (state === 'ask') done(check(inp.value, item.a)); else fresh(); };
    }
  };
  const done = r => {
    state = 'shown'; n++;
    if (r) good++; else bad++;
    opt.onResult?.(item, r);
    const fb = host.querySelector('#fb'), a = item.a[0];
    fb.innerHTML = `<div class="fb ${r === 2 ? 'ok' : r === 1 ? 'mid' : 'bad'}">${r === 2 ? 'Goed!' : r === 1 ? 'Bijna goed, let op de Turkse letters:' : 'Het juiste antwoord is:'} ${r === 2 && !item.opts ? '' : `<b>${esc(a)}</b>`} ${item.say ? `<button class="play" style="display:inline-grid;vertical-align:middle;width:34px;height:34px" data-say="${esc(item.say)}" aria-label="Beluister">${ICON.play}</button>` : ''}</div>
      <div class="row" style="margin-top:12px"><button class="btn" id="nx">Volgende</button>${item.w ? `<button class="btn soft sm" data-wi="${esc(item.w.tr)}">Uitleg en vormen</button>` : ''}<span class="mute small">of druk op Enter</span></div>`;
    if (r && item.say && !item.auto) say(item.say);
    const nx = fb.querySelector('#nx'); nx.onclick = fresh; if (item.opts) nx.focus({ preventScroll: true });
    if (!item.opts) host.querySelector('#qa').readOnly = true;
  };
  const fresh = () => { item = next(); state = 'ask'; draw(); };
  host.addEventListener('click', e => { const k = e.target.closest('[data-k]'); if (k && keyTarget) { const i = keyTarget; const s = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, s) + k.dataset.k + i.value.slice(i.selectionEnd ?? s); i.focus(); i.setSelectionRange(s + 1, s + 1); } });
  host.addEventListener('keydown', e => { if (e.key === 'Enter' && state === 'shown' && item.opts) { e.preventDefault(); fresh(); } });
  fresh();
}

// woordensessie: nieuwe + te herhalen woorden
// ---------- uitleg bij woorden: gebruik, vormen per persoon, woord-voor-woord ----------
const NONVERB = new Set(['ekmek', 'mercimek', 'parmak']);
const IRV = new Set(['almak', 'bilmek', 'bulmak', 'durmak', 'gelmek', 'görmek', 'kalmak', 'olmak', 'ölmek', 'sanmak', 'vermek', 'varmak', 'vurmak']);
const lastW = s => s.split(' ').at(-1);
const isVerb = tr => /m[ae]k$/.test(tr) && !NONVERB.has(tr);
const verbObj = tr => { const known = VERBS.find(v => v.i === tr); if (known) return known; const l = lastW(tr); return { i: tr, ir: IRV.has(l), dt: /etmek$/.test(l) || l === 'gitmek' }; };
// Leenwoorden die niet verzachten (avukat → avukatı) en woorden die geen zelfstandig naamwoord zijn
const NOSOFT = new Set(['avukat', 'tuvalet', 'pasaport', 'ceket', 'fiyat', 'davet', 'seyahat', 'Şubat', 'kartvizit', 'bisiklet', 'dikkat', 'bulut', 'kısmet', 'rahat', 'saat', 'market', 'bilet', 'şirket']);
const NOFORMS = new Set(['evet', 'fakat', 'anlaştık', 'nakit', 'hayır', 'tamam', 'lütfen', 'merhaba', 'selam']);
const nounObj = tr => NOUNS.find(n => n.w === tr) || { w: tr, ...(NOSOFT.has(tr) ? { soft: false } : tr === 'kalp' ? { soft: true } : {}) };
const nsyl = w => [...w].filter(c => 'aeıioöuü'.includes(c)).length;
// "ik ben …" met dezelfde k→ğ-regel als bij de naamwoorden (çocuğum, maar avukatım)
function copS(a, p, neg) {
  const o = nounObj(a), sf = o.soft ?? (!o.prop && nsyl(a) > 1 && /[pçtk]$/.test(a));
  const f = TR.cop(a, p, neg);
  return !neg && sf && (p === 0 || p === 3) ? TR.soften(a) + f.slice(a.length) : f;
}
const noteOf = w => WNOTES[TR.lc(w.tr)] || WNOTES[TR.lc(altsOf(w.tr)[0])] || '';
const VT = [['prog', 'nu (-iyor)'], ['past', 'verleden (-di)'], ['fut', 'toekomst (-ecek)'], ['aor', 'gewoonlijk']];
const CASES = [['pl', 'meervoud'], ['loc', 'in/op/bij'], ['dat', 'naar'], ['abl', 'van/uit'], ['acc', 'het/de (lijdend vw.)'], ['gen', 'van (bezit)'], ['ile', 'met']];
const POSSL = [['p1s', 'mijn'], ['p2s', 'jouw'], ['p3s', 'zijn/haar'], ['p1p', 'ons/onze'], ['p2p', 'uw/jullie'], ['p3p', 'hun']];
// Woordenboek met alle vormen, voor de woord-voor-woord-uitleg (één keer opgebouwd)
let FORMS = null;
function buildForms() {
  FORMS = new Map();
  const add = (k, v) => { k = TR.lc(k); if (!FORMS.has(k)) FORMS.set(k, []); const a = FORMS.get(k); if (!a.some(x => x.t === v.t)) a.push(v); };
  const P = ['ik', 'jij', 'hij/zij', 'wij', 'jullie/u', 'zij'];
  [['ben', 'beni', 'bana', 'benim', 'bende', 'benden', 'benimle'], ['sen', 'seni', 'sana', 'senin', 'sende', 'senden', 'seninle'], ['o', 'onu', 'ona', 'onun', 'onda', 'ondan', 'onunla'], ['biz', 'bizi', 'bize', 'bizim', 'bizde', 'bizden', 'bizimle'], ['siz', 'sizi', 'size', 'sizin', 'sizde', 'sizden', 'sizinle'], ['onlar', 'onları', 'onlara', 'onların', 'onlarda', 'onlardan', 'onlarla']].forEach((r, p) => {
    const nl = [P[p], ['mij', 'jou', 'hem/haar', 'ons', 'jullie/u', 'hen'][p]];
    r.forEach((f, i) => add(f, { t: i === 0 ? nl[0] : i === 1 ? nl[1] : i === 2 ? 'aan/naar ' + nl[1] : i === 3 ? ['mijn', 'jouw', 'zijn/haar', 'ons', 'jullie/uw', 'hun'][p] : i === 4 ? 'bij ' + nl[1] : i === 5 ? 'van ' + nl[1] : 'met ' + nl[1] }));
  });
  for (const w of ALLW) {
    for (const a of altsOf(w.tr)) {
      add(a, { t: w.nl, w, base: 1 });
      if (isVerb(a)) {
        const v = verbObj(a);
        for (const [t, lab] of [...VT, ['abil', 'kunnen'], ['meli', 'moeten']]) for (let p = 0; p < 6; p++) {
          try { add(TR.conj(v, t, p), { t: `${w.nl.split(' / ')[0]}: ${P[p]}, ${lab}`, w }); add(TR.conj(v, t, p, true), { t: `${w.nl.split(' / ')[0]}: ${P[p]}, ${lab}, ontkennend`, w }); } catch (e) {}
        }
        try { add(TR.conj(v, 'imp', 1), { t: w.nl.split(' / ')[0] + ': gebiedende wijs (jij)', w }); add(TR.conj(v, 'imp', 4), { t: w.nl.split(' / ')[0] + ': gebiedende wijs (u/jullie)', w }); } catch (e) {}
      } else if (!a.includes(' ') && !NOFORMS.has(a)) {
        const f = TR.noun(nounObj(a)), nl = w.nl.split(' / ')[0];
        for (const [k, lab] of CASES) if (f[k]) add(f[k], { t: `${nl}: ${lab}`, w });
        for (const [k, lab] of POSSL) if (f[k]) add(f[k], { t: `${lab} ${nl}`, w });
        for (let p = 0; p < 6; p++) if (p !== 2) add(copS(a, p), { t: `${P[p]} ${['ben', 'bent', 'is', 'zijn', 'zijn', 'zijn'][p]} ${nl}`, w });
        for (let p = 0; p < 6; p++) if (p !== 2) add(TR.cop(f.loc, p), { t: `${P[p]} ${['ben', 'bent', 'is', 'zijn', 'zijn', 'zijn'][p]} in/op/bij ${nl}`, w });
      }
    }
  }
}
const SUFX = [[/^(y?[ae])$/, 'naar'], [/^([dt][ae])$/, 'in/op/bij'], [/^([dt][ae]n)$/, 'van/uit'], [/^(y?[ıiuü])$/, 'lijdend voorwerp'], [/^(n?[ıiuü]n)$/, 'van (bezit)'], [/^(y?l[ae])$/, 'met'], [/^(l[ıiuü])$/, 'met/uit'], [/^(l[ae]r)$/, 'meervoud']];
function glossTok(tok) {
  const clean = TR.lc(tok).replace(/[.,!?;:"“”()…]/g, '');
  if (!clean) return null;
  if (!FORMS) buildForms();
  if (FORMS.has(clean)) { const g = FORMS.get(clean), b = g.filter(x => x.base); return b.length ? b : g; }
  const fn = { mı: 'vraagwoordje', mi: 'vraagwoordje', mu: 'vraagwoordje', mü: 'vraagwoordje', da: 'ook', de: 'ook', ve: 'en', ama: 'maar', ile: 'met', için: 'voor', gibi: 'zoals', daha: 'nog / meer', en: 'meest', çok: 'zeer / veel' }[clean];
  if (fn) return [{ t: fn }];
  const bare = tok.replace(/[.,!?;:"“”()…]/g, '');
  if (bare === ME()) return [{ t: 'jouw naam' }];
  if (['Elif', 'Ayşe', 'Kerem', 'Emine', 'Selin', 'Mert', 'Zeynep', 'Ahmet', 'Murat', 'Mehmet', 'Fatma', 'Ali', 'Can'].includes(bare)) return [{ t: 'naam' }];
  const ap = clean.split(/['’]/);
  if (ap.length === 2) { const s = SUFX.find(([re]) => re.test(ap[1])); return [{ t: `${tok.split(/['’]/)[0]}: naam + uitgang -${ap[1]}${s ? ' (' + s[1] + ')' : ''}` }]; }
  for (const q of ['mıyım', 'misin', 'mısın', 'musun', 'müsün', 'miyim', 'muyum', 'müyüm']) if (clean.endsWith(q) && FORMS.has(clean.slice(0, -q.length))) return FORMS.get(clean.slice(0, -q.length)).map(x => ({ ...x, t: x.t + ' + vraag' }));
  return null;
}
function glossLine(tr) {
  const toks = tr.split(/\s+/).filter(Boolean), out = [];
  for (let i = 0; i < toks.length; i++) {
    let hit = null;
    for (let n = Math.min(3, toks.length - i); n >= 2 && !hit; n--) { const ph = toks.slice(i, i + n).join(' '); const g = FORMS?.get(TR.lc(ph).replace(/[.,!?;:"“”()…]/g, '')); if (g) { hit = { tok: ph, g }; i += n - 1; } }
    if (!hit) hit = { tok: toks[i], g: glossTok(toks[i]) };
    out.push(hit);
  }
  return out;
}
function glossHtml(tr) {
  if (!FORMS) buildForms();
  return `<div class="gloss">${glossLine(tr).map(({ tok, g }) => `<span class="gw"${g?.[0]?.w ? ` data-wi="${esc(g[0].w.tr)}" role="button" tabindex="0"` : ''}><b>${esc(tok.replace(/[.,!?;:…]+$/, ''))}</b><small>${g ? esc(g.slice(0, 2).map(x => x.t).join(' · of ')) : '?'}</small></span>`).join('')}</div>`;
}
// Woordkaart
function wordSheet(tr) {
  const w = ALLW.find(x => x.tr === tr) || { tr, nl: '' }, a = altsOf(w.tr)[0], note = noteOf(w);
  let forms = '';
  if (isVerb(a)) {
    const v = verbObj(a);
    forms = `<h4>Zo verandert het werkwoord per persoon</h4><div class="scroll"><table class="g conj"><tr><th></th>${VT.map(t => `<th>${t[1]}</th>`).join('')}</tr>
      ${LV.map((p, i) => `<tr><td class="mute">${p} <small>(${PNL[i]})</small></td>${VT.map(t => `<td say>${esc(TR.conj(v, t[0], i))}</td>`).join('')}</tr>`).join('')}
      <tr><td class="mute">niet (ik)</td>${VT.map(t => `<td say>${esc(TR.conj(v, t[0], 0, true))}</td>`).join('')}</tr></table></div>
      <p class="small">Gebiedende wijs: <span say>${esc(TR.conj(v, 'imp', 1))}</span> (jij) · <span say>${esc(TR.conj(v, 'imp', 4))}</span> (u/jullie). Het persoonlijk voornaamwoord (ben, sen…) laat je meestal weg: de uitgang zegt al wie het doet.</p>`;
  } else if (!a.includes(' ') && !/[!?]/.test(a) && !NOFORMS.has(a)) {
    const f = TR.noun(nounObj(a)), nl = w.nl.split(' / ')[0];
    forms = `<details open><summary><b>Mijn, jouw, zijn…</b> (als het een zelfstandig naamwoord is)</summary><div class="scroll"><table class="g">${POSSL.map(([k, lab], i) => `<tr><td class="mute">(${['benim', 'senin', 'onun', 'bizim', 'sizin', 'onların'][i]}) ${lab}</td><td say>${esc(f[k])}</td></tr>`).join('')}</table></div></details>
      <details><summary><b>Naamvallen</b>: in, naar, van, met…</summary><table class="g">${CASES.map(([k, lab]) => `<tr><td class="mute">${lab}</td><td say>${esc(f[k])}</td></tr>`).join('')}</table></details>
      <details><summary><b>Ik ben, jij bent…</b> (bv. bij beroepen en eigenschappen)</summary><table class="g">${LV.map((p, i) => `<tr><td class="mute">${p} <small>(${PNL[i]})</small></td><td say>${esc(copS(a, i))}</td></tr>`).join('')}<tr><td class="mute">niet (ik)</td><td say>${esc(copS(a, 0, true))}</td></tr></table></details>
      <p class="small mute">Deze vormen maakt de app zelf volgens de klankregels (klinkerharmonie, k→ğ enz.). Bij een uitzondering kan een vorm afwijken. Is het geen zelfstandig naamwoord (bijvoorbeeld een bijvoeglijk naamwoord), dan is alleen "ik ben…" zinvol.</p>`;
  }
  const ov = document.createElement('div');
  ov.className = 'cele'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Uitleg bij ' + a);
  ov.innerHTML = `<div class="card wsheet"><div class="row" style="justify-content:space-between;align-items:flex-start"><div class="row">${playBtn(a, 'big')}<div><div class="q" style="font-size:24px;font-weight:600">${esc(w.tr)}</div><div class="mute">${esc(w.nl)}${w.u ? ' · les ' + w.u : ''}</div></div></div><button class="btn soft sm" data-close aria-label="Sluiten">✕</button></div>
    ${note ? `<div class="note small" style="margin-top:12px"><b>Wanneer gebruik je dit?</b><br>${esc(note)}</div>` : ''}${forms}
    ${isVerb(a) ? '<p class="small"><a href="#grammatica" data-close>Alle tijden en persoonsvormen in Grammatica →</a></p>' : ''}</div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.addEventListener('click', e => { if (e.target === ov || e.target.closest('[data-close]')) close(); });
  addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); removeEventListener('keydown', k); } });
  ov.querySelector('[data-close]').focus({ preventScroll: true });
  say(a);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-wi]'); if (b) { e.stopPropagation(); wordSheet(b.dataset.wi); } }, true);
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('[data-wi]')) wordSheet(e.target.dataset.wi); });
const infoBtn = tr => `<button class="ib" data-wi="${esc(tr)}" aria-label="Uitleg bij ${esc(tr)}" title="Uitleg en vormen">i</button>`;
// Overzicht per persoon (Grammatica)
function personsCard() {
  return `<div class="card" id="personen" style="margin-top:18px"><h3>Per persoon: ik, jij, hij/zij, wij, jullie/u, zij</h3>
    <ul class="small" style="padding-left:18px"><li><b>O</b> betekent hij, zij én het: Turks heeft geen mannelijk of vrouwelijk.</li>
    <li><b>Sen</b> = jij (familie, vrienden). <b>Siz</b> = u (beleefd) én jullie.</li>
    <li>Het voornaamwoord laat je meestal weg, want de <b>uitgang</b> laat al zien wie het is: <i>geliyorum</i> = ik kom. Gebruik ben, sen… alleen voor nadruk.</li>
    <li>Uitgangen volgen de <b>klinkerharmonie</b>: de klinker in de uitgang past zich aan de laatste klinker van het woord aan (ev<b>im</b>, okul<b>um</b>, kitab<b>ım</b>, göz<b>üm</b>).</li></ul>
    <div class="row" style="margin:10px 0"><label class="small">Voorbeeldwoord <input class="inp" id="pw" value="öğretmen" lang="tr" autocapitalize="off" style="width:160px"></label></div>
    <div class="scroll" id="ptab"></div>
    <h4>De voornaamwoorden zelf</h4><div class="scroll"><table class="g"><tr><th></th><th>wie?</th><th>mij/jou…</th><th>aan mij…</th><th>mijn…</th><th>bij mij</th><th>van mij</th><th>met mij</th></tr>
    ${[['ik', 'ben', 'beni', 'bana', 'benim', 'bende', 'benden', 'benimle'], ['jij', 'sen', 'seni', 'sana', 'senin', 'sende', 'senden', 'seninle'], ['hij/zij/het', 'o', 'onu', 'ona', 'onun', 'onda', 'ondan', 'onunla'], ['wij', 'biz', 'bizi', 'bize', 'bizim', 'bizde', 'bizden', 'bizimle'], ['jullie/u', 'siz', 'sizi', 'size', 'sizin', 'sizde', 'sizden', 'sizinle'], ['zij (mv.)', 'onlar', 'onları', 'onlara', 'onların', 'onlarda', 'onlardan', 'onlarla']].map(r => `<tr><td class="mute">${r[0]}</td>${r.slice(1).map(x => `<td say>${x}</td>`).join('')}</tr>`).join('')}</table></div>
    <h4>Werkwoorduitgangen per tijd</h4><div class="scroll"><table class="g"><tr><th></th><th>nu</th><th>verleden</th><th>toekomst</th><th>"zijn"</th></tr>
    ${[['ik', '-iyorum', '-dim', '-eceğim', '-(y)im'], ['jij', '-iyorsun', '-din', '-eceksin', '-sin'], ['hij/zij', '-iyor', '-di', '-ecek', '–'], ['wij', '-iyoruz', '-dik', '-eceğiz', '-(y)iz'], ['jullie/u', '-iyorsunuz', '-diniz', '-eceksiniz', '-siniz'], ['zij', '-iyorlar', '-diler', '-ecekler', '-ler']].map(r => `<tr><td class="mute">${r[0]}</td>${r.slice(1).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>
    <p class="small mute">De klinkers (i/ı/u/ü en e/a) en soms de medeklinker (d/t) passen zich aan het woord aan. Kies hierboven een werkwoord in de werkwoordtabel om alle vormen uitgeschreven te zien.</p></div>`;
}
function personsFill() {
  const inp = $('#pw'); if (!inp) return;
  const draw = () => {
    const a = TR.lc(inp.value.trim()).replace(/[^a-zçğıöşüâîû]/g, '') || 'öğretmen', f = TR.noun(nounObj(a));
    $('#ptab').innerHTML = `<table class="g"><tr><th></th><th>ik ben… / jij bent…</th><th>mijn… / jouw…</th></tr>${LV.map((p, i) => `<tr><td class="mute">${p} <small>(${PNL[i]})</small></td><td say>${esc(copS(a, i))}</td><td say>${esc(f[POSSL[i][0]])}</td></tr>`).join('')}</table>`;
  };
  inp.oninput = draw; draw();
}
function wordSession(ws, mode) {
  const dn = dayNum(today());
  const due = shuffle(ws.filter(w => S.srs[w.tr] && S.srs[w.tr][1] <= dn));
  const fresh = ws.filter(w => !S.srs[w.tr]).slice(0, 8);
  let rest = shuffle(ws.filter(w => S.srs[w.tr] && S.srs[w.tr][1] > dn)).sort((a, b) => box(a.tr) - box(b.tr));
  const list = [...fresh.map(w => ({ w, intro: true })), ...due.map(w => ({ w })), ...rest.map(w => ({ w }))].slice(0, 20);
  if (!list.length) ws.forEach(w => list.push({ w }));
  let i = 0;
  const unseen = () => { const inList = new Set(list.map(x => x.w.tr)); return ws.filter(w => !S.srs[w.tr] && !inList.has(w.tr)); };
  const nextFn = () => {
    const it = list[i++ % list.length], w = it.w, m = mode === 'mix' ? rnd(['nl2tr', 'tr2nl', 'listen']) : mode;
    const base = { w, say: altsOf(w.tr)[0], nl: w.nl, intro: it.intro && !S.srs[w.tr] };
    if (m === 'tr2nl') {
      const others = shuffle(ALLW.filter(x => x.nl !== w.nl)).slice(0, 3).map(x => x.nl);
      const opts = shuffle([w.nl, ...others]);
      return { ...base, q: w.tr, h: 'Wat betekent dit?', opts, right: opts.indexOf(w.nl), a: [w.nl] };
    }
    if (m === 'listen') return { ...base, q: 'Luister en typ het Turkse woord', h: 'Betekenis: ' + w.nl, a: altsOf(w.tr), auto: true };
    return { ...base, q: w.nl, h: 'Typ in het Turks', a: altsOf(w.tr) };
  };
  // Direct de volgende 8 nieuwe woorden toevoegen, zonder terug te gaan
  nextFn.more = () => { const add = unseen().slice(0, 8); i = i % list.length; list.splice(i, 0, ...add.map(w => ({ w, intro: true }))); return add.length; };
  nextFn.stat = () => ({ fresh: list.filter(x => x.intro && !S.srs[x.w.tr]).length, left: unseen().length, size: list.length });
  return nextFn;
}

// ---------- spreekoefening ----------
function speakTrainer(host, items, n) {
  let i = 0, said = '';
  const draw = () => {
    const [tr, nl] = items[i % items.length];
    host.innerHTML = `<div class="qcard">
      <div class="score"><span>Zin ${i % items.length + 1} van ${items.length}</span><span>Deze les geoefend: <b>${cnt(n, 'spreken')}</b></span></div>
      <div class="row">${playBtn(tr, 'big')}<div><div class="q" say>${esc(tr)}</div><div class="h">${esc(nl)}</div></div></div>
      <ol class="small mute" style="padding-left:20px;margin:14px 0"><li>Luister (ook langzaam).</li><li>Zeg de zin hardop na.</li><li>${dict ? 'Druk op de microfoon en spreek de zin in.' : 'Beoordeel jezelf eerlijk.'}</li></ol>
      <div class="row">${dict ? `<button class="mic" id="mic" aria-label="Spreek in">${ICON.mic}</button>` : ''}<button class="btn soft sm" id="slow">Langzaam</button><button class="btn soft sm" id="nxt">Volgende zin</button></div>
      <div id="heard" style="margin-top:12px"></div>
      <div class="row" style="margin-top:12px"><span class="small mute">Hoe ging het?</span><button class="btn soft sm" data-r="1">Goed</button><button class="btn soft sm" data-r="0">Nog oefenen</button></div>
      ${dict?.web ? '<p class="small mute">De spraakherkenning staat op Turks. De eerste keer vraagt je apparaat om toestemming voor de microfoon.</p>' : dict ? '<p class="small mute">De spraakherkenning verstaat Turks soms als Nederlands of Engels. Een lage score betekent dan niet meteen dat je uitspraak fout is.</p>' : '<p class="small mute">Inspreken met automatische controle werkt hier niet. Probeer Safari, Chrome of de Claude-desktopapp.</p>'}
    </div>`;
    host.querySelector('#slow').onclick = () => { rate = .7; say(tr).finally(() => rate = 1); };
    host.querySelector('#nxt').onclick = () => { i++; said = ''; draw(); };
    host.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { bump(n, 'spreken'); toast(b.dataset.r === '1' ? 'Mooi! Volgende zin.' : 'Luister nog eens en probeer het opnieuw.'); if (b.dataset.r === '1') { i++; said = ''; draw(); } });
    const mic = host.querySelector('#mic');
    if (mic) mic.onclick = () => {
      if (mic.classList.contains('on')) { dict.stop().catch(() => {}); return; }
      said = '';
      dTarget = {
        partial: t => show(said + ' ' + t, false),
        final: t => { said = (said + ' ' + t).trim(); show(said, false); },
        state: (s) => { mic.classList.toggle('on', s === 'listening'); mic.innerHTML = s === 'listening' ? ICON.stop : ICON.mic; if (s === 'idle' && said) { show(said, true); } }
      };
      dict.start().catch(e => { toast(e?.code === 'not_granted' ? 'Microfoon niet toegestaan. Je kunt jezelf beoordelen.' : 'Inspreken lukte niet, probeer opnieuw.'); });
    };
    function show(text, final) {
      const r = compareSpeech(tr, text);
      host.querySelector('#heard').innerHTML = `<div class="small mute">Verstaan: “${esc(text.trim())}”</div><div style="margin-top:6px">${r.res.map(x => `<span class="wd ${x.ok ? 'y' : 'n'}">${esc(x.w)}</span>`).join(' ')}</div>${final ? `<div class="fb ${r.pct >= 80 ? 'ok' : r.pct >= 50 ? 'mid' : 'bad'}">${r.pct}% herkend${r.pct >= 80 ? ', uitstekend!' : r.pct >= 50 ? ', bijna.' : '. Luister nog eens.'}</div>` : ''}`;
      if (final) bump(n, 'spreken');
    }
  };
  draw();
}

// ---------- tutor (AI) ----------
const lvlOf = l => l.n <= 6 ? 'A1.1 (absolute beginner)' : l.n <= 12 ? 'A1.2' : l.n <= 18 ? 'A2.1' : 'A2.2';
async function tutorTurn(l, hist) {
  const ws = shuffle(wordsFor(l)).slice(0, 40).map(w => w.tr).join(', ');
  const prompt = `Je bent een Turkse taaltutor die een rollenspel speelt met een Nederlandse cursist die Turks leert (niveau ${lvlOf(l)}; les ${l.n}: "${l.title}" over ${l.sub}).
Jouw rol: ${l.chat.role}.
Situatie: ${l.chat.s}
Regels:
- Spreek natuurlijk maar eenvoudig Turks op niveau ${lvlOf(l)}: 1 tot 3 korte zinnen. Eindig meestal met een vraag zodat het gesprek doorgaat.
- Gebruik bij voorkeur woorden uit deze les: ${ws}.
- Beoordeel de laatste beurt van de cursist op spelling, klinkerharmonie, uitgangen, naamvallen en woordkeus. Leg fouten kort en vriendelijk uit in het Nederlands. Is alles goed, zeg dat dan kort.
- Schrijft de cursist Nederlands of Engels, geef dan in "beter" de Turkse zin die hij bedoelt en ga in het Turks verder.
Antwoord uitsluitend met JSON in deze vorm:
{"tr":"jouw beurt in het Turks","nl":"Nederlandse vertaling van jouw beurt","feedback":"feedback in het Nederlands op de laatste beurt van de cursist (leeg bij de opening)","beter":"verbeterde Turkse versie van de zin van de cursist (leeg als die goed was)"}

Gesprek tot nu toe:
${hist.length ? hist.map(m => (m.u ? 'Cursist: ' : 'Tutor: ') + m.t).join('\n') : '(nog niets: open jij het gesprek in je rol)'}`;
  const r = await sampleCap.json(prompt, { modelTier: 'default', cache: false });
  return typeof r === 'string' ? JSON.parse(r) : r;
}
async function gradeWriting(l, text) {
  const prompt = `Je bent docent Turks voor Nederlandstaligen. Beoordeel deze schrijfopdracht van een cursist (niveau ${lvlOf(l)}).
Opdracht: ${l.write}
Tekst van de cursist:
"""${text}"""
Geef uitsluitend JSON:
{"score": getal van 1 tot 10, "verbeterd": "de volledige verbeterde tekst in correct, natuurlijk Turks", "opmerkingen": ["korte uitleg per belangrijke fout, in het Nederlands, met de regel erbij"], "compliment": "wat er goed ging, in het Nederlands", "niveau": "geschatte ERK-niveau van deze tekst"}`;
  const r = await sampleCap.json(prompt, { modelTier: 'default' });
  return typeof r === 'string' ? JSON.parse(r) : r;
}
function tutorElsewhere(l) {
  return `<div class="note" style="max-width:760px"><p style="margin-top:0">${IN_CLAUDE ? 'De tutor is hier niet beschikbaar. Log in bij Claude om met de tutor te oefenen.' : 'De tutor werkt via Claude. Open het gesprek daar; de rest van de app werkt gewoon zonder Claude.'}</p>
    <div class="row">${IN_CLAUDE ? '' : `<a class="btn" href="${TUTOR_URL}#gesprek" target="_blank" rel="noopener">Open de tutor in Claude</a>`}<button class="btn soft" data-gdone="${l.n}">${(S.done[l.n] || {}).write ? 'Gesprek gevoerd ✓' : 'Ik heb het gesprek gevoerd'}</button></div>
    <p class="small mute" style="margin-bottom:0">Geen tutor bij de hand? Speel het rollenspel met je partner of schoonfamilie en vink het daarna af.</p></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-gdone]'); if (b) { mark(+b.dataset.gdone, 'write'); b.textContent = 'Gesprek gevoerd ✓'; } });
// ---------- oefengesprek zonder AI (werkt overal, gratis) ----------
// De app speelt de andere persoon uit de dialoog van de les; jij zegt of typt jouw beurten.
function scriptSrc(l) {
  if (l.dialog.length) return l;
  const pool = LESSONS.filter(x => x.dialog.length && (!l.review || l.review.includes(x.n)));
  return pool[Math.floor(Math.random() * pool.length)];
}
function scriptBox(host, l) {
  let src = scriptSrc(l), people, me, i, log, tries, good, hintLvl, busy;
  const reset = keepMe => {
    people = [...new Set(src.dialog.map(d => d[0]))];
    if (!keepMe || !people.includes(me)) me = people.includes(ME()) ? ME() : people[people.length - 1];
    i = 0; log = []; tries = 0; good = 0; hintLvl = 0; busy = false;
  };
  reset();
  const target = () => src.dialog[i];
  const scoreOf = (tr, said) => {
    const t = tr.split(ME()).join('').replace(/ (Bey|Hanım)\b/g, '').trim() || tr; // je eigen naam telt niet mee
    return compareSpeech(t, said);
  };
  const hint = tr => tr.split(' ').map(w => { const m = w.match(/^([^\wçğıöşüâîûÇĞİÖŞÜ]*)(.)(.*?)([.,!?…]*)$/i); return m ? m[1] + m[2] + m[3].replace(/./g, '·') + m[4] : w; }).join(' ');
  // Beurten van de ander automatisch afspelen tot jij aan de beurt bent
  const advance = () => {
    const lines = [];
    while (i < src.dialog.length && src.dialog[i][0] !== me) { const [who, tr, nl] = src.dialog[i]; log.push({ who, tr, nl }); lines.push({ text: tr, who }); i++; }
    if (lines.length) sayLines(lines);
    draw();
  };
  const draw = () => {
    const done = i >= src.dialog.length, cur = done ? null : target();
    const mine = src.dialog.filter(d => d[0] === me).length;
    host.innerHTML = `<div class="card" style="max-width:760px;margin-bottom:14px"><h3>Oefengesprek${src !== l ? ` · uit les ${src.n}: ${esc(src.title)}` : ''}</h3>
      <p class="mute small" style="margin:0 0 10px">De app speelt de ander en spreekt die zinnen uit. Jij krijgt in het Nederlands te zien wat je moet zeggen. Spreek het in of typ het in het Turks. Dit werkt zonder internet-AI en is gratis.</p>
      <div class="row small"><label>Mijn rol <select id="srl">${people.map(p => `<option ${p === me ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></label>
      <span class="mute">Beurten in deze les: ${cnt(l.n, 'gesprek')}</span></div></div>
      <div class="chat" id="sch">${log.map(m => m.u ? `<div class="msg u"><div class="bub">${esc(m.said)}</div><div class="fbk" style="background:${m.pct >= 75 ? 'color-mix(in srgb,var(--ok) 14%,transparent)' : ''}">${m.pct >= 75 ? 'Goed! ' : m.pct >= 40 ? 'Bijna. ' : 'Zo zeg je het: '}<b say>${esc(m.tr)}</b></div></div>` :
        `<div class="msg"><div class="who small mute">${esc(m.who)}</div><div class="bub"><div say>${esc(m.tr)}</div><details class="nl"><summary>Vertaling en uitleg</summary>${esc(m.nl)}${glossHtml(m.tr)}</details></div></div>`).join('')}</div>
      ${done ? `<div class="qcard" style="max-width:760px;margin-top:14px"><div class="q">Gesprek klaar!</div><p class="h">${good} van ${mine} beurten in één keer goed.</p>
        <div class="row"><button class="btn" id="sagain">Nog een keer</button>${people.length > 1 ? `<button class="btn soft" id="sswap">Speel de andere rol</button>` : ''}${l.dialog.length ? '' : `<button class="btn soft" id="snew">Ander gesprek</button>`}</div></div>` :
      `<div class="qcard" style="max-width:760px;margin-top:14px"><div class="small mute">Jouw beurt (${esc(me)}). Zeg in het Turks:</div><div class="q">${esc(cur[2])}</div>
        ${hintLvl ? `<p class="h" style="font-family:ui-monospace,monospace">${esc(hintLvl > 1 ? cur[1] : hint(cur[1]))}</p>` : ''}
        <form class="composer" id="sf" autocomplete="off" style="margin-top:10px">${dict ? `<button type="button" class="mic" id="smic" aria-label="Spreek in">${ICON.mic}</button>` : ''}<input class="inp" id="sin" lang="tr" autocapitalize="off" placeholder="Jouw zin in het Turks" aria-label="Jouw zin"><button class="btn">Controleer</button></form>
        <div class="keys">${KEYS.map(k => `<button type="button" data-k4="${k}">${k}</button>`).join('')}</div>
        <div id="sres"></div>
        <div class="row" style="margin-top:10px"><button class="btn soft sm" id="shint">${hintLvl ? 'Toon hele zin' : 'Hint'}</button><button class="btn soft sm" id="sskip">Sla over</button></div></div>`}`;
    host.querySelector('#sch').lastElementChild?.scrollIntoView({ block: 'nearest' });
    host.querySelector('#srl').onchange = e => { me = e.target.value; reset(true); advance(); };
    if (done) {
      host.querySelector('#sagain').onclick = () => { reset(true); advance(); };
      const sw = host.querySelector('#sswap'); if (sw) sw.onclick = () => { me = people.find(p => p !== me); reset(true); advance(); };
      const nw = host.querySelector('#snew'); if (nw) nw.onclick = () => { src = scriptSrc(l); reset(); advance(); };
      return;
    }
    const inp = host.querySelector('#sin'), res = host.querySelector('#sres');
    host.querySelectorAll('[data-k4]').forEach(b => b.onclick = () => { inp.value += b.dataset.k4; inp.focus(); });
    host.querySelector('#shint').onclick = () => { hintLvl = Math.min(2, hintLvl + 1); const v = inp.value; draw(); host.querySelector('#sin').value = v; };
    const next = (said, pct) => { log.push({ u: 1, said: said || '(overgeslagen)', tr: cur[1], pct }); i++; tries = 0; hintLvl = 0; advance(); };
    host.querySelector('#sskip').onclick = () => next('', 0);
    host.querySelector('#sf').onsubmit = e => {
      e.preventDefault(); const said = inp.value.trim(); if (!said) return inp.focus();
      const r = scoreOf(cur[1], said); tries++;
      if (r.pct >= 75) { if (tries === 1 && !hintLvl) good++; bump(l.n, 'gesprek'); say(cur[1]); next(said, r.pct); return; }
      res.innerHTML = `<div style="margin-top:10px">${r.res.map(x => `<span class="wd ${x.ok ? 'y' : 'n'}">${esc(x.w)}</span>`).join(' ')}</div>
        <div class="fb ${r.pct >= 40 ? 'mid' : 'bad'}">${r.pct >= 40 ? 'Bijna! De rode woorden kloppen nog niet.' : 'Dat lijkt nog niet op de verwachte zin.'} Probeer het opnieuw, vraag een hint, of ga verder.</div>
        <div class="row" style="margin-top:8px"><button class="btn soft sm" id="sok">Mijn zin betekent hetzelfde</button><button class="btn soft sm" id="sgo">Toon antwoord en ga verder</button></div>`;
      res.querySelector('#sok').onclick = () => { bump(l.n, 'gesprek'); next(said, 75); };
      res.querySelector('#sgo').onclick = () => { say(cur[1]); next(said, r.pct); };
    };
    const mic = host.querySelector('#smic');
    if (mic) mic.onclick = () => {
      if (mic.classList.contains('on')) { dict.stop().catch(() => {}); return; }
      let acc = '';
      dTarget = { partial: t => inp.value = acc + t, final: t => { acc += t + ' '; inp.value = acc.trim(); }, state: s => { mic.classList.toggle('on', s === 'listening'); mic.innerHTML = s === 'listening' ? ICON.stop : ICON.mic; if (s === 'idle' && inp.value.trim()) host.querySelector('#sf').requestSubmit(); } };
      dict.start().catch(e => toast(e?.code === 'not_granted' ? 'Microfoon niet toegestaan. Typ je antwoord.' : 'Inspreken lukte niet. Typ je antwoord.'));
    };
    inp.focus({ preventScroll: true });
  };
  advance();
}
// Gesprek-tab: oefengesprek (altijd), AI-tutor (Claude) en schrijfopdracht
function talkPanel(host, l, start) {
  const modes = [['s', 'Oefengesprek'], ['c', 'AI-tutor'], ['w', 'Schrijfopdracht']];
  let g = start || (sampleCap ? 'c' : 's');
  host.innerHTML = `<div class="chips" style="margin-bottom:16px">${modes.map(([k, t]) => `<button aria-pressed="${k === g}" data-g="${k}">${t}</button>`).join('')}</div><div id="gb"></div>`;
  const go = () => ({ s: scriptBox, c: chatBox, w: writeBox })[g](host.querySelector('#gb'), l);
  host.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { g = b.dataset.g; host.querySelectorAll('[data-g]').forEach(x => x.setAttribute('aria-pressed', x === b)); go(); });
  go();
  return () => g;
}
function chatBox(host, l) {
  const key = String(l.n);
  let hist = S.chats[key] || [];
  let busy = false;
  const draw = () => {
    host.innerHTML = `<div class="card" style="max-width:760px;margin-bottom:14px"><h3>${esc(l.chat.t)}</h3><p class="mute small" style="margin:0">Rol van de tutor: ${esc(l.chat.role)}. Typ of spreek in het Turks. Je krijgt bij elke beurt feedback.</p></div>
    <div class="chat" id="ch">${hist.map(m => m.u ? `<div class="msg u"><div class="bub">${esc(m.t)}</div>${m.fb ? `<div class="fbk">${esc(m.fb)}${m.beter ? `<br><b say>${esc(m.beter)}</b>` : ''}</div>` : ''}</div>` :
      `<div class="msg"><div class="bub"><div say>${esc(m.t)}</div>${m.nl ? `<details class="nl"><summary>Vertaling</summary>${esc(m.nl)}</details>` : ''}</div></div>`).join('')}
    ${busy ? '<div class="msg"><div class="bub mute">…</div></div>' : ''}</div>
    ${!sampleCap ? tutorElsewhere(l) :
      `<form class="composer" autocomplete="off">${dict ? `<button type="button" class="mic" id="cmic" aria-label="Spreek in">${ICON.mic}</button>` : ''}<input class="inp" id="cin" lang="tr" autocapitalize="off" placeholder="${hist.length ? 'Jouw antwoord in het Turks' : 'Druk op Start'}" aria-label="Jouw bericht" ${hist.length ? '' : 'disabled'}><button class="btn" ${busy ? 'disabled' : ''}>${hist.length ? 'Stuur' : 'Start'}</button></form>
      <div class="keys" style="max-width:760px">${KEYS.map(k => `<button type="button" data-k2="${k}">${k}</button>`).join('')}</div>
      <div class="row" style="margin-top:10px"><button class="btn soft sm" id="reset">Nieuw gesprek</button><span class="small mute">Beurten in deze les: ${cnt(l.n, 'gesprek')}</span></div>`}`;
    const ch = host.querySelector('#ch'); ch.lastElementChild?.scrollIntoView({ block: 'nearest' });
    const f = host.querySelector('form'); if (!f) return;
    const inp = host.querySelector('#cin');
    host.querySelectorAll('[data-k2]').forEach(b => b.onclick = () => { inp.value += b.dataset.k2; inp.focus(); });
    host.querySelector('#reset').onclick = () => { hist = []; S.chats[key] = hist; saveLocal(); draw(); };
    f.onsubmit = async e => {
      e.preventDefault(); if (busy) return;
      const t = inp.value.trim();
      if (hist.length && !t) return;
      if (t) hist.push({ u: 1, t });
      busy = true; draw();
      try {
        const r = await tutorTurn(l, hist);
        if (t) { const last = hist[hist.length - 1]; last.fb = r.feedback || ''; last.beter = r.beter || ''; bump(l.n, 'gesprek'); }
        hist.push({ t: r.tr || '…', nl: r.nl || '' });
        say(r.tr);
      } catch (err) {
        toast(err?.code === 'rate_limited' ? 'Even te veel verzoeken. Wacht een minuut.' : err?.code === 'not_granted' ? 'De tutor is niet toegestaan.' : 'De tutor antwoordde niet. Probeer opnieuw.');
        if (t) { hist.pop(); setTimeout(() => { const i = host.querySelector('#cin'); if (i) i.value = t; }, 0); }
      }
      busy = false; S.chats[key] = hist.slice(-30); saveLocal(); draw();
      host.querySelector('#cin')?.focus({ preventScroll: true });
    };
    const mic = host.querySelector('#cmic');
    if (mic) mic.onclick = () => {
      if (!hist.length) return toast('Druk eerst op Start.');
      if (mic.classList.contains('on')) { dict.stop().catch(() => {}); return; }
      const base = inp.value ? inp.value + ' ' : '';
      let acc = '';
      dTarget = { partial: t => inp.value = base + acc + t, final: t => { acc += t + ' '; inp.value = base + acc; }, state: s => { mic.classList.toggle('on', s === 'listening'); mic.innerHTML = s === 'listening' ? ICON.stop : ICON.mic; } };
      dict.start().catch(() => toast('Inspreken lukte niet. Typ je antwoord.'));
    };
  };
  draw();
}
function writeBox(host, l) {
  host.innerHTML = `<div class="card" style="max-width:760px"><h3>Schrijfopdracht</h3><p>${esc(l.write)}</p>
    <textarea class="inp" id="wtxt" lang="tr" placeholder="Schrijf hier in het Turks…" aria-label="Je tekst"></textarea>
    <div class="keys">${KEYS.map(k => `<button type="button" data-k3="${k}">${k}</button>`).join('')}</div>
    <div class="row" style="margin-top:12px"><button class="btn" id="wgo" ${sampleCap ? '' : 'disabled'}>Laat nakijken</button>${sampleCap ? '' : `<a class="btn soft" href="${TUTOR_URL}#gesprek" target="_blank" rel="noopener">Laat nakijken in Claude</a><button class="btn soft" data-gdone="${l.n}">${(S.done[l.n] || {}).write ? 'Gedaan ✓' : 'Geschreven en zelf nagekeken'}</button>`}</div>${sampleCap ? '' : '<p class="small mute">Nakijken door AI kan alleen in de Claude-versie. Je tekst blijft hier bewaard op dit apparaat; kopieer hem en plak hem daar.</p>'}<div id="wres"></div></div>`;
  const ta = host.querySelector('#wtxt');
  try { ta.value = localStorage.getItem('lale-w-' + (uid || '') + l.n) || ''; } catch (e) {}
  ta.oninput = () => { try { localStorage.setItem('lale-w-' + (uid || '') + l.n, ta.value); } catch (e) {} };
  host.querySelectorAll('[data-k3]').forEach(b => b.onclick = () => { const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + b.dataset.k3 + ta.value.slice(ta.selectionEnd); ta.focus(); ta.setSelectionRange(s + 1, s + 1); ta.oninput(); });
  const go = host.querySelector('#wgo');
  go.onclick = async () => {
    if (ta.value.trim().length < 15) return toast('Schrijf eerst wat meer.');
    go.disabled = true; go.textContent = 'Bezig met nakijken…';
    const out = host.querySelector('#wres');
    try {
      const r = await gradeWriting(l, ta.value.trim());
      out.innerHTML = `<div class="fb ${r.score >= 7 ? 'ok' : r.score >= 5 ? 'mid' : 'bad'}">Score: <b>${esc(r.score)}/10</b> · geschat niveau ${esc(r.niveau || '')}</div>
        <p><b>Goed:</b> ${esc(r.compliment || '')}</p><h4>Verbeterde tekst</h4><p say>${esc(r.verbeterd || '')}</p>
        <h4>Opmerkingen</h4><ul>${(r.opmerkingen || []).map(o => `<li>${esc(o)}</li>`).join('')}</ul>`;
      mark(l.n, 'write');
      if (l.exam) { S.exam.write = Math.round((+r.score || 0) * 10); save(); }
    } catch (e) { out.innerHTML = '<p class="fb bad">Nakijken lukte niet. Probeer het opnieuw.</p>'; }
    go.disabled = false; go.textContent = 'Opnieuw laten nakijken';
  };
}

// ---------- weergaven ----------
const TILE_ART = `<svg class="art" viewBox="0 0 400 320" aria-hidden="true">
<defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4ecff"/></linearGradient></defs>
<g transform="translate(200 160)">
<rect x="-150" y="-150" width="300" height="300" rx="10" fill="url(#gl)" transform="rotate(0)"/>
<rect x="-150" y="-150" width="300" height="300" rx="10" fill="none" stroke="#0d1b55" stroke-width="6"/>
<rect x="-136" y="-136" width="272" height="272" rx="6" fill="none" stroke="#33c3c5" stroke-width="3"/>
${[0, 90, 180, 270].map(r => `<g transform="rotate(${r})"><path d="M0-128c22 18 30 40 18 62-6 10-12 14-18 18-6-4-12-8-18-18-12-22-4-44 18-62z" fill="#1f3fa6"/><path d="M0-118c12 14 14 30 6 44-2 4-4 6-6 8-2-2-4-4-6-8-8-14-6-30 6-44z" fill="#33c3c5"/><circle cx="96" cy="-96" r="16" fill="#1f3fa6"/><circle cx="96" cy="-96" r="7" fill="#ff5a63"/><path d="M40-40C60-70 80-80 96-96" stroke="#0f8a8e" stroke-width="4" fill="none"/></g>`).join('')}
<circle r="58" fill="#ffffff" stroke="#1f3fa6" stroke-width="5"/>
<path d="M0 44V8" stroke="#0f8a8e" stroke-width="5"/>
<path d="M0 30c-14-2-22-10-24-22 12 0 22 8 24 22z" fill="#0f8a8e"/>
<path d="M0 12C-22 6-30-14-24-40c8 8 14 12 24 12s16-4 24-12C30-14 22 6 0 12z" fill="#d01f2f"/>
<path d="M0 12C-9 2-12-14-6-32c3 6 6 9 6 9s3-3 6-9C12-14 9 2 0 12z" fill="#ff8a90"/>
</g></svg>`;
function ringSvg(pct) {
  const r = 40, c = 2 * Math.PI * r, p = Math.min(1, pct);
  return `<svg class="ring" viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="${r}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="10"/><circle cx="48" cy="48" r="${r}" fill="none" stroke="#7fe0c8" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 48 48)"/><text x="48" y="54" text-anchor="middle" fill="#fff" font-size="20" font-weight="700" font-family="Lexend">${Math.round(p * 100)}%</text></svg>`;
}
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (/^(vandaag|)$/.test(location.hash.slice(1))) route(); });
function installHint() {
  if (IN_CLAUDE || matchMedia('(display-mode: standalone)').matches || navigator.standalone) return '';
  try { if (localStorage.getItem('lale-nohint')) return ''; } catch (e) {}
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!ios && !installEvt) return '';
  return `<div class="band" style="padding-block:12px;background:var(--bg2)"><div class="wrap row"><span style="flex:1">${ios ? 'Installeer Lale als app: tik in Safari op <b>Deel</b> en kies <b>Zet op beginscherm</b>.' : 'Installeer Lale als app op deze computer.'}</span>${ios ? '' : '<button class="btn sm" data-inst>Installeren</button>'}<button class="btn soft sm" data-nohint>Sluiten</button></div></div>`;
}
document.addEventListener('click', async e => {
  if (e.target.closest('[data-nohint]')) { try { localStorage.setItem('lale-nohint', 1); } catch (x) {} route(); }
  if (e.target.closest('[data-inst]') && installEvt) { installEvt.prompt(); await installEvt.userChoice; installEvt = null; route(); }
});
if (!IN_CLAUDE && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
function vToday() {
  const w = curWeek(), l = LESSONS[w - 1], t = tasks(l), wm = Math.round(weekMins(w)), due = dueWords().length;
  const fase = FASES.find(f => w >= f.weeks[0] && w <= f.weeks[1]);
  const nextT = t.find(x => !x.ok);
  app.innerHTML = installHint() + (!IN_CLAUDE && uid && !S.name ? `<div class="wrap" style="padding-top:16px">${nameForm(1)}</div>` : '') + `<section class="hero band"><div class="wrap"><div>
    <div class="kicker">Week ${w} van 26 · ${esc(fase.name)} · ${fase.lvl}</div>
    <h1 say>${esc(l.title)}</h1><p class="sub">${esc(l.sub)}. ${esc(l.goal)}</p>
    <div class="ringrow">${ringSvg(wm / 240)}<p><b>${wm} van 240 minuten</b> deze week<br>${t.filter(x => x.ok).length} van ${t.length} onderdelen af</p></div>
    <div class="row"><a class="btn" href="#les-${l.n}-${nextT ? nextT.tab : 'uitleg'}">${nextT ? 'Verder met ' + LTABS.find(t => t[0] === nextT.tab)[1].toLowerCase() : 'Les bekijken'}</a>${due ? `<a class="btn alt" href="#woorden">${due} woorden herhalen</a>` : ''}</div>
  </div>${TILE_ART}</div></section>
  <section class="band"><div class="wrap grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))">
    <div class="card"><h3>Deze week</h3>${t.map(x => `<a class="task ${x.ok ? 'done' : ''}" href="#les-${l.n}-${x.tab}"><span class="chk">${x.ok ? '✓' : ''}</span><span class="t">${esc(x.name)}${x.info ? ` <span class="mute small">· ${x.info}</span>` : ''}</span><span class="m">${x.min} min</span></a>`).join('')}
      <p class="small mute">Plus dagelijks 5 minuten herhalen en cijfers (20 min per week).</p></div>
    <div class="card"><h3>Snel oefenen</h3><div class="grid" style="grid-template-columns:1fr 1fr">
      <a class="btn soft" href="#woorden">Woorden</a><a class="btn soft" href="#cijfers">Cijfers</a><a class="btn soft" href="#grammatica">Werkwoorden</a><a class="btn soft" href="#spreken">Uitspraak</a></div>
      <h3 style="margin-top:18px">Jouw stand</h3><div class="grid" style="grid-template-columns:1fr 1fr">
      <div class="stat"><b>${learned(ALLW)}</b><span class="small mute">woorden geleerd van ${ALLW.length}</span></div>
      <div class="stat"><b>${(totalMins() / 60).toFixed(1).replace('.', ',')}</b><span class="small mute">uur geoefend van ±104</span></div></div>
      <p class="small mute" style="margin-top:12px">Cursus gestart op ${fmtDate(S.start)}. Wijzig dit bij Voortgang.</p></div>
  </div></section>`;
}
function vCourse() {
  const w = curWeek();
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Cursus: 26 weken naar A2</h2>
  <p class="mute" style="max-width:60ch">Elke week is één les van ongeveer 4 uur. Je kunt vooruit of terug springen; de week van vandaag is rood omrand. Na elke vijf lessen volgt een herhalingsweek.</p>
  ${FASES.map(f => `<div class="fase"><h3>${esc(f.name)} <span class="pill">${f.lvl}</span></h3>
  ${LESSONS.filter(l => l.n >= f.weeks[0] && l.n <= f.weeks[1]).map(l => { const p = lpct(l); return `<a class="lrow ${l.n === w ? 'now' : ''} ${l.review ? 'rev' : ''} ${l.exam ? 'ex' : ''}" href="#les-${l.n}"><span class="no">${l.n}</span><span><b say>${esc(l.title)}</b><br><span class="small mute">${esc(l.sub)}</span></span><span class="pb"><span class="bar"><i style="width:${p}%"></i></span><span class="small mute">${p}%</span></span></a>`; }).join('')}</div>`).join('')}
  </div></section>`;
}
const LTABS = [['uitleg', 'Uitleg'], ['woorden', 'Woorden'], ['oefenen', 'Oefenen'], ['dialoog', 'Dialoog'], ['spreken', 'Spreken'], ['gesprek', 'Gesprek']];
function vLesson(n, tab) {
  const l = LESSONS[n - 1]; if (!l) return vCourse();
  tab = LTABS.some(t => t[0] === tab) ? tab : 'uitleg';
  app.innerHTML = `<section class="lhead"><div class="wrap">
    <div class="row small"><a href="#cursus">Cursus</a><span class="mute">› Week ${n}</span>${n > 1 ? `<a class="pill" href="#les-${n - 1}-${tab}" style="margin-left:auto">‹ Vorige</a>` : ''}${n < 26 ? `<a class="pill" href="#les-${n + 1}-${tab}" ${n > 1 ? '' : 'style="margin-left:auto"'}>Volgende ›</a>` : ''}</div>
    <h2 style="margin-top:10px"><span say>${esc(l.title)}</span></h2><p class="mute" style="margin:0">${esc(l.sub)} · ${esc(l.goal)}</p>
    <div class="ltabs" role="tablist">${LTABS.map(([k, t]) => `<button aria-pressed="${k === tab}" data-t="${k}">${t}</button>`).join('')}</div>
  </div></section><section class="band"><div class="wrap" id="lbody"></div></section>`;
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { location.hash = `les-${n}-${b.dataset.t}`; });
  const body = $('#lbody');
  if (tab === 'uitleg') {
    body.innerHTML = `<div class="prose"><div class="scroll">${l.grammar}</div>
      ${l.ex.length ? `<h4>Voorbeeldzinnen</h4>${l.ex.map(([t, d]) => `<div class="ex">${playBtn(t)}<div><div class="tr">${esc(t)}</div><div class="mute">${esc(d)}</div></div></div>`).join('')}` : ''}
      <div class="row" style="margin-top:20px"><button class="btn" id="read">${S.done[n]?.les ? 'Gelezen ✓' : 'Ik heb de uitleg gelezen'}</button><a class="btn soft" href="#les-${n}-woorden">Naar de woorden</a></div>
      <p class="small mute" style="margin-top:14px">Hoe veranderen woorden voor ik, jij, hij/zij, wij, jullie/u en zij? Zie het overzicht <a href="#grammatica">Per persoon in Grammatica</a>. Bij elk woord kun je op <b>i</b> tikken voor uitleg en alle vormen.</p></div>`;
    body.querySelector('#read').onclick = e => { mark(n, 'les'); e.target.textContent = 'Gelezen ✓'; };
  }
  if (tab === 'woorden') wordsPanel(body, wordsFor(l), `Woorden ${l.review ? 'uit les ' + l.review.join(', ') : l.exam ? 'uit de hele cursus' : 'van deze les'}`);
  if (tab === 'oefenen') {
    if (l.exam) return examPanel(body, l);
    let cur = l.drills[0];
    const draw = () => {
      body.innerHTML = `<div class="chips" style="margin-bottom:16px">${l.drills.map(d => `<button aria-pressed="${d === cur}" data-d="${d}">${esc(DRILL_INFO[d])}</button>`).join('')}</div><details class="note small" style="margin-bottom:10px;max-width:760px"><summary><b>Zo werkt het</b></summary><ul style="padding-left:18px;margin:8px 0 0">
        <li>Kies hierboven een soort oefening. Elke vraag wordt nieuw gemaakt, dus je kunt eindeloos doorgaan.</li>
        <li>Typ je antwoord en druk op Enter (of Controleer). Nog een keer Enter geeft de volgende vraag.</li>
        <li>Mis je Turkse letters op je toetsenbord? Gebruik de knoppen ç ğ ı İ ö ş ü. Alleen een verkeerde Turkse letter telt als "bijna goed" en wel mee.</li>
        <li>Voor deze les heb je 30 goede antwoorden nodig, verdeeld over de soorten die je wilt.</li></ul></details>
      <div class="quiz" id="qz"></div>
      <p class="small mute">Teller van deze les: ${Math.min(30, cnt(n, 'drill'))}/30 goed. Je kunt eindeloos doorgaan: elke vraag wordt nieuw gemaakt.</p>`;
      body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { cur = b.dataset.d; draw(); });
      quiz($('#qz'), () => gen(cur, l), { onResult: (it, r) => { if (r) bump(n, 'drill'); } });
    };
    draw();
  }
  if (tab === 'dialoog') {
    if (!l.dialog.length) { body.innerHTML = '<p>Deze week heeft geen dialoog. Ga naar Oefenen.</p>'; return; }
    const people = [...new Set(l.dialog.map(d => d[0]))];
    let me = people.includes(ME()) ? ME() : people[1] || people[0], hide = false, showNl = true, gloss = false;
    const draw = () => {
      body.innerHTML = `<div class="row" style="margin-bottom:16px"><button class="btn" id="all">Speel hele dialoog</button><button class="btn soft" id="slw">Langzaam</button>
        <label class="row small"><input type="checkbox" id="nl" ${showNl ? 'checked' : ''}> Vertaling</label>
        <label class="row small"><input type="checkbox" id="hd" ${hide ? 'checked' : ''}> Mijn rol verbergen</label>
        <label class="row small"><input type="checkbox" id="gl" ${gloss ? 'checked' : ''}> Uitleg per woord</label>
        <label class="small">Mijn rol <select id="rl">${people.map(p => `<option ${p === me ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select></label></div>
        <div class="dl ${hide ? 'hidetr' : ''}">${l.dialog.map(([who, tr, nl]) => `<div class="ln ${who === me ? 'me' : ''}">${playBtn(tr)}<div><div class="who">${esc(who)}</div><div class="bub"><div class="trtxt" say>${esc(tr)}</div>${showNl ? `<div class="nl">${esc(nl)}</div>` : ''}${gloss ? glossHtml(tr) : ''}</div></div></div>`).join('')}</div>
        <p class="small mute" style="max-width:60ch">Tip: zet "Uitleg per woord" aan om te zien wat elk woord betekent en welke vorm het is; tik op een woord voor meer uitleg. Of zet "Mijn rol verbergen" aan, lees de Nederlandse zin en zeg de Turkse zin hardop. Klik daarna op de vage tekst om te controleren.</p>
        <div class="row" style="margin-top:14px"><button class="btn" id="dd">${S.done[n]?.dialoog ? 'Geoefend ✓' : 'Dialoog geoefend'}</button></div>`;
      const lines = l.dialog.map(d => ({ text: d[1], who: d[0] }));
      body.querySelector('#all').onclick = () => sayLines(lines);
      body.querySelector('#slw').onclick = () => { rate = .7; sayLines(lines).finally(() => rate = 1); };
      body.querySelector('#nl').onchange = e => { showNl = e.target.checked; draw(); };
      body.querySelector('#hd').onchange = e => { hide = e.target.checked; draw(); };
      body.querySelector('#gl').onchange = e => { gloss = e.target.checked; draw(); };
      body.querySelector('#rl').onchange = e => { me = e.target.value; draw(); };
      body.querySelector('#dd').onclick = e => { mark(n, 'dialoog'); e.target.textContent = 'Geoefend ✓'; };
    };
    draw();
  }
  if (tab === 'spreken') {
    const items = [...(l.phrases || []), ...l.dialog.filter(d => d[0] === ME()).map(d => [d[1], d[2]]), ...l.ex];
    const src = items.length ? items : LESSONS.filter(x => (l.review || []).includes(x.n)).flatMap(x => x.phrases || []);
    body.innerHTML = '<div class="quiz" id="sp"></div>';
    speakTrainer($('#sp'), src.length ? src : LESSONS.flatMap(x => x.phrases || []), n);
  }
  if (tab === 'gesprek') {
    talkPanel(body, l);
  }
}
function wordsPanel(body, ws, title) {
  let mode = 'mix';
  const draw = () => {
    const lv = ws.map(w => box(w.tr));
    body.innerHTML = `<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));align-items:start">
      <div><h3>${esc(title)}</h3><p class="mute small">${learned(ws)} van ${ws.length} geleerd (niveau 2+) · ${ws.filter(w => box(w.tr) >= 4).length} zitten vast (niveau 4+)</p>
      <div class="chips" style="margin:12px 0">${[['mix', 'Gemengd'], ['nl2tr', 'Nederlands → Turks typen'], ['tr2nl', 'Turks → betekenis'], ['listen', 'Luisteren en typen']].map(([k, t]) => `<button aria-pressed="${k === mode}" data-m="${k}">${t}</button>`).join('')}</div>
      <div class="quiz" id="wq"></div></div>
      <div><h3>Woordenlijst</h3><div class="row small mute" style="margin-bottom:8px"><span class="lv" style="width:10px;height:10px;border-radius:50%;background:var(--line)"></span>nieuw<span class="lv" style="width:10px;height:10px;border-radius:50%;background:var(--warn)"></span>bezig<span class="lv" style="width:10px;height:10px;border-radius:50%;background:var(--tur)"></span>vast</div>
      <div class="wlist" style="grid-template-columns:1fr">${ws.map((w, i) => `<div><span class="lv" style="background:${lv[i] >= 4 ? 'var(--tur)' : lv[i] >= 1 ? 'var(--warn)' : 'var(--line)'}"></span><b say>${esc(w.tr)}</b><span class="mute">${esc(w.nl)}</span>${infoBtn(w.tr)}</div>`).join('')}</div></div></div>`;
    body.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
    const sess = wordSession(ws, mode), wq = $('#wq');
    const bar = document.createElement('div'); wq.before(bar);
    const info = () => { const st = sess.stat(); bar.innerHTML = `<details class="note small" style="margin-bottom:10px"><summary><b>Zo werkt het</b></summary>
        <ul style="padding-left:18px;margin:8px 0 0"><li>Een ronde bevat maximaal 8 <b>nieuwe woorden</b>, plus woorden die vandaag herhaald moeten worden. De ronde loopt door tot je stopt.</li>
        <li>Een nieuw woord zie en hoor je eerst; daarna oefen je het. Goed gekend schuift het woord een niveau op en komt het later terug (na 1, 3, 7, 14 en 30 dagen). Fout begint het opnieuw.</li>
        <li>Een woord telt als <b>geleerd</b> vanaf niveau 2. Voor de les moet 80% geleerd zijn.</li>
        <li>Klaar met deze woorden? Tik op <b>+ 8 nieuwe woorden</b> om direct verder te gaan.</li></ul></details>
      <div class="row small" style="margin-bottom:10px"><span class="mute">Deze ronde: ${st.size} woorden${st.fresh ? `, waarvan ${st.fresh} nog nieuw` : ''} · nog ${st.left} nieuwe woorden in deze lijst</span>
      <button class="btn sm" id="more" ${st.left ? '' : 'disabled'}>+ ${Math.min(8, st.left) || 8} nieuwe woorden</button></div>`;
      const open = bar.querySelector('details'); let seen = null; try { seen = localStorage.getItem('lale-wh'); } catch (e) {} open.open = wordsPanel.help ?? !seen; open.ontoggle = () => { wordsPanel.help = open.open; try { localStorage.setItem('lale-wh', 1); } catch (e) {} };
      bar.querySelector('#more').onclick = () => { const k = sess.more(); toast(k ? k + ' nieuwe woorden toegevoegd.' : 'Er zijn geen nieuwe woorden meer in deze lijst.'); start(); }; };
    const start = () => { info(); quiz($('#wq'), sess, { onResult: (it, r) => { if (it.w) grade(it.w.tr, r > 0); info(); } }); };
    start();
  };
  draw();
}
function examPanel(body, l) {
  const parts = [['vocab', 'Woordenschat', 15], ['gram', 'Grammatica', 15], ['listen', 'Luisteren', 10]];
  const draw = () => {
    body.innerHTML = `<div class="grid" style="margin-bottom:18px">${parts.map(([k, t, q]) => `<div class="card"><h3>${t}</h3><p class="mute small">${q} vragen</p><div class="stat"><b>${S.exam[k] != null ? S.exam[k] + '%' : '–'}</b></div><button class="btn sm" data-p="${k}" style="margin-top:8px">${S.exam[k] != null ? 'Opnieuw' : 'Start'}</button></div>`).join('')}
      <div class="card"><h3>Schrijven</h3><p class="mute small">Via Gesprek › Schrijfopdracht</p><div class="stat"><b>${S.exam.write != null ? S.exam.write + '%' : '–'}</b></div></div></div><div class="quiz" id="ex"></div>`;
    body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => run(b.dataset.p));
  };
  const run = k => {
    const [, , total] = parts.find(p => p[0] === k);
    let next;
    if (k === 'vocab') { const s = wordSession(shuffle(ALLW).slice(0, 40), 'nl2tr'); next = () => { const it = s(); it.intro = false; return it; }; }
    if (k === 'gram') next = () => gen('mix');
    if (k === 'listen') next = () => { const src = shuffle(LESSONS.flatMap(x => x.phrases || [])); const [tr, nl] = src[0]; const opts = shuffle([nl, ...src.slice(1, 4).map(p => p[1])]); return { q: 'Wat betekent deze zin?', h: 'Luister goed', say: tr, auto: true, opts, right: opts.indexOf(nl), a: [tr + ' = ' + nl] }; };
    quiz($('#ex'), next, { total, onEnd: (g, n) => { S.exam[k] = Math.round(100 * g / n); S.exam.total = Math.round(((S.exam.vocab || 0) + (S.exam.gram || 0) + (S.exam.listen || 0)) / 3); save(); setTimeout(draw, 2500); toast(`Resultaat: ${S.exam[k]}%. ${S.exam[k] >= 60 ? 'Geslaagd voor dit deel!' : 'Nog niet: herhaal en probeer opnieuw.'}`); } });
  };
  draw();
}
function vWords() {
  const due = dueWords(), w = curWeek();
  const upto = LESSONS.slice(0, w).flatMap(l => l.W);
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Woorden</h2>
    <p class="mute" style="max-width:62ch">Woorden komen terug volgens een herhaalschema: goed gekend schuift op (1, 3, 7, 14, 30 dagen), fout begint opnieuw. ${due.length ? `<b>${due.length} woorden</b> zijn vandaag aan de beurt.` : 'Er staan vandaag geen herhalingen klaar.'}</p>
    <div class="row" style="margin:14px 0"><select id="ws" aria-label="Welke woorden"><option value="due">Vandaag herhalen (${due.length})</option><option value="upto">Alles t/m week ${w} (${upto.length})</option>${LESSONS.filter(l => l.W.length).map(l => `<option value="${l.n}">Les ${l.n}: ${esc(l.title)}</option>`).join('')}</select>
    <input class="inp" id="srch" type="search" placeholder="Zoek in alle ${ALLW.length} woorden" aria-label="Zoek woord" style="flex:1;min-width:200px"></div>
    <div id="wsr"></div><div id="wbody"></div></div></section>`;
  const sel = $('#ws'), body = $('#wbody');
  const pickSet = () => { const v = sel.value; const ws = v === 'due' ? (due.length ? due : upto) : v === 'upto' ? upto : LESSONS[+v - 1].W; wordsPanel(body, ws, v === 'due' ? (due.length ? 'Herhalen' : 'Niets te herhalen: oefen alles t/m deze week') : sel.options[sel.selectedIndex].text); };
  sel.onchange = pickSet; pickSet();
  $('#srch').oninput = e => {
    const q = deacc(norm(e.target.value)); const out = $('#wsr');
    if (q.length < 2) { out.innerHTML = ''; return; }
    const hits = ALLW.filter(w => deacc(norm(w.tr)).includes(q) || w.nl.toLowerCase().includes(e.target.value.toLowerCase())).slice(0, 40);
    out.innerHTML = `<div class="card" style="margin-bottom:16px"><div class="wlist">${hits.map(w => `<div><b say>${esc(w.tr)}</b><span class="mute">${esc(w.nl)} · les ${w.u}</span>${infoBtn(w.tr)}</div>`).join('') || '<p class="mute">Niets gevonden.</p>'}</div></div>`;
  };
}
function vGrammar() {
  const topics = LESSONS.filter(l => !l.review && !l.exam);
  const allDrills = Object.keys(DRILL_INFO).filter(k => k !== 'listen');
  let vi = VERBS[0].i, cur = 'prog', nounW = 'kitap';
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Grammatica</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));align-items:start">
    <div class="card"><h3>Werkwoordtabel</h3><p class="mute small">Kies een werkwoord: alle tijden worden volgens de regels gevormd.</p>
      <select id="vsel" aria-label="Werkwoord" style="width:100%">${VERBS.map(v => `<option value="${esc(v.i)}">${esc(v.i)} · ${esc(v.nl)}</option>`).join('')}</select><div class="scroll" id="vtab" style="margin-top:12px"></div></div>
    <div class="card"><h3>Naamvallen</h3><p class="mute small">Typ een zelfstandig naamwoord. Werkt voor regelmatige woorden; uitzonderingen (zoals su → suyu, isim → ismi) volgen de regel niet.</p>
      <div class="row"><input class="inp" id="nin" value="kitap" lang="tr" autocapitalize="off" aria-label="Zelfstandig naamwoord" style="flex:1"><label class="small row"><input type="checkbox" id="nprop"> eigennaam</label></div><div class="scroll" id="ntab" style="margin-top:12px"></div></div>
    </div>${personsCard()}
    <h3 style="margin-top:32px">Vrij oefenen</h3><div class="chips" id="gch" style="margin-bottom:16px">${allDrills.map(d => `<button aria-pressed="${d === cur}" data-d="${d}">${esc(DRILL_INFO[d])}</button>`).join('')}</div><div class="quiz" id="gq"></div>
    <h3 style="margin-top:32px">Uitleg per les</h3><div class="grid">${topics.map(l => `<a class="card" href="#les-${l.n}-uitleg" style="text-decoration:none"><span class="pill">Les ${l.n}</span><h3 style="margin-top:8px">${esc(l.sub)}</h3></a>`).join('')}</div>
  </div></section>`;
  const vt = () => {
    const v = VERBS.find(x => x.i === vi), rows = [['prog', 'Nu (-iyor)'], ['past', 'Verleden (-di)'], ['fut', 'Toekomst (-ecek)'], ['aor', 'Geniş zaman'], ['abil', 'Kunnen'], ['meli', 'Moeten']];
    $('#vtab').innerHTML = `<table class="g conj"><tr><th></th>${rows.map(r => `<th>${r[1]}</th>`).join('')}</tr>${LV.map((p, i) => `<tr><td class="mute">${p}</td>${rows.map(r => `<td say>${esc(TR.conj(v, r[0], i))}</td>`).join('')}</tr>`).join('')}
      <tr><td class="mute">niet (ik)</td>${rows.map(r => `<td say>${esc(TR.conj(v, r[0], 0, true))}</td>`).join('')}</tr>
      <tr><td class="mute">vraag (jij)</td>${rows.map(r => `<td say>${esc(TR.conj(v, r[0], 1, false, true))}</td>`).join('')}</tr></table>
      <p class="small">Gebiedende wijs: <span say>${esc(TR.conj(v, 'imp', 1))}</span> · <span say>${esc(TR.conj(v, 'imp', 4))}</span> · niet: <span say>${esc(TR.conj(v, 'imp', 1, true))}</span></p>`;
  };
  const nt = () => {
    const w = TR.lc($('#nin').value.trim()).replace(/[^a-zçğıöşüâîû ]/g, '') || 'ev', prop = $('#nprop').checked;
    const word = prop ? w.charAt(0).toLocaleUpperCase('tr') + w.slice(1) : w;
    const f = TR.noun({ w: word, prop });
    const R = [['meervoud', f.pl], ['in/op (locatief)', f.loc], ['naar (datief)', f.dat], ['van/uit (ablatief)', f.abl], ['lijdend vw. (accusatief)', f.acc], ['van (genitief)', f.gen], ['mijn', f.p1s], ['jouw', f.p2s], ['zijn/haar', f.p3s], ['ons', f.p1p], ['uw/jullie', f.p2p], ['hun', f.p3p], ['met (-le)', f.ile], ['met (-li)', f.li], ['zonder (-siz)', f.siz]];
    $('#ntab').innerHTML = `<table class="g">${R.map(([a, b]) => `<tr><td class="mute">${a}</td><td say>${esc(b)}</td></tr>`).join('')}</table>`;
  };
  $('#vsel').onchange = e => { vi = e.target.value; vt(); };
  $('#nin').oninput = nt; $('#nprop').onchange = nt;
  vt(); nt(); personsFill();
  const dq = () => quiz($('#gq'), () => gen(cur), {});
  $('#gch').onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; cur = b.dataset.d; $('#gch').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); dq(); };
  dq();
}
function vNumbers() {
  const modes = [['num100', 'Tot 100'], ['num1000', 'Tot 10.000'], ['numbig', 'Jaartallen en grote getallen'], ['ord', 'Rangtelwoorden'], ['clock', 'Hoe laat is het?'], ['clockat', 'Om hoe laat?'], ['price', 'Prijzen'], ['date', 'Datums']];
  let cur = 'num100';
  const ref = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 1000, 2000, 10000, 100000, 1000000];
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Cijfers, tijd en geld</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));align-items:start">
    <div><div class="chips" id="nch" style="margin-bottom:16px">${modes.map(([k, t]) => `<button aria-pressed="${k === cur}" data-d="${k}">${t}</button>`).join('')}</div><div class="quiz" id="nq"></div></div>
    <div class="card"><h3>Omrekenen</h3><div class="row"><input class="inp" id="nn" inputmode="numeric" value="2026" aria-label="Getal" style="width:140px"><button class="play" id="nnp" aria-label="Beluister">${ICON.play}</button></div><p id="nno" class="q" style="font-weight:600;font-size:20px"></p>
      <h3 style="margin-top:16px">Overzicht</h3><div class="wlist" style="grid-template-columns:1fr 1fr">${ref.map(n => `<div><b>${n.toLocaleString('nl-NL')}</b><span say>${TR.num(n)}</span></div>`).join('')}</div>
      <p class="small mute">Regel: groot naar klein, zonder "en". 100 = yüz en 1000 = bin, zonder "bir". Na een getal blijft een zelfstandig naamwoord enkelvoud.</p></div></div>
  </div></section>`;
  const conv = () => { const v = parseInt($('#nn').value.replace(/\D/g, ''), 10); $('#nno').textContent = isNaN(v) ? '' : v > 999999999999 ? 'Te groot' : TR.num(v); };
  $('#nn').oninput = conv; conv();
  $('#nnp').onclick = () => say($('#nno').textContent);
  const go = () => quiz($('#nq'), () => gen(cur), { onResult: (it, r) => { if (r) bump(curWeek(), 'num'); } });
  $('#nch').onclick = e => { const b = e.target.closest('[data-d]'); if (!b) return; cur = b.dataset.d; $('#nch').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); go(); };
  go();
}
const ALPHA = [['A', 'araba'], ['B', 'bir'], ['C', 'cami'], ['Ç', 'çay'], ['D', 'deniz'], ['E', 'ev'], ['F', 'fiyat'], ['G', 'gün'], ['Ğ', 'dağ'], ['H', 'hayır'], ['I', 'ılık'], ['İ', 'iyi'], ['J', 'jeton'], ['K', 'kahve'], ['L', 'lale'], ['M', 'merhaba'], ['N', 'ne'], ['O', 'okul'], ['Ö', 'göz'], ['P', 'para'], ['R', 'renk'], ['S', 'su'], ['Ş', 'şehir'], ['T', 'tamam'], ['U', 'uçak'], ['Ü', 'üç'], ['V', 'var'], ['Y', 'yok'], ['Z', 'zor']];
const TWISTERS = [['Şu köşe yaz köşesi, şu köşe kış köşesi, ortada su şişesi.', 'Deze hoek is de zomerhoek, die hoek de winterhoek, in het midden een waterfles.'], ['Bir berber bir berbere gel beraber bir berber dükkânı açalım demiş.', 'Een kapper zei tegen een kapper: kom, laten we samen een kapperszaak openen.']];
function vSpeak() {
  const w = curWeek();
  let ln = w;
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Spreken en uitspraak</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));align-items:start">
    <div><div class="row" style="margin-bottom:12px"><label class="small">Zinnen uit <select id="sl">${LESSONS.filter(l => (l.phrases || []).length).map(l => `<option value="${l.n}" ${l.n === w || (LESSONS[w - 1].review && l.n === LESSONS[w - 1].review.at(-1)) ? 'selected' : ''}>Les ${l.n}: ${esc(l.title)}</option>`).join('')}</select></label></div><div class="quiz" id="st"></div></div>
    <div class="card"><h3>Het Turkse alfabet</h3><p class="mute small">Tik op een letter om een voorbeeldwoord te horen.</p><div class="alpha">${ALPHA.map(([L, wd]) => `<button data-say="${esc(wd)}">${L}<small>${esc(wd)}</small></button>`).join('')}</div>
    <h3 style="margin-top:18px">Tongbrekers</h3>${TWISTERS.map(([t, d]) => `<div class="ex">${playBtn(t)}<div><div class="tr">${esc(t)}</div><div class="mute small">${esc(d)}</div></div></div>`).join('')}</div></div>
  </div></section>`;
  const go = () => { const l = LESSONS[ln - 1]; speakTrainer($('#st'), [...l.phrases, ...l.dialog.filter(d => d[0] === ME()).map(d => [d[1], d[2]])], ln); };
  const s = $('#sl'); ln = +s.value; s.onchange = () => { ln = +s.value; go(); }; go();
}
function vChat() {
  const w = curWeek();
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Gesprekken oefenen</h2>
    <p class="mute" style="max-width:64ch">Kies een situatie. In het oefengesprek speelt de app de ander en zeg jij je eigen zinnen; dat werkt overal en is gratis. De AI-tutor (alleen in Claude) praat vrij met je en verbetert je zinnen. Spreken kan via de microfoon; typen mag altijd.</p>
    <div class="row" style="margin:12px 0 18px"><select id="cs" aria-label="Situatie">${LESSONS.filter(l => l.chat).map(l => `<option value="${l.n}" ${l.n === w ? 'selected' : ''}>Les ${l.n}: ${esc(l.chat.t)}</option>`).join('')}</select>
</div><div id="cb"></div></div></section>`;
  let mode = null;
  const go = () => { const l = LESSONS[+$('#cs').value - 1]; mode = talkPanel($('#cb'), l, mode?.()); };
  $('#cs').onchange = go;
  go();
}
function vAccount(sub) {
  const box = inner => { app.innerHTML = `<section class="band"><div class="wrap" style="max-width:560px"><h2>Account</h2>${inner}</div></section>`; };
  if (IN_CLAUDE) return box(`<p>In Claude ben je automatisch ingelogd met je Claude-account${who ? ' (' + esc(who) + ')' : ''}. Je voortgang wordt daar bewaard.</p>${nameForm()}
    <p>De losse Lale-app (op je beginscherm) heeft een eigen login. Wil je je voortgang van hier meenemen? Ga naar <a href="#voortgang">Voortgang</a>, kopieer de back-upcode en plak die in de app.</p>`);
  if (!CFG.url) return box(`<p>Inloggen is nog niet ingesteld voor deze app. Je voortgang wordt op dit apparaat bewaard.</p>`);
  if (!SB) return box('<p>Verbinden…</p>');
  if (sub === 'nieuw') {
    box(`<form class="card" id="np"><h3>Nieuw wachtwoord</h3><label class="small">Nieuw wachtwoord<br><input class="inp" id="pw2" type="password" autocomplete="new-password" minlength="8" required style="width:100%"></label><div class="row" style="margin-top:12px"><button class="btn">Opslaan</button></div></form>`);
    $('#np').onsubmit = async e => { e.preventDefault(); const { error } = await SB.auth.updateUser({ password: $('#pw2').value }); toast(error ? 'Opslaan lukte niet: ' + error.message : 'Wachtwoord opgeslagen.'); if (!error) location.hash = 'vandaag'; };
    return;
  }
  if (uid) {
    box(`<div class="card"><p>Ingelogd als <b>${esc(who)}</b>.</p><p class="small mute">Log op je iPhone en je laptop in met hetzelfde e-mailadres: je voortgang wordt automatisch samengevoegd. Iedereen heeft een eigen, privé voortgang.</p>
      <div class="row"><button class="btn soft" id="sy">Nu synchroniseren</button><button class="btn alt" id="lo">Uitloggen</button></div></div>${nameForm()}`);
    $('#sy').onclick = async () => { dirty = { profile: 1, srs: 1 }; await flush(); toast(syncState === 'ok' ? 'Gesynchroniseerd.' : 'Synchroniseren lukte niet.'); };
    $('#lo').onclick = sbLogout;
    return;
  }
  box(`<form class="card" id="lf" autocomplete="on"><p class="mute small" style="margin-top:0">Log in om je voortgang op al je apparaten te bewaren. Je partner maakt een eigen account aan.</p>
    <label class="small">E-mailadres<br><input class="inp" id="em" type="email" autocomplete="email" required style="width:100%"></label>
    <label class="small" style="display:block;margin-top:10px">Wachtwoord (minstens 8 tekens)<br><input class="inp" id="pw" type="password" autocomplete="current-password" minlength="8" required style="width:100%"></label>
    <div class="row" style="margin-top:14px"><button class="btn" id="li">Inloggen</button><button class="btn soft" type="button" id="su">Account maken</button><button class="btn soft sm" type="button" id="fg">Wachtwoord vergeten</button></div>
    <p id="lmsg" class="small" role="status"></p></form>`);
  const msg = t => $('#lmsg').textContent = t;
  const NL = m => /invalid login/i.test(m) ? 'E-mailadres of wachtwoord klopt niet.' : /not confirmed/i.test(m) ? 'Bevestig eerst je e-mailadres via de link in je mail.' : /already registered/i.test(m) ? 'Dit e-mailadres heeft al een account. Log in.' : m;
  $('#lf').onsubmit = async e => {
    e.preventDefault(); msg('Bezig…');
    const { data, error } = await SB.auth.signInWithPassword({ email: $('#em').value.trim(), password: $('#pw').value });
    if (error) return msg(NL(error.message));
    msg(''); await sbStart(data.user); location.hash = 'vandaag';
  };
  $('#su').onclick = async () => {
    const f = $('#lf'); if (!f.reportValidity()) return; msg('Bezig…');
    const { data, error } = await SB.auth.signUp({ email: $('#em').value.trim(), password: $('#pw').value, options: { emailRedirectTo: location.origin + location.pathname } });
    if (error) return msg(NL(error.message));
    if (data.session) { await sbStart(data.user); location.hash = 'vandaag'; }
    else msg('Gelukt! Open de bevestigingsmail, klik op de link en log daarna hier in.');
  };
  $('#fg').onclick = async () => {
    const em = $('#em').value.trim(); if (!em) return msg('Vul eerst je e-mailadres in.');
    const { error } = await SB.auth.resetPasswordForEmail(em, { redirectTo: location.origin + location.pathname });
    msg(error ? NL(error.message) : 'Je krijgt een mail met een link om een nieuw wachtwoord te kiezen.');
  };
}
function vProgress() {
  const w = curWeek(), wk = Array.from({ length: 26 }, (_, i) => weekMins(i + 1)), mx = Math.max(240, ...wk);
  let streak = 0, sd = dayNum(today()); if (minsOn(dayStr(sd)) < 1) sd--; while (minsOn(dayStr(sd)) >= 1 && streak < 999) { streak++; sd--; }
  const drills = Object.values(S.cnt).reduce((a, o) => a + (o.drill || 0), 0), spoken = Object.values(S.cnt).reduce((a, o) => a + (o.spreken || 0), 0), turns = Object.values(S.cnt).reduce((a, o) => a + (o.gesprek || 0), 0);
  const cando = CANDO.filter((_, i) => S.cando[i]?.[0]).length;
  app.innerHTML = `<section class="band"><div class="wrap"><h2>Voortgang</h2>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
      <div class="card stat"><b>${(totalMins() / 60).toFixed(1).replace('.', ',')}</b><span class="small mute">uur van ±104</span></div>
      <div class="card stat"><b>${learned(ALLW)}</b><span class="small mute">woorden geleerd van ${ALLW.length}</span></div>
      <div class="card stat"><b>${drills}</b><span class="small mute">grammatica goed</span></div>
      <div class="card stat"><b>${spoken}</b><span class="small mute">zinnen ingesproken</span></div>
      <div class="card stat"><b>${turns}</b><span class="small mute">gespreksbeurten</span></div>
      <div class="card stat"><b>${streak}</b><span class="small mute">dagen op rij</span></div></div>
    <div class="card" style="margin-top:16px"><h3>Minuten per week</h3><p class="small mute">Doel: 240 minuten. De huidige week is rood. Tijd telt alleen als deze pagina open is en je bezig bent.</p>
      <div class="wbars" role="img" aria-label="Minuten per cursusweek">${wk.map((m, i) => `<div class="${i + 1 === w ? 'now' : ''}" title="Week ${i + 1}: ${Math.round(m)} min"><i style="height:${100 * m / mx}%"></i></div>`).join('')}</div>
      <div class="row small mute" style="justify-content:space-between"><span>week 1</span><span>week 13</span><span>week 26</span></div></div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));margin-top:16px;align-items:start">
    <div class="card"><h3>Kan ik dit al? (A2)</h3><p class="small mute">${cando} van ${CANDO.length} aangevinkt. Dit is een eigen samenvatting van wat A2 inhoudt, geen officiële ERK-tekst.</p>
      ${CANDO.map((c, i) => `<label class="task" style="cursor:pointer"><input type="checkbox" data-c="${i}" ${S.cando[i]?.[0] ? 'checked' : ''} style="width:22px;height:22px"><span class="t">${esc(c)}</span></label>`).join('')}</div>
    <div class="card"><h3>Instellingen</h3>
      <label class="small">Startdatum cursus<br><input class="inp" type="date" id="sd" value="${S.start}"></label>
      <p class="small mute">Je zit nu in week ${w}. Verschuif de startdatum als je een pauze hebt gehad.</p>
      <h3 style="margin-top:18px">Opslag</h3><p class="small">${syncState === 'ok' && !IN_CLAUDE ? 'Je voortgang wordt bewaard in je Lale-account (' + esc(who) + '), zodat je op je iPhone en laptop verder kunt. Iedereen heeft een eigen, privé voortgang.' : !IN_CLAUDE ? 'Je voortgang staat nu alleen op dit apparaat. <a href="#account">Log in</a> om te synchroniseren tussen je apparaten.' : syncState === 'ok' ? 'Je voortgang wordt bewaard in je eigen Claude-account, zodat je op je computer en telefoon verder kunt. Iedereen die inlogt heeft een eigen, privé voortgang en startdatum; anderen (ook de eigenaar van de cursus) kunnen die niet zien.' : 'Je voortgang staat nu alleen op dit apparaat. Open de cursus ingelogd in Claude om te synchroniseren tussen apparaten.'}</p>
      <p class="small mute">Back-up: kopieer de code en plak hem op een ander apparaat.</p>
      <div class="row"><button class="btn soft sm" id="cp">Kopieer back-upcode</button></div>
      <textarea class="inp" id="imp" placeholder="Plak hier een back-upcode" aria-label="Back-upcode" style="min-height:80px;margin-top:10px"></textarea>
      <div class="row" style="margin-top:8px"><button class="btn soft sm" id="im">Back-up samenvoegen</button></div></div></div>
  </div></section>`;
  app.querySelectorAll('[data-c]').forEach(b => b.onchange = () => { S.cando[b.dataset.c] = [b.checked ? 1 : 0, Date.now()]; save(); });
  $('#sd').onchange = e => { if (e.target.value) { S.start = e.target.value; S.startT = Date.now(); save(); vProgress(); } };
  $('#cp').onclick = async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify({ ...profileOf(), srs: S.srs })))); try { await navigator.clipboard.writeText(code); toast('Back-upcode gekopieerd.'); } catch (e) { $('#imp').value = code; toast('Kopiëren lukte niet: de code staat in het tekstvak.'); } };
  $('#im').onclick = () => { try { const d = JSON.parse(decodeURIComponent(escape(atob($('#imp').value.trim())))); merge(d, { srs: d.srs }); save('profile'); save('srs'); toast('Back-up samengevoegd.'); vProgress(); } catch (e) { toast('Deze code klopt niet.'); } };
}

// ---------- routering ----------
function route() {
  const h = (location.hash || '#vandaag').slice(1);
  dTarget = null; keyTarget = null; personalize();
  if (dict) dict.stop?.().catch?.(() => {});
  const [v, a, b] = h.split('-');
  document.querySelectorAll('#nav a').forEach(x => x.toggleAttribute('aria-current', x.getAttribute('href') === '#' + (v === 'les' ? 'cursus' : v)));
  if (/access_token|type=recovery/.test(h)) return;
  ({ vandaag: vToday, cursus: vCourse, woorden: vWords, grammatica: vGrammar, cijfers: vNumbers, spreken: vSpeak, gesprek: vChat, voortgang: vProgress, account: () => vAccount(a) }[v] || (v === 'les' ? () => vLesson(+a || 1, b) : vToday))();
  if (!route.first) window.scrollTo({ top: 0 });
  route.first = false;
}
route.first = true;
addEventListener('hashchange', route);
addEventListener('claude:export', e => e.detail.setRows('#app', ALLW.map(w => ({ Turks: w.tr, Nederlands: w.nl, Les: String(w.u), Niveau: String(box(w.tr)) }))));
if (window.speechSynthesis) speechSynthesis.getVoices();
route();
boot();
}

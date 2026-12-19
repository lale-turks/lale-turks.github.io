// tr.js: Turkse klankregels, vervoegingen, naamvallen en getallen.
// Werkt voor regelmatige woorden; uitzonderingen staan als vlag bij het woord.
const TR = (() => {
  const V = 'aeıioöuü', BACK = 'aıou', HARD = 'fstkçşhp';
  const H4 = { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' };
  const lc = s => String(s).toLocaleLowerCase('tr');
  const lastV = (w, ov) => { if (ov) return ov; for (let i = w.length - 1; i >= 0; i--) if (V.includes(w[i])) return w[i]; return 'e'; };
  const h2 = (w, ov) => BACK.includes(lastV(w, ov)) ? 'a' : 'e';
  const h4 = (w, ov) => H4[lastV(w, ov)];
  const endV = w => V.includes(w.at(-1));
  const isHard = w => HARD.includes(w.at(-1));
  const syl = w => [...w].filter(c => V.includes(c)).length;
  const SOFT = { p: 'b', ç: 'c', t: 'd', k: 'ğ' };
  const soften = w => w.endsWith('nk') ? w.slice(0, -1) + 'g' : SOFT[w.at(-1)] ? w.slice(0, -1) + SOFT[w.at(-1)] : w;
  const PRON = ['ben', 'sen', 'o', 'biz', 'siz', 'onlar'];
  const PRON_NL = ['ik', 'jij', 'hij/zij', 'wij', 'jullie/u', 'zij (mv.)'];

  // ---------- zelfstandige naamwoorden ----------
  // n = {w, soft?: bool, v?: klinker voor harmonie (bv. saat → 'e'), prop?: eigennaam, irr?: {vorm: tekst}}
  function noun(n) {
    const w = n.w, ov = n.v, ap = n.prop ? "'" : '';
    const sf = n.soft ?? (!n.prop && syl(w) > 1 && /[pçtk]$/.test(w));
    const sw = sf ? soften(w) : w;
    const vs = suf => n.prop ? w + "'" + suf : sw + suf;   // klinker-achtervoegsel
    const cs = suf => w + ap + suf;                         // medeklinker-achtervoegsel
    const a = h2(w, ov), i = h4(w, ov), ev = endV(w), hd = isHard(w);
    const f = {
      pl: w + 'l' + a + 'r',
      loc: cs((hd ? 't' : 'd') + a),
      abl: cs((hd ? 't' : 'd') + a + 'n'),
      dat: ev ? cs('y' + a) : vs(a),
      acc: ev ? cs('y' + i) : vs(i),
      gen: ev ? cs('n' + i + 'n') : vs(i + 'n'),
      p1s: ev ? cs('m') : vs(i + 'm'),
      p2s: ev ? cs('n') : vs(i + 'n'),
      p3s: ev ? cs('s' + i) : vs(i),
      p1p: ev ? cs('m' + i + 'z') : vs(i + 'm' + i + 'z'),
      p2p: ev ? cs('n' + i + 'z') : vs(i + 'n' + i + 'z'),
      p3p: w + 'l' + a + 'r' + (a === 'a' ? 'ı' : 'i'),
      ile: ev ? cs('yl' + a) : cs('l' + a),
      li: w + 'l' + i,
      siz: w + 's' + i + 'z',
      mi: w + ' m' + i
    };
    return Object.assign(f, n.irr || {});
  }

  // ---------- koppelwerkwoord 'zijn' ----------
  function cop(w, p, neg) {
    if (neg) return w + ' değil' + ['im', 'sin', '', 'iz', 'siniz', 'ler'][p];
    const i = h4(w), a = h2(w), y = endV(w) ? 'y' : '';
    return w + [y + i + 'm', 's' + i + 'n', '', y + i + 'z', 's' + i + 'n' + i + 'z', 'l' + a + 'r'][p];
  }

  // ---------- werkwoorden ----------
  // v = {i: 'gelmek', ir?: aorist op -ir (13 eenlettergrepige), dt?: t→d (gitmek, etmek)}
  const qParts = i => ['m' + i + 'y' + i + 'm', 'm' + i + 's' + i + 'n', 'm' + i, 'm' + i + 'y' + i + 'z', 'm' + i + 's' + i + 'n' + i + 'z'];
  function persR(b, p, q) { // aorist-achtige uitgangen (na -r, -bilir)
    const i = h4(b), a = h2(b);
    const f = [b + i + 'm', b + 's' + i + 'n', b, b + i + 'z', b + 's' + i + 'n' + i + 'z', b + 'l' + a + 'r'];
    if (!q) return f[p];
    return p === 5 ? f[5] + ' m' + h4(f[5]) : b + ' ' + qParts(i)[p];
  }
  function negAor(m, p, q) { // m = 'gelme', 'yapma', 'geleme'
    const a = h2(m), i = a === 'a' ? 'ı' : 'i';
    const f = [m + 'm', m + 'zs' + i + 'n', m + 'z', m + 'y' + i + 'z', m + 'zs' + i + 'n' + i + 'z', m + 'zl' + a + 'r'];
    if (!q) return f[p];
    return p === 5 ? f[5] + ' m' + i : m + 'z ' + qParts(i)[p];
  }
  function conj(v, t, p, neg = false, q = false) {
    const parts = v.i.split(' ');
    const pre = parts.length > 1 ? parts.slice(0, -1).join(' ') + ' ' : '';
    const inf = parts.at(-1);
    const s = inf.replace(/m[ae]k$/, '');
    const S = v.dt ? s.slice(0, -1) + 'd' : s;
    const yd = s === 'ye' || s === 'de';
    let r;
    switch (t) {
      case 'prog': {
        let b;
        if (neg) b = s + 'm' + h4(s) + 'yor';
        else if (yd) b = s[0] + 'iyor';
        else { let st = S; if (endV(st)) st = st.slice(0, -1); b = st + h4(st) + 'yor'; }
        const E = ['um', 'sun', '', 'uz', 'sunuz', 'lar'];
        r = !q ? b + E[p] : p === 5 ? b + 'lar mı' : b + ' ' + ['muyum', 'musun', 'mu', 'muyuz', 'musunuz'][p];
        break;
      }
      case 'past': {
        const b0 = neg ? s + 'm' + h2(s) : s;
        const b = b0 + ((!neg && isHard(s)) ? 't' : 'd') + h4(b0);
        const i = h4(b);
        const f = b + ['m', 'n', '', 'k', 'n' + i + 'z', 'l' + h2(b) + 'r'][p];
        r = q ? f + ' m' + h4(f) : f;
        break;
      }
      case 'fut': {
        let st = neg ? s + 'm' + h2(s) : yd ? s[0] + 'iy' : S;
        const a = h2(st), y = endV(st) ? 'y' : '', i = a === 'a' ? 'ı' : 'i';
        const base = st + y + a + 'c' + a + 'k', sb = st + y + a + 'c' + a + 'ğ';
        const f = [sb + i + 'm', base + 's' + i + 'n', base, sb + i + 'z', base + 's' + i + 'n' + i + 'z', base + 'l' + a + 'r'];
        r = !q ? f[p] : p === 5 ? f[5] + ' m' + i : base + ' ' + qParts(i)[p];
        break;
      }
      case 'aor': {
        if (neg) { r = negAor(s + 'm' + h2(s), p, q); break; }
        let b;
        if (v.aor) b = v.aor;
        else if (endV(s)) b = s + 'r';
        else b = S + ((syl(s) === 1 && !v.ir) ? h2(s) : h4(s)) + 'r';
        r = persR(b, p, q);
        break;
      }
      case 'abil': {
        const st = yd ? s[0] + 'iy' : S, a = h2(st), y = endV(st) ? 'y' : '';
        r = neg ? negAor(st + y + a + 'm' + a, p, q) : persR(st + y + a + 'bilir', p, q);
        break;
      }
      case 'meli': {
        const a = h2(s), i = a === 'a' ? 'ı' : 'i';
        const b = s + 'm' + a + (neg ? 'm' + a : '') + 'l' + i;
        const f = [b + 'y' + i + 'm', b + 's' + i + 'n', b, b + 'y' + i + 'z', b + 's' + i + 'n' + i + 'z', b + 'l' + a + 'r'];
        r = !q ? f[p] : p === 5 ? f[5] + ' m' + i : b + ' ' + qParts(i)[p];
        break;
      }
      case 'imp': { // p: 1 = jij, 4 = u/jullie
        if (neg) { const m = s + 'm' + h2(s); r = p === 1 ? m : m + 'y' + h4(m) + 'n'; break; }
        if (p === 1) { r = s; break; }
        if (s === 'ye') { r = 'yiyin'; break; }
        if (s === 'de') { r = 'deyin'; break; }
        r = S + (endV(S) ? 'y' : '') + h4(S) + 'n';
        break;
      }
      case 'inf_acc': { const a = h2(s); r = s + 'm' + a + 'y' + (a === 'a' ? 'ı' : 'i'); break; }
    }
    return pre + r;
  }

  // ---------- getallen ----------
  const ONES = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const TENS = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
  function n999(n) {
    const h = Math.floor(n / 100), t = Math.floor(n % 100 / 10), o = n % 10, r = [];
    if (h) r.push(h > 1 ? ONES[h] + ' yüz' : 'yüz');
    if (t) r.push(TENS[t]);
    if (o) r.push(ONES[o]);
    return r.join(' ');
  }
  function num(n) {
    if (n === 0) return 'sıfır';
    const r = [], b = Math.floor(n / 1e9), m = Math.floor(n % 1e9 / 1e6), th = Math.floor(n % 1e6 / 1000), rest = n % 1000;
    if (b) r.push(n999(b) + ' milyar');
    if (m) r.push(n999(m) + ' milyon');
    if (th) r.push(th === 1 ? 'bin' : n999(th) + ' bin');
    if (rest) r.push(n999(rest));
    return r.join(' ');
  }
  const numNoun = w => { const last = w.split(' ').at(-1); return { w: last, soft: last === 'dört' }; };
  const withLast = (w, f) => { const p = w.split(' '); p[p.length - 1] = f; return p.join(' '); };
  function ord(n) {
    const w = num(n), last = w.split(' ').at(-1);
    const st = last === 'dört' ? 'dörd' : last;
    const i = h4(st);
    return withLast(w, st + (endV(st) ? '' : i) + 'nc' + i);
  }
  const numCase = (n, c) => { const w = num(n); return withLast(w, noun(numNoun(w))[c]); };

  // klok: Saat kaç? (het is ...) en Saat kaçta? (om ... uur)
  function clock(h, m, at = false) {
    const h12 = h % 12 || 12, nx = h12 % 12 + 1;
    if (m === 0) return at ? 'saat ' + numCase(h12, 'loc') : 'saat ' + num(h12);
    if (m === 30) return at ? 'saat ' + num(h12) + ' buçukta' : 'saat ' + num(h12) + ' buçuk';
    if (m < 30) return 'saat ' + numCase(h12, 'acc') + ' ' + (m === 15 ? 'çeyrek' : num(m)) + (at ? ' geçe' : ' geçiyor');
    return 'saat ' + numCase(nx, 'dat') + ' ' + (m === 45 ? 'çeyrek' : num(60 - m)) + (at ? ' kala' : ' var');
  }
  const clockOfficial = (h, m) => 'saat ' + (h === 0 ? 'sıfır' : num(h)) + (m ? ' ' + num(m) : '');
  const price = (l, k) => num(l) + ' lira' + (k ? ' ' + num(k) + ' kuruş' : '');
  const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const DAYS = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const date = (d, m, y) => num(d) + ' ' + MONTHS[m] + (y ? ' ' + num(y) : '');

  return { lc, h2, h4, endV, soften, noun, cop, conj, num, ord, numCase, clock, clockOfficial, price, date, MONTHS, DAYS, PRON, PRON_NL };
})();
if (typeof module !== 'undefined') module.exports = TR;

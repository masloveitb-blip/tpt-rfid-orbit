/* Flipbook Panduan Orbit: rak buku + pembaca bergaya FlipHTML5.
 * Data halaman dari data.js (window.ORBIT_BOOKS), dibuat oleh buat_flipbook.py.
 * Efek balik halaman: StPageFlip (lib/page-flip.browser.js, MIT). QR: qrcode-generator (MIT).
 * Alamat: #<id-buku> atau #<id-buku>-<halaman>, mis. #user-guide-pc-7. */
{
  const BOOKS = window.ORBIT_BOOKS || [];
  const CFG = Object.assign({ pdf: true, shareBase: '', hanyaBaca: false }, window.ORBIT_CONFIG || {});
  const $ = (id) => document.getElementById(id);
  const RATIO = 1300 / 1839; // lebar / tinggi gambar halaman (A4)
  const SIMPAN = 'orbit-flipbook-halaman';
  const GRUP = [
    ['Peminjam', 'Untuk peminjam', 'Mahasiswa, dosen, dan tendik: cara meminjam dan mengembalikan alat.'],
    ['Admin', 'Untuk admin', 'Admin lab: mengelola alat, peminjam, dan keamanan Orbit.'],
    ['Teknisi', 'Untuk teknisi', 'Spesifikasi perangkat, pemasangan kabel Jetson Nano, dan perakitan rak.'],
  ];

  // ---------- penyimpanan kecil (boleh gagal) ----------
  const baca = () => { try { return JSON.parse(localStorage.getItem(SIMPAN)) || {}; } catch (e) { return {}; } };
  const tulis = (id, p) => { try { const d = baca(); d[id] = p; localStorage.setItem(SIMPAN, JSON.stringify(d)); } catch (e) { /* tanpa penyimpanan */ } };

  const el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === 'text') e.textContent = v;
      else if (k === 'on') Object.entries(v).forEach(([ev, fn]) => e.addEventListener(ev, fn));
      else if (v !== null && v !== undefined && v !== false) e.setAttribute(k, v);
    });
    kids.flat().forEach((c) => c != null && e.append(c));
    return e;
  };
  const ICON = {
    toc: 'M4 6h16M4 12h10M4 18h13', thumbs: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    cari: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.6-4.6',
    awal: 'M6 5v14M18 5l-8 7 8 7', akhir: 'M18 5v14M6 5l8 7-8 7', prev: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7',
    zin: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.6-4.6M10.5 7.5v6M7.5 10.5h6',
    zout: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.6-4.6M7.5 10.5h6',
    auto: 'M8 5l11 7-11 7z', jeda: 'M8 5v14M16 5v14',
    suara: 'M4 10v4h4l5 4V6L8 10zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
    bisu: 'M4 10v4h4l5 4V6L8 10zM17 9l5 6M22 9l-5 6',
    dua: 'M3 5h8v14H3zM13 5h8v14h-8z', satu: 'M7 4h10v16H7z',
    bagi: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
    unduh: 'M12 4v11M7 10l5 5 5-5M5 20h14', lain: 'M5 12h.01M12 12h.01M19 12h.01', penuh: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  };
  const ikon = (name) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', ICON[name]); s.append(p); return s; };

  // ---------- Rak buku ----------
  function gambarRak() {
    const simpan = baca();
    const lemari = $('rak-grup');
    lemari.textContent = '';
    GRUP.forEach(([who, judul, ket]) => {
      const papan = el('div', { class: 'papan' });
      BOOKS.filter((b) => b.who === who).forEach((b) => {
        const lanjut = simpan[b.id] > 1 ? el('span', { class: 'buku__lanjut', text: 'Lanjut dari halaman ' + simpan[b.id] }) : null;
        papan.append(el('a', { class: 'buku', href: '#' + b.id + (simpan[b.id] > 1 ? '-' + simpan[b.id] : ''), 'aria-label': b.title + ' ' + b.sub },
          el('span', { class: 'buku__sampul' }, el('img', { src: 'halaman/' + b.id + '/sampul.webp', alt: '', loading: 'lazy', width: 520, height: 736 })),
          el('span', { class: 'buku__teks' },
            el('span', { class: 'buku__judul', text: b.title }),
            el('span', { class: 'buku__sub', text: b.sub + ' · ' + b.pages + ' halaman' }),
            lanjut,
            el('span', { class: 'buku__blurb', text: b.blurb }))));
      });
      lemari.append(el('section', { class: 'rakrow' }, el('h2', { text: judul }), el('p', { text: ket }), papan));
    });
  }

  // ---------- Pembaca ----------
  let book = null, pf = null, pages = [], spreadMode = 'auto', spread = false, cur = 0;
  let autoTimer = null, sound = true, laciMode = null;
  const SENTUH = window.matchMedia && matchMedia('(pointer: coarse)').matches;

  function bacaHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return null;
    const b = BOOKS.find((x) => h === x.id || h.startsWith(x.id + '-'));
    if (!b) return null;
    const p = parseInt(h.slice(b.id.length + 1), 10);
    return { b, p: p >= 1 && p <= b.pages ? p : 1 };
  }
  function setHash(h) {
    if (location.hash.slice(1) === h) return;
    try { history.replaceState(null, '', h ? '#' + h : location.pathname + location.search); } catch (e) { location.hash = h; }
  }

  function route() {
    const r = bacaHash();
    if (!r) { tutupBuku(); return; }
    if (book && book.id === r.b.id) { if (r.p - 1 !== cur) ke(r.p); return; }
    bukaBuku(r.b, r.p);
  }

  function tutupBuku() {
    stopAuto(); tutupZoom(); tutupLaci();
    if (pf) { try { pf.destroy(); } catch (e) { /* sudah dihapus */ } pf = null; }
    book = null;
    $('baca').hidden = true; $('rak').hidden = false;
    document.title = 'Panduan Orbit';
    gambarRak();
  }

  function bukaBuku(b, p) {
    book = b; cur = p - 1;
    $('rak').hidden = true; $('baca').hidden = false;
    $('j-judul').textContent = b.title; $('j-sub').textContent = b.sub + ' · Orbit';
    document.title = b.title + ' ' + b.sub + ' · Panduan Orbit';
    gambarAlat();
    bangun();
  }

  // Ruang buku di panggung (tanpa panah di layar lebar).
  function ruang() {
    const g = $('panggung'), lebar = g.clientWidth > 820;
    const padX = lebar ? 64 : 8, padY = lebar ? 16 : 10;
    return { W: g.clientWidth, H: g.clientHeight, w: Math.max(120, g.clientWidth - 2 * padX), h: Math.max(160, g.clientHeight - 2 * padY) };
  }
  function hitungSpread() {
    if (spreadMode === 'satu') return false;
    const r = ruang();
    return r.w >= 640 && r.w / r.h > 1.05;
  }
  // Ukur bungkus buku pas seukuran halaman agar buku berada di tengah panggung.
  function aturWrap() {
    const r = ruang(), n = spread ? 2 : 1;
    const pw = Math.floor(Math.min(r.w / n, r.h * RATIO));
    const ph = Math.floor(pw / RATIO), bw = pw * n;
    Object.assign($('buku-wrap').style, { width: bw + 'px', height: ph + 'px', left: Math.round((r.W - bw) / 2) + 'px', top: Math.round((r.H - ph) / 2) + 'px' });
    return bw;
  }

  function bangun() {
    if (pf) { try { pf.destroy(); } catch (e) { /* abaikan */ } pf = null; }
    const wrap = $('buku-wrap');
    wrap.textContent = '';
    spread = hitungSpread();
    const W = aturWrap();
    const host = el('div', { class: 'kitab' });
    wrap.append(host);
    pages = [];
    for (let i = 0; i < book.pages; i++) {
      const img = el('img', { alt: 'Halaman ' + (i + 1), draggable: 'false' });
      const hal = el('div', { class: 'hal kosong', 'data-density': i === 0 || i === book.pages - 1 ? 'hard' : 'soft' }, img);
      img.addEventListener('load', () => hal.classList.remove('kosong'));
      (book.links[i] || []).forEach(([box, to]) => {
        const a = el('a', { class: 'hot', href: typeof to === 'number' ? '#' + book.id + '-' + to : to,
          style: `left:${box[0] * 100}%;top:${box[1] * 100}%;width:${box[2] * 100}%;height:${box[3] * 100}%`,
          title: typeof to === 'number' ? 'Ke halaman ' + to : to });
        if (typeof to === 'number') a.addEventListener('click', (e) => { e.preventDefault(); ke(to); });
        else { a.target = '_blank'; a.rel = 'noopener'; }
        hal.append(a);
      });
      pages.push(hal); host.append(hal);
    }
    const minW = spread ? 100 : Math.ceil(W / 2) + 1;
    $('muat').hidden = false;
    pf = new St.PageFlip(host, {
      width: 650, height: Math.round(650 / RATIO), size: 'stretch', minWidth: Math.min(minW, W), maxWidth: 2000,
      minHeight: 200, maxHeight: 2800, showCover: true, usePortrait: true, autoSize: true,
      mobileScrollSupport: false, maxShadowOpacity: 0.5, flippingTime: 750, drawShadow: true,
      showPageCorners: !SENTUH, startPage: cur, clickEventForward: true, swipeDistance: 30,
      disableFlipByClick: SENTUH,
    });
    pf.loadFromHTML(pages);
    pf.on('flip', (e) => { cur = e.data; segarkan(); });
    pf.on('changeState', (e) => { if (e.data === 'flipping') bunyi(); });
    pf.on('changeOrientation', segarkan);
    cur = pf.getCurrentPageIndex();
    segarkan();
    petunjuk();
    const first = pages[cur] && pages[cur].querySelector('img');
    const done = () => { $('muat').hidden = true; };
    if (first) { first.addEventListener('load', done, { once: true }); first.addEventListener('error', done, { once: true }); setTimeout(done, 4000); } else done();
  }

  function terlihat() {
    if (!pf) return [cur];
    const land = pf.getOrientation && pf.getOrientation() === 'landscape';
    if (!land || cur === 0) return [cur];
    const left = cur % 2 === 1 ? cur : cur - 1;
    return [left, left + 1].filter((i) => i < book.pages);
  }

  function muatGambar() {
    const vis = terlihat();
    const lo = Math.min(...vis) - 3, hi = Math.max(...vis) + 4;
    pages.forEach((hal, i) => {
      const img = hal.firstChild;
      if (i >= lo && i <= hi && !img.getAttribute('src')) img.src = urlHal(i);
    });
  }

  function segarkan() {
    if (!book) return;
    muatGambar();
    const vis = terlihat().map((i) => i + 1);
    const teks = vis.join('–');
    $('j-hal').textContent = 'Halaman ' + teks + ' dari ' + book.pages;
    const inp = $('in-hal'); if (inp && document.activeElement !== inp) inp.value = vis[0];
    const sl = $('sl-hal'); if (sl) sl.value = vis[0];
    $('b-prev').disabled = cur <= 0;
    $('b-next').disabled = Math.max(...vis) >= book.pages;
    setHash(book.id + '-' + vis[0]);
    tulis(book.id, vis[0]);
    if (laciMode === 'toc' || laciMode === 'thumbs') tandaiLaci();
    if (Z.buka) bukaZoom(1);
    if (autoTimer && Math.max(...vis) >= book.pages) stopAuto();
  }

  function ke(p) {
    if (!pf) return;
    p = Math.max(1, Math.min(book.pages, p | 0));
    const vis = terlihat().map((i) => i + 1);
    if (vis.includes(p)) return;
    if (Math.abs(p - 1 - cur) <= 2) pf.flip(p - 1); else pf.turnToPage(p - 1);
    cur = p - 1;
    segarkan();
  }

  // ---------- Bunyi balik halaman (WebAudio, tanpa berkas) ----------
  let actx = null;
  function bunyi() {
    if (!sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const dur = 0.32, n = Math.floor(actx.sampleRate * dur);
      const buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) { const t = i / n; d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) * (1 - t * 0.6); }
      const src = actx.createBufferSource(); src.buffer = buf;
      const f = actx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8;
      f.frequency.setValueAtTime(900, actx.currentTime); f.frequency.linearRampToValueAtTime(3200, actx.currentTime + dur);
      const g = actx.createGain(); g.gain.value = 0.16;
      src.connect(f).connect(g).connect(actx.destination); src.start();
    } catch (e) { /* audio tidak tersedia */ }
  }

  // ---------- Bilah alat ----------
  function tombol(id, icon, label, fn, extra) {
    const b = el('button', Object.assign({ type: 'button', class: 'tb', id, title: label, 'aria-label': label, on: { click: fn } }, extra || {}),
      ikon(icon), el('span', { class: 'tb__label', text: label }));
    return b;
  }
  // Tombol utama selalu tampil; tombol tambahan masuk menu "Lainnya" di layar sempit (HP).
  function gambarAlat() {
    const a = $('alat');
    a.textContent = '';
    const ekstra = el('div', { class: 'alat__ekstra', id: 'alat-ekstra' },
      tombol('t-thumbs', 'thumbs', 'Thumbnail', () => { tutupLain(); bukaLaci('thumbs'); }, { 'aria-pressed': 'false' }),
      tombol('t-auto', 'auto', 'Putar otomatis', () => { tutupLain(); togAuto(); }, { 'aria-pressed': 'false' }),
      tombol('t-suara', sound ? 'suara' : 'bisu', 'Suara balik halaman', togSuara, { 'aria-pressed': String(sound) }),
      tombol('t-mode', spreadMode === 'satu' ? 'dua' : 'satu', spreadMode === 'satu' ? 'Tampilan dua halaman' : 'Tampilan satu halaman', togMode),
      tombol('t-bagi', 'bagi', 'Bagikan', () => { tutupLain(); bagikan(); }),
      CFG.pdf ? el('a', { class: 'tb', href: 'pdf/' + encodeURIComponent(book.pdf), download: book.pdf, title: 'Unduh PDF', 'aria-label': 'Unduh PDF' },
        ikon('unduh'), el('span', { class: 'tb__label', text: 'Unduh PDF' })) : null,
      tombol('t-penuh', 'penuh', 'Layar penuh', () => { tutupLain(); layarPenuh(); }));
    const isi = [
      tombol('t-toc', 'toc', 'Daftar isi', () => bukaLaci('toc'), { 'aria-pressed': 'false' }),
      tombol('t-cari', 'cari', 'Cari', () => bukaLaci('cari'), { 'aria-pressed': 'false' }),
      el('span', { class: 'sep' }),
      tombol('t-awal', 'awal', 'Halaman pertama', () => ke(1)),
      tombol('t-prev', 'prev', 'Sebelumnya', () => pf && pf.flipPrev()),
      el('label', { class: 'halbox' },
        el('span', { class: 'visually-hidden', text: 'Halaman' }),
        el('input', { id: 'in-hal', type: 'number', min: 1, max: book.pages, inputmode: 'numeric', 'aria-label': 'Nomor halaman',
          on: { change: (e) => ke(+e.target.value), keydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); ke(+e.target.value); e.target.blur(); } } } }),
        el('span', { class: 'num', text: '/ ' + book.pages })),
      tombol('t-next', 'next', 'Berikutnya', () => pf && pf.flipNext()),
      tombol('t-akhir', 'akhir', 'Halaman terakhir', () => ke(book.pages)),
      el('input', { id: 'sl-hal', class: 'geser-hal', type: 'range', min: 1, max: book.pages, value: 1, 'aria-label': 'Geser ke halaman',
        on: { change: (e) => ke(+e.target.value) } }),
      el('span', { class: 'sep' }),
      tombol('t-zout', 'zout', 'Perkecil', () => setZoom(-0.5)),
      tombol('t-zin', 'zin', 'Perbesar', () => setZoom(0.5)),
      el('span', { class: 'sep' }),
      ekstra,
      tombol('t-lain', 'lain', 'Lainnya', togLain, { 'aria-expanded': 'false', 'aria-controls': 'alat-ekstra' }),
    ];
    a.append(...isi.filter(Boolean));
  }
  function togLain() {
    const x = $('alat-ekstra'), buka = !x.classList.contains('buka');
    x.classList.toggle('buka', buka); $('t-lain').setAttribute('aria-expanded', String(buka));
  }
  function tutupLain() {
    const x = $('alat-ekstra'); if (x) x.classList.remove('buka');
    const b = $('t-lain'); if (b) b.setAttribute('aria-expanded', 'false');
  }
  function ganti(id, icon) { const b = $(id); if (b) b.replaceChild(ikon(icon), b.firstChild); }

  function togAuto() {
    if (autoTimer) { stopAuto(); return; }
    if (Math.max(...terlihat()) + 1 >= book.pages) ke(1);
    autoTimer = setInterval(() => { if (pf) pf.flipNext(); }, 4200);
    $('t-auto').setAttribute('aria-pressed', 'true'); ganti('t-auto', 'jeda'); $('t-auto').title = 'Hentikan putar otomatis';
  }
  function stopAuto() {
    clearInterval(autoTimer); autoTimer = null;
    const b = $('t-auto'); if (b) { b.setAttribute('aria-pressed', 'false'); ganti('t-auto', 'auto'); b.title = 'Putar otomatis'; }
  }
  function togSuara() {
    sound = !sound;
    $('t-suara').setAttribute('aria-pressed', String(sound)); ganti('t-suara', sound ? 'suara' : 'bisu');
    if (sound) bunyi();
  }
  function togMode() {
    spreadMode = spreadMode === 'satu' ? 'auto' : 'satu';
    const p = cur + 1; gambarAlat(); cur = p - 1; bangun();
  }
  async function layarPenuh() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (e) { /* layar penuh ditolak */ }
  }

  // ---------- Zoom: geser, cubit (dua jari), roda tetikus, ketuk dua kali ----------
  const Z = { s: 1, tx: 0, ty: 0, w0: 0, h0: 0, buka: false };
  const urlHal = (i) => 'halaman/' + book.id + '/p' + String(i + 1).padStart(3, '0') + '.webp';
  function zTerap() { $('zoom-isi').style.transform = `translate(${Z.tx}px,${Z.ty}px) scale(${Z.s})`; }
  function zBatas() {
    const z = $('zoom'), cw = z.clientWidth, ch = z.clientHeight, w = Z.w0 * Z.s, h = Z.h0 * Z.s;
    Z.tx = w <= cw ? (cw - w) / 2 : Math.min(0, Math.max(cw - w, Z.tx));
    Z.ty = h <= ch ? (ch - h) / 2 : Math.min(0, Math.max(ch - h, Z.ty));
  }
  function zSkala(ns, px, py) {
    ns = Math.max(1, Math.min(4, ns));
    Z.tx = px - (px - Z.tx) * ns / Z.s; Z.ty = py - (py - Z.ty) * ns / Z.s; Z.s = ns;
    zBatas(); zTerap();
  }
  // s: skala awal; fx, fy: titik fokus (0..1) pada halaman yang sedang terlihat
  function bukaZoom(s, fx, fy) {
    if (!book) return;
    stopAuto(); tutupLain();
    const z = $('zoom'); z.hidden = false; Z.buka = true;
    const vis = terlihat(), cw = z.clientWidth, ch = z.clientHeight, pad = 12;
    Z.h0 = Math.min(ch - 2 * pad, (cw - 2 * pad) / (vis.length * RATIO));
    Z.w0 = Z.h0 * RATIO * vis.length;
    const isi = $('zoom-isi'); isi.textContent = '';
    Object.assign(isi.style, { width: Z.w0 + 'px', height: Z.h0 + 'px' });
    vis.forEach((i) => isi.append(el('img', { src: urlHal(i), alt: 'Halaman ' + (i + 1), draggable: 'false',
      style: `width:${Z.h0 * RATIO}px;height:${Z.h0}px` })));
    Z.s = 1; Z.tx = (cw - Z.w0) / 2; Z.ty = (ch - Z.h0) / 2; zTerap();
    if (s > 1) zSkala(s, Z.tx + (fx == null ? 0.5 : fx) * Z.w0, Z.ty + (fy == null ? 0.5 : fy) * Z.h0);
  }
  function setZoom(d) {
    if (!Z.buka) { if (d > 0) bukaZoom(2); return; }
    if (d < 0 && Z.s <= 1.01) { tutupZoom(); return; }
    const z = $('zoom'); zSkala(Z.s + d, z.clientWidth / 2, z.clientHeight / 2);
  }
  function tutupZoom() { Z.buka = false; const z = $('zoom'); if (z) { z.hidden = true; $('zoom-isi').textContent = ''; } }
  {
    const z = $('zoom'), pts = new Map();
    let pinch = null, gerak = 0, tap = { t: 0, x: 0, y: 0 };
    const pos = (e) => { const r = z.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const dua = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]), m: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] }; };
    z.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      try { z.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ }
      pts.set(e.pointerId, pos(e)); gerak = 0;
      if (pts.size === 2) { const g = dua(); pinch = { d: g.d || 1, s: Z.s, m: g.m }; }
      z.classList.add('geser');
    });
    z.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId)) return;
      const lama = pts.get(e.pointerId), p = pos(e); pts.set(e.pointerId, p);
      if (pts.size >= 2 && pinch) {
        const g = dua();
        Z.tx += g.m[0] - pinch.m[0]; Z.ty += g.m[1] - pinch.m[1]; pinch.m = g.m;
        zSkala(pinch.s * g.d / pinch.d, g.m[0], g.m[1]); gerak += 10;
      } else if (pts.size === 1) {
        Z.tx += p[0] - lama[0]; Z.ty += p[1] - lama[1];
        gerak += Math.abs(p[0] - lama[0]) + Math.abs(p[1] - lama[1]);
        zBatas(); zTerap();
      }
    });
    const lepas = (e) => {
      if (!pts.has(e.pointerId)) return;
      const p = pts.get(e.pointerId); pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size) return;
      z.classList.remove('geser');
      if (e.type !== 'pointerup' || gerak > 8) return;
      const now = Date.now();
      if (now - tap.t < 320 && Math.hypot(p[0] - tap.x, p[1] - tap.y) < 30) { zSkala(Z.s > 1.3 ? 1 : 2.5, p[0], p[1]); tap.t = 0; }
      else tap = { t: now, x: p[0], y: p[1] };
    };
    z.addEventListener('pointerup', lepas); z.addEventListener('pointercancel', lepas);
    z.addEventListener('wheel', (e) => { e.preventDefault(); const p = pos(e); zSkala(Z.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), p[0], p[1]); }, { passive: false });
  }
  // Ketuk dua kali pada halaman (layar sentuh) membuka zoom di titik itu.
  {
    const w = $('buku-wrap');
    let t0 = 0, x0 = 0, y0 = 0, dx = 0, dy = 0;
    w.addEventListener('pointerdown', (e) => { dx = e.clientX; dy = e.clientY; });
    w.addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'touch' || !book || Math.hypot(e.clientX - dx, e.clientY - dy) > 12) return;
      const now = Date.now();
      if (now - t0 < 320 && Math.hypot(e.clientX - x0, e.clientY - y0) < 30) {
        t0 = 0;
        const r = w.getBoundingClientRect();
        bukaZoom(2.5, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      } else { t0 = now; x0 = e.clientX; y0 = e.clientY; }
    });
  }

  // ---------- Petunjuk singkat saat buku pertama dibuka ----------
  let petunjukSudah = false;
  function petunjuk() {
    if (petunjukSudah) return;
    petunjukSudah = true;
    const p = $('petunjuk');
    p.textContent = SENTUH ? 'Geser untuk membalik · Ketuk dua kali untuk zoom'
      : 'Klik atau seret sudut halaman untuk membalik · Tombol kaca pembesar untuk zoom';
    p.hidden = false;
    setTimeout(() => { p.hidden = true; }, 4200);
  }

  // ---------- Laci: daftar isi, thumbnail, cari ----------
  function bukaLaci(mode) {
    if (laciMode === mode) { tutupLaci(); return; }
    laciMode = mode;
    ['toc', 'thumbs', 'cari'].forEach((m) => { const b = $('t-' + m); if (b) b.setAttribute('aria-pressed', String(m === mode)); });
    $('laci').hidden = false;
    const isi = $('laci-isi'); isi.textContent = '';
    if (mode === 'toc') {
      $('laci-judul').textContent = 'Daftar isi';
      const ul = el('ul', { class: 'toc' });
      ul.append(el('li', { class: 'lv1', 'data-p': 1 }, el('button', { type: 'button', on: { click: () => ke(1) } }, el('span', { text: 'Sampul' }), el('span', { class: 'p num', text: '1' }))));
      book.toc.forEach(([lv, t, p]) => ul.append(el('li', { class: 'lv' + lv, 'data-p': p },
        el('button', { type: 'button', on: { click: () => { ke(p); if (innerWidth < 820) tutupLaci(); } } }, el('span', { text: t }), el('span', { class: 'p num', text: String(p) })))));
      isi.append(ul);
    } else if (mode === 'thumbs') {
      $('laci-judul').textContent = 'Thumbnail';
      const [tw, th, cols] = book.thumb;
      const grid = el('div', { class: 'thumbs' });
      const rows = Math.ceil(book.pages / cols);
      for (let i = 0; i < book.pages; i++) {
        const x = (i % cols), y = Math.floor(i / cols);
        const s = `background-image:url(halaman/${book.id}/thumbs.webp);background-size:${cols * 100}% ${rows * 100}%;background-position:${cols > 1 ? (x / (cols - 1)) * 100 : 0}% ${rows > 1 ? (y / (rows - 1)) * 100 : 0}%`;
        grid.append(el('button', { type: 'button', 'data-p': i + 1, 'aria-label': 'Halaman ' + (i + 1), on: { click: () => { ke(i + 1); if (innerWidth < 820) tutupLaci(); } } },
          el('span', { class: 'th', style: s }), el('span', { class: 'num', text: String(i + 1) })));
      }
      isi.append(grid);
    } else {
      $('laci-judul').textContent = 'Cari di buku ini';
      const inp = el('input', { type: 'search', placeholder: 'Ketik kata, mis. passkey', 'aria-label': 'Kata yang dicari', id: 'in-cari' });
      const info = el('p', { role: 'status' });
      const list = el('ul', { class: 'hasil' });
      let t = null;
      inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => cari(inp.value, info, list), 180); });
      isi.append(el('div', { class: 'cari' }, inp, info, list));
      setTimeout(() => inp.focus(), 50);
    }
    tandaiLaci();
  }
  function tandaiLaci() {
    const vis = terlihat().map((i) => i + 1);
    if (laciMode === 'thumbs') {
      document.querySelectorAll('.thumbs button').forEach((b) => b.classList.toggle('ini', vis.includes(+b.dataset.p)));
      const a = document.querySelector('.thumbs .ini'); if (a) a.scrollIntoView({ block: 'nearest' });
    } else if (laciMode === 'toc') {
      let last = null;
      document.querySelectorAll('.toc li').forEach((li) => { li.classList.remove('ini'); if (+li.dataset.p <= Math.max(...vis)) last = li; });
      if (last) last.classList.add('ini');
    }
  }
  function tutupLaci() {
    laciMode = null; const l = $('laci'); if (l) l.hidden = true;
    ['toc', 'thumbs', 'cari'].forEach((m) => { const b = $('t-' + m); if (b) b.setAttribute('aria-pressed', 'false'); });
  }
  function cari(q, info, list) {
    list.textContent = '';
    q = q.trim();
    if (q.length < 2) { info.textContent = 'Ketik minimal 2 huruf.'; return; }
    const ql = q.toLowerCase();
    let n = 0;
    book.text.forEach((t, i) => {
      const tl = t.toLowerCase();
      let at = tl.indexOf(ql), k = 0;
      while (at >= 0 && k < 3 && n < 80) {
        const a = Math.max(0, at - 50), b = Math.min(t.length, at + ql.length + 70);
        const p = i + 1;
        list.append(el('li', null, el('button', { type: 'button', on: { click: () => { ke(p); if (innerWidth < 820) tutupLaci(); } } },
          el('b', { text: 'Halaman ' + p }),
          el('span', null, (a > 0 ? '…' : '') + t.slice(a, at), el('mark', { text: t.slice(at, at + ql.length) }), t.slice(at + ql.length, b) + (b < t.length ? '…' : '')))));
        n++; k++;
        at = tl.indexOf(ql, at + ql.length);
      }
    });
    info.textContent = n ? n + (n >= 80 ? '+' : '') + ' hasil untuk “' + q + '”' : 'Tidak ada hasil untuk “' + q + '”.';
  }

  // ---------- Bagikan ----------
  function tautan() {
    const base = CFG.shareBase || location.href.split('#')[0];
    const vis = terlihat();
    return base + '#' + book.id + '-' + (vis[0] + 1);
  }
  function bagikan() {
    const url = tautan();
    $('bg-tautan').value = url;
    $('bg-info').textContent = '';
    $('bg-wa').href = 'https://wa.me/?text=' + encodeURIComponent(book.title + ' ' + book.sub + ' · Panduan Orbit: ' + url);
    try {
      const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
      $('bg-qr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    } catch (e) { $('bg-qr').textContent = ''; }
    $('dlg-bagikan').showModal();
  }
  $('bg-salin').addEventListener('click', async () => {
    const inp = $('bg-tautan');
    try { await navigator.clipboard.writeText(inp.value); $('bg-info').textContent = 'Tautan disalin.'; }
    catch (e) { inp.select(); $('bg-info').textContent = 'Tekan Ctrl+C untuk menyalin tautan yang sudah dipilih.'; }
  });

  // ---------- Kejadian umum ----------
  $('b-rak').addEventListener('click', () => { setHash(''); tutupBuku(); });
  $('b-prev').addEventListener('click', () => pf && pf.flipPrev());
  $('b-next').addEventListener('click', () => pf && pf.flipNext());
  $('b-laci-tutup').addEventListener('click', tutupLaci);
  $('b-zoom-tutup').addEventListener('click', tutupZoom);
  $('z-besar').addEventListener('click', () => setZoom(0.5));
  $('z-kecil').addEventListener('click', () => setZoom(-0.5));
  document.addEventListener('click', (e) => { if (!e.target.closest('#alat-ekstra, #t-lain')) tutupLain(); });
  $('b-zoom-tutup').addEventListener('pointerdown', (e) => e.stopPropagation());
  addEventListener('hashchange', route);
  addEventListener('keydown', (e) => {
    if (!book || $('dlg-bagikan').open) return;
    const t = e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA') { if (e.key === 'Escape') e.target.blur(); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); pf && pf.flipNext(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); pf && pf.flipPrev(); }
    else if (e.key === 'Home') ke(1);
    else if (e.key === 'End') ke(book.pages);
    else if (e.key === '+' || e.key === '=') setZoom(0.5);
    else if (e.key === '-') setZoom(-0.5);
    else if (e.key === 'Escape') { if (Z.buka) tutupZoom(); else if (laciMode) tutupLaci(); else tutupLain(); }
  });
  let rz = null;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      if (!book || !pf) return;
      if (hitungSpread() !== spread) bangun();
      else { aturWrap(); try { pf.update(); } catch (e) { bangun(); } }
      if (Z.buka) bukaZoom(1);
    }, 200);
  });

  // ---------- Mode hanya baca: menyulitkan menyimpan gambar halaman (bukan pengaman mutlak) ----------
  if (CFG.hanyaBaca) {
    document.documentElement.classList.add('hanya-baca');
    addEventListener('contextmenu', (e) => { if (!e.target.closest('input')) e.preventDefault(); });
    addEventListener('dragstart', (e) => { if (e.target.tagName === 'IMG') e.preventDefault(); });
    addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'u'].includes(e.key.toLowerCase())) e.preventDefault();
    }, true);
  }

  gambarRak();
  route();
}

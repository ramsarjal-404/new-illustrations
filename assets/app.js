/* ============================================================================
   Lepidus Blank State Illustration Library — application logic
   Vanilla JS · no dependencies · fully offline (data embedded in bundle)
   ========================================================================== */
(function () {
  'use strict';
  const DATA = window.LEPIDUS_DATA;
  if (!DATA) { console.error('Illustration data failed to load.'); return; }
  const ITEMS = DATA.illustrations;
  const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  const VB = { w: 1024, h: 800 };
  const ASPECT = VB.h / VB.w;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem('lepidus.' + k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem('lepidus.' + k, JSON.stringify(v)); } catch {} },
  };

  // ---- state ----
  let favorites = new Set(store.get('favorites', []));
  let recent = store.get('recent', []);
  const state = { q: '', category: 'All', type: 'all', favOnly: false, current: null };

  // ---- helpers ----
  const svgToDataUrl = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  let toastTimer;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    requestAnimationFrame(() => t.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.hidden = true, 250); }, 2000);
  }
  async function copy(text, label) {
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = el('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    toast(label + ' copied');
  }
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = el('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click();
    a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  // ---- filtering ----
  function matches(item) {
    if (state.category !== 'All' && item.category !== state.category) return false;
    if (state.type !== 'all' && item.type !== state.type) return false;
    if (state.favOnly && !favorites.has(item.id)) return false;
    const q = state.q.trim().toLowerCase();
    if (!q) return true;
    const hay = (item.title + ' ' + item.category + ' ' + item.type + ' ' + item.description + ' ' +
      item.tags.join(' ') + ' ' + item.useCases.join(' ')).toLowerCase();
    return q.split(/\s+/).every(tok => hay.includes(tok));
  }

  // ---- rendering: gallery ----
  const grid = $('#grid');
  function cardFor(item) {
    const card = el('article', 'card');
    card.setAttribute('role', 'listitem');
    card.setAttribute('data-type', item.type);
    card.tabIndex = 0;
    card.setAttribute('aria-label', item.title + ' — ' + item.category);
    const onFav = favorites.has(item.id);
    card.innerHTML = `
      <div class="card-tile">
        <img loading="lazy" alt="${item.title} illustration" src="${svgToDataUrl(item.svg)}">
        <button class="card-fav ${onFav ? 'on' : ''}" aria-pressed="${onFav}" aria-label="Save ${item.title} to favorites" data-fav>★</button>
        <div class="card-quick">
          <button class="qbtn" data-q="svg">SVG</button>
          <button class="qbtn" data-q="png">PNG</button>
          <button class="qbtn" data-q="copy">Copy</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-title">${item.title}</div>
        <div class="card-meta">
          <span class="chip chip-cat">${item.category}</span>
          <span class="chip chip-type type-${item.type}">${item.type}</span>
        </div>
      </div>`;
    // interactions
    card.addEventListener('click', (e) => { if (e.target.closest('[data-fav],[data-q]')) return; openModal(item.id); });
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(item.id); } });
    $('[data-fav]', card).addEventListener('click', (e) => { e.stopPropagation(); toggleFav(item.id, e.currentTarget); });
    $('[data-q="svg"]', card).addEventListener('click', (e) => { e.stopPropagation(); downloadSvg(item); });
    $('[data-q="png"]', card).addEventListener('click', (e) => { e.stopPropagation(); exportPng(item, 512, { transparent: true }); });
    $('[data-q="copy"]', card).addEventListener('click', (e) => { e.stopPropagation(); copy(item.id + '.svg', 'Filename'); });
    return card;
  }

  function render() {
    const list = ITEMS.filter(matches);
    grid.innerHTML = '';
    const frag = document.createDocumentFragment();
    list.forEach(it => frag.appendChild(cardFor(it)));
    grid.appendChild(frag);
    $('#emptyResults').hidden = list.length !== 0;
    const n = list.length;
    $('#resultCount').textContent = `${n} illustration${n === 1 ? '' : 's'}`;
    $('#favCount').textContent = favorites.size;
  }

  // ---- favorites ----
  function toggleFav(id, btn) {
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    store.set('favorites', [...favorites]);
    const on = favorites.has(id);
    if (btn) { btn.classList.toggle('on', on); btn.setAttribute('aria-pressed', on); }
    $('#favCount').textContent = favorites.size;
    if (state.current === id) syncModalFav();
    if (state.favOnly) render();
    toast(on ? 'Added to favorites' : 'Removed from favorites');
  }

  // ---- recently viewed ----
  function pushRecent(id) {
    recent = [id, ...recent.filter(x => x !== id)].slice(0, 10);
    store.set('recent', recent);
    renderRecent();
  }
  function renderRecent() {
    const wrap = $('#recentWrap'), rail = $('#recentRail');
    const list = recent.map(id => byId[id]).filter(Boolean);
    if (!list.length) { wrap.hidden = true; return; }
    wrap.hidden = false; rail.innerHTML = '';
    list.forEach(it => rail.appendChild(cardFor(it)));
  }

  // ---- export: SVG ----
  function downloadSvg(item) {
    downloadBlob(new Blob([item.svg], { type: 'image/svg+xml' }), item.slug + '.svg');
    toast('SVG downloaded');
  }

  // ---- export: PNG ----
  function exportPng(item, width, opts = {}) {
    const w = Math.max(16, Math.round(width));
    const h = Math.max(16, Math.round(opts.height != null ? opts.height : w * ASPECT));
    const img = new Image();
    img.onload = () => {
      const canvas = el('canvas'); canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!opts.transparent) { ctx.fillStyle = opts.bg || '#FFFFFF'; ctx.fillRect(0, 0, w, h); }
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob((blob) => {
        downloadBlob(blob, item.slug + '-' + w + 'x' + h + '.png');
        toast('PNG · ' + w + '×' + h + ' downloaded');
      }, 'image/png');
    };
    img.onerror = () => toast('PNG export failed');
    img.src = svgToDataUrl(item.svg);
  }

  // ============================ MODAL / STUDIO ============================
  const modal = $('#modal');
  const expW = $('#expW'), expH = $('#expH');
  let aspectLocked = true;

  function currentList() { return ITEMS.filter(matches); }

  function openModal(id) {
    const item = byId[id]; if (!item) return;
    state.current = id;
    pushRecent(id);
    $('#stageArt').innerHTML = item.svg;
    $('#mCategory').textContent = item.category;
    const mType = $('#mType'); mType.textContent = item.type; mType.className = 'chip chip-type type-' + item.type;
    $('#mTitle').textContent = item.title;
    $('#mDesc').textContent = item.description;
    $('#mUses').innerHTML = item.useCases.map(u => `<li>${u}</li>`).join('');
    $('#mTags').innerHTML = item.tags.map(t => `<button class="tag" data-tag="${t}">${t}</button>`).join('');
    $('#fnHint').textContent = item.slug + '.svg';
    $$('#mTags .tag').forEach(t => t.addEventListener('click', () => {
      $('#search').value = t.dataset.tag; state.q = t.dataset.tag; closeModal(); render();
      window.scrollTo({ top: $('#gallery').offsetTop - 80, behavior: 'smooth' });
    }));
    syncModalFav();
    // reset export defaults
    setPreset(256);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.modal-close', modal).focus();
  }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ''; }
  function syncModalFav() {
    const on = favorites.has(state.current);
    const b = $('#mFav'); b.setAttribute('aria-pressed', on); b.classList.toggle('on', on);
  }
  function navModal(dir) {
    const list = currentList(); if (!list.length) return;
    let idx = list.findIndex(i => i.id === state.current);
    idx = (idx + dir + list.length) % list.length;
    openModal(list[idx].id);
  }

  // export controls
  function setPreset(size) {
    expW.value = size; expH.value = Math.round(size * ASPECT);
    $$('#presets button').forEach(b => b.classList.toggle('is-active', +b.dataset.size === size));
  }
  function clearPresetActive() { $$('#presets button').forEach(b => b.classList.remove('is-active')); }
  $$('#presets button').forEach(b => b.addEventListener('click', () => setPreset(+b.dataset.size)));
  expW.addEventListener('input', () => {
    clearPresetActive();
    if (aspectLocked) expH.value = Math.round((+expW.value || 0) * ASPECT);
  });
  expH.addEventListener('input', () => {
    clearPresetActive();
    if (aspectLocked) expW.value = Math.round((+expH.value || 0) / ASPECT);
  });
  $('#lockBtn').addEventListener('click', (e) => {
    aspectLocked = !aspectLocked;
    e.currentTarget.classList.toggle('is-locked', aspectLocked);
    e.currentTarget.setAttribute('aria-pressed', aspectLocked);
    if (aspectLocked) expH.value = Math.round((+expW.value || 0) * ASPECT);
  });
  // transparent <-> light bg are mutually informative
  $('#expTransparent').addEventListener('change', (e) => { if (e.target.checked) $('#expLightBg').checked = false; });
  $('#expLightBg').addEventListener('change', (e) => { if (e.target.checked) $('#expTransparent').checked = false; });

  $('#dlPng').addEventListener('click', () => {
    const item = byId[state.current];
    const transparent = $('#expTransparent').checked;
    const light = $('#expLightBg').checked;
    exportPng(item, +expW.value || 256, {
      height: +expH.value || undefined,
      transparent: transparent && !light,
      bg: light ? '#F4F5FB' : '#FFFFFF',
    });
  });
  $('#dlSvg').addEventListener('click', () => downloadSvg(byId[state.current]));
  $('#copyName').addEventListener('click', () => copy(byId[state.current].slug + '.svg', 'Filename'));
  $('#copySvg').addEventListener('click', () => copy(byId[state.current].svg, 'SVG code'));
  $('#copyMeta').addEventListener('click', () => {
    const i = byId[state.current];
    const meta = { id: i.id, title: i.title, category: i.category, type: i.type, tags: i.tags, description: i.description, useCases: i.useCases, file: i.file };
    copy(JSON.stringify(meta, null, 2), 'Metadata');
  });
  $('#mFav').addEventListener('click', () => toggleFav(state.current, null) || syncModalFav());
  $('#prevBtn').addEventListener('click', () => navModal(-1));
  $('#nextBtn').addEventListener('click', () => navModal(1));
  $$('[data-close]').forEach(b => b.addEventListener('click', closeModal));
  // stage background segmented
  $$('#bgSeg button').forEach(b => b.addEventListener('click', () => {
    $$('#bgSeg button').forEach(x => x.classList.remove('is-active'));
    b.classList.add('is-active'); $('#stage').dataset.bg = b.dataset.bg;
  }));

  // ============================ FILTERS UI ============================
  function buildChips() {
    const chips = $('#categoryChips');
    const cats = ['All', ...DATA.categories];
    chips.innerHTML = '';
    cats.forEach(c => {
      const count = c === 'All' ? ITEMS.length : ITEMS.filter(i => i.category === c).length;
      const b = el('button', 'chip-btn');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', c === state.category);
      b.textContent = c === 'All' ? `All ${count}` : c;
      b.addEventListener('click', () => {
        state.category = c;
        $$('.chip-btn', chips).forEach(x => x.setAttribute('aria-selected', 'false'));
        b.setAttribute('aria-selected', 'true');
        render();
      });
      chips.appendChild(b);
    });
  }
  function buildTypeSeg() {
    const seg = $('#typeSeg');
    const types = ['all', ...DATA.stateTypes];
    seg.innerHTML = '';
    types.forEach(t => {
      const b = el('button'); b.textContent = t === 'all' ? 'All types' : t;
      b.classList.toggle('is-active', t === state.type);
      b.addEventListener('click', () => {
        state.type = t;
        $$('#typeSeg button').forEach(x => x.classList.remove('is-active'));
        b.classList.add('is-active'); render();
      });
      seg.appendChild(b);
    });
  }

  // ============================ ZIP (store-only) ============================
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
    return t;
  })();
  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(files) { // files: [{name, text}]
    const enc = new TextEncoder();
    const chunks = [], central = [];
    let offset = 0;
    const u16 = (n) => [n & 0xFF, (n >>> 8) & 0xFF];
    const u32 = (n) => [n & 0xFF, (n >>> 8) & 0xFF, (n >>> 16) & 0xFF, (n >>> 24) & 0xFF];
    for (const f of files) {
      const nameB = enc.encode(f.name);
      const dataB = enc.encode(f.text);
      const crc = crc32(dataB);
      const local = [].concat(
        u32(0x04034b50), u16(20), u16(0), u16(0), u16(0), u16(0),
        u32(crc), u32(dataB.length), u32(dataB.length), u16(nameB.length), u16(0)
      );
      chunks.push(new Uint8Array(local), nameB, dataB);
      central.push({ nameB, crc, size: dataB.length, offset });
      offset += local.length + nameB.length + dataB.length;
    }
    const cdir = [];
    let cdirSize = 0;
    for (const c of central) {
      const rec = [].concat(
        u32(0x02014b50), u16(20), u16(20), u16(0), u16(0), u16(0), u16(0),
        u32(c.crc), u32(c.size), u32(c.size), u16(c.nameB.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(c.offset)
      );
      const recArr = new Uint8Array(rec);
      cdir.push(recArr, c.nameB); cdirSize += recArr.length + c.nameB.length;
    }
    const end = new Uint8Array([].concat(
      u32(0x06054b50), u16(0), u16(0), u16(central.length), u16(central.length),
      u32(cdirSize), u32(offset), u16(0)
    ));
    return new Blob([...chunks, ...cdir, end], { type: 'application/zip' });
  }
  function zipItems(items, filename) {
    toast('Packaging ' + items.length + ' SVGs…');
    setTimeout(() => {
      const blob = makeZip(items.map(i => ({ name: i.slug + '.svg', text: i.svg })));
      downloadBlob(blob, filename);
      toast(filename + ' downloaded');
    }, 30);
  }
  function downloadJson() {
    const manifest = { ...DATA, illustrations: ITEMS.map(({ svg, ...m }) => m) };
    downloadBlob(new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' }), 'lepidus-illustrations.json');
    toast('Manifest downloaded');
  }

  // ============================ BULK DRAWER ============================
  const bulk = $('#bulk');
  function openBulk() {
    const grid = $('#packGrid'); grid.innerHTML = '';
    DATA.categories.forEach(cat => {
      const items = ITEMS.filter(i => i.category === cat);
      const b = el('button', 'pack-btn');
      b.innerHTML = `<b>${cat}</b><span>${items.length} SVGs</span>`;
      b.addEventListener('click', () => zipItems(items, 'lepidus-' + cat.toLowerCase().replace(/\s+/g, '-') + '.zip'));
      grid.appendChild(b);
    });
    bulk.hidden = false; document.body.style.overflow = 'hidden';
  }
  function closeBulk() { bulk.hidden = true; document.body.style.overflow = ''; }
  $('#bulkBtn').addEventListener('click', openBulk);
  $$('[data-close-bulk]').forEach(b => b.addEventListener('click', closeBulk));
  $('#allSvgZip').addEventListener('click', () => zipItems(ITEMS, 'lepidus-all-illustrations.zip'));
  $('#allJson').addEventListener('click', downloadJson);
  $('#footZip').addEventListener('click', () => zipItems(ITEMS, 'lepidus-all-illustrations.zip'));
  $('#footJson').addEventListener('click', downloadJson);

  // ============================ SEARCH + GLOBAL KEYS ============================
  const search = $('#search');
  let searchTimer;
  search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = search.value; render(); }, 90);
  });
  $('#favOnly').addEventListener('change', (e) => { state.favOnly = e.target.checked; render(); });
  $('#favBtn').addEventListener('click', () => {
    $('#favOnly').checked = true; state.favOnly = true; render();
    window.scrollTo({ top: $('#gallery').offsetTop - 80, behavior: 'smooth' });
  });
  $('#clearFilters').addEventListener('click', () => {
    state.q = ''; state.category = 'All'; state.type = 'all'; state.favOnly = false;
    search.value = ''; $('#favOnly').checked = false;
    buildChips(); buildTypeSeg(); render();
  });

  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (!modal.hidden) {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') navModal(-1);
      else if (e.key === 'ArrowRight') navModal(1);
      return;
    }
    if (!bulk.hidden) { if (e.key === 'Escape') closeBulk(); return; }
    if (e.key === '/' && !typing) { e.preventDefault(); search.focus(); }
  });

  // ============================ THEME ============================
  const themeBtn = $('#themeBtn');
  function applyTheme(t) { document.documentElement.setAttribute('data-theme', t); store.set('theme', t); }
  applyTheme(store.get('theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  themeBtn.addEventListener('click', () => {
    applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // ============================ INIT ============================
  $('#statCount').textContent = ITEMS.length;
  $('#statCats').textContent = DATA.categories.length;
  $('#heroArt').innerHTML = (byId['no-notifications'] || ITEMS[0]).svg;
  buildChips(); buildTypeSeg(); render(); renderRecent();
})();

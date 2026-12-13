(() => {
'use strict';
const D = window.SM_DATA;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- icons ---------- */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  clapper: '<path d="M4 10h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="m4 10 1.2-4.3a1 1 0 0 1 1.2-.7L19.6 8.4 20 10"/><path d="m8.5 6 2.2 3.4M13 7.2l2.2 3.3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2A6.5 6.5 0 0 1 21.5 20"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
  play: '<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  bookmarkFill: '<path d="M6 3h12v18l-6-4-6 4z" fill="currentColor"/>',
  filter: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  micOff: '<path d="M15 9.3V6a3 3 0 0 0-5.7-1.3M9 9v2a3 3 0 0 0 5 2.2M5 11a7 7 0 0 0 11.5 5.4M19 11a7 7 0 0 1-.6 2.8M12 18v3M3 3l18 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
  restart: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>',
  next: '<path d="m6 5 9 7-9 7z"/><path d="M18 5v14"/>',
  prev: '<path d="m18 5-9 7 9 7z"/><path d="M6 5v14"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  userPlus: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',
  chart: '<path d="M4 4v16h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5.5a1.5 1.5 0 0 1 3 0V13"/><path d="M8 11.5a1.5 1.5 0 0 0-3 0V14a7 7 0 0 0 7 7h1a6 6 0 0 0 6-6v-3a1.5 1.5 0 0 0-3 0"/>',
  wave: '<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>',
  save: '<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
  script: '<path d="M7 3h10v18H7z"/><path d="M10 8h4M10 12h4M10 16h2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
};
const ico = (n, c = '') => `<span class="ic ${c}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg></span>`;
$$('[data-i]').forEach(el => { el.outerHTML = ico(el.dataset.i); });
const FIGURE = '<div class="figure"><svg viewBox="0 0 100 120"><circle cx="50" cy="38" r="20" fill="rgba(0,0,0,.45)"/><path d="M12 120c2-30 18-48 38-48s36 18 38 48z" fill="rgba(0,0,0,.45)"/></svg></div>';

/* ---------- storage ---------- */
const KEY = 'scenemate.v1';
const fresh = () => ({ bookmarks: ['unsaid'], recent: [], progress: { deadline: { role: 'C', idx: 3, practiced: 4, at: Date.now() - 864e5 } }, takes: [], apps: [], myPosts: [], pick: null, profile: { name: '윤하린', bio: '감정 연기를 연습하는 배우 지망생' }, settings: { tts: true, gesture: true, karaoke: true } });
let S;
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch { S = fresh(); }
let storageOK = true;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { if (storageOK) toast('브라우저 저장소를 사용할 수 없어 새로고침하면 기록이 사라질 수 있어요.'); storageOK = false; } };

/* IndexedDB for recorded video blobs (stays on this device) */
const idb = (() => {
  let dbp;
  const open = () => dbp || (dbp = new Promise((res, rej) => {
    if (!('indexedDB' in window)) return rej(new Error('no idb'));
    const r = indexedDB.open('scenemate-media', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('takes');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = (mode, fn) => open().then(db => new Promise((res, rej) => { const t = db.transaction('takes', mode); const st = t.objectStore('takes'); const q = fn(st); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); }));
  return { put: (k, v) => tx('readwrite', s => s.put(v, k)), get: k => tx('readonly', s => s.get(k)), del: k => tx('readwrite', s => s.delete(k)), clear: () => tx('readwrite', s => s.clear()) };
})();

/* ---------- helpers ---------- */
const scene = id => D.scenes.find(s => s.id === id);
const role = (sc, k) => sc.roles.find(r => r.k === k);
const rc = k => `--rc:var(--r${k})`;
const rlabel = (sc, k) => `${k} · ${role(sc, k)?.name || ''}`;
const rpill = (sc, k, extra = '') => `<span class="rpill" style="${rc(k)}"><i class="rdot"></i>${esc(rlabel(sc, k))}${extra}</span>`;
const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const ago = t => { const m = (Date.now() - t) / 6e4; if (m < 1) return '방금'; if (m < 60) return `${Math.floor(m)}분 전`; if (m < 1440) return `${Math.floor(m / 60)}시간 전`; return `${Math.floor(m / 1440)}일 전`; };
const allPosts = () => [...S.myPosts.map(p => ({ ...p, mine: true })), ...D.posts];
const appFor = pid => S.apps.find(a => a.postId === pid);
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
function sheet(html, { center = false, onMount } = {}) {
  const root = $('#sheet-root');
  root.innerHTML = `<div class="scrim ${center ? 'center' : ''}"><div class="sheet" role="dialog" aria-modal="true">${center ? '' : '<div class="grab"></div>'}${html}</div></div>`;
  const scrim = root.firstElementChild;
  const close = () => { root.innerHTML = ''; };
  scrim.addEventListener('click', e => { if (e.target === scrim || e.target.closest('[data-close]')) close(); });
  onMount && onMount(scrim.firstElementChild, close);
  scrim.querySelector('button, input, select')?.focus({ preventScroll: true });
  return close;
}
function confirmBox(title, body, okLabel, onOk, danger = false) {
  sheet(`<h2 class="t3">${title}</h2><p class="cap">${body}</p><div class="row"><button class="btn ghost" data-close>취소</button><button class="btn ${danger ? 'danger' : ''}" id="cfm">${okLabel}</button></div>`, { center: true, onMount: (el, close) => { $('#cfm', el).onclick = () => { close(); onOk(); }; } });
}
const posterStyle = sc => `--pg:${sc.poster}`;
const greet = () => { const h = new Date().getHours(); return h < 6 ? '늦은 밤이에요' : h < 12 ? '좋은 아침이에요' : h < 18 ? '좋은 오후예요' : '좋은 저녁이에요'; };
const sceneMeta = sc => `${sc.people === 1 ? '독백' : sc.people + '인'} · 대사 ${sc.lines.length}개 · 약 ${sc.mins}분 · ${sc.level}`;
const isBm = id => S.bookmarks.includes(id);
function toggleBm(id) { S.bookmarks = isBm(id) ? S.bookmarks.filter(x => x !== id) : [id, ...S.bookmarks]; save(); toast(isBm(id) ? '저장한 장면에 추가했어요' : '저장을 해제했어요'); }

/* ---------- router ---------- */
let cleanup = null;
const routes = {};
function go(h) { if (location.hash === '#' + h) render(); else location.hash = h; }
function render() {
  if (cleanup) { try { cleanup(); } catch {} cleanup = null; }
  $('#sheet-root').innerHTML = '';
  const h = (location.hash || '#home').slice(1);
  const [name, ...rest] = h.split('-');
  const arg = rest.join('-');
  const fn = routes[h] || routes[name] || routes.home;
  document.body.classList.remove('immersive');
  view.classList.remove('full');
  const tab = { home: 'home', explore: 'explore', scene: 'explore', shoot: 'shoot', practice: 'shoot', collab: 'collab', post: 'collab', write: 'collab', my: 'my', settings: 'my' }[name] || 'home';
  $$('#tabbar a').forEach(a => { a.classList.toggle('on', a.dataset.tab === tab); a.setAttribute('aria-current', a.dataset.tab === tab ? 'page' : 'false'); });
  fn(arg);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

/* ---------- HOME ---------- */
routes.home = () => {
  const feat = D.scenes.find(s => s.featured);
  const prog = Object.entries(S.progress).filter(([id]) => scene(id)).sort((a, b) => b[1].at - a[1].at);
  const popular = [...D.scenes].sort((a, b) => b.views - a.views).slice(0, 4);
  const collabScenes = D.scenes.filter(s => s.collab);
  view.innerHTML = `<div class="stack">
    <div class="between">
      <div class="row grow"><div class="avs" style="width:44px;height:44px;border-radius:22px;font-size:18px">${esc(S.profile.name.slice(-2, -1) || S.profile.name[0])}</div>
        <div class="grow"><p class="cap">${esc(S.profile.name.slice(1) || S.profile.name)}님, ${greet()}</p><p class="bm" style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">오늘은 어떤 장면을 연기할까요?</p></div></div>
      <div class="row" style="gap:8px"><a class="icbtn" href="#explore" aria-label="검색">${ico('search', 's20')}</a><button class="icbtn" id="bell" aria-label="알림">${ico('bell', 's20')}${S.apps.length ? '<i class="badge"></i>' : ''}</button></div>
    </div>
    <a class="hero" href="#scene-${feat.id}" style="${posterStyle(feat)}" aria-label="오늘의 장면 ${esc(feat.title)} 보기">
      <div class="poster"></div>${FIGURE}<div class="shade"></div>
      <div class="tags"><span class="tag purple">ORIGINAL</span>${feat.collab ? '<span class="tag pink">협업 모집</span>' : ''}</div>
      <p class="ovl" style="color:rgba(255,255,255,.8)">오늘의 장면 · ${feat.genre}</p>
      <p class="t1">${esc(feat.title)}</p><p class="cap">${sceneMeta(feat)}</p>
      <span class="playfab">${ico('play', 's20')}</span>
    </a>
    <div class="sect-head"><h2 class="t3">이어서 연습하기</h2>${prog.length ? '<a href="#my-drafts">모두 보기</a>' : ''}</div>
    ${prog.length ? `<div class="hs">${prog.map(([id, p]) => { const sc = scene(id); const pct = Math.round(p.idx / sc.lines.length * 100); return `<div class="card proj">
      <div class="row" style="gap:12px"><div class="poster" style="width:52px;height:66px;${posterStyle(sc)}"></div>
        <div class="grow"><p class="bm">${esc(sc.title)}</p><p class="cap" style="color:var(--r${p.role})">${esc(rlabel(sc, p.role))} 연습 중</p><p class="mic">${ago(p.at)} 연습 · ${p.practiced || 0}회</p></div></div>
      <div><div class="between mic" style="margin-bottom:6px"><span>대사 진행</span><span style="color:var(--t1)">${p.idx} / ${sc.lines.length}</span></div><div class="pbar"><i style="width:${pct}%"></i></div></div>
      <button class="btn sm" data-cont="${id}">이어서 연습하기</button></div>`; }).join('')}</div>`
      : `<div class="card row"><div class="grow"><p class="bm">아직 연습 기록이 없어요</p><p class="cap">장면과 배역을 고르면 여기에서 이어서 할 수 있어요.</p></div><a class="btn sm" style="width:auto" href="#explore">장면 찾기</a></div>`}
    <h2 class="t3">장르로 찾기</h2>
    <div class="hs" style="gap:8px"><a class="chip on" href="#explore">전체</a>${D.GENRES.map(g => `<button class="chip" data-genre="${g}">${g}</button>`).join('')}</div>
    <div class="sect-head"><h2 class="t3">지금 협업할 수 있는 장면</h2><a href="#collab">모두 보기</a></div>
    <div class="hs">${collabScenes.map(vcard).join('')}</div>
    <div class="sect-head"><h2 class="t3">인기 장면</h2><a href="#explore">더 보기</a></div>
    <div class="stack" style="gap:10px">${popular.map(scard).join('')}</div>
  </div>`;
  $$('[data-genre]').forEach(b => b.onclick = () => { EX.genre = [b.dataset.genre]; go('explore'); });
  $$('[data-cont]').forEach(b => b.onclick = () => { const id = b.dataset.cont; S.pick = { sceneId: id, role: S.progress[id].role }; save(); go('practice'); });
  $('#bell').onclick = notifSheet;
};
const vcard = sc => `<a class="vcard" href="#scene-${sc.id}"><div class="poster" style="${posterStyle(sc)}"><div class="between"><span class="ovl" style="color:rgba(255,255,255,.85)">${sc.genre}</span>${sc.collab ? '<span class="tag pink">협업 모집</span>' : ''}</div><p class="t3" style="color:#fff">${esc(sc.title)}</p></div><p class="mic">${sceneMeta(sc)}</p></a>`;
const scard = sc => `<a class="scard" href="#scene-${sc.id}"><div class="poster" style="${posterStyle(sc)}"></div><div class="meta"><div class="tags"><span class="tag">${sc.genre}</span><span class="tag">${sc.people === 1 ? '1인' : sc.people + '인'}</span><span class="tag">${sc.level}</span>${sc.collab ? '<span class="tag pink">협업 가능</span>' : ''}</div><p class="tit">${esc(sc.title)}</p><p class="cap" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(sc.synopsis)}</p></div>${isBm(sc.id) ? `<span style="color:var(--pink)">${ico('bookmarkFill', 's18')}</span>` : ''}</a>`;
function notifSheet() {
  const items = [
    ...S.apps.map(a => { const p = allPosts().find(x => x.id === a.postId); const sc = p && scene(p.sceneId); return sc ? `<div class="row card"><span style="color:var(--lav)">${ico('users', 's20')}</span><div class="grow"><p class="lbl">${esc(sc.title)} · ${esc(rlabel(sc, a.role))} 참여 신청</p><p class="mic">${ago(a.at)} · 승인 대기 (데모)</p></div></div>` : ''; }),
    `<div class="row card"><span style="color:var(--pink)">${ico('info', 's20')}</span><div class="grow"><p class="lbl">오늘의 장면 「하지 못한 말」이 준비됐어요</p><p class="mic">데모 알림</p></div></div>`
  ];
  sheet(`<div class="between"><h2 class="t3">알림</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div><div class="stack" style="gap:8px">${items.join('')}</div><p class="mic">데모 모드: 실제 푸시 알림은 발송되지 않아요.</p>`);
}

/* ---------- EXPLORE ---------- */
const EX = { q: '', genre: [], people: [], level: [], collab: false };
const exActive = () => EX.q || EX.genre.length || EX.people.length || EX.level.length || EX.collab;
const PEOPLE = [['1', '1인 독백'], ['2', '2인'], ['3', '3인'], ['4', '4인 이상']];
const LEVELS = ['쉬움', '보통', '어려움'];
function exFilter() {
  const q = EX.q.trim().toLowerCase().replace(/\s+/g, '');
  return D.scenes.filter(sc => {
    if (EX.genre.length && !EX.genre.includes(sc.genre)) return false;
    if (EX.people.length && !EX.people.some(p => p === '4' ? sc.people >= 4 : sc.people === +p)) return false;
    if (EX.level.length && !EX.level.includes(sc.level)) return false;
    if (EX.collab && !sc.collab) return false;
    if (q) { const hay = [sc.title, sc.genre, sc.synopsis, ...sc.roles.map(r => r.name + r.desc), ...sc.lines.map(l => l.t)].join(' ').toLowerCase().replace(/\s+/g, ''); if (!hay.includes(q)) return false; }
    return true;
  });
}
routes.explore = () => {
  view.innerHTML = `<div class="stack" style="gap:18px">
    <div class="page-head"><h1 class="t1">탐색</h1><div class="row" style="gap:8px"><a class="icbtn" href="#my-saved" aria-label="저장한 장면">${ico('bookmark', 's20')}</a><button class="icbtn" id="fbtn" aria-label="필터 및 정렬">${ico('filter', 's20')}</button></div></div>
    <form class="search" id="sform" role="search"><span class="muted">${ico('search', 's20')}</span><input id="q" type="search" enterkeyhint="search" placeholder="장면, 배역, 대사로 검색" value="${esc(EX.q)}" aria-label="검색어" autocomplete="off"><button type="button" class="icbtn" id="vsearch" style="width:36px;height:36px;background:none;color:var(--lav)" aria-label="음성으로 검색">${ico('mic', 's20')}</button></form>
    <div id="recent"></div>
    <div class="filter-group"><span>장르</span><div class="hs" style="gap:8px">${D.GENRES.map(g => `<button class="chip ${EX.genre.includes(g) ? 'on' : ''}" data-f="genre" data-v="${g}" aria-pressed="${EX.genre.includes(g)}">${g}</button>`).join('')}</div></div>
    <div class="filter-group"><span>인원</span><div class="hs" style="gap:8px">${PEOPLE.map(([v, l]) => `<button class="chip ${EX.people.includes(v) ? 'on' : ''}" data-f="people" data-v="${v}" aria-pressed="${EX.people.includes(v)}">${l}</button>`).join('')}</div></div>
    <div class="filter-group"><span>난이도</span><div class="chips">${LEVELS.map(v => `<button class="chip ${EX.level.includes(v) ? 'on' : ''}" data-f="level" data-v="${v}" aria-pressed="${EX.level.includes(v)}">${v}</button>`).join('')}</div></div>
    <label class="switch"><span class="lbl">협업 모집 중인 장면만</span><input type="checkbox" id="fcollab" ${EX.collab ? 'checked' : ''}></label>
    <div id="results"></div>
  </div>`;
  const q = $('#q');
  q.oninput = () => { EX.q = q.value; drawResults(); drawRecent(); };
  q.onfocus = drawRecent;
  $('#sform').onsubmit = e => { e.preventDefault(); addRecent(EX.q); q.blur(); drawRecent(); };
  $$('[data-f]').forEach(b => b.onclick = () => { const arr = EX[b.dataset.f]; const v = b.dataset.v; const i = arr.indexOf(v); i < 0 ? arr.push(v) : arr.splice(i, 1); b.classList.toggle('on', i < 0); b.setAttribute('aria-pressed', i < 0); drawResults(); });
  $('#fcollab').onchange = e => { EX.collab = e.target.checked; drawResults(); };
  $('#fbtn').onclick = filterSheet;
  $('#vsearch').onclick = voiceSearch;
  drawResults(); drawRecent();
};
function addRecent(t) { t = t.trim(); if (!t) return; S.recent = [t, ...S.recent.filter(x => x !== t)].slice(0, 8); save(); }
function drawRecent() {
  const el = $('#recent'); if (!el) return;
  if (EX.q || !S.recent.length || document.activeElement !== $('#q')) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="filter-group"><div class="between"><span class="mic">최근 검색어</span><button class="mic" id="rclear" style="min-height:32px">전체 삭제</button></div><div class="chips">${S.recent.map(r => `<button class="chip" data-r="${esc(r)}">${esc(r)}</button>`).join('')}</div></div>`;
  $$('[data-r]', el).forEach(b => b.onpointerdown = e => { e.preventDefault(); EX.q = b.dataset.r; $('#q').value = EX.q; drawResults(); el.innerHTML = ''; });
  $('#rclear').onpointerdown = e => { e.preventDefault(); S.recent = []; save(); el.innerHTML = ''; };
}
function drawResults() {
  const el = $('#results'); if (!el) return;
  const list = exFilter();
  const act = exActive();
  if (!list.length) {
    el.innerHTML = `<div class="empty"><div class="ring">${ico('search', 's28')}</div><p class="t3">조건에 맞는 장면이 없어요</p><p class="cap">검색어를 바꾸거나 필터를 줄여 보세요.${EX.q ? `<br>「${esc(EX.q)}」` : ''}</p><button class="btn sm ghost" style="width:auto" id="reset">검색·필터 초기화</button></div>`;
    $('#reset').onclick = resetFilters; return;
  }
  const tiles = act ? '' : `<h2 class="t3" style="margin-bottom:12px">장르</h2><div class="grid3" style="margin-bottom:24px">${D.GENRES.map(g => `<button class="genre-tile" data-gt="${g}"><div class="poster" style="--pg:${D.GENRE_POSTER[g]}"></div><div class="shade"></div><b>${g}</b><small>${D.scenes.filter(s => s.genre === g).length}개 장면</small></button>`).join('')}</div>`;
  el.innerHTML = tiles + `<div class="sect-head" style="margin-bottom:12px"><h2 class="t3">${act ? `검색 결과 ${list.length}개` : '전체 장면'}</h2>${act ? '<button id="reset">초기화</button>' : ''}</div><div class="stack" style="gap:10px">${list.map(scard).join('')}</div>`;
  $('#reset') && ($('#reset').onclick = resetFilters);
  $$('[data-gt]', el).forEach(t => t.onclick = () => { EX.genre = [t.dataset.gt]; routes.explore(); });
}
function resetFilters() { Object.assign(EX, { q: '', genre: [], people: [], level: [], collab: false }); routes.explore(); toast('검색과 필터를 초기화했어요'); }
function filterSheet() {
  const g = (k, opts) => opts.map(([v, l]) => `<button class="chip ${EX[k].includes(v) ? 'on' : ''}" data-sf="${k}" data-v="${v}">${l}</button>`).join('');
  sheet(`<div class="between"><h2 class="t3">필터</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <div class="filter-group"><span>장르</span><div class="chips">${g('genre', D.GENRES.map(x => [x, x]))}</div></div>
    <div class="filter-group"><span>인원</span><div class="chips">${g('people', PEOPLE)}</div></div>
    <div class="filter-group"><span>난이도</span><div class="chips">${g('level', LEVELS.map(x => [x, x]))}</div></div>
    <label class="switch"><span class="lbl">협업 모집 중인 장면만</span><input type="checkbox" id="sfc" ${EX.collab ? 'checked' : ''}></label>
    <div class="row"><button class="btn ghost" id="sfr">초기화</button><button class="btn" id="sfa">결과 보기</button></div>`, {
    onMount: (el, close) => {
      $$('[data-sf]', el).forEach(b => b.onclick = () => { const arr = EX[b.dataset.sf]; const i = arr.indexOf(b.dataset.v); i < 0 ? arr.push(b.dataset.v) : arr.splice(i, 1); b.classList.toggle('on', i < 0); });
      $('#sfc', el).onchange = e => { EX.collab = e.target.checked; };
      $('#sfr', el).onclick = () => { close(); resetFilters(); };
      $('#sfa', el).onclick = () => { close(); routes.explore(); };
    }
  });
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function voiceSearch() {
  if (!SR) { toast('이 브라우저는 음성 검색을 지원하지 않아요. 키보드로 입력해 주세요.'); $('#q').focus(); return; }
  const r = new SR(); r.lang = 'ko-KR'; r.interimResults = true;
  toast('듣고 있어요… 찾고 싶은 장면을 말해 주세요');
  r.onresult = e => { const t = [...e.results].map(x => x[0].transcript).join(''); EX.q = t; const q = $('#q'); if (q) { q.value = t; drawResults(); } if (e.results[e.results.length - 1].isFinal) addRecent(t); };
  r.onerror = e => toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? '마이크 권한이 거부되어 음성 검색을 쓸 수 없어요. 키보드로 입력해 주세요.' : '음성을 인식하지 못했어요. 다시 시도하거나 입력해 주세요.');
  try { r.start(); } catch { toast('음성 검색을 시작하지 못했어요.'); }
}

/* ---------- SCENE DETAIL ---------- */
routes.scene = id => {
  const sc = scene(id); if (!sc) return go('explore');
  let tab = 'info';
  let sel = S.pick?.sceneId === id ? S.pick.role : (S.progress[id]?.role || null);
  view.classList.add('full'); document.body.classList.add('immersive');
  const draw = () => {
    view.innerHTML = `<div class="dhero" style="${posterStyle(sc)}"><div class="poster"></div>${FIGURE}<div class="shade"></div>
      <div class="top"><button class="icbtn" id="back" aria-label="뒤로">${ico('back', 's20')}</button><button class="icbtn" id="share" aria-label="공유">${ico('share', 's20')}</button></div></div>
      <div class="dbody">
        <div class="row" style="gap:6px;flex-wrap:wrap">${sc.original ? '<span class="tag purple">ORIGINAL</span>' : ''}<span class="tag">${sc.genre}</span><span class="tag">${sc.people === 1 ? '1인' : sc.people + '인'}</span><span class="tag">${sc.level}</span>${sc.collab ? '<span class="tag pink">협업 모집</span>' : ''}</div>
        <div><h1 class="t1" style="font-size:30px">${esc(sc.title)}</h1><p class="cap">대사 ${sc.lines.length}개 · 약 ${sc.mins}분 · 완성 영상 ${sc.views}개</p></div>
        <div class="seg" role="tablist">${[['info', '정보'], ['script', '대본'], ['roles', '배역']].map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div>
        <div id="tabbody"></div>
      </div>
      <div class="dock"><button class="icbtn ${isBm(id) ? 'on' : ''}" id="bm" aria-label="장면 저장" aria-pressed="${isBm(id)}">${ico(isBm(id) ? 'bookmarkFill' : 'bookmark', 's20')}</button>
        <button class="btn" id="cta" style="${sel ? '' : ''}">${sel ? `${esc(rlabel(sc, sel))} 배역으로 시작하기` : '배역 선택하기'}</button></div>`;
    $('#back').onclick = () => history.length > 1 ? history.back() : go('explore');
    $('#share').onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast('장면 링크를 복사했어요'); } catch { toast('링크 복사를 지원하지 않는 브라우저예요'); } };
    $('#bm').onclick = () => { toggleBm(id); draw(); };
    $$('[data-tab]', view).forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
    $('#cta').onclick = () => { if (!sel) { tab = 'roles'; draw(); toast('연기할 배역을 골라 주세요'); return; } startSheet(sc, sel); };
    const tb = $('#tabbody');
    if (tab === 'info') {
      tb.innerHTML = `<div class="stack" style="gap:18px"><p class="bm" style="color:var(--t2);font-weight:400">${esc(sc.synopsis)}</p>
        <h2 class="t3">인물 성격</h2>
        <div class="stack" style="gap:10px">${sc.roles.map(r => `<div class="card" style="${rc(r.k)}"><div class="row" style="margin-bottom:10px"><span class="rav">${r.k}</span><div><p class="bm" style="font-weight:700">${esc(r.name)}</p><p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, r.k))} · ${esc(r.desc)}</p></div></div><dl class="kv"><dt>성격</dt><dd>${esc(r.trait)}</dd><dt>목표</dt><dd>${esc(r.goal)}</dd><dt>대사</dt><dd>${sc.lines.filter(l => l.r === r.k).length}개</dd></dl></div>`).join('')}</div>
        <h2 class="t3">감정 지문</h2>
        <div class="stack" style="gap:8px">${sc.lines.slice(0, 4).map((l, i) => `<div class="emo" style="${rc(l.r)}"><span class="rlabel" style="flex:none"><i class="rdot"></i>${l.r}</span><div><p class="lbl">${esc(l.d)}</p><p class="cap">“${esc(l.t)}”</p></div></div>`).join('')}<button class="btn sm ghost" data-tab="script">전체 대본과 지문 보기</button></div></div>`;
      $$('[data-tab]', tb).forEach(b => b.onclick = () => { tab = 'script'; draw(); });
    } else if (tab === 'script') {
      tb.innerHTML = `<div class="stack" style="gap:6px">${sel ? `<p class="cap" style="margin-bottom:6px">내 배역 ${rpill(sc, sel)} 대사는 굵게 표시돼요.</p>` : ''}${sc.lines.map((l, i) => `<div class="line ${l.r === sel ? 'mine' : ''}" style="${rc(l.r)}"><span class="no">${String(i + 1).padStart(2, '0')}</span><div><p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, l.r))}<span class="dir">(${esc(l.d)})</span></p><p class="txt">${esc(l.t)}</p></div></div>`).join('')}</div>`;
    } else {
      tb.innerHTML = `<div class="stack" style="gap:12px"><p class="cap">연기할 배역을 선택하세요. 역할 색은 대본·촬영 화면에서도 같은 색으로 표시돼요.</p>
        <div class="grid2">${sc.roles.map(r => `<button class="rcard ${sel === r.k ? 'on' : ''}" style="${rc(r.k)}" data-role="${r.k}" aria-pressed="${sel === r.k}"><span class="chk">${ico('check', 's16')}</span><span class="rav">${r.k}</span><span class="bm" style="font-weight:700">${esc(r.name)}</span><span class="cap">${esc(r.desc)}</span><span class="mic">대사 ${sc.lines.filter(l => l.r === r.k).length}개</span></button>`).join('')}</div>
        ${sel ? `<div class="card"><p class="lbl" style="margin-bottom:8px">${rpill(sc, sel)} 의 대사 미리보기</p>${sc.lines.filter(l => l.r === sel).slice(0, 3).map(l => `<p class="cap" style="padding:4px 0">“${esc(l.t)}” <span class="muted">(${esc(l.d)})</span></p>`).join('')}<p class="mic" style="margin-top:6px">상대역: ${sc.roles.filter(r => r.k !== sel).map(r => esc(rlabel(sc, r.k))).join(', ') || '없음 (독백)'}</p></div>` : ''}</div>`;
      $$('[data-role]', tb).forEach(b => b.onclick = () => { sel = b.dataset.role; S.pick = { sceneId: id, role: sel }; save(); draw(); });
    }
  };
  draw();
};
function startSheet(sc, k) {
  S.pick = { sceneId: sc.id, role: k }; save();
  sheet(`<h2 class="t3">어떻게 시작할까요?</h2><p class="cap">${rpill(sc, k)} · ${esc(sc.title)}</p>
    <button class="card row" id="m-practice" style="text-align:left;width:100%"><span class="rav" style="--rc:var(--lav)">${ico('script', 's18')}</span><div class="grow"><p class="bm" style="font-weight:700">연습 모드</p><p class="cap">대사를 한 줄씩 따라가요. 음성 인식 또는 탭으로 진행</p></div>${ico('chev', 's20')}</button>
    <button class="card row" id="m-shoot" style="text-align:left;width:100%"><span class="rav" style="--rc:var(--pink)">${ico('camera', 's18')}</span><div class="grow"><p class="bm" style="font-weight:700">촬영 모드</p><p class="cap">전면 카메라로 촬영하고 제스처·버튼으로 제어해요</p></div>${ico('chev', 's20')}</button>`, {
    onMount: (el, close) => { $('#m-practice', el).onclick = () => { close(); go('practice'); }; $('#m-shoot', el).onclick = () => { close(); go('shoot'); }; }
  });
}

/* ---------- speech matching ---------- */
const norm = s => s.replace(/[\s.,!?…~·"'“”‘’\-]/g, '');
function matchLen(line, heard) {
  const idx = []; [...line].forEach((c, i) => { if (norm(c)) idx.push(i); });
  const L = [...norm(line)], H = [...norm(heard)];
  let p = 0, last = -1, hits = 0;
  for (let i = 0; i < L.length; i++) { const f = H.indexOf(L[i], p); if (f >= 0 && f - p <= 3) { p = f + 1; last = i; hits++; } }
  return { upto: last < 0 ? 0 : idx[last] + 1, ratio: L.length ? hits / L.length : 0, lastRatio: L.length ? (last + 1) / L.length : 0 };
}
const hl = (t, n) => `<span class="hl">${esc(t.slice(0, n))}</span>${esc(t.slice(n))}`;

/* Recognizer wrapper: continuous, auto-restarts, reports permission problems */
function makeListener({ onText, onState, onFatal }) {
  if (!SR) return null;
  let r = null, want = false, buf = '';
  const start = () => {
    want = true; buf = '';
    if (r) return;
    r = new SR(); r.lang = 'ko-KR'; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
    r.onstart = () => onState && onState('listening');
    r.onresult = e => { onText([...e.results].map(x => x[0].transcript).join(' ')); };
    r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') { want = false; onFatal(e.error); } };
    r.onend = () => { r = null; if (want) setTimeout(() => want && start(), 250); else onState && onState('idle'); };
    try { r.start(); } catch { r = null; }
  };
  const stop = () => { want = false; if (r) { try { r.abort(); } catch {} r = null; } onState && onState('idle'); };
  return { start, stop, reset: () => { if (r) { try { r.abort(); } catch {} } } };
}

/* ---------- PRACTICE ---------- */
routes.practice = () => {
  const pk = S.pick; const sc = pk && scene(pk.sceneId);
  if (!sc) { toast('먼저 장면과 배역을 골라 주세요'); return go('explore'); }
  const me = pk.role;
  document.body.classList.add('immersive'); view.classList.add('full');
  const st = { counted: false, idx: Math.min(S.progress[sc.id]?.role === me ? S.progress[sc.id].idx : 0, sc.lines.length - 1), playing: false, mode: null, upto: 0, done: false, timers: [], srState: 'idle' };
  if (st.idx >= sc.lines.length) st.idx = 0;
  const clearT = () => { st.timers.forEach(clearTimeout); st.timers = []; try { speechSynthesis.cancel(); } catch {} };
  let L = null;
  const persist = () => { const prev = S.progress[sc.id]; S.progress[sc.id] = { role: me, idx: st.done ? sc.lines.length : st.idx, practiced: (prev?.role === me ? prev.practiced || 0 : 0) + (st.done && !st.counted ? 1 : 0), at: Date.now() }; if (st.done) st.counted = true; save(); };

  const shell = () => {
    view.innerHTML = `<div class="immersive-wrap fixedh">
      <div class="ptop"><button class="icbtn" id="px" aria-label="연습 종료">${ico('close', 's20')}</button><span class="pill" id="pstate"><i class="live" style="background:var(--t4)"></i>연습 대기</span>${rpill(sc, me, ` <span class="muted" id="pcount"></span>`)}</div>
      <div style="padding:0 16px 8px"><div class="between mic" style="margin-bottom:6px"><span>${esc(sc.title)} · 진행</span><span id="ppct"></span></div><div class="pbar"><i id="pbar"></i></div></div>
      <div id="pnote" style="padding:0 16px"></div>
      <div class="plines" id="plines" aria-label="대본"></div>
      <div style="padding:0 16px" id="kbox"></div>
      <div class="pctl"><button class="round" id="prestart" aria-label="처음부터 다시 연습">${ico('restart', 's20')}</button><button class="round" id="pprev" aria-label="이전 대사">${ico('prev', 's20')}</button>
        <button class="btn" id="pmain" style="min-height:60px;border-radius:30px"></button>
        <button class="round" id="pnext" aria-label="다음 대사">${ico('next', 's20')}</button></div></div>`;
    $('#px').onclick = () => { persist(); history.length > 1 ? history.back() : go('home'); };
    $('#prestart').onclick = () => { clearT(); st.idx = 0; st.done = false; st.counted = false; st.upto = 0; toast('처음부터 다시 연습해요'); if (st.playing) step(); else drawAll(); };
    $('#pprev').onclick = () => jump(Math.max(0, st.idx - 1));
    $('#pnext').onclick = () => advance(true);
    $('#pmain').onclick = () => {
      if (st.done) { st.done = false; st.counted = false; st.idx = 0; st.upto = 0; play(); return; }
      if (!st.playing) play();
      else if (sc.lines[st.idx].r === me && st.mode === 'tap') advance();
      else pause();
    };
  };
  const drawLines = () => {
    $('#plines').innerHTML = sc.lines.map((l, i) => `<button class="line ${l.r === me ? 'mine' : ''} ${i === st.idx && !st.done ? 'cur' : ''} ${i < st.idx || st.done ? 'done' : ''}" style="${rc(l.r)}" data-j="${i}" aria-current="${i === st.idx}"><span class="no">${String(i + 1).padStart(2, '0')}</span><div><p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, l.r))}${l.r === me ? ' (나)' : ''}<span class="dir">${esc(l.d)}</span></p><p class="txt">${i === st.idx && l.r === me && st.upto ? hl(l.t, st.upto) : esc(l.t)}</p></div>${i < st.idx || st.done ? `<span style="margin-left:auto;color:var(--ok)">${ico('check', 's16')}</span>` : ''}</button>`).join('');
    $$('[data-j]').forEach(b => b.onclick = () => jump(+b.dataset.j));
    $('.line.cur')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  const drawK = () => {
    const l = sc.lines[st.idx], nx = sc.lines[st.idx + 1];
    const mine = l.r === me;
    if (st.done) { $('#kbox').innerHTML = `<div class="karaoke"><p class="t3">연습 완료!</p><p class="cap">${sc.lines.filter(x => x.r === me).length}개의 내 대사를 모두 연습했어요. 진행 상태가 저장되었어요.</p><div class="row"><button class="btn sm ghost" id="kagain">다시 연습</button><button class="btn sm" id="kshoot">촬영하러 가기</button></div></div>`; $('#kagain').onclick = () => { st.done = false; st.counted = false; st.idx = 0; st.upto = 0; play(); }; $('#kshoot').onclick = () => go('shoot'); return; }
    $('#kbox').innerHTML = `<div class="karaoke" style="${rc(l.r)}">
      ${mine && st.mode === 'voice' && st.playing ? `<span class="listen"><span class="bars">${'<i></i>'.repeat(5)}</span>${st.srState === 'listening' ? '대사를 듣고 있어요' : '마이크 준비 중…'}</span>` : ''}
      <p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, l.r))}${mine ? ' (나)' : ' · 상대역'} — ${esc(l.d)}</p>
      <p class="big ${mine ? '' : 'partner'}" id="kbig">${mine ? hl(l.t, st.upto) : esc(l.t)}</p>
      ${nx ? `<p class="next"><span style="color:var(--r${nx.r})">다음 · ${esc(rlabel(sc, nx.r))}</span>  ${esc(nx.t)}</p>` : '<p class="next">마지막 대사예요</p>'}
      ${mine && st.playing && st.mode === 'voice' ? '<p class="mic">말하면 인식된 부분이 강조돼요. 인식이 어려우면 아래 버튼으로 넘어가세요.</p>' : ''}</div>`;
    if (mine && st.mode === 'voice' && st.playing) animBars();
  };
  let barRAF;
  const animBars = () => { cancelAnimationFrame(barRAF); const tick = () => { $$('.bars i').forEach(b => b.style.height = (st.srState === 'listening' ? 25 + Math.random() * 75 : 25) + '%'); barRAF = setTimeout(() => requestAnimationFrame(tick), 120); }; tick(); };
  const drawCtl = () => {
    const l = sc.lines[st.idx];
    const pct = st.done ? 100 : Math.round(st.idx / sc.lines.length * 100);
    $('#pbar').style.width = pct + '%'; $('#ppct').textContent = `${st.done ? sc.lines.length : st.idx} / ${sc.lines.length}`;
    $('#pcount').textContent = `${Math.min(st.idx + 1, sc.lines.length)}/${sc.lines.length}`;
    const m = $('#pmain');
    if (st.done) m.innerHTML = `${ico('restart', 's20')} 다시 연습`;
    else if (!st.playing) m.innerHTML = `${ico('play', 's20')} ${st.idx ? '이어서 재생' : '연습 시작'}`;
    else if (l.r === me && st.mode === 'tap') m.innerHTML = `${ico('check', 's20')} 대사 완료`;
    else m.innerHTML = `${ico('pause', 's20')} 일시정지`;
    const ps = $('#pstate');
    ps.innerHTML = st.done ? `<i class="live" style="background:var(--ok)"></i>연습 완료` : st.playing ? `<i class="live blink" style="background:var(--pink)"></i>${l.r === me ? (st.mode === 'voice' ? '음성 인식 중' : '내 차례 · 탭') : '상대역 재생'}` : `<i class="live" style="background:var(--t4)"></i>${st.idx ? '일시정지' : '연습 대기'}`;
  };
  const drawAll = () => { drawLines(); drawK(); drawCtl(); };
  const note = html => { $('#pnote').innerHTML = html; };

  const step = () => {
    clearT(); st.upto = 0;
    if (st.idx >= sc.lines.length) { finish(); return; }
    const l = sc.lines[st.idx];
    drawAll();
    if (!st.playing) return;
    if (l.r === me) {
      if (st.mode === 'voice' && L) L.start();
    } else {
      L && L.stop();
      const dur = 900 + l.t.length * 110;
      let spoke = false;
      if (S.settings.tts && 'speechSynthesis' in window && (speechSynthesis.getVoices().length === 0 || speechSynthesis.getVoices().some(v => /^ko/i.test(v.lang)))) {
        try { const u = new SpeechSynthesisUtterance(l.t); u.lang = 'ko-KR'; u.rate = 1.05; u.onend = () => { if (st.playing && sc.lines[st.idx] === l) st.timers.push(setTimeout(() => advance(), 350)); }; u.onerror = () => { if (!spoke) st.timers.push(setTimeout(() => advance(), dur)); }; speechSynthesis.speak(u); spoke = true; st.timers.push(setTimeout(() => { if (st.playing && sc.lines[st.idx] === l) advance(); }, dur + 1800)); } catch { spoke = false; }
      }
      if (!spoke) st.timers.push(setTimeout(() => advance(), dur));
    }
  };
  const advance = (manual) => {
    if (st.done) return;
    clearT(); L && L.reset();
    st.idx++;
    persist();
    if (st.idx >= sc.lines.length) { finish(); return; }
    if (st.playing) step(); else { st.upto = 0; drawAll(); }
  };
  const jump = i => { clearT(); st.idx = i; st.done = false; st.upto = 0; if (st.playing) { L && L.reset(); step(); } else drawAll(); };
  const finish = () => { st.done = true; st.playing = false; L && L.stop(); clearT(); persist(); drawAll(); toast('연습을 완료했어요'); };
  const pause = () => { st.playing = false; clearT(); L && L.stop(); drawAll(); };
  const play = () => {
    if (!st.mode) return chooseMode();
    st.playing = true; step();
  };
  const chooseMode = () => {
    const canVoice = !!SR;
    sheet(`<h2 class="t3">연습 방식을 선택하세요</h2>
      <button class="card row" id="mv" style="text-align:left;width:100%" ${canVoice ? '' : 'disabled'}><span class="rav" style="--rc:var(--lav)">${ico('mic', 's18')}</span><div class="grow"><p class="bm" style="font-weight:700">음성 인식으로 연습</p><p class="cap">${canVoice ? '마이크 권한이 필요해요. 말한 대사가 노래방처럼 강조되고, 다 말하면 다음으로 넘어가요.' : '이 브라우저는 음성 인식을 지원하지 않아요.'}</p></div></button>
      <button class="card row" id="mt" style="text-align:left;width:100%"><span class="rav" style="--rc:var(--pink)">${ico('hand', 's18')}</span><div class="grow"><p class="bm" style="font-weight:700">탭으로 연습</p><p class="cap">마이크 없이 진행해요. 내 대사를 말한 뒤 ‘대사 완료’를 누르거나 대사를 직접 선택하세요.</p></div></button>
      <p class="mic">음성은 브라우저의 음성 인식 기능으로 처리되며, SCENE MATE는 녹음하거나 업로드하지 않아요. 기기·브라우저에 따라 인식 서비스가 외부 서버를 사용할 수 있어요.</p>`, {
      onMount: (el, close) => {
        $('#mv', el).onclick = () => { close(); st.mode = 'voice'; L = makeListener({
          onText: t => { const l = sc.lines[st.idx]; if (!st.playing || l.r !== me) return; const m = matchLen(l.t, t); if (m.upto > st.upto) { st.upto = m.upto; const kb = $('#kbig'); if (kb) kb.innerHTML = hl(l.t, st.upto); const lt = $('.line.cur .txt'); if (lt) lt.innerHTML = hl(l.t, st.upto); } if (m.lastRatio >= 0.85 || (m.ratio >= 0.7 && m.lastRatio >= 0.7)) { st.upto = l.t.length; const kb = $('#kbig'); if (kb) kb.innerHTML = hl(l.t, st.upto); st.timers.push(setTimeout(() => { if (sc.lines[st.idx] === l) advance(); }, 500)); } },
          onState: s => { st.srState = s; const li = $('.listen'); if (li && st.playing) li.lastChild.textContent = s === 'listening' ? '대사를 듣고 있어요' : '마이크 준비 중…'; },
          onFatal: err => { st.mode = 'tap'; note(`<div class="notice err">${ico('micOff', 's20')}<div><b>${err === 'audio-capture' ? '마이크를 찾을 수 없어요.' : '마이크 권한이 거부되었어요.'}</b><br>탭 방식으로 전환했어요. 내 대사를 말한 뒤 ‘대사 완료’를 누르거나 대본에서 대사를 직접 선택하세요. 브라우저 주소창의 사이트 설정에서 마이크를 허용하면 음성 인식을 다시 쓸 수 있어요.</div></div>`); drawAll(); }
        }); note(`<div class="notice info">${ico('info', 's20')}<div>내 대사를 소리 내어 읽어 보세요. 인식이 늦으면 ‘다음’ 버튼으로 넘어갈 수 있어요.</div></div>`); play(); };
        $('#mt', el).onclick = () => { close(); st.mode = 'tap'; note(canVoice ? '' : `<div class="notice">${ico('alert', 's20')}<div>이 브라우저는 음성 인식을 지원하지 않아 탭 방식으로 연습해요.</div></div>`); play(); };
      }
    });
  };
  shell(); drawAll();
  if (!SR) note(`<div class="notice">${ico('alert', 's20')}<div>이 브라우저는 음성 인식을 지원하지 않아요. 탭 방식으로 대사를 직접 넘기며 연습할 수 있어요.</div></div>`);
  cleanup = () => { st.playing = false; clearT(); L && L.stop(); clearTimeout(barRAF); persist(); };
};

/* ---------- SHOOT (setup) ---------- */
routes.shoot = () => {
  const pk = S.pick && scene(S.pick.sceneId) ? S.pick : { sceneId: 'unsaid', role: 'A' };
  let sc = scene(pk.sceneId), me = pk.role;
  const secure = window.isSecureContext;
  const hasMedia = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const hasRec = 'MediaRecorder' in window;
  const draw = () => {
    view.innerHTML = `<div class="stack" style="gap:18px">
      <div class="page-head"><h1 class="t1">촬영 준비</h1></div>
      <div class="hero" style="${posterStyle(sc)};min-height:160px"><div class="poster"></div>${FIGURE}<div class="shade"></div><p class="ovl" style="color:rgba(255,255,255,.8)">${sc.genre} · ${sc.people === 1 ? '독백' : sc.people + '인'}</p><p class="t2">${esc(sc.title)}</p><div>${rpill(sc, me)}</div></div>
      <div class="grid2"><label class="field"><span>장면</span><select id="ssc">${D.scenes.map(s => `<option value="${s.id}" ${s.id === sc.id ? 'selected' : ''}>${esc(s.title)}</option>`).join('')}</select></label>
        <label class="field"><span>내 배역</span><select id="srl">${sc.roles.map(r => `<option value="${r.k}" ${r.k === me ? 'selected' : ''}>${esc(rlabel(sc, r.k))}</option>`).join('')}</select></label></div>
      <div class="card stack" style="gap:12px"><p class="lbl">제스처로 촬영 제어</p>
        <div class="grid2" style="gap:8px">${GEST_INFO.map(g => `<div class="row" style="gap:10px;padding:10px;border-radius:12px;background:var(--s2)"><span style="font-size:22px" aria-hidden="true">${g.e}</span><div><p class="lbl">${g.n}</p><p class="mic">${g.a}</p></div></div>`).join('')}</div>
        <p class="mic">제스처는 1초간 유지해야 인식돼요. 인식이 안 되면 화면 아래 큰 버튼으로 같은 기능을 쓸 수 있어요.</p></div>
      <label class="switch"><span><span class="lbl">제스처 인식 사용</span><br><span class="mic">손 인식 모델(약 8MB)을 불러와요</span></span><input type="checkbox" id="sg" ${S.settings.gesture ? 'checked' : ''}></label>
      <label class="switch"><span><span class="lbl">대사 자막 · 음성 하이라이트</span><br><span class="mic">촬영 중 내 대사를 화면에 표시해요</span></span><input type="checkbox" id="sk" ${S.settings.karaoke ? 'checked' : ''}></label>
      <div class="notice info">${ico('lock', 's20')}<div><b>카메라·마이크 권한이 필요해요.</b><br>아래 버튼을 누르면 브라우저가 권한을 물어봐요. 촬영한 영상은 이 기기 브라우저 안에만 저장되고, 업로드되거나 공개되지 않아요.</div></div>
      ${!secure ? `<div class="notice err">${ico('alert', 's20')}<div>보안 연결(HTTPS)이 아니어서 카메라를 쓸 수 없어요. https 주소로 접속해 주세요.</div></div>` : ''}
      ${secure && !hasMedia ? `<div class="notice err">${ico('alert', 's20')}<div>이 브라우저는 카메라 접근을 지원하지 않아요. 최신 Chrome 또는 Safari에서 열어 주세요. 대신 연습 모드는 사용할 수 있어요.</div></div>` : ''}
      ${hasMedia && !hasRec ? `<div class="notice">${ico('alert', 's20')}<div>이 브라우저는 영상 녹화를 지원하지 않아 미리보기만 가능해요.</div></div>` : ''}
      <button class="btn" id="sgo" ${secure && hasMedia ? '' : 'disabled'}>${ico('camera', 's20')} 카메라·마이크 허용하고 시작</button>
      <button class="btn ghost" id="spr">${ico('script', 's20')} 카메라 없이 연습 모드로</button>
    </div>`;
    $('#ssc').onchange = e => { sc = scene(e.target.value); me = sc.roles[0].k; S.pick = { sceneId: sc.id, role: me }; save(); draw(); };
    $('#srl').onchange = e => { me = e.target.value; S.pick = { sceneId: sc.id, role: me }; save(); draw(); };
    $('#sg').onchange = e => { S.settings.gesture = e.target.checked; save(); };
    $('#sk').onchange = e => { S.settings.karaoke = e.target.checked; save(); };
    $('#spr').onclick = () => { S.pick = { sceneId: sc.id, role: me }; save(); go('practice'); };
    $('#sgo').onclick = () => { S.pick = { sceneId: sc.id, role: me }; save(); camera(sc, me); };
  };
  draw();
};
const GEST_INFO = [
  { k: 'Open_Palm', e: '✋', n: '손바닥', a: '시작 · 재개' },
  { k: 'Closed_Fist', e: '✊', n: '주먹', a: '일시정지' },
  { k: 'Victory', e: '✌️', n: '브이', a: '다시 촬영' },
  { k: 'Thumb_Up', e: '👍', n: '엄지', a: '완료 · 저장' }
];
const GNAME = Object.fromEntries(GEST_INFO.map(g => [g.k, g]));

/* ---------- gesture recognizer (MediaPipe, loaded on demand) ---------- */
let gestureP = null;
const MP = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21';
function loadGesture() {
  if (gestureP) return gestureP;
  gestureP = (async () => {
    const vision = await import(`${MP}/vision_bundle.mjs`);
    const fs = await vision.FilesetResolver.forVisionTasks(`${MP}/wasm`);
    const opts = d => ({ baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task', delegate: d }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: 0.5, minTrackingConfidence: 0.5 });
    try { return await vision.GestureRecognizer.createFromOptions(fs, opts('GPU')); }
    catch { return await vision.GestureRecognizer.createFromOptions(fs, opts('CPU')); }
  })();
  gestureP.catch(() => { gestureP = null; });
  return gestureP;
}

/* ---------- CAMERA / RECORD ---------- */
async function camera(sc, me) {
  document.body.classList.add('immersive'); view.classList.add('full');
  view.innerHTML = `<div class="immersive-wrap" style="align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center"><div class="empty"><div class="ring">${ico('camera', 's28')}</div><p class="t3">권한을 확인하고 있어요</p><p class="cap">브라우저에 표시된 카메라·마이크 권한 요청에서 ‘허용’을 눌러 주세요.</p></div></div>`;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 1280 } }, audio: { echoCancellation: true, noiseSuppression: true } });
  } catch (e) {
    let audioOnly = false;
    if (e.name === 'NotFoundError' || e.name === 'OverconstrainedError') { try { stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true }); } catch (e2) { e = e2; } }
    if (!stream) return camError(e, sc, me);
  }
  if (!location.hash.startsWith('#shoot')) { stream.getTracks().forEach(t => t.stop()); return; }
  recordUI(sc, me, stream);
}
function camError(e, sc, me) {
  const n = e && e.name;
  const msg = n === 'NotAllowedError' || n === 'SecurityError' ? ['카메라·마이크 권한이 거부되었어요', '촬영하려면 권한이 필요해요. 브라우저 주소창의 자물쇠(또는 사이트 설정)에서 카메라와 마이크를 ‘허용’으로 바꾼 뒤 다시 시도해 주세요. iPhone은 설정 › Safari › 카메라/마이크에서도 확인할 수 있어요.']
    : n === 'NotFoundError' ? ['카메라나 마이크를 찾을 수 없어요', '기기에 카메라·마이크가 연결되어 있는지 확인해 주세요.']
    : n === 'NotReadableError' || n === 'AbortError' ? ['카메라를 사용할 수 없어요', '다른 앱이 카메라를 사용 중일 수 있어요. 다른 앱을 닫고 다시 시도해 주세요.']
    : ['촬영을 시작하지 못했어요', `알 수 없는 오류가 발생했어요${n ? ` (${esc(n)})` : ''}. 페이지를 새로고침한 뒤 다시 시도해 주세요.`];
  view.innerHTML = `<div class="immersive-wrap" style="padding:calc(var(--sat) + 20px) 20px 24px;gap:16px"><div class="empty" style="padding-top:60px"><div class="ring" style="color:var(--err)">${ico('alert', 's28')}</div><p class="t3">${msg[0]}</p><p class="cap">${msg[1]}</p></div>
    <button class="btn" id="eretry">${ico('restart', 's20')} 다시 시도</button><button class="btn ghost" id="eprac">카메라 없이 연습 모드로</button><button class="btn outline" id="eback">촬영 준비로 돌아가기</button></div>`;
  $('#eretry').onclick = () => camera(sc, me);
  $('#eprac').onclick = () => go('practice');
  $('#eback').onclick = () => render();
}
function pickMime() {
  if (!window.MediaRecorder) return '';
  return ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => { try { return MediaRecorder.isTypeSupported(m); } catch { return false; } }) || '';
}
function recordUI(sc, me, stream) {
  const myLines = sc.lines.map((l, i) => ({ ...l, i })).filter(l => l.r === me);
  const st = { phase: 'ready', elapsed: 0, lastTick: 0, chunks: [], rec: null, li: 0, upto: 0, gesture: null, gStart: 0, gLastSeen: 0, cooldown: 0, gStatus: S.settings.gesture ? 'load' : 'off-user', raf: 0, cdT: 0, timerT: 0, alive: true };
  view.innerHTML = `<div class="cam" id="cam">
    <video class="live" id="vid" playsinline muted autoplay></video><div class="camshade"></div>
    <div class="ctop"><span class="pill" id="cstate"></span><span class="gstat" id="gstat"></span>${rpill(sc, me, ` <span class="muted" id="ccount"></span>`)}</div>
    <div class="gest" id="gest" aria-live="polite"></div>
    <div class="cbottom">
      ${S.settings.karaoke ? `<div class="mini-k" id="mk" style="${rc(me)}" role="button" tabindex="0" aria-label="다음 대사로 넘기기"></div>` : ''}
      <div class="cctl">
        <button id="bexit" aria-label="촬영 종료">${ico('close', 's20')}나가기<span class="g">&nbsp;</span></button>
        <button id="bretake">${ico('restart', 's20')}다시 촬영<span class="g">✌️ 브이</span></button>
        <button id="bmain" class="main"></button>
        <button id="bdone">${ico('check', 's20')}완료<span class="g">👍 엄지</span></button>
      </div>
    </div></div>`;
  const vid = $('#vid'); vid.srcObject = stream; vid.play().catch(() => {});
  const mime = pickMime();
  const L = S.settings.karaoke ? makeListener({ onText: t => { const l = myLines[st.li]; if (!l || st.phase !== 'rec') return; const m = matchLen(l.t, t); if (m.upto > st.upto) { st.upto = m.upto; drawK(); } if (m.lastRatio >= 0.85) { st.upto = l.t.length; drawK(); setTimeout(() => { if (myLines[st.li] === l) { nextLine(); } }, 600); } }, onFatal: () => {} }) : null;

  const drawK = () => { const mk = $('#mk'); if (!mk) return; const l = myLines[st.li]; if (!l) { mk.innerHTML = '<p class="cap">내 대사를 모두 마쳤어요. 👍 엄지 또는 ‘완료’로 저장하세요.</p>'; return; } const nx = sc.lines[l.i + 1]; mk.innerHTML = `<p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, me))} — ${esc(l.d)} <span class="muted" style="margin-left:auto">${st.li + 1}/${myLines.length}</span></p><p class="big">${hl(l.t, st.upto)}</p>${nx ? `<p class="mic" style="margin-top:4px"><span style="color:var(--r${nx.r})">다음 · ${esc(rlabel(sc, nx.r))}</span> ${esc(nx.t)}</p>` : ''}<p class="mic" style="margin-top:4px">탭하면 다음 대사로 넘어가요${L ? ' · 말하면 자동 강조' : ''}</p>`; };
  const nextLine = () => { if (st.li < myLines.length) { st.li++; st.upto = 0; L && L.reset(); drawK(); drawTop(); } };
  $('#mk') && ($('#mk').onclick = nextLine);
  const drawTop = () => {
    const p = st.phase;
    $('#cstate').innerHTML = p === 'rec' ? `<i class="live blink"></i>REC ${fmt(st.elapsed)}` : p === 'paused' ? `<i class="live" style="background:var(--warn)"></i>일시정지 ${fmt(st.elapsed)}` : p === 'countdown' ? `<i class="live" style="background:var(--pink)"></i>곧 촬영 시작` : `<i class="live" style="background:var(--t3)"></i>촬영 대기`;
    $('#ccount').textContent = myLines.length ? `${Math.min(st.li + 1, myLines.length)}/${myLines.length}` : '';
    const gs = $('#gstat'); const g = st.gStatus;
    gs.className = 'gstat ' + (g === 'on' ? 'on' : g === 'load' ? 'load' : 'off');
    gs.innerHTML = `<i></i>${g === 'on' ? '제스처 켜짐' : g === 'load' ? '제스처 준비 중' : g === 'off-user' ? '제스처 꺼짐' : '제스처 사용 불가'}`;
    $('#cam').classList.toggle('recording', p === 'rec');
    const bm = $('#bmain');
    bm.innerHTML = p === 'rec' ? `${ico('pause', 's20')}일시정지<span class="g">✊ 주먹</span>` : p === 'paused' ? `${ico('play', 's20')}재개<span class="g">✋ 손바닥</span>` : `${ico('play', 's20')}촬영 시작<span class="g">✋ 손바닥</span>`;
    bm.disabled = p === 'countdown';
    $('#bretake').disabled = !(p === 'rec' || p === 'paused');
    $('#bdone').disabled = !(p === 'rec' || p === 'paused');
  };
  const gestOverlay = html => { $('#gest').innerHTML = html; };
  const idleHint = () => { if (st.phase === 'ready') gestOverlay(`<p class="t3" style="text-shadow:0 2px 12px #000">준비되면 ✋ 손바닥을 보여 주세요</p><p class="cap" style="color:#ddd">또는 아래 ‘촬영 시작’ 버튼을 눌러요</p>`); else if (st.phase === 'paused') gestOverlay(`<p class="t3" style="text-shadow:0 2px 12px #000">일시정지됨</p><p class="cap" style="color:#ddd">✋ 재개 · ✌️ 다시 촬영 · 👍 완료</p>`); else gestOverlay(''); };

  const tick = () => { if (st.phase === 'rec') { const n = performance.now(); st.elapsed += (n - st.lastTick) / 1000; st.lastTick = n; $('#cstate').innerHTML = `<i class="live blink"></i>REC ${fmt(st.elapsed)}`; } };
  st.timerT = setInterval(tick, 250);

  const countdown = (then) => {
    st.phase = 'countdown'; drawTop();
    let n = 3;
    const show = () => gestOverlay(`<div class="countdown">${n}</div><p class="cap" style="color:#eee">${st.rec ? '촬영을 재개해요' : '촬영을 시작해요'}</p>`);
    show();
    st.cdT = setInterval(() => { n--; if (n <= 0) { clearInterval(st.cdT); gestOverlay(''); then(); } else show(); }, 1000);
  };
  const begin = () => {
    st.chunks = []; st.elapsed = 0; st.li = 0; st.upto = 0; drawK();
    if (!window.MediaRecorder) { toast('이 브라우저는 녹화를 지원하지 않아요'); st.phase = 'ready'; drawTop(); idleHint(); return; }
    try { st.rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); }
    catch { try { st.rec = new MediaRecorder(stream); } catch (e) { recFail(); return; } }
    st.rec.ondataavailable = e => { if (e.data && e.data.size) st.chunks.push(e.data); };
    st.rec.onerror = () => recFail();
    try { st.rec.start(1000); } catch { recFail(); return; }
    st.phase = 'rec'; st.lastTick = performance.now(); drawTop(); idleHint(); L && L.start();
    toast('촬영을 시작했어요');
  };
  const recFail = () => { st.phase = 'ready'; st.rec = null; drawTop(); gestOverlay(`<div class="notice err" style="pointer-events:auto;text-align:left">${ico('alert', 's20')}<div><b>녹화에 실패했어요.</b><br>다시 시도하거나, 다른 앱이 카메라를 쓰고 있지 않은지 확인해 주세요.</div></div>`); };
  const pauseRec = () => { if (st.phase !== 'rec') return; tick(); try { st.rec.pause(); } catch {} st.phase = 'paused'; L && L.stop(); drawTop(); idleHint(); toast('일시정지했어요'); };
  const resume = () => { if (st.phase !== 'paused') return; countdown(() => { try { st.rec.resume(); } catch {} st.phase = 'rec'; st.lastTick = performance.now(); drawTop(); idleHint(); L && L.start(); }); };
  const retake = () => { if (!(st.phase === 'rec' || st.phase === 'paused')) return; const r = st.rec; st.rec = null; if (r) { r.ondataavailable = null; r.onstop = null; try { r.stop(); } catch {} } st.chunks = []; st.elapsed = 0; st.li = 0; st.upto = 0; L && L.stop(); st.phase = 'ready'; drawTop(); drawK(); toast('녹화를 지우고 다시 촬영을 준비해요'); countdown(begin); };
  const finishRec = () => {
    if (!(st.phase === 'rec' || st.phase === 'paused')) return;
    tick(); const r = st.rec; const dur = st.elapsed; L && L.stop();
    st.phase = 'stopping'; drawTop(); gestOverlay('<p class="t3">영상을 정리하고 있어요…</p>');
    r.onstop = () => { const type = r.mimeType || mime || 'video/webm'; const blob = new Blob(st.chunks, { type }); stopAll(); if (!blob.size) { toast('녹화된 영상이 없어요. 다시 촬영해 주세요.'); go('shoot'); return; } review(sc, me, blob, dur); };
    try { r.stop(); } catch { recFail(); }
  };
  const mainAction = () => { if (st.phase === 'ready') countdown(begin); else if (st.phase === 'rec') pauseRec(); else if (st.phase === 'paused') resume(); };
  $('#bmain').onclick = mainAction;
  $('#bretake').onclick = retake;
  $('#bdone').onclick = finishRec;
  $('#bexit').onclick = () => { if (st.phase === 'rec' || st.phase === 'paused') { pauseRec(); confirmBox('촬영을 그만둘까요?', '지금까지 녹화한 영상은 저장되지 않아요. 저장하려면 ‘완료’를 눌러 주세요.', '나가기', () => { stopAll(); go('shoot'); }, true); } else { stopAll(); go('shoot'); } };

  const ACT = { Open_Palm: () => st.phase === 'ready' ? countdown(begin) : resume(), Closed_Fist: pauseRec, Victory: retake, Thumb_Up: finishRec };
  const allowed = g => ({ ready: ['Open_Palm'], rec: ['Closed_Fist', 'Victory', 'Thumb_Up'], paused: ['Open_Palm', 'Victory', 'Thumb_Up'] }[st.phase] || []).includes(g);
  const HOLD = 1000;
  const ringHTML = (g, p) => { const C = 2 * Math.PI * 54; return `<div class="gring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" stroke="rgba(255,255,255,.18)" stroke-width="6" fill="none"/><circle cx="60" cy="60" r="54" stroke="url(#gg)" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}"/><defs><linearGradient id="gg"><stop offset="0" stop-color="#F348A0"/><stop offset="1" stop-color="#FF8A3D"/></linearGradient></defs></svg><div class="core"><span style="font-size:44px">${g.e}</span></div></div><p class="t3" style="text-shadow:0 2px 12px #000">${g.n} 인식 중</p><p class="cap" style="color:#eee">1초 유지하면 ‘${g.a.split(' · ')[0]}’ 실행</p>`; };
  const onGesture = (name, now) => {
    if (!st.alive) return;
    if (now < st.cooldown || st.phase === 'countdown' || st.phase === 'stopping') { st.gesture = null; return; }
    if (name && allowed(name)) {
      if (st.gesture !== name) { st.gesture = name; st.gStart = now; }
      st.gLastSeen = now;
      const p = Math.min(1, (now - st.gStart) / HOLD);
      gestOverlay(ringHTML(GNAME[name], p));
      if (p >= 1) { st.gesture = null; st.cooldown = now + 1500; gestOverlay(`<p class="t3" style="text-shadow:0 2px 12px #000">${GNAME[name].e} ${GNAME[name].n} 인식 완료</p>`); try { navigator.vibrate && navigator.vibrate(40); } catch {} ACT[name](); }
    } else if (st.gesture && now - st.gLastSeen > 300) { st.gesture = null; idleHint(); }
  };
  const loop = (rec) => {
    let lastT = 0;
    const f = () => {
      if (!st.alive) return;
      const now = performance.now();
      if (now - lastT > 90 && vid.readyState >= 2) {
        lastT = now;
        try { const r = rec.recognizeForVideo(vid, now); const c = r.gestures && r.gestures[0] && r.gestures[0][0]; onGesture(c && c.score > 0.6 && c.categoryName !== 'None' ? c.categoryName : null, now); } catch {}
      }
      st.raf = requestAnimationFrame(f);
    };
    f();
  };
  if (S.settings.gesture) {
    const to = setTimeout(() => { if (st.gStatus === 'load') toast('제스처 모델을 불러오는 중이에요. 그동안 버튼으로 촬영할 수 있어요.'); }, 6000);
    loadGesture().then(rec => { clearTimeout(to); if (!st.alive) return; st.gStatus = 'on'; drawTop(); loop(rec); }).catch(() => { clearTimeout(to); if (!st.alive) return; st.gStatus = 'fail'; drawTop(); toast('제스처 인식을 불러오지 못했어요. 버튼으로 촬영해 주세요.'); });
  }
  const stopAll = () => { st.alive = false; cancelAnimationFrame(st.raf); clearInterval(st.cdT); clearInterval(st.timerT); L && L.stop(); stream.getTracks().forEach(t => t.stop()); };
  cleanup = () => { if (st.rec && st.rec.state !== 'inactive') { st.rec.ondataavailable = null; st.rec.onstop = null; try { st.rec.stop(); } catch {} } stopAll(); };
  document.addEventListener('visibilitychange', function vis() { if (!st.alive) { document.removeEventListener('visibilitychange', vis); return; } if (document.hidden && st.phase === 'rec') pauseRec(); });
  drawTop(); drawK(); idleHint();
}
function review(sc, me, blob, dur) {
  const url = URL.createObjectURL(blob);
  view.innerHTML = `<div class="immersive-wrap" style="padding:calc(var(--sat) + 10px) 16px calc(16px + var(--sab));gap:14px">
    <div class="between"><button class="icbtn" id="rx" aria-label="닫기">${ico('close', 's20')}</button><span class="pill"><i class="live" style="background:var(--ok)"></i>촬영 완료 · ${fmt(dur)}</span>${rpill(sc, me)}</div>
    <div class="preview"><video id="pv" src="${url}" controls playsinline></video></div>
    <div><p class="t3">${esc(sc.title)}</p><p class="cap">${esc(rlabel(sc, me))} · ${(blob.size / 1048576).toFixed(1)}MB · 이 기기에만 저장돼요</p></div>
    <div class="row"><button class="btn ghost" id="rre">${ico('restart', 's20')} 다시 촬영</button><button class="btn" id="rsave">${ico('save', 's20')} 저장</button></div>
    <div class="row"><button class="btn outline sm" id="rdraft">임시 저장</button><button class="btn outline sm" id="rdl">기기에 내려받기</button><button class="btn outline sm" id="rdel" style="color:var(--err)">버리기</button></div>
  </div>`;
  let handled = false;
  const store = async status => {
    if (handled) return; handled = true;
    const id = 't' + Date.now().toString(36);
    try { await idb.put(id, blob); } catch { handled = false; toast('저장 공간이 부족하거나 저장소를 쓸 수 없어 저장하지 못했어요. ‘기기에 내려받기’를 이용해 주세요.'); return; }
    S.takes.unshift({ id, sceneId: sc.id, role: me, dur: Math.round(dur), size: blob.size, type: blob.type, at: Date.now(), status }); save();
    toast(status === 'saved' ? '테이크를 저장했어요' : '임시 저장했어요');
    go(status === 'saved' ? 'my-takes' : 'my-drafts');
  };
  $('#rsave').onclick = () => store('saved');
  $('#rdraft').onclick = () => store('draft');
  $('#rre').onclick = () => { URL.revokeObjectURL(url); go('shoot'); setTimeout(() => $('#sgo')?.click(), 50); };
  $('#rdl').onclick = () => { const a = document.createElement('a'); a.href = url; a.download = `scenemate-${sc.id}-${me}.${blob.type.includes('mp4') ? 'mp4' : 'webm'}`; document.body.appendChild(a); a.click(); a.remove(); };
  const discard = () => confirmBox('이 테이크를 버릴까요?', '저장하지 않은 영상은 복구할 수 없어요.', '버리기', () => { handled = true; URL.revokeObjectURL(url); go('shoot'); }, true);
  $('#rdel').onclick = discard;
  $('#rx').onclick = () => handled ? go('shoot') : discard();
  cleanup = () => { setTimeout(() => URL.revokeObjectURL(url), 1000); };
}

/* ---------- COLLAB ---------- */
const postStatus = p => { const a = appFor(p.id); if (p.mine) return p.closed || !p.open.length ? ['모집 마감', ''] : ['내 모집 · 모집 중', 'purple']; if (a) return ['참여 신청함', 'ok']; if (!p.open.length) return ['모집 완료', '']; if (p.due <= 1) return [`마감 임박 D-${p.due}`, 'warn']; return [`모집 중 D-${p.due}`, 'pink']; };
const DEMO_BANNER = `<div class="demo">${ico('info', 's16')}<span>데모 모드 · 서버가 연결되지 않아 모집 글과 신청 내역은 이 기기 브라우저에만 저장돼요. 다른 사용자에게 전달되지 않아요.</span></div>`;
function slotsHTML(p, sc) {
  const a = appFor(p.id);
  return `<div class="slots">${sc.roles.map(r => {
    const name = p.filled[r.k];
    if (name) return `<div class="slot filled" style="${posterStyle(sc)};${rc(r.k)}"><div class="poster" style="position:absolute;inset:0;border-radius:0"></div>${FIGURE}<span class="rpill"><i class="rdot"></i>${r.k} · ${esc(r.name)} · ${esc(name)}</span></div>`;
    if (a && a.role === r.k) return `<div class="slot mine" style="${rc(r.k)}"><span class="plus">${ico('check', 's18')}</span><span class="rlabel"><i class="rdot"></i>${r.k} · ${esc(r.name)}</span><span class="mic" style="color:var(--t1)">내가 신청함</span></div>`;
    if (p.open.includes(r.k) && !p.closed) return `<div class="slot open" style="${rc(r.k)}"><span class="plus">${ico('plus', 's18')}</span><span class="rlabel"><i class="rdot"></i>${r.k} · ${esc(r.name)}</span><span class="mic">이 역할이 비어 있어요</span></div>`;
    return `<div class="slot open" style="${rc(r.k)};opacity:.5"><span class="rlabel"><i class="rdot"></i>${r.k} · ${esc(r.name)}</span><span class="mic">모집 안 함</span></div>`;
  }).join('')}</div>`;
}
const postCard = p => { const sc = scene(p.sceneId); const [lbl, tone] = postStatus(p); return `<a class="card post" href="#post-${p.id}">${slotsHTML(p, sc)}<div class="between"><p class="t3">${esc(sc.title)}</p><span class="tag ${tone}">${lbl}</span></div><div class="row"><span class="avs">${esc(p.host[0])}</span><p class="cap grow">${esc(p.host)} · ${sc.genre} ${sc.people}인 · 대사 ${sc.lines.length}개</p>${p.open.length && !p.closed ? `<span class="mic">빈 배역 ${p.open.length}</span>` : ''}</div></a>`; };
let collabTab = 'join', collabF = '전체';
routes.collab = () => {
  const posts = allPosts().filter(p => !p.mine);
  const waiting = posts.filter(p => p.open.length).length;
  const F = { 전체: () => true, '마감 임박': p => p.open.length && p.due <= 2, '2인': p => scene(p.sceneId).people === 2, '3인 이상': p => scene(p.sceneId).people >= 3, '신청한 글': p => appFor(p.id) };
  view.innerHTML = `<div class="stack" style="gap:18px">
    <div class="page-head"><h1 class="t1">협업</h1><div class="row" style="gap:8px"><a class="icbtn" href="#write" aria-label="모집 글 작성">${ico('plus', 's20')}</a><button class="icbtn" id="cbell" aria-label="알림">${ico('bell', 's20')}</button></div></div>
    <div class="seg" role="tablist"><button class="${collabTab === 'join' ? 'on' : ''}" data-ct="join" role="tab">참여하기</button><button class="${collabTab === 'mine' ? 'on' : ''}" data-ct="mine" role="tab">내 모집 ${S.myPosts.length}</button></div>
    ${DEMO_BANNER}
    <div id="cbody"></div></div>`;
  $$('[data-ct]').forEach(b => b.onclick = () => { collabTab = b.dataset.ct; routes.collab(); });
  $('#cbell').onclick = notifSheet;
  const cb = $('#cbody');
  if (collabTab === 'join') {
    const list = posts.filter(F[collabF]);
    cb.innerHTML = `<div class="stack" style="gap:16px"><div class="banner"><div class="grow"><p class="t3">상대역을 기다리는 장면 ${waiting}개</p><p class="cap" style="color:rgba(255,255,255,.85)">상대 영상에 맞춰 내 차례만 연기하면 돼요</p></div><span class="icbtn" style="background:rgba(255,255,255,.2)">${ico('users', 's20')}</span></div>
      <div class="hs" style="gap:8px">${Object.keys(F).map(k => `<button class="chip ${collabF === k ? 'on' : ''}" data-cf="${k}">${k}</button>`).join('')}</div>
      ${list.length ? `<div class="stack" style="gap:14px">${list.map(postCard).join('')}</div>` : `<div class="empty"><div class="ring">${ico('users', 's28')}</div><p class="t3">해당하는 모집 글이 없어요</p><button class="btn sm ghost" style="width:auto" data-cf="전체">전체 보기</button></div>`}</div>`;
    $$('[data-cf]', cb).forEach(b => b.onclick = () => { collabF = b.dataset.cf; routes.collab(); });
  } else {
    cb.innerHTML = S.myPosts.length ? `<div class="stack" style="gap:14px">${S.myPosts.map(p => postCard({ ...p, mine: true })).join('')}<a class="btn ghost" href="#write">${ico('plus', 's20')} 새 모집 글 작성</a></div>`
      : `<div class="empty"><div class="ring">${ico('userPlus', 's28')}</div><p class="t3">아직 작성한 모집 글이 없어요</p><p class="cap">내가 맡은 배역을 정하고, 함께할 상대역을 모집해 보세요.</p><a class="btn sm" style="width:auto" href="#write">모집 글 작성하기</a></div>`;
  }
};
routes.post = id => {
  const p = allPosts().find(x => x.id === id); if (!p) return go('collab');
  const sc = scene(p.sceneId); const a = appFor(p.id); const [lbl, tone] = postStatus(p);
  view.innerHTML = `<div class="stack" style="gap:18px">
    <div class="page-head"><button class="icbtn" id="pb" aria-label="뒤로">${ico('back', 's20')}</button><span class="tag ${tone}">${lbl}</span></div>
    <div><p class="ovl" style="color:var(--t3)">${sc.genre} · ${sc.people}인 · ${sc.level}</p><h1 class="t1">${esc(sc.title)}</h1></div>
    ${slotsHTML(p, sc)}
    <div class="card"><div class="row" style="margin-bottom:8px"><span class="avs">${esc(p.host[0])}</span><p class="lbl">${esc(p.host)}${p.mine ? ' (나)' : ''}</p><span class="mic" style="margin-left:auto">${p.open.length && !p.closed ? `마감 D-${p.due}` : '모집 종료'}</span></div><p class="cap" style="color:var(--t1)">${esc(p.note)}</p></div>
    <p class="cap">${esc(sc.synopsis)}</p>
    ${DEMO_BANNER}
    <div id="pact"></div>
    <a class="btn ghost" href="#scene-${sc.id}">대본과 배역 정보 보기</a></div>`;
  $('#pb').onclick = () => history.length > 1 ? history.back() : go('collab');
  const act = $('#pact');
  if (p.mine) {
    act.innerHTML = `<div class="row">${!p.closed && p.open.length ? '<button class="btn ghost" id="pclose">모집 마감하기</button>' : ''}<button class="btn danger" id="pdel">모집 글 삭제</button></div>`;
    $('#pclose') && ($('#pclose').onclick = () => { const m = S.myPosts.find(x => x.id === id); m.closed = true; save(); toast('모집을 마감했어요'); routes.post(id); });
    $('#pdel').onclick = () => confirmBox('모집 글을 삭제할까요?', '삭제한 글은 복구할 수 없어요.', '삭제', () => { S.myPosts = S.myPosts.filter(x => x.id !== id); save(); toast('모집 글을 삭제했어요'); collabTab = 'mine'; go('collab'); }, true);
  } else if (a) {
    act.innerHTML = `<div class="notice info">${ico('check', 's20')}<div><b>${esc(rlabel(sc, a.role))} 역할로 참여 신청했어요.</b><br>${ago(a.at)} · 승인 대기 (데모 상태로, 실제 상대에게 전달되지 않아요)</div></div><div class="row" style="margin-top:12px"><button class="btn ghost" id="pcancel">신청 취소</button><button class="btn" id="ppr">내 배역 연습하기</button></div>`;
    $('#pcancel').onclick = () => confirmBox('참여 신청을 취소할까요?', '', '신청 취소', () => { S.apps = S.apps.filter(x => x.postId !== id); save(); toast('참여 신청을 취소했어요'); routes.post(id); });
    $('#ppr').onclick = () => { S.pick = { sceneId: sc.id, role: a.role }; save(); go('practice'); };
  } else if (p.open.length && !p.closed) {
    act.innerHTML = `<p class="lbl" style="margin-bottom:10px">참여할 빈 배역을 선택하세요</p><div class="grid2" style="margin-bottom:12px">${p.open.map(k => { const r = role(sc, k); return `<button class="rcard empty-role" style="${rc(k)}" data-ap="${k}"><span class="chk">${ico('check', 's16')}</span><span class="rav">${k}</span><span class="bm" style="font-weight:700">${esc(r.name)}</span><span class="cap">${esc(r.desc)}</span></button>`; }).join('')}</div><button class="btn" id="papply" disabled>참여 신청하기</button>`;
    let pick = p.open.length === 1 ? p.open[0] : null;
    const upd = () => { $$('[data-ap]').forEach(b => { b.classList.toggle('on', b.dataset.ap === pick); b.classList.toggle('empty-role', b.dataset.ap !== pick); }); $('#papply').disabled = !pick; if (pick) $('#papply').textContent = `${rlabel(sc, pick)} 역할로 참여 신청`; };
    $$('[data-ap]').forEach(b => b.onclick = () => { pick = b.dataset.ap; upd(); });
    upd();
    $('#papply').onclick = () => sheet(`<h2 class="t3">참여 신청</h2><p class="cap">${rpill(sc, pick)} 역할로 「${esc(sc.title)}」에 참여해요.</p><label class="field"><span>호스트에게 한마디 (선택)</span><textarea id="amsg" maxlength="120" placeholder="예) 담담한 톤으로 맞춰 볼게요!"></textarea></label><div class="demo">${ico('info', 's16')}<span>데모 모드라 신청은 이 기기에만 기록되고 ${esc(p.host)}님에게 전달되지 않아요.</span></div><div class="row"><button class="btn ghost" data-close>취소</button><button class="btn" id="aok">신청하기</button></div>`, {
      onMount: (el, close) => { $('#aok', el).onclick = () => { S.apps.unshift({ postId: id, role: pick, msg: $('#amsg', el).value.slice(0, 120), at: Date.now() }); save(); close(); toast('참여 신청을 완료했어요 (데모)'); routes.post(id); }; }
    });
  } else {
    act.innerHTML = `<div class="notice">${ico('info', 's20')}<div>모든 배역이 채워져 모집이 끝났어요.</div></div>`;
  }
};
routes.write = () => {
  let sc = (scene(S.pick?.sceneId)?.people > 1 && scene(S.pick.sceneId)) || D.scenes.find(s => s.people > 1);
  let mine = sc.roles[0].k;
  const draw = () => {
    const others = sc.roles.filter(r => r.k !== mine);
    view.innerHTML = `<div class="stack" style="gap:18px">
      <div class="page-head"><button class="icbtn" id="wb" aria-label="뒤로">${ico('back', 's20')}</button><h1 class="t3">협업 모집 글 작성</h1><span style="width:44px"></span></div>
      ${DEMO_BANNER}
      <form id="wf" class="stack" style="gap:16px">
        <label class="field"><span>장면</span><select id="wsc">${D.scenes.filter(s => s.people > 1).map(s => `<option value="${s.id}" ${s.id === sc.id ? 'selected' : ''}>${esc(s.title)} · ${s.people}인</option>`).join('')}</select></label>
        <div class="field"><span>내가 맡을 배역</span><div class="grid2">${sc.roles.map(r => `<button type="button" class="rcard ${mine === r.k ? 'on' : ''}" style="${rc(r.k)};min-height:96px" data-mr="${r.k}"><span class="chk">${ico('check', 's16')}</span><span class="rav">${r.k}</span><span class="lbl">${esc(r.name)}</span></button>`).join('')}</div></div>
        <div class="field"><span>모집할 배역</span>${others.map(r => `<label class="check" style="${rc(r.k)}"><input type="checkbox" name="open" value="${r.k}" checked><span class="rlabel"><i class="rdot"></i>${r.k} · ${esc(r.name)}</span><span class="mic" style="margin-left:auto">${esc(r.desc)}</span></label>`).join('')}</div>
        <label class="field"><span>모집 기간</span><select id="wdue"><option value="1">1일</option><option value="3" selected>3일</option><option value="7">7일</option></select></label>
        <label class="field"><span>모집 안내</span><textarea id="wnote" maxlength="200" placeholder="원하는 톤, 촬영 방식 등을 적어 주세요" required></textarea></label>
        <button class="btn" type="submit">모집 글 게시하기</button>
      </form></div>`;
    $('#wb').onclick = () => history.length > 1 ? history.back() : go('collab');
    $('#wsc').onchange = e => { sc = scene(e.target.value); mine = sc.roles[0].k; draw(); };
    $$('[data-mr]').forEach(b => b.onclick = () => { mine = b.dataset.mr; draw(); });
    $('#wf').onsubmit = e => {
      e.preventDefault();
      const open = $$('input[name=open]:checked').map(i => i.value);
      const note = $('#wnote').value.trim();
      if (!open.length) { toast('모집할 배역을 하나 이상 선택해 주세요'); return; }
      if (!note) { toast('모집 안내를 입력해 주세요'); $('#wnote').focus(); return; }
      const id = 'm' + Date.now().toString(36);
      S.myPosts.unshift({ id, sceneId: sc.id, host: S.profile.name, filled: { [mine]: S.profile.name }, open, due: +$('#wdue').value, note, at: Date.now() });
      save(); collabTab = 'mine'; toast('모집 글을 게시했어요 (이 기기에만 표시)'); go('post-' + id);
    };
  };
  draw();
};

/* ---------- MY ---------- */
routes.my = sub => {
  if (sub && MY[sub]) return MY[sub]();
  const practiced = Object.values(S.progress).reduce((a, p) => a + (p.practiced || 0), 0);
  const saved = S.takes.filter(t => t.status === 'saved').length, drafts = S.takes.filter(t => t.status === 'draft').length + Object.keys(S.progress).length;
  view.innerHTML = `<div class="stack" style="gap:20px">
    <div class="page-head"><h1 class="t1">마이</h1><div class="row" style="gap:8px"><a class="icbtn" href="#settings" aria-label="설정">${ico('settings', 's20')}</a></div></div>
    <div class="prof"><div class="av">${esc(S.profile.name.slice(-2, -1) || S.profile.name[0])}</div><div class="grow"><p class="t2">${esc(S.profile.name)}</p><p class="mic">@harin.acts · 데모 프로필</p><p class="cap">${esc(S.profile.bio)}</p></div></div>
    <div class="row"><button class="btn ghost sm" id="pedit">프로필 편집</button><a class="btn sm" href="#my-takes">${ico('film', 's18')} 내 테이크</a></div>
    <div class="grid3"><div class="stat"><b>${practiced}</b><span class="mic">연습 완료</span></div><div class="stat"><b>${saved}</b><span class="mic">저장 테이크</span></div><div class="stat"><b>${S.apps.length + S.myPosts.length}</b><span class="mic">협업</span></div></div>
    <div class="menu">
      <a href="#my-drafts">${ico('clock', 's20')}임시 저장 · 진행 중<span class="n">${drafts}</span>${ico('chev', 's18')}</a>
      <a href="#my-takes">${ico('film', 's20')}촬영 테이크<span class="n">${saved}</span>${ico('chev', 's18')}</a>
      <a href="#my-collab">${ico('users', 's20')}협업 참여 내역<span class="n">${S.apps.length}</span>${ico('chev', 's18')}</a>
      <a href="#collab" id="tomine">${ico('userPlus', 's20')}내 협업 모집 관리<span class="n">${S.myPosts.length}</span>${ico('chev', 's18')}</a>
      <a href="#my-saved">${ico('bookmark', 's20')}저장한 장면 · 대본<span class="n">${S.bookmarks.length}</span>${ico('chev', 's18')}</a>
      <a href="#settings">${ico('settings', 's20')}설정 · 데이터 관리<span class="n"></span>${ico('chev', 's18')}</a>
    </div>
    <p class="mic">기록은 이 기기 브라우저에 저장되어 새로고침 후에도 유지돼요.</p></div>`;
  $('#tomine').onclick = () => { collabTab = 'mine'; };
  $('#pedit').onclick = () => sheet(`<h2 class="t3">프로필 편집</h2><label class="field"><span>이름</span><input id="pn" maxlength="12" value="${esc(S.profile.name)}"></label><label class="field"><span>소개</span><input id="pbio" maxlength="40" value="${esc(S.profile.bio)}"></label><div class="row"><button class="btn ghost" data-close>취소</button><button class="btn" id="pok">저장</button></div>`, { onMount: (el, close) => { $('#pok', el).onclick = () => { const n = $('#pn', el).value.trim(); if (!n) { toast('이름을 입력해 주세요'); return; } S.profile = { name: n, bio: $('#pbio', el).value.trim() }; save(); close(); routes.my(); toast('프로필을 저장했어요'); }; } });
};
const subHead = t => `<div class="page-head"><a class="icbtn" href="#my" aria-label="마이로">${ico('back', 's20')}</a><h1 class="t3">${t}</h1><span style="width:44px"></span></div>`;
const takeRow = t => { const sc = scene(t.sceneId); return sc ? `<div class="take" data-t="${t.id}"><div class="th"><div class="poster" style="position:absolute;inset:0;${posterStyle(sc)}"></div><span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff">${ico('play', 's20')}</span></div><div class="grow"><p class="bm" style="font-weight:700">${esc(sc.title)}</p><p class="rlabel" style="${rc(t.role)}"><i class="rdot"></i>${esc(rlabel(sc, t.role))}</p><p class="mic">${fmt(t.dur)} · ${(t.size / 1048576).toFixed(1)}MB · ${ago(t.at)}</p></div><button class="icbtn" data-play="${t.id}" aria-label="재생">${ico('eye', 's20')}</button></div>` : ''; };
function bindTakes() {
  $$('[data-play]').forEach(b => b.onclick = async () => {
    const t = S.takes.find(x => x.id === b.dataset.play); const sc = scene(t.sceneId);
    let blob; try { blob = await idb.get(t.id); } catch {}
    if (!blob) { toast('영상 파일을 찾을 수 없어요. 브라우저 데이터가 지워졌을 수 있어요.'); return; }
    const url = URL.createObjectURL(blob);
    sheet(`<div class="between"><p class="t3">${esc(sc.title)}</p><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div><div class="preview"><video src="${url}" controls playsinline autoplay></video></div><p class="cap">${rpill(sc, t.role)} · ${fmt(t.dur)} · ${t.status === 'saved' ? '저장됨' : '임시 저장'}</p>
      <div class="row">${t.status === 'draft' ? '<button class="btn sm" id="tsave">저장으로 옮기기</button>' : ''}<button class="btn sm ghost" id="tdl">내려받기</button><button class="btn sm danger" id="tdel">삭제</button></div>`, {
      onMount: (el, close) => {
        $('#tdl', el).onclick = () => { const a = document.createElement('a'); a.href = url; a.download = `scenemate-${t.sceneId}-${t.role}.${(t.type || '').includes('mp4') ? 'mp4' : 'webm'}`; document.body.appendChild(a); a.click(); a.remove(); };
        $('#tsave', el) && ($('#tsave', el).onclick = () => { t.status = 'saved'; save(); close(); toast('테이크를 저장했어요'); render(); });
        $('#tdel', el).onclick = () => { close(); confirmBox('테이크를 삭제할까요?', '삭제한 영상은 복구할 수 없어요.', '삭제', async () => { try { await idb.del(t.id); } catch {} S.takes = S.takes.filter(x => x.id !== t.id); save(); toast('삭제했어요'); render(); }, true); };
      }
    });
  });
}
const emptyBox = (icon, t, d, href, cta) => `<div class="empty"><div class="ring">${ico(icon, 's28')}</div><p class="t3">${t}</p><p class="cap">${d}</p>${href ? `<a class="btn sm" style="width:auto" href="${href}">${cta}</a>` : ''}</div>`;
const MY = {
  takes: () => { const list = S.takes.filter(t => t.status === 'saved'); view.innerHTML = `<div class="stack" style="gap:14px">${subHead('촬영 테이크')}${list.length ? list.map(takeRow).join('') : emptyBox('film', '저장한 테이크가 없어요', '촬영 후 ‘저장’을 누르면 여기에 모여요.', '#shoot', '촬영하러 가기')}<p class="mic">영상은 이 기기 브라우저(IndexedDB)에만 보관되며 업로드되지 않아요.</p></div>`; bindTakes(); },
  drafts: () => {
    const takes = S.takes.filter(t => t.status === 'draft');
    const prog = Object.entries(S.progress).filter(([id]) => scene(id));
    view.innerHTML = `<div class="stack" style="gap:14px">${subHead('임시 저장 · 진행 중')}
      <h2 class="lbl muted">임시 저장 테이크 ${takes.length}</h2>${takes.length ? takes.map(takeRow).join('') : '<p class="cap">임시 저장한 테이크가 없어요.</p>'}
      <h2 class="lbl muted" style="margin-top:8px">진행 중인 연습 ${prog.length}</h2>
      ${prog.length ? prog.map(([id, p]) => { const sc = scene(id); return `<div class="card stack" style="gap:10px"><div class="between"><div><p class="bm" style="font-weight:700">${esc(sc.title)}</p><p class="rlabel" style="${rc(p.role)}"><i class="rdot"></i>${esc(rlabel(sc, p.role))}</p></div><span class="mic">${ago(p.at)}</span></div><div class="pbar"><i style="width:${Math.round(p.idx / sc.lines.length * 100)}%"></i></div><div class="between mic"><span>${p.idx}/${sc.lines.length} 대사 · 완료 ${p.practiced || 0}회</span></div><div class="row"><button class="btn sm" data-pc="${id}">이어서 연습</button><button class="btn sm ghost" data-px="${id}">기록 삭제</button></div></div>`; }).join('') : '<p class="cap">진행 중인 연습이 없어요.</p>'}</div>`;
    bindTakes();
    $$('[data-pc]').forEach(b => b.onclick = () => { S.pick = { sceneId: b.dataset.pc, role: S.progress[b.dataset.pc].role }; save(); go('practice'); });
    $$('[data-px]').forEach(b => b.onclick = () => { delete S.progress[b.dataset.px]; save(); toast('연습 기록을 삭제했어요'); MY.drafts(); });
  },
  collab: () => {
    view.innerHTML = `<div class="stack" style="gap:14px">${subHead('협업 참여 내역')}${DEMO_BANNER}${S.apps.length ? S.apps.map(a => { const p = allPosts().find(x => x.id === a.postId); const sc = p && scene(p.sceneId); return sc ? `<a class="card row" href="#post-${p.id}"><div class="poster" style="width:48px;height:60px;${posterStyle(sc)}"></div><div class="grow"><p class="bm" style="font-weight:700">${esc(sc.title)}</p><p class="rlabel" style="${rc(a.role)}"><i class="rdot"></i>${esc(rlabel(sc, a.role))} 참여 신청</p><p class="mic">${ago(a.at)} · 호스트 ${esc(p.host)}</p></div><span class="tag warn">승인 대기</span></a>` : ''; }).join('') : emptyBox('users', '참여 신청한 협업이 없어요', '협업 탭에서 빈 배역에 참여해 보세요.', '#collab', '협업 둘러보기')}</div>`;
  },
  saved: () => { const list = S.bookmarks.map(scene).filter(Boolean); view.innerHTML = `<div class="stack" style="gap:12px">${subHead('저장한 장면 · 대본')}${list.length ? list.map(scard).join('') : emptyBox('bookmark', '저장한 장면이 없어요', '장면 상세에서 북마크를 누르면 여기에 모여요.', '#explore', '장면 탐색하기')}</div>`; }
};
routes.settings = () => {
  view.innerHTML = `<div class="stack" style="gap:16px">
    <div class="page-head"><a class="icbtn" href="#my" aria-label="마이로">${ico('back', 's20')}</a><h1 class="t3">설정</h1><span style="width:44px"></span></div>
    <h2 class="lbl muted">연습 · 촬영</h2>
    <label class="switch"><span><span class="lbl">상대역 대사 음성으로 읽기</span><br><span class="mic">연습 모드에서 기기 음성(TTS)으로 상대 대사를 읽어요</span></span><input type="checkbox" id="st-tts" ${S.settings.tts ? 'checked' : ''}></label>
    <label class="switch"><span><span class="lbl">제스처 인식 기본 사용</span><br><span class="mic">꺼도 버튼으로 모든 촬영 기능을 쓸 수 있어요</span></span><input type="checkbox" id="st-g" ${S.settings.gesture ? 'checked' : ''}></label>
    <label class="switch"><span><span class="lbl">촬영 중 대사 자막</span></span><input type="checkbox" id="st-k" ${S.settings.karaoke ? 'checked' : ''}></label>
    <h2 class="lbl muted">권한 상태</h2>
    <div class="menu" id="perm"><div style="padding:16px" class="cap">확인 중…</div></div>
    <div class="card cap">${ico('lock', 's16')} 카메라·마이크는 촬영 시작 버튼이나 음성 연습을 선택했을 때만 요청해요. 녹화물은 이 기기에만 저장되며 업로드·공개되지 않아요.</div>
    <h2 class="lbl muted">데이터</h2>
    <div class="card cap">현재 테이크 ${S.takes.length}개 · 협업 신청 ${S.apps.length}건 · 모집 글 ${S.myPosts.length}개 · 저장한 장면 ${S.bookmarks.length}개</div>
    <button class="btn danger" id="reset">데모 데이터 초기화</button>
    <p class="mic">SCENE MATE 데모 · 협업 기능은 서버 없이 이 기기 브라우저에서만 동작해요. 장면·대본·사용자 이름은 데모용 예시예요.</p></div>`;
  $('#st-tts').onchange = e => { S.settings.tts = e.target.checked; save(); };
  $('#st-g').onchange = e => { S.settings.gesture = e.target.checked; save(); };
  $('#st-k').onchange = e => { S.settings.karaoke = e.target.checked; save(); };
  $('#reset').onclick = () => confirmBox('데모 데이터를 초기화할까요?', '저장한 테이크 영상, 연습 기록, 협업 신청·모집 글, 북마크가 모두 지워지고 처음 상태로 돌아가요.', '초기화', async () => { try { await idb.clear(); } catch {} try { localStorage.removeItem(KEY); } catch {} S = fresh(); save(); toast('데모 데이터를 초기화했어요'); go('home'); }, true);
  (async () => {
    const q = async n => { try { return (await navigator.permissions.query({ name: n })).state; } catch { return 'unknown'; } };
    const L = { granted: ['허용됨', 'ok'], denied: ['거부됨', 'rec'], prompt: ['요청 전', ''], unknown: ['확인 불가', ''] };
    const [c, m] = await Promise.all([q('camera'), q('microphone')]);
    const el = $('#perm'); if (!el) return;
    el.innerHTML = [['카메라', c, 'camera'], ['마이크', m, 'mic'], ['음성 인식', SR ? 'granted-x' : 'none', 'wave'], ['제스처 인식', 'gesture', 'hand']].map(([n, s, i]) => { const [l, t] = s === 'granted-x' ? ['지원됨', 'ok'] : s === 'none' ? ['미지원 · 탭 연습 사용', 'warn'] : s === 'gesture' ? ['촬영 시 불러옴', ''] : L[s] || L.unknown; return `<div class="row" style="min-height:52px;padding:0 16px;border-bottom:1px solid var(--line)">${ico(i, 's20')}<span class="lbl grow">${n}</span><span class="tag ${t}">${l}</span></div>`; }).join('');
  })();
};

render();
})();

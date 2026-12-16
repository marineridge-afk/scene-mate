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
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 19h14"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17v.2"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  voice: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>',
  aperture: '<circle cx="12" cy="12" r="9"/><path d="M12 3v6M20 8l-5 3M19 17l-5-3M12 21v-6M4 16l5-3M5 7l5 3"/>'
};
const ico = (n, c = '') => `<span class="ic ${c}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg></span>`;
$$('[data-i]').forEach(el => { el.outerHTML = ico(el.dataset.i); });
/* 제스처 아이콘: 노란색 손동작 이모지 (실제 인식 제스처와 같은 손 모양) */
const GE = { Open_Palm: '✋', Closed_Fist: '✊', Victory: '✌️', Thumb_Up: '👍', Pointing_Up: '☝️', Swipe: '☝️', Pinch: '🤏', PinchMove: '🤏', OK: '👌' };
const gem = (k, cls = '') => `<span class="gem ${cls}" aria-hidden="true">${GE[k] || ''}</span>`;
/* 제스처 인식 원: 기본 테두리 #444 · 진행/완료 #A78BFA · 시계 방향. p = 실제 유지 시간 기반 진행률(0~1) */
const ringBox = (center, p = 0, cls = '') => `<div class="gring ${cls}"><svg viewBox="0 0 112 112" aria-hidden="true"><circle class="trk" cx="56" cy="56" r="51" pathLength="100"/><circle class="prg" cx="56" cy="56" r="51" pathLength="100" style="stroke-dashoffset:${(100 - p * 100).toFixed(1)}"/></svg>${center}</div>`;

/* ---------- storage ---------- */
const KEY = 'scenemate.v2';
const fresh = () => ({ bookmarks: ['c-fbXjsgmYbfY'], recent: [], progress: { 'c-r6Ka0xvfjPk': { role: 'A', practiced: 3, at: Date.now() - 864e5 } }, takes: [], apps: [], myPosts: [], pick: null, profile: { name: '윤하린', bio: '감정 연기를 연습하는 배우 지망생' }, settings: { gesture: true, karaoke: true } });
let S;
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || 'null') || {}); } catch { S = fresh(); }
let storageOK = true;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { if (storageOK) toast('저장하지 못했어요 · 저장 공간을 확인해 주세요'); console.warn('[storage]', e); storageOK = false; } };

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
const WORK = Object.fromEntries(D.works.map(w => [w.id, w]));
const thumb = yt => `https://i.ytimg.com/vi/${yt}/hqdefault.jpg`;
D.originals.forEach(o => { WORK['o-' + o.id] = { id: 'o-' + o.id, title: o.title, type: '오리지널', genre: o.genre, year: 2026, net: 'SCENE MATE 창작 연습 대본', logline: o.synopsis }; });
D.works = [...D.works, ...D.originals.map(o => WORK['o-' + o.id])];
D.scenes = [
  ...D.clips.filter(c => WORK[c.work]).map(c => { const w = WORK[c.work]; return { ...c, title: w.title, type: w.type, genre: w.genre, year: w.year, net: w.net, logline: w.logline, roles: c.chars.map((ch, i) => ({ k: 'ABCD'[i], cid: ch.id, name: ch.name, actor: ch.actor, extra: !!ch.extra })), people: c.chars.filter(ch => !ch.extra).length, collab: c.chars.length >= 2, lines: (c.lines || []).map(l => ({ r: 'ABCD'[c.chars.findIndex(ch => ch.id === l.c)], c: l.c, t: l.t, d: '' })).filter(l => l.r) }; }),
  ...D.originals.map(o => ({ id: 'o-' + o.id, work: 'o-' + o.id, yt: null, scene: '오리지널 연습 대본', channel: 'SCENE MATE', official: false, original: true, embed: false, long: false, quote: null, poster: o.poster, title: o.title, type: '오리지널', genre: o.genre, year: 2026, net: 'SCENE MATE 창작 연습 대본', logline: o.synopsis, roles: o.roles.map(r => ({ ...r, actor: null })), people: o.roles.length, collab: o.roles.length >= 2, lines: o.lines }))
];
const scene = id => D.scenes.find(s => s.id === id);
const clipsOf = wid => D.scenes.filter(s => s.work === wid);
const role = (sc, k) => (sc && k) ? sc.roles.find(r => r.k === k) : null;
const rc = k => `--rc:${k ? `var(--r${k})` : 'var(--t2)'}`; // 배역 컬러: 프로젝트 내 배역 순서(A·B·C·D)로 고정
const rlabel = (sc, k) => role(sc, k)?.name || '배역 미지정';
const ractor = (sc, k) => role(sc, k)?.actor || (role(sc, k)?.extra ? '연습용 상대역' : '');
const rpill = (sc, k, extra = '') => `<span class="rpill" style="${rc(k)}">${k ? `<span class="rk">${k}</span>` : ''}${esc(rlabel(sc, k))}${extra}</span>`;
const ytUrl = sc => sc.long ? `https://www.youtube.com/watch?v=${sc.yt}` : `https://www.youtube.com/shorts/${sc.yt}`;
const QUOTE_NONE = '영상에서 명대사 확인하기';
const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const ago = t => { const m = (Date.now() - t) / 6e4; if (m < 1) return '방금'; if (m < 60) return `${Math.floor(m)}분 전`; if (m < 1440) return `${Math.floor(m / 60)}시간 전`; return `${Math.floor(m / 1440)}일 전`; };
/* ---------- 계정 (이 브라우저의 로컬 계정) ----------
 * 서버가 없는 정적 사이트라 계정은 이 브라우저 안에서만 구분된다. 모든 모집 글·테이크에 ownerId 를 기록하고,
 * 화면과 주소(#post-id) 접근 모두 ownerId 로 걸러 다른 계정의 비공개 모집은 보이지 않게 한다. */
const newUser = name => ({ id: 'u_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, profile: { name, bio: '' } });
function ensureUser() {
  if (!Array.isArray(S.users) || !S.users.length) { const u = newUser(S.profile.name); u.profile = { ...S.profile }; S.users = [u]; }
  if (!S.users.some(u => u.id === S.userId)) S.userId = S.users[0].id;
  S.fx = S.fx || {};
}
ensureUser();
const curUser = () => S.users.find(u => u.id === S.userId);
const userName = id => (S.users.find(u => u.id === id) || {}).name || '알 수 없는 계정';

/* ---------- 내 모집 (collab recruit) model ----------
 * post v3: { v:3, id, ownerId, sceneId, host, myRole, visibility:'private'|'public', draft, takes:{A:takeId}, fx:{A:{..}}, due, note, at, updated, composites:{cut,lr,tb} }
 * - 'private'(나만 보기): 작성 계정의 내 모집에만 보이고 협업 피드·다른 계정에는 노출되지 않는다.
 * - takes[k] 는 S.takes 의 테이크 id. 같은 계정이 모든 배역을 촬영할 수 있다.
 * - 상태는 배역별 촬영 결과로 계산한다 (모집 중 / 촬영 진행 중 / 촬영 완료 / 임시 저장). */
const migratePost = p => {
  if (!p) return p;
  if (p.v !== 2 && p.v !== 3) p = { v: 2, id: p.id, sceneId: p.sceneId, host: p.host || S.profile.name, myRole: Object.keys(p.filled || {})[0] || null, takes: {}, mode: p.closed ? 'self' : 'recruit', draft: false, due: p.due || 3, note: p.note || '', at: p.at || Date.now(), updated: p.at || Date.now(), composite: null };
  if (p.v === 2) { p = { ...p, v: 3, ownerId: p.ownerId || S.userId, visibility: p.mode === 'self' ? 'private' : 'public', fx: p.fx || {}, composites: p.composites || (p.composite ? { cut: p.composite } : {}) }; delete p.mode; delete p.composite; }
  return p;
};
S.myPosts = (S.myPosts || []).map(migratePost);
S.takes = (S.takes || []).map(t => t.ownerId ? t : { ...t, ownerId: S.userId });
const ownPosts = () => S.myPosts.filter(p => p.ownerId === S.userId);
const ownTakes = () => S.takes.filter(t => t.ownerId === S.userId);
const myPost = id => S.myPosts.find(p => p.id === id && p.ownerId === S.userId);
const anyPost = id => S.myPosts.find(p => p.id === id);
const takeById = id => S.takes.find(t => t.id === id);
const roleTake = (p, k) => (p && p.takes && p.takes[k]) ? takeById(p.takes[k]) || null : null;
const roleNeed = (sc, k) => (sc.lines || []).filter(l => l.r === k).length;
const roleGot = (sc, t, k) => t ? new Set((t.segs || []).filter(x => x.lineIdx >= 0 && sc.lines[x.lineIdx] && sc.lines[x.lineIdx].r === k).map(x => x.lineIdx)).size : 0;
const roleState = (p, sc, k) => { const t = roleTake(p, k); if (!t) return 'empty'; const need = roleNeed(sc, k); return !need || roleGot(sc, t, k) >= need ? 'done' : 'partial'; };
const postRoleStates = p => { const sc = scene(p.sceneId); return sc ? sc.roles.map(r => ({ r, k: r.k, st: roleState(p, sc, r.k), t: roleTake(p, r.k), need: roleNeed(sc, r.k), got: roleGot(sc, roleTake(p, r.k), r.k) })) : []; };
const myStatus = p => { const rs = postRoleStates(p); if (p.draft) return 'draft'; if (rs.length && rs.every(x => x.st === 'done')) return 'done'; if (p.visibility === 'public' && rs.filter(x => x.st !== 'empty').length < 2 && !rs.some(x => x.st === 'partial')) return 'recruit'; return 'progress'; };
const MST = { recruit: ['모집 중'], progress: ['촬영 중'], done: ['촬영 완료'], draft: ['임시 저장'] };
const lastShot = p => Math.max(0, ...postRoleStates(p).filter(x => x.t).map(x => x.t.at));
const nextRoleOf = p => { const rs = postRoleStates(p); return (rs.find(x => x.st === 'partial') || rs.find(x => x.st === 'empty') || {}).k || null; };
const takesSig = p => JSON.stringify(Object.keys(p.takes || {}).sort().map(k => [k, p.takes[k], (roleTake(p, k) || {}).segs?.length || 0]));
const dstr = t => { const d = new Date(t); return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`; };
const postView = p => { const mine = p.ownerId === S.userId; const rs = postRoleStates(p); const filled = {}; rs.filter(x => x.st === 'done').forEach(x => { filled[x.k] = mine ? '나' : p.host; }); return { ...p, mine, host: mine ? p.host : userName(p.ownerId), filled, open: rs.filter(x => x.st !== 'done').map(x => x.k), closed: myStatus(p) === 'done', due: p.due || 7 }; };
// 다른 계정의 글은 '공개'이고 임시 저장이 아닌 것만 포함한다
const allPosts = () => [...S.myPosts.filter(p => p.ownerId === S.userId || (p.visibility === 'public' && !p.draft)).map(postView), ...D.posts].filter(p => scene(p.sceneId));
/* thumbnail (JPEG data URL) from a recorded blob, kept small for localStorage */
function grabThumb(blob) {
  return new Promise(res => {
    const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto';
    const u = URL.createObjectURL(blob); let fin = false;
    const done = x => { if (fin) return; fin = true; try { URL.revokeObjectURL(u); } catch {} res(x); };
    const draw = () => { try { const w = 180, h = Math.round(w * (v.videoHeight || 16) / (v.videoWidth || 9)); const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(v, 0, 0, w, h); done(c.toDataURL('image/jpeg', 0.72)); } catch { done(null); } };
    v.onloadeddata = () => { try { v.currentTime = 0.4; } catch { draw(); } };
    v.onseeked = draw; v.onerror = () => done(null); setTimeout(() => done(null), 5000);
    v.src = u;
  });
}
const appFor = pid => S.apps.find(a => a.postId === pid);
try { navigator.storage && navigator.storage.persist && navigator.storage.persist().catch(() => {}); } catch {}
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
  sheet(`<h2 class="t3">${title}</h2><p class="cap">${body}</p><div class="row"><button class="btn secondary" data-close>취소</button><button class="btn ${danger ? 'danger' : ''}" id="cfm">${okLabel}</button></div>`, { center: true, onMount: (el, close) => { $('#cfm', el).onclick = () => { close(); onOk(); }; } });
}
const greet = () => { const h = new Date().getHours(); return h < 6 ? '늦은 밤이에요' : h < 12 ? '좋은 아침이에요' : h < 18 ? '좋은 오후예요' : '좋은 저녁이에요'; };
const isBm = id => S.bookmarks.includes(id);
function toggleBm(id) { S.bookmarks = isBm(id) ? S.bookmarks.filter(x => x !== id) : [id, ...S.bookmarks]; save(); toast(isBm(id) ? '장면을 저장했어요' : '저장을 해제했어요'); }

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
  const tab = { home: 'home', explore: 'explore', work: 'explore', scene: 'explore', shoot: 'shoot', practice: 'shoot', collab: 'collab', post: 'collab', write: 'collab', my: 'my', settings: 'my' }[name] || 'home';
  $$('#tabbar a').forEach(a => { a.classList.toggle('on', a.dataset.tab === tab); a.setAttribute('aria-current', a.dataset.tab === tab ? 'page' : 'false'); });
  fn(arg);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);

/* ---------- YouTube player (IFrame API, embed only) ---------- */
let ytApiP = null;
function ytApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiP) return ytApiP;
  ytApiP = new Promise((res, rej) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev && prev(); res(window.YT); };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.async = true;
    s.onerror = () => { ytApiP = null; rej(new Error('yt api')); };
    document.head.appendChild(s);
    setTimeout(() => rej(new Error('yt timeout')), 12000);
  });
  return ytApiP;
}
/* Renders a responsive player into `box`. Falls back to a thumbnail + "YouTube에서 열기" when embedding fails. */
function mountPlayer(box, sc, ev = {}) {
  box.className = 'ytbox ' + (sc.long ? 'wide' : 'tall');
  const still = sc.yt ? `<img src="${thumb(sc.yt)}" alt="">` : '';
  const fallback = msg => {
    box.innerHTML = `<div class="ytfail">${still}<div class="ytfail-in"><p class="lbl">${msg}</p><a class="btn sm auto" href="${ytUrl(sc)}" target="_blank" rel="noopener">${ico('play', 's18')} YouTube에서 보기</a></div></div>`;
    ev.onFail && ev.onFail();
  };
  if (!sc.yt) { box.className = 'ytbox wide'; box.innerHTML = `<div class="ytfail"><div class="ytfail-in"><p class="t3">${esc(sc.title)}</p><p class="cap">SCENE MATE 오리지널 대본 · 대사 ${sc.lines.length}줄</p></div></div>`; return { destroy() {} }; }
  if (!sc.embed) { fallback('이 영상은 YouTube에서만 볼 수 있어요.'); return { destroy() {} }; }
  box.innerHTML = `<div class="ytslot"></div><div class="ytload">${still}<span class="playfab">${ico('play', 's20')}</span></div>`;
  let player = null, dead = false;
  ytApi().then(YT => {
    if (dead) return;
    player = new YT.Player(box.querySelector('.ytslot'), {
      videoId: sc.yt, width: '100%', height: '100%',
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1, origin: location.origin },
      events: {
        onReady: () => { box.querySelector('.ytload')?.remove(); ev.onReady && ev.onReady(player); },
        onStateChange: e => ev.onState && ev.onState(e.data, player),
        onError: e => { const c = e.data; fallback(c === 101 || c === 150 ? '이 영상은 YouTube에서만 볼 수 있어요.' : c === 100 ? '영상을 찾을 수 없어요.' : '영상을 불러오지 못했어요.'); }
      }
    });
  }).catch(() => { if (!dead) fallback('영상을 불러오지 못했어요.'); });
  return { get p() { return player; }, destroy() { dead = true; try { player && player.destroy(); } catch {} } };
}

/* ---------- poster · thumbnail components ---------- */
const workOf = sc => WORK[sc.work] || null;
const posterHTML = (w, { lg = false, cls = '' } = {}) => {
  if (!w) return `<div class="pst ${cls}"><div class="pfb">${ico('film', 's20')}</div></div>`;
  const src = lg ? (w.posterLg || w.posterUrl) : w.posterUrl;
  return `<div class="pst ${src ? 'has-img' : ''} ${cls}">${src ? `<img src="${src}" alt="${esc(w.title)} 공식 포스터" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentElement.classList.remove('has-img');this.remove()">` : ''}<div class="pfb">${ico('film', 's20')}<b>${esc(w.title)}</b><small>${esc(w.type)} · ${w.year}</small></div></div>`;
};
const sceneThumbUrl = sc => sc.yt ? thumb(sc.yt) : null;
const thumbHTML = (sc, { play = true } = {}) => {
  const u = sceneThumbUrl(sc);
  return `<div class="sth">${u ? `<img src="${u}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : `<div class="pfb" style="position:absolute;inset:0;display:flex;align-items:flex-end;padding:10px;font:600 13px/1.3 var(--font)">${esc(sc.title)}</div>`}${play ? `<span class="pmark">${ico('play', 's16')}</span>` : ''}</div>`;
};
const posterCredit = '포스터 이미지 출처: TVmaze · 저작권은 각 방송사·제작사·배급사에 있어요.';

/* ---------- HOME ---------- */
routes.home = () => {
  const feat = scene('c-gDZqWjjd7mg') || D.scenes[0]; const fw = workOf(feat);
  const prog = Object.entries(S.progress).filter(([id]) => scene(id)).sort((a, b) => b[1].at - a[1].at);
  const last = prog[0], lsc = last && scene(last[0]), lp = last && last[1];
  const officialList = D.scenes.filter(s => s.official && s.people).slice(0, 8);
  const collabWorks = [...new Set(D.scenes.filter(s => s.collab).map(s => s.work))].map(id => WORK[id]).filter(w => w && !String(w.id).startsWith('o-')).slice(0, 12);
  const nick = esc(S.profile.name.slice(1) || S.profile.name);
  const lneed = lsc && lp.role ? roleNeed(lsc, lp.role) : 0;
  view.innerHTML = `<div class="stack">
    <header class="between">
      <div class="hello grow"><div class="avatar">${esc(S.profile.name.slice(-2, -1) || S.profile.name[0])}</div>
        <div class="grow"><p class="cap">${nick}님, ${greet()}</p><h1 class="t2">오늘은 어떤 장면을 연습할까요?</h1></div></div>
      <div class="row" style="gap:8px"><a class="icbtn" href="#explore" aria-label="검색">${ico('search', 's20')}</a><button class="icbtn" id="bell" aria-label="알림">${ico('bell', 's20')}${S.apps.length ? '<i class="badge"></i>' : ''}</button></div>
    </header>
    <div class="home-grid stack" style="gap:16px">
      <a class="feature" href="#scene-${feat.id}" aria-label="추천 장면 ${esc(feat.title)}">
        ${posterHTML(fw, { lg: true })}
        <div class="fbody"><p class="ovl">추천 장면</p><p class="t2">${esc(feat.title)}</p><p class="cap">${esc(feat.scene)}</p><p class="mic">${feat.type} · ${feat.year} · ${esc(feat.net)}</p><span class="play" aria-hidden="true">${ico('play', 's20')}</span></div>
      </a>
      ${lsc ? `<section class="next-up" aria-label="이어서 연습하기">
        <div class="nu">${posterHTML(workOf(lsc))}
          <div class="stack" style="gap:6px"><p class="ovl">이어서 연습하기</p><p class="t3 ell">${esc(lsc.title)}</p>
            ${lp.role ? `<span class="role" style="${rc(lp.role)}"><span class="rk">${lp.role}</span><span class="rn">${esc(rlabel(lsc, lp.role))}</span></span>` : ''}
            <p class="mic">연습 ${lp.practiced || 0}회 · ${ago(lp.at)}${lneed ? ` · 내 대사 ${lneed}줄` : ''}</p></div></div>
        <button class="btn" data-cont="${last[0]}">이어서 연습하기</button></section>`
      : `<section class="next-up"><p class="t3">아직 연습 기록이 없어요</p><a class="btn" href="#explore">장면 찾기</a></section>`}
    </div>
    <section class="stack tight"><h2 class="t2">카테고리</h2>
      <div class="hs" style="gap:8px"><button class="chip" data-type="드라마">드라마</button><button class="chip" data-type="영화">영화</button><button class="chip" data-type="오리지널">오리지널 대본</button>${D.GENRES.map(g => `<button class="chip" data-genre="${g}">${g}</button>`).join('')}</div></section>
    <section class="stack tight"><div class="sect-head"><h2 class="t2">함께 연기할 수 있는 작품</h2><a href="#explore" data-collab>모두 보기</a></div>
      <div class="prow">${collabWorks.map(w => `<a class="pcard" href="#work-${w.id}">${posterHTML(w)}<p class="pt ell">${esc(w.title)}</p><p class="mic">${w.year} · ${esc(w.net)}</p></a>`).join('')}</div></section>
    <section class="stack tight"><div class="sect-head"><h2 class="t2">공식 채널 하이라이트</h2><a href="#explore">더 보기</a></div>
      <div class="vrow">${officialList.map(sc => `<a class="vthumb" href="#scene-${sc.id}">${thumbHTML(sc)}<p class="lbl ell">${esc(sc.title)}</p><p class="mic ell">${esc(sc.scene)}</p></a>`).join('')}</div></section>
    <p class="credit">${posterCredit}</p>
  </div>`;
  $$('[data-genre]').forEach(b => b.onclick = () => { resetEX(); EX.genre = [b.dataset.genre]; go('explore'); });
  $$('[data-type]').forEach(b => b.onclick = () => { resetEX(); EX.type = b.dataset.type; go('explore'); });
  $('[data-collab]').onclick = e => { e.preventDefault(); resetEX(); EX.collab = true; go('explore'); };
  $$('[data-cont]').forEach(b => b.onclick = () => { const id = b.dataset.cont; S.pick = { sceneId: id, role: S.progress[id].role }; save(); go('practice'); });
  $('#bell').onclick = notifSheet;
};
const charLine = sc => sc.roles.some(r => !r.extra) ? sc.roles.filter(r => !r.extra).map(r => esc(r.name)).join(' · ') : '등장인물 확인 중';
const scard = sc => `<a class="scard" href="#scene-${sc.id}">${thumbHTML(sc)}<div class="stack" style="gap:4px"><p class="tit">${esc(sc.yt ? sc.scene : sc.title)}</p><p class="mic ell">${esc(sc.title)} · ${charLine(sc)}</p></div>${isBm(sc.id) ? ico('bookmarkFill', 's18') : ico('chev', 's18')}</a>`;
function notifSheet() {
  const items = S.apps.map(a => { const p = allPosts().find(x => x.id === a.postId); const sc = p && scene(p.sceneId); return sc ? `<div class="row" style="min-height:56px">${ico('users', 's20')}<div class="grow"><p class="lbl">${esc(sc.title)} · ${esc(rlabel(sc, a.role))} 역 참여 신청</p><p class="mic">${ago(a.at)} · 승인 대기</p></div></div>` : ''; }).filter(Boolean);
  sheet(`<div class="between"><h2 class="t2">알림</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    ${items.length ? `<div class="list">${items.join('')}</div>` : `<div class="empty" style="padding:24px 0"><p class="cap">새 알림이 없어요</p></div>`}`);
}

/* ---------- EXPLORE ---------- */
const EX = { q: '', type: '전체', genre: [], people: [], collab: false, sort: 'recent' };
const resetEX = () => Object.assign(EX, { q: '', type: '전체', genre: [], people: [], collab: false, sort: 'recent' });
const exActive = () => EX.q || EX.type !== '전체' || EX.genre.length || EX.people.length || EX.collab;
const PEOPLE = [['1', '1인'], ['2', '2인 이상']];
const SORTS = [['recent', '최신순'], ['title', '작품명순'], ['clips', '장면 많은 순']];
const norm2 = s => String(s || '').toLowerCase().replace(/[\s·:,!?.'"()\-]/g, '');
function exClips() {
  const q = norm2(EX.q);
  return D.scenes.filter(sc => {
    if (EX.type !== '전체' && sc.type !== EX.type) return false;
    if (EX.genre.length && !EX.genre.includes(sc.genre)) return false;
    if (EX.people.length && !EX.people.some(p => p === '1' ? sc.people === 1 : sc.people >= 2)) return false;
    if (EX.collab && !sc.collab) return false;
    if (q) { const hay = norm2([sc.title, sc.type, sc.genre, sc.scene, sc.net, sc.logline, sc.quote, ...sc.roles.map(r => r.name + (r.actor || ''))].join(' ')); if (!hay.includes(q)) return false; }
    return true;
  });
}
function exWorks() {
  const clips = exClips(); const by = {};
  clips.forEach(c => (by[c.work] = by[c.work] || []).push(c));
  const list = Object.entries(by).map(([wid, cs]) => ({ w: WORK[wid], cs }));
  const s = EX.sort;
  list.sort((a, b) => s === 'title' ? a.w.title.localeCompare(b.w.title, 'ko') : s === 'clips' ? b.cs.length - a.cs.length : b.w.year - a.w.year);
  return { list, n: clips.length };
}
routes.explore = () => {
  view.innerHTML = `<div class="stack" style="gap:16px">
    <div class="page-head"><h1 class="t1">탐색</h1><div class="row" style="gap:8px"><a class="icbtn" href="#my-saved" aria-label="저장한 장면">${ico('bookmark', 's20')}</a><button class="icbtn" id="fbtn" aria-label="필터 및 정렬">${ico('sliders', 's20')}</button></div></div>
    <form class="search" id="sform" role="search"><span class="muted">${ico('search', 's20')}</span><input id="q" type="search" enterkeyhint="search" placeholder="작품, 인물, 배우 검색" value="${esc(EX.q)}" aria-label="검색어" autocomplete="off"><button type="button" class="icbtn" id="vsearch" aria-label="음성으로 검색">${ico('mic', 's20')}</button></form>
    <div id="recent"></div>
    <div class="seg" role="tablist">${['전체', '드라마', '영화', '오리지널'].map(t => `<button role="tab" class="${EX.type === t ? 'on' : ''}" data-t="${t}" aria-selected="${EX.type === t}">${t}</button>`).join('')}</div>
    <div class="hs" style="gap:8px">${D.GENRES.map(g => `<button class="chip ${EX.genre.includes(g) ? 'on' : ''}" data-f="genre" data-v="${g}" aria-pressed="${EX.genre.includes(g)}">${g}</button>`).join('')}</div>
    <div class="chips">${PEOPLE.map(([v, l]) => `<button class="chip ${EX.people.includes(v) ? 'on' : ''}" data-f="people" data-v="${v}" aria-pressed="${EX.people.includes(v)}">${l}</button>`).join('')}<button class="chip ${EX.collab ? 'on' : ''}" id="fcollab" aria-pressed="${EX.collab}">협업 가능</button></div>
    <div id="results"></div>
  </div>`;
  const q = $('#q');
  q.oninput = () => { EX.q = q.value; drawResults(); drawRecent(); };
  q.onfocus = drawRecent;
  $('#sform').onsubmit = e => { e.preventDefault(); addRecent(EX.q); q.blur(); drawRecent(); };
  $$('[data-t]').forEach(b => b.onclick = () => { EX.type = b.dataset.t; routes.explore(); });
  $$('[data-f]').forEach(b => b.onclick = () => { const arr = EX[b.dataset.f]; const v = b.dataset.v; const i = arr.indexOf(v); i < 0 ? arr.push(v) : arr.splice(i, 1); b.classList.toggle('on', i < 0); b.setAttribute('aria-pressed', i < 0); drawResults(); });
  $('#fcollab').onclick = e => { EX.collab = !EX.collab; e.currentTarget.classList.toggle('on', EX.collab); e.currentTarget.setAttribute('aria-pressed', EX.collab); drawResults(); };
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
const workCard = ({ w, cs }) => { const names = [...new Set(cs.flatMap(c => c.roles.filter(r => !r.extra).map(r => r.name)))]; return `<a class="wcard" href="#work-${w.id}">${posterHTML(w)}<div class="stack" style="gap:4px"><p class="wt">${esc(w.title)}</p><p class="cap">${w.year} · ${esc(w.genre)} · ${esc(w.net)}</p><p class="mic">연기 장면 ${cs.length}개</p><p class="mic ell">${names.length ? names.slice(0, 4).map(esc).join(' · ') : ''}</p></div>${ico('chev', 's20')}</a>`; };
function drawResults() {
  const el = $('#results'); if (!el) return;
  const { list, n } = exWorks();
  if (!list.length) {
    el.innerHTML = `<div class="empty"><div class="ring">${ico('search', 's28')}</div><p class="t3">결과가 없어요</p><p class="cap">검색어나 필터를 바꿔 보세요.</p><button class="btn sm secondary auto" id="reset">초기화</button></div>`;
    $('#reset').onclick = resetFilters; return;
  }
  el.innerHTML = `<div class="sect-head" style="margin-bottom:4px"><p class="cap">작품 ${list.length} · 장면 ${n}</p><div class="row" style="gap:4px">${exActive() ? '<button id="reset">초기화</button>' : ''}<label class="sr" for="sort">정렬</label><select id="sort" class="sortsel">${SORTS.map(([v, l]) => `<option value="${v}" ${EX.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div><div class="list wlist">${list.map(workCard).join('')}</div><p class="credit" style="margin-top:16px">${posterCredit}</p>`;
  $('#reset') && ($('#reset').onclick = resetFilters);
  $('#sort').onchange = e => { EX.sort = e.target.value; drawResults(); };
}
function resetFilters() { resetEX(); routes.explore(); }
function filterSheet() {
  const g = (k, opts) => opts.map(([v, l]) => `<button class="chip ${EX[k].includes(v) ? 'on' : ''}" data-sf="${k}" data-v="${v}">${l}</button>`).join('');
  sheet(`<div class="between"><h2 class="t2">필터</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <div class="filter-group"><span>작품 유형</span><div class="chips">${['전체', '드라마', '영화', '오리지널'].map(t => `<button class="chip ${EX.type === t ? 'on' : ''}" data-st="${t}">${t}</button>`).join('')}</div></div>
    <div class="filter-group"><span>장르</span><div class="chips">${g('genre', D.GENRES.map(x => [x, x]))}</div></div>
    <div class="filter-group"><span>등장인물</span><div class="chips">${g('people', PEOPLE)}</div></div>
    <div class="filter-group"><span>정렬</span><div class="chips">${SORTS.map(([v, l]) => `<button class="chip ${EX.sort === v ? 'on' : ''}" data-ss="${v}">${l}</button>`).join('')}</div></div>
    <label class="switch"><span class="lbl">협업 가능한 장면만</span><input type="checkbox" id="sfc" ${EX.collab ? 'checked' : ''}></label>
    <div class="row"><button class="btn secondary" id="sfr">초기화</button><button class="btn" id="sfa">결과 보기</button></div>`, {
    onMount: (el, close) => {
      $$('[data-sf]', el).forEach(b => b.onclick = () => { const arr = EX[b.dataset.sf]; const i = arr.indexOf(b.dataset.v); i < 0 ? arr.push(b.dataset.v) : arr.splice(i, 1); b.classList.toggle('on', i < 0); });
      $$('[data-st]', el).forEach(b => b.onclick = () => { EX.type = b.dataset.st; $$('[data-st]', el).forEach(x => x.classList.toggle('on', x === b)); });
      $$('[data-ss]', el).forEach(b => b.onclick = () => { EX.sort = b.dataset.ss; $$('[data-ss]', el).forEach(x => x.classList.toggle('on', x === b)); });
      $('#sfc', el).onchange = e => { EX.collab = e.target.checked; };
      $('#sfr', el).onclick = () => { close(); resetFilters(); };
      $('#sfa', el).onclick = () => { close(); routes.explore(); };
    }
  });
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function voiceSearch() {
  if (!SR) { toast('이 브라우저는 음성 검색을 지원하지 않아요'); $('#q').focus(); return; }
  const r = new SR(); r.lang = 'ko-KR'; r.interimResults = true;
  toast('말해 주세요');
  r.onresult = e => { const t = [...e.results].map(x => x[0].transcript).join(''); EX.q = t; const q = $('#q'); if (q) { q.value = t; drawResults(); } if (e.results[e.results.length - 1].isFinal) addRecent(t); };
  r.onerror = e => toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? '마이크를 허용해 주세요' : '다시 말해 주세요');
  try { r.start(); } catch { toast('음성 검색을 시작하지 못했어요'); }
}

/* ---------- WORK (작품 상세) ---------- */
routes.work = wid => {
  const w = WORK[wid]; if (!w) return go('explore');
  const cs = clipsOf(wid);
  const people = [...new Set(cs.flatMap(c => c.roles.filter(r => !r.extra).map(r => `${r.name}${r.actor ? ` (${r.actor})` : ''}`)))];
  view.innerHTML = `<div class="stack" style="gap:20px">
    <div class="page-head"><button class="icbtn" id="wb" aria-label="뒤로">${ico('back', 's20')}</button></div>
    <div class="dhead">${posterHTML(w, { lg: true })}<div class="stack" style="gap:6px"><h1 class="t1">${esc(w.title)}</h1><p class="cap">${w.year} · ${esc(w.genre)} · ${esc(w.net)}</p></div></div>
    <p class="bm" style="color:var(--t2)">${esc(w.logline)}</p>
    ${people.length ? `<div class="stack" style="gap:6px"><h2 class="lbl muted">주요 등장인물</h2><p class="bm">${people.map(esc).join(' · ')}</p></div>` : ''}
    <section class="stack tight"><h2 class="t2">연기 장면 ${cs.length}</h2><div class="list">${cs.map(scard).join('')}</div></section>
    <p class="credit">${w.posterUrl ? posterCredit + ' ' : ''}장면 영상은 YouTube 임베드로 재생되며 저작권은 각 채널·권리자에게 있어요.</p></div>`;
  $('#wb').onclick = () => history.length > 1 ? history.back() : go('explore');
};

/* ---------- SCENE DETAIL (장면 · 대본 확인 · 배역 선택) ---------- */
routes.scene = id => {
  const sc = scene(id); if (!sc) return go('explore');
  let tab = 'info';
  let sel = S.pick?.sceneId === id ? S.pick.role : (S.progress[id]?.role || null);
  if (sel && !role(sc, sel)) sel = null;
  view.classList.add('full'); document.body.classList.add('immersive');
  view.innerHTML = `<div class="dtop"><button class="icbtn" id="back" aria-label="뒤로">${ico('back', 's20')}</button><a class="lbl ell" href="#work-${sc.work}" style="flex:1;text-align:center">${esc(sc.title)}</a><button class="icbtn" id="share" aria-label="링크 복사">${ico('share', 's20')}</button></div>
    <div class="dbody"><div id="player"></div>
      <div class="stack" style="gap:4px"><h1 class="t2">${esc(sc.yt ? sc.scene : sc.title)}</h1><p class="cap">${esc(sc.title)} · ${sc.year} · ${sc.yt ? esc(sc.channel) : 'SCENE MATE 오리지널'}</p></div>
      <div class="seg" role="tablist" id="seg"></div>
      <div id="tabbody"></div>
    </div>
    <div class="dock"><button class="icbtn" id="bm"></button><button class="btn" id="cta"></button></div>`;
  const pl = mountPlayer($('#player'), sc);
  cleanup = () => pl.destroy();
  $('#back').onclick = () => history.length > 1 ? history.back() : go('work-' + sc.work);
  $('#share').onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast('링크를 복사했어요'); } catch { toast('링크를 복사하지 못했어요'); } };
  const draw = () => {
    $('#seg').innerHTML = [['info', '정보'], ['line', '대본'], ['roles', '배역']].map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('');
    $$('#seg [data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
    const bm = $('#bm'); bm.innerHTML = ico(isBm(id) ? 'bookmarkFill' : 'bookmark', 's20'); bm.setAttribute('aria-label', isBm(id) ? '저장 해제' : '장면 저장'); bm.onclick = () => { toggleBm(id); draw(); };
    const cta = $('#cta');
    cta.textContent = !sc.roles.length ? '연습하기' : sel ? `${rlabel(sc, sel)} 역으로 시작` : '배역 선택';
    cta.onclick = () => { if (sc.roles.length && !sel) { tab = 'roles'; draw(); return; } startSheet(sc, sel); };
    const tb = $('#tabbody');
    if (tab === 'info') {
      tb.innerHTML = `<div class="stack" style="gap:16px"><p class="bm" style="color:var(--t2)">${esc(sc.logline)}</p>
        ${sc.roles.length ? `<div class="list">${sc.roles.map(r => `<div class="row" style="${rc(r.k)};min-height:60px"><span class="rk">${r.k}</span><div class="grow"><p class="lbl">${esc(r.name)}</p><p class="mic">${r.actor ? esc(r.actor) : r.extra ? '연습용 상대역' : r.desc ? esc(r.desc) : ''}</p></div></div>`).join('')}</div>` : ''}
        <dl class="kv"><dt>작품</dt><dd>${esc(sc.title)} · ${sc.type} · ${sc.year}</dd><dt>방송·배급</dt><dd>${esc(sc.net)}</dd>${sc.yt ? `<dt>영상</dt><dd>${esc(sc.channel)}${sc.official ? ' (공식 채널)' : ''}</dd>` : ''}</dl>
        ${sc.yt ? `<a class="btn sm secondary auto" href="${ytUrl(sc)}" target="_blank" rel="noopener">${ico('share', 's16')} YouTube에서 열기</a>` : ''}</div>`;
    } else if (tab === 'line' && sc.lines.length) {
      tb.innerHTML = `<div class="stack" style="gap:8px"><div class="note">${ico('script', 's18')}<span>${sc.yt ? 'SCENE MATE 연습용 대본이에요. 실제 극중 대사와 달라요.' : 'SCENE MATE 오리지널 창작 대본이에요.'}</span></div>
        <div>${sc.lines.map((l, i) => `<div class="line ${l.r === sel ? 'mine' : ''}" style="${rc(l.r)}"><span class="no">${String(i + 1).padStart(2, '0')}</span><div class="stack" style="gap:2px"><span class="role" style="font-size:13px"><span class="rdot"></span>${esc(rlabel(sc, l.r))}${l.d ? `<span class="dir">${esc(l.d)}</span>` : ''}</span><p class="txt">${esc(l.t)}</p></div></div>`).join('')}</div></div>`;
    } else if (tab === 'line') {
      tb.innerHTML = `<div class="stack" style="gap:12px">${sc.quote ? `<div class="karaoke"><p class="mic">영상 제목에 인용된 대사</p><p class="big">“${esc(sc.quote)}”</p></div>` : ''}<div class="note">${ico('info', 's18')}<span>등록된 대본이 없어요. 영상을 보며 연습해 주세요.</span></div></div>`;
    } else {
      tb.innerHTML = sc.roles.length ? `<div class="stack" style="gap:12px">
        <div class="grid2">${sc.roles.map(r => `<button class="rcard ${sel === r.k ? 'on' : ''}" style="${rc(r.k)}" data-role="${r.k}" aria-pressed="${sel === r.k}"><span class="chk">${ico('check', 's16')}</span><span class="rk">${r.k}</span><span class="t3">${esc(r.name)}</span><span class="mic">${r.actor ? esc(r.actor) : r.extra ? '연습용 상대역' : r.desc ? esc(r.desc) : ''}</span>${sc.lines.length ? `<span class="mic">대사 ${sc.lines.filter(l => l.r === r.k).length}줄</span>` : ''}</button>`).join('')}</div>
        ${sel && sc.collab ? `<button class="btn sm text" id="recruit" style="align-self:flex-start">${ico('userPlus', 's18')} 상대역 모집하기</button>` : ''}</div>`
        : `<div class="note">${ico('info', 's18')}<span>선택할 배역이 없어요.</span></div>`;
      $$('[data-role]', tb).forEach(b => b.onclick = () => { sel = b.dataset.role; S.pick = { sceneId: id, role: sel }; save(); draw(); });
      $('#recruit') && ($('#recruit').onclick = () => { S.pick = { sceneId: id, role: sel }; save(); go('write'); });
    }
  };
  draw();
};
function startSheet(sc, k) {
  S.pick = { sceneId: sc.id, role: k || null }; save();
  sheet(`<div class="between"><h2 class="t2">시작 방법</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <div class="menu">
      <button id="m-shoot">${ico('camera', 's20')}<span class="grow"><span class="lbl" style="display:block">촬영</span><span class="mic">카메라 앞에서 대사를 주고받아요</span></span>${ico('chev', 's18')}</button>
      <button id="m-practice">${ico('script', 's20')}<span class="grow"><span class="lbl" style="display:block">연습</span><span class="mic">영상과 대본을 보며 연습해요</span></span>${ico('chev', 's18')}</button>
    </div>`, {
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
function makeListener({ onText, onState, onFatal }) {
  if (!SR) return null;
  let r = null, want = false;
  const start = () => {
    want = true;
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

/* ---------- PRACTICE (연습 모드) ---------- */
routes.practice = () => {
  const pk = S.pick; const sc = pk && scene(pk.sceneId);
  if (!sc) { return go('explore'); }
  const me = role(sc, pk.role) ? pk.role : null;
  document.body.classList.add('immersive'); view.classList.add('full');
  const prev = S.progress[sc.id];
  const st = { count: prev && prev.role === me ? prev.practiced || 0 : 0, playing: false, dur: 0, t: 0, upto: 0, voice: false, failed: false };
  const persist = () => { S.progress[sc.id] = { role: me, practiced: st.count, at: Date.now() }; save(); };
  const mine = me ? sc.lines.filter(l => l.r === me) : [];
  view.innerHTML = `<div class="immersive-wrap" style="padding-bottom:calc(16px + var(--sab))">
    <div class="ptop"><button class="icbtn" id="px" aria-label="연습 종료">${ico('close', 's20')}</button>${me ? `<span class="role" style="${rc(me)}"><span class="rk">${me}</span><span class="rn">${esc(rlabel(sc, me))}</span></span>` : '<span class="lbl">자유 연습</span>'}<span class="pill" id="pstate"></span></div>
    <div style="padding:0 16px;max-width:720px;margin:0 auto;width:100%" class="stack" id="pbody">
      <div id="player"></div>
      ${sc.yt ? `<div class="stack" style="gap:6px"><div class="pbar" id="pseek" role="progressbar" aria-label="영상 진행"><i id="pbar"></i></div><div class="between mic num"><span class="ell">${esc(sc.scene)}</span><span id="ptime">00:00</span></div></div>` : ''}
      <div class="karaoke" style="${rc(me)}">
        ${sc.lines.length && mine.length ? `<div style="max-height:34vh;overflow:auto">${sc.lines.map((l, i) => `<div class="line ${l.r === me ? 'mine' : ''}" style="${rc(l.r)}"><span class="no">${String(i + 1).padStart(2, '0')}</span><div class="stack" style="gap:2px"><span class="role" style="font-size:13px"><span class="rdot"></span>${esc(rlabel(sc, l.r))}${l.d ? `<span class="dir">${esc(l.d)}</span>` : ''}</span><p class="txt">${esc(l.t)}</p></div></div>`).join('')}</div>`
          : sc.quote ? `<p class="mic">영상 제목에 인용된 대사</p><p class="big" id="kbig">${hl(sc.quote, 0)}</p><button class="btn sm secondary auto" id="pvoice">${ico('mic', 's18')} 따라 말하기</button>`
          : `<p class="cap">${sc.lines.length ? '이 배역의 대사가 없어요.' : '영상을 보며 자유롭게 연습해 주세요.'}</p>`}
      </div>
      <div id="pnote"></div>
      <div class="row" style="gap:12px"><button class="round" id="prestart" aria-label="처음부터">${ico('restart', 's20')}</button><button class="btn" id="pmain"></button><button class="round" id="pdone" aria-label="연습 1회 기록">${ico('check', 's20')}</button></div>
      <div class="between"><span class="cap">연습 <b id="pcount" class="num" style="color:var(--t1)">${st.count}</b>회</span><button class="btn sm secondary auto" id="pshoot">${ico('camera', 's18')} 촬영하기</button></div>
    </div></div>`;
  const drawCtl = () => {
    if (!sc.yt) { $('#pmain').innerHTML = `${ico('camera', 's20')} 촬영하기`; $('#pstate').innerHTML = '대본 연습'; $('#pcount').textContent = st.count; return; }
    $('#pmain').innerHTML = st.failed ? `${ico('share', 's20')} YouTube에서 열기` : st.playing ? `${ico('pause', 's20')} 일시정지` : `${ico('play', 's20')} ${st.t > 0.5 ? '이어서 재생' : '재생'}`;
    $('#pstate').innerHTML = st.playing ? '재생 중' : st.t > 0.5 ? '일시정지' : '대기';
    $('#pcount').textContent = st.count;
  };
  let tickT = 0;
  const pl = mountPlayer($('#player'), sc, {
    onReady: p => { st.dur = p.getDuration() || 0; tickT = setInterval(() => { try { st.t = p.getCurrentTime() || 0; st.dur = p.getDuration() || st.dur; const b = $('#pbar'); if (b) b.style.width = (st.dur ? st.t / st.dur * 100 : 0) + '%'; const t = $('#ptime'); if (t) t.textContent = `${fmt(st.t)} / ${st.dur ? fmt(st.dur) : '--:--'}`; } catch {} }, 300); },
    onState: s => { st.playing = s === 1; if (s === 0) { st.count++; persist(); toast(`연습 ${st.count}회 완료`); } drawCtl(); },
    onFail: () => { st.failed = true; drawCtl(); }
  });
  $('#pmain').onclick = () => { if (!sc.yt) { persist(); go('shoot'); return; } if (st.failed) { window.open(ytUrl(sc), '_blank', 'noopener'); return; } const p = pl.p; if (!p) return; st.playing ? p.pauseVideo() : p.playVideo(); };
  $('#prestart').onclick = () => { const p = pl.p; st.upto = 0; if ($('#kbig')) $('#kbig').innerHTML = hl(sc.quote, 0); if (p) { p.seekTo(0, true); p.playVideo(); } };
  $('#pdone').onclick = () => { st.count++; persist(); drawCtl(); toast(`연습 ${st.count}회 기록`); };
  $('#pseek') && ($('#pseek').onclick = e => { const p = pl.p; if (!p || !st.dur) return; const r = e.currentTarget.getBoundingClientRect(); p.seekTo(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * st.dur, true); });
  $('#pshoot').onclick = () => { persist(); go('shoot'); };
  $('#px').onclick = () => { persist(); history.length > 1 ? history.back() : go('home'); };
  let L = null;
  $('#pvoice') && ($('#pvoice').onclick = () => {
    if (!SR) { $('#pnote').innerHTML = `<div class="note">${ico('micOff', 's18')}<span>이 브라우저는 음성 인식을 지원하지 않아요.</span></div>`; return; }
    if (st.voice) { L && L.stop(); st.voice = false; $('#pvoice').innerHTML = `${ico('mic', 's18')} 따라 말하기`; return; }
    try { pl.p && pl.p.pauseVideo(); } catch {}
    L = L || makeListener({
      onText: t => { const m = matchLen(sc.quote, t); if (m.upto > st.upto) { st.upto = m.upto; $('#kbig').innerHTML = hl(sc.quote, st.upto); } if (m.lastRatio >= 0.85) { st.upto = sc.quote.length; $('#kbig').innerHTML = hl(sc.quote, st.upto); L.stop(); st.voice = false; $('#pvoice').innerHTML = `${ico('restart', 's18')} 다시 말하기`; st.count++; persist(); drawCtl(); toast('대사 완료'); setTimeout(() => { st.upto = 0; }, 100); } },
      onState: s => { if (st.voice) $('#pvoice').innerHTML = `${ico('micOff', 's18')} ${s === 'listening' ? '듣는 중 · 탭하여 중지' : '준비 중'}`; },
      onFatal: err => { st.voice = false; $('#pvoice').innerHTML = `${ico('mic', 's18')} 따라 말하기`; $('#pnote').innerHTML = `<div class="note err">${ico('micOff', 's18')}<span>${err === 'audio-capture' ? '마이크를 찾을 수 없어요.' : '마이크를 허용해 주세요.'}</span></div>`; }
    });
    st.voice = true; st.upto = 0; $('#kbig').innerHTML = hl(sc.quote, 0); L.start();
  });
  drawCtl();
  cleanup = () => { clearInterval(tickT); L && L.stop(); pl.destroy(); persist(); };
};

/* ---------- SHOOT (촬영 전 선택 · 권한) ---------- */
const permState = async () => {
  const q = async n => { try { return (await navigator.permissions.query({ name: n })).state; } catch { return 'unknown'; } };
  const [c, m] = await Promise.all([q('camera'), q('microphone')]);
  return c === 'denied' || m === 'denied' ? 'denied' : c === 'granted' && m === 'granted' ? 'granted' : c === 'prompt' || m === 'prompt' ? 'prompt' : 'unknown';
};
routes.shoot = () => {
  const pk = S.pick && scene(S.pick.sceneId) ? S.pick : { sceneId: 'c-gDZqWjjd7mg', role: 'A' };
  let sc = scene(pk.sceneId), me = pk.role;
  let postId = pk.postId && myPost(pk.postId) && myPost(pk.postId).sceneId === sc.id ? pk.postId : null;
  const setPick = () => { S.pick = { sceneId: sc.id, role: me, postId }; save(); };
  const secure = window.isSecureContext;
  const hasMedia = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const ctxRow = () => {
    const p = postId && myPost(postId); if (!p) return '';
    const rs = postRoleStates(p);
    return `<div class="card stack" style="gap:10px"><div class="between"><span class="lockt">${ico(p.visibility === 'private' ? 'lock' : 'users', 's16')} ${p.visibility === 'private' ? '나만 보기' : '공개 모집'} · 이어서 촬영</span><button class="btn sm text" id="sunlink" type="button" style="min-height:32px">연결 해제</button></div>
      <div class="row" style="gap:12px;flex-wrap:wrap">${rs.map(x => `<span class="role" style="${rc(x.k)}"><span class="rk">${x.k}</span>${esc(x.r.name)} <span class="ra">${x.st === 'done' ? '촬영 완료' : x.st === 'partial' ? `${x.got}/${x.need}` : '미촬영'}</span></span>`).join('')}</div></div>`;
  };
  const draw = () => {
    const w = workOf(sc);
    const blocked = !secure ? '보안 연결(HTTPS)에서만 촬영할 수 있어요.' : !hasMedia ? '이 브라우저는 카메라를 지원하지 않아요.' : '';
    view.innerHTML = `<div class="stack" style="gap:20px">
      <div class="page-head"><h1 class="t1">촬영</h1></div>
      <div class="dhead" style="grid-template-columns:84px 1fr;align-items:center">${posterHTML(w)}<div class="stack" style="gap:4px"><p class="t3">${esc(sc.title)}</p><p class="cap">${esc(sc.scene)}</p>${me ? `<span class="role" style="${rc(me)}"><span class="rk">${me}</span><span class="rn">${esc(rlabel(sc, me))}</span></span>` : ''}</div></div>
      ${ctxRow()}
      <label class="field"><span>장면</span><select id="ssc">${D.works.map(w2 => `<optgroup label="${esc(w2.title)}">${clipsOf(w2.id).map(s => `<option value="${s.id}" ${s.id === sc.id ? 'selected' : ''}>${esc(s.yt ? s.scene : s.title)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <label class="field"><span>배역</span><select id="srl">${sc.roles.length ? sc.roles.map(r => `<option value="${r.k}" ${r.k === me ? 'selected' : ''}>${r.k} · ${esc(r.name)}</option>`).join('') : '<option value="">배역 없음</option>'}</select></label>
      ${blocked ? `<div class="note err">${ico('alert', 's18')}<span>${blocked}</span></div>` : ''}
      <div class="stack" style="gap:8px">${blocked ? '' : `<button class="btn" id="sgo">${ico('camera', 's20')} 촬영 시작</button>`}<button class="btn text" id="spr" style="align-self:center">카메라 없이 연습</button></div>
    </div>`;
    $('#ssc').onchange = e => { sc = scene(e.target.value); me = sc.roles[0]?.k || null; postId = null; setPick(); draw(); };
    $('#srl').onchange = e => { me = e.target.value || null; setPick(); draw(); };
    $('#sunlink') && ($('#sunlink').onclick = () => { postId = null; setPick(); draw(); });
    $('#spr').onclick = () => { setPick(); go('practice'); };
    $('#sgo') && ($('#sgo').onclick = e => { setPick(); enterCamera(sc, me, { back: !!(e && e.detail === 0 && S.pick.auto) }); });
  };
  draw();
};

/* ---------- 카메라·마이크 권한: 서비스 안내 팝업 → (허용) 실제 브라우저 권한 요청 ----------
 * 이미 허용된 경우(권한 API 'granted', 또는 권한 API가 없는 Safari에서 이 브라우저가 이전에 실제로 허용한 기록)는 팝업 없이 바로 진입한다.
 * 팝업의 '허용'은 안내일 뿐이며, 실제 카메라는 브라우저 권한 요청(getUserMedia)이 승인된 뒤에만 켜진다. */
async function enterCamera(sc, me, { back = false } = {}) {
  const p = await permState();
  if (p === 'granted' || (p === 'unknown' && S.camGranted)) return camera(sc, me);
  let decided = false;
  const deny = () => { if (decided) return; decided = true; if (back && history.length > 1) history.back(); };
  sheet(`<div class="perm"><div class="ring">${ico('camera', 's28')}</div><h2 class="t2">카메라 및 마이크 접근</h2><p class="bm" style="color:var(--t1)">연기 촬영을 위해 카메라와 마이크를 허용해 주세요.</p></div>
    <div class="stack" style="gap:8px"><button class="btn" id="pallow">허용</button><button class="btn secondary" id="pdeny">허용 안 함</button></div>`, {
    center: true, onMount: (el, close) => {
      $('#pallow', el).onclick = () => { decided = true; close(); camera(sc, me); };
      $('#pdeny', el).onclick = () => { close(); deny(); };
      el.parentElement.addEventListener('click', e => { if (e.target === el.parentElement) deny(); });
    }
  });
}
/* ---------- gestures: 상태별 의미 (아이콘은 단색 SVG) ---------- */
const GEST_INFO = [
  { k: 'Open_Palm', n: '손바닥', a: '시작 · 계속' },
  { k: 'Closed_Fist', n: '주먹', a: '일시정지' },
  { k: 'Victory', n: '브이', a: '다시 찍기' },
  { k: 'Thumb_Up', n: '엄지 올리기', a: '촬영 완료' },
  { k: 'Pointing_Up', n: '검지 올리기', a: '필터 설정' },
  { k: 'Swipe', n: '검지 좌우', a: '필터 변경' },
  { k: 'Pinch', n: '핀치 들어 올리기', a: '목소리 설정' },
  { k: 'PinchMove', n: '핀치 위아래', a: '높낮이 조절' },
  { k: 'OK', n: 'OK', a: '설정 적용' }
];
const GNAME = Object.fromEntries(GEST_INFO.map(g => [g.k, g]));
function gestureHelp(extra = '') {
  sheet(`<div class="between"><h2 class="t2">제스처</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <div class="glist">${GEST_INFO.map(g => `<div>${gem(g.k)}<b>${g.n}</b><small>${g.a}</small></div>`).join('')}</div>
    <p class="mic">손 모양을 1초 유지하면 실행돼요. 모든 기능은 버튼으로도 쓸 수 있어요.</p>${extra}`);
}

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

/* ---------- 배역별 표현 설정 (필터 · 목소리) ---------- */
const FX_DEFAULT = { filter: 'orig', strength: 0.8, pitch: 0 };
const fxKey = (sc, k) => `${sc.id}:${k || '-'}`;
const loadFx = (sc, k, post) => { S.fx = S.fx || {}; const t = post && roleTake(post, k); return { ...FX_DEFAULT, ...(t && t.fx || {}), ...(S.fx[fxKey(sc, k)] || {}) }; };
const fxName = k => (window.SM_FX && SM_FX.FMAP[k] || {}).n || '원본';
const pitchLabel = v => v === 0 ? '0' : (v > 0 ? `+${v}` : `${v}`);
const PITCH_DESC = v => v >= 6 ? '매우 높은 목소리' : v >= 4 ? '높은 목소리' : v >= 1 ? '조금 높은 목소리' : v === 0 ? '원래 목소리' : v >= -3 ? '조금 낮은 목소리' : v >= -5 ? '낮은 목소리' : '매우 낮은 목소리';
const fxSummary = fx => `필터 ${fxName(fx.filter)}${fx.filter !== 'orig' ? ` ${Math.round(fx.strength * 100)}%` : ''} · 목소리 ${pitchLabel(fx.pitch)}`;

/* ---------- CAMERA / RECORD ---------- */
async function camera(sc, me) {
  document.body.classList.add('immersive'); view.classList.add('full');
  view.innerHTML = `<div class="immersive-wrap"><div class="loading"><div class="spin"></div><p class="lbl">카메라를 켜는 중</p></div></div>`;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 1280 } }, audio: { echoCancellation: true, noiseSuppression: true } });
  } catch (e) {
    if (e.name === 'NotFoundError' || e.name === 'OverconstrainedError') { try { stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true }); } catch (e2) { e = e2; } }
    if (!stream) return camError(e, sc, me);
  }
  S.camGranted = true; save();
  if (!location.hash.startsWith('#shoot')) { stream.getTracks().forEach(t => t.stop()); return; }
  let ctx; try { ctx = await loadShootCtx(sc, me); } catch { ctx = undefined; }
  if (!location.hash.startsWith('#shoot')) { stream.getTracks().forEach(t => t.stop()); return; }
  recordUI(sc, me, stream, ctx);
}
/* 내 모집 이어서 촬영: 같은 모집 글의 다른 배역 영상(상대역)과, 일부만 촬영된 내 배역 구간을 불러온다 */
async function loadShootCtx(sc, me) {
  const ctx = { post: null, partner: {}, partnerFull: [], own: [] };
  const p = S.pick && S.pick.postId ? myPost(S.pick.postId) : null;
  if (!p || p.sceneId !== sc.id) return ctx;
  ctx.post = p;
  const resume = me && roleState(p, sc, me) === 'partial';
  for (const r of sc.roles) {
    const t = roleTake(p, r.k); if (!t) continue;
    if (r.k === me && !resume) continue;
    for (const sg of (t.segs || [])) {
      let blob = null; try { blob = await idb.get(sg.key); } catch {}
      if (!blob) continue;
      const item = { blob, lineIdx: sg.lineIdx, dur: sg.dur, role: r.k };
      if (r.k === me) ctx.own.push(item);
      else if (sg.lineIdx >= 0) ctx.partner[sg.lineIdx] = item;
      else ctx.partnerFull.push(item);
    }
  }
  return ctx;
}
function camError(e, sc, me) {
  const n = e && e.name;
  if (n === 'NotAllowedError' || n === 'SecurityError') { S.camGranted = false; save(); }
  const msg = n === 'NotAllowedError' || n === 'SecurityError' ? ['카메라·마이크를 허용해 주세요', '주소창의 사이트 설정에서 허용으로 바꾼 뒤 다시 시도해 주세요.']
    : n === 'NotFoundError' ? ['카메라를 찾을 수 없어요', '카메라와 마이크 연결을 확인해 주세요.']
    : n === 'NotReadableError' || n === 'AbortError' ? ['카메라를 사용할 수 없어요', '다른 앱이 카메라를 쓰고 있는지 확인해 주세요.']
    : ['촬영을 시작하지 못했어요', '페이지를 새로고침한 뒤 다시 시도해 주세요.'];
  console.warn('[camera]', n, e);
  view.innerHTML = `<div class="immersive-wrap" style="padding:calc(var(--sat) + 20px) 20px calc(24px + var(--sab))"><div class="empty grow" style="justify-content:center"><div class="ring">${ico('alert', 's28')}</div><p class="t3">${msg[0]}</p><p class="cap">${msg[1]}</p></div>
    <div class="stack" style="gap:8px;max-width:480px;width:100%;margin:0 auto"><button class="btn" id="eretry">다시 시도</button><button class="btn secondary" id="eprac">카메라 없이 연습</button><button class="btn text" id="eback" style="align-self:center">돌아가기</button></div></div>`;
  $('#eretry').onclick = () => enterCamera(sc, me);
  $('#eprac').onclick = () => go('practice');
  $('#eback').onclick = () => render();
}
function pickMime() {
  if (!window.MediaRecorder) return '';
  return ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => { try { return MediaRecorder.isTypeSupported(m); } catch { return false; } }) || '';
}
/* 촬영 화면 — 상태(phase)별로 필요한 정보와 행동만 보여 준다.
 *  ready(촬영 준비) → countdown → rec(내 대사) ⇄ partner(상대역 차례) → linedone(대사 완료·자동 일시정지) → … → end(전체 완료)
 *  paused(수동 일시정지), await(내 차례 대기), stopping(저장 중)
 *  · 내 대사 1줄 = 녹화 구간 1개. 음성 인식으로 대사가 끝나면 구간을 닫고 linedone 으로 간다.
 *  · 상대역 대사: 녹화·음성 인식을 멈추고, 같은 모집의 상대역 영상이 있으면 재생, 없으면 예상 발화 시간으로 자막을 진행한다.
 *  · 제스처: MediaPipe GestureRecognizer(1초 유지). 상태별로 허용 제스처를 제한한다. 모든 제스처는 버튼으로도 실행된다. */
function recordUI(sc, me, stream, ctx = { post: null, partner: {}, partnerFull: [], own: [] }) {
  const lines = sc.lines || [];
  const myCount = me ? lines.filter(l => l.r === me).length : 0;
  const scripted = myCount > 0;
  const pURL = {}; Object.entries(ctx.partner).forEach(([i, x]) => { pURL[i] = URL.createObjectURL(x.blob); });
  const fullURL = ctx.partnerFull[0] ? URL.createObjectURL(ctx.partnerFull[0].blob) : null;
  const FX = window.SM_FX;
  const fx = loadFx(sc, me, ctx.post);
  const st = { mode: 'main', pipe: null, fx, draft: null, vstate: 'idle', testBuf: null, pVid: false, pEnded: false, phase: 'ready', idx: 0, resumeTo: null, elapsed: 0, lastTick: 0, segs: [], cur: null, upto: 0, pUpto: 0, pT0: 0, pDur: 0, pElapsed: 0, pRaf: 0, srFrom: 0, gesture: null, gStart: 0, gLastSeen: 0, cooldown: 0, gStatus: S.settings.gesture ? 'load' : 'off-user', raf: 0, cdT: 0, timerT: 0, fbT: 0, alive: true, srOK: !!SR && S.settings.karaoke, srErr: '' };
  st.segs = ctx.own.map(x => ({ blob: x.blob, lineIdx: x.lineIdx, dur: x.dur || 0 }));
  const recTime = () => st.segs.filter(x => !st.cur || x.lineIdx !== st.cur.lineIdx || x.lineIdx < 0).reduce((a, x) => a + x.dur, 0) + (st.cur ? st.cur.dur : 0);
  const hadSeg = i => st.segs.some(x => x.lineIdx === i);
  const startIdx = () => { if (!st.segs.length) return 0; let i = lines.findIndex((l, j) => l.r === me && !hadSeg(j)); if (i < 0) return 0; while (i > 0 && lines[i - 1].r !== me) i--; return i; };
  const gOn = () => st.gStatus === 'on';
  const gi = name => gOn() && GNAME[name] ? gem(name, 'gi') : '';

  view.innerHTML = `<div class="cam" id="cam" data-phase="ready">
    <div class="stage" id="stage">
      <video class="live" id="vid" playsinline muted autoplay></video>
      <header class="ctop">
        <button class="icbtn glass" id="bexit" aria-label="촬영 닫기">${ico('close', 's20')}</button>
        <div class="cinfo" style="${rc(me)}">${me ? `<span class="rk">${me}</span><span class="rn">${esc(rlabel(sc, me))}</span>` : '<span class="rn">자유 촬영</span>'}<span class="cn" id="ccount"></span></div>
        <div class="cstat" id="cstat" role="status"></div>
      </header>
      <div class="pip" id="pip" hidden><video id="pipv" playsinline></video><span class="pipl" id="pipl"></span></div>
      <div class="gest" id="gest" aria-live="polite"></div>
    </div>
    <div class="cdock">
      <div class="setrow" id="setrow"></div>
      <div class="script" id="mk" aria-live="polite"></div>
      <div class="ctrl" id="ctrl"></div>
    </div>
    <div class="xpanel" id="xp" hidden></div>
  </div>`;
  const vid = $('#vid'); vid.srcObject = stream; vid.play().catch(() => {});
  /* 필터·피치가 적용된 녹화용 스트림: 화면 미리보기와 저장 영상이 같은 캔버스에서 나온다 */
  FX && FX.createPipe(stream, vid, fx).then(pipe => {
    if (!st.alive) { pipe.destroy(); return; }
    st.pipe = pipe;
    if (pipe.glOK) { vid.insertAdjacentElement('afterend', pipe.canvas); vid.classList.add('srcvid'); }
    if (!pipe.glOK && fx.filter !== 'orig') toast('이 기기에서는 필터를 쓸 수 없어요');
    if (!pipe.pitchOK && fx.pitch !== 0) toast('이 브라우저에서는 목소리 변환을 쓸 수 없어요');
    drawAll();
  }).catch(e => { console.warn('[fx pipe]', e); st.pipeFail = true; drawAll(); });
  const recSrc = () => st.pipe ? st.pipe.recStream : stream;
  const mime = pickMime();
  const myLineAt = i => lines[i] && lines[i].r === me;
  const nextMyIdx = from => { for (let i = from; i < lines.length; i++) if (lines[i].r === me) return i; return -1; };
  const myNo = i => lines.slice(0, i + 1).filter(l => l.r === me).length;

  /* ----- speech recognition ----- */
  const L = st.srOK ? makeListener({
    onText: t => {
      if (st.phase !== 'rec' || !scripted || performance.now() < st.srFrom) return;
      const l = lines[st.idx]; if (!l || l.r !== me) return;
      const m = matchLen(l.t, t);
      if (m.upto > st.upto) { st.upto = m.upto; drawK(); }
      if (m.lastRatio >= 0.85) { st.upto = l.t.length; drawK(); lineDone('voice'); }
    },
    onState: s => { st.srState = s; },
    onFatal: err => { st.srOK = false; st.srErr = err === 'audio-capture' ? '마이크를 찾을 수 없어요' : '음성 인식을 쓸 수 없어요'; console.warn('[speech]', err); drawK(); }
  }) : null;
  const srStart = () => { if (L && st.srOK) { st.srFrom = performance.now() + 450; L.reset(); L.start(); } };
  const srStop = () => { L && L.stop(); };

  /* ----- segment recorder ----- */
  const segStart = () => {
    if (!window.MediaRecorder) { toast('이 브라우저는 녹화를 지원하지 않아요'); return false; }
    let r; try { r = mime ? new MediaRecorder(recSrc(), { mimeType: mime }) : new MediaRecorder(recSrc()); } catch { try { r = new MediaRecorder(recSrc()); } catch (e) { recFail(e); return false; } }
    const seg = { r, chunks: [], lineIdx: scripted ? st.idx : -1, dur: 0, keep: true, t0: recTime() };
    r.ondataavailable = e => { if (e.data && e.data.size) seg.chunks.push(e.data); };
    r.onerror = e => recFail(e);
    try { r.start(1000); } catch (e) { recFail(e); return false; }
    st.cur = seg; st.lastTick = performance.now(); return true;
  };
  const tick = () => { if (st.phase === 'rec' && st.cur) { const n = performance.now(); const d = (n - st.lastTick) / 1000; st.lastTick = n; st.cur.dur += d; drawTop(); } };
  st.timerT = setInterval(tick, 250);
  const segClose = keep => new Promise(res => {
    const seg = st.cur; st.cur = null; if (!seg) return res(null);
    tick();
    if (!keep) { seg.r.ondataavailable = null; try { seg.r.stop(); } catch {} return res(null); }
    seg.r.onstop = () => { const blob = new Blob(seg.chunks, { type: seg.r.mimeType || mime || 'video/webm' }); if (blob.size) { st.segs = st.segs.filter(s => s.lineIdx !== seg.lineIdx); st.segs.push({ blob, lineIdx: seg.lineIdx, dur: seg.dur, t0: seg.t0 }); } res(blob); };
    try { seg.r.stop(); } catch { res(null); }
  });
  const recFail = e => { console.warn('[recorder]', e); st.cur = null; st.phase = scripted ? 'await' : 'ready'; drawAll(); flash(`<div class="ghint">${ico('alert')}<p>녹화하지 못했어요</p><small>다시 시도해 주세요</small></div>`, 2600); };

  /* ----- 알림음: 대사 완료·일시정지 때 한 번. 스피커로만 재생하고 녹화 스트림에는 넣지 않는다(녹화도 이미 멈춘 상태). ----- */
  let chimeAC = null;
  const chime = kind => {
    if (S.settings.chime === false) return;
    try {
      const ac = (st.pipe && st.pipe.ac) || chimeAC || (chimeAC = new (window.AudioContext || window.webkitAudioContext)());
      ac.resume && ac.resume().catch(() => {});
      const notes = kind === 'pause' ? [784, 587] : [659, 880];
      notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); const t = ac.currentTime + i * 0.13; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.32); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.35); });
      window.__sm_chimes = (window.__sm_chimes || 0) + 1;
    } catch (e) { console.warn('[chime]', e); }
  };
  /* 중앙 상태 피드백(일시정지 아이콘 + 굵은 한 줄 + 보조 한 줄). 일정 시간 뒤 사라지고, 상단 상태는 그대로 유지된다. */
  const notice = (title, sub = '', ms = 2200, icon = 'pause') => flash(`<div class="pfx"><span class="pfx-ic">${ico(icon, 's28')}</span><p class="pfx-t">${title}</p>${sub ? `<p class="pfx-s">${sub}</p>` : ''}</div>`, ms);
  /* ----- flow ----- */
  const countdown = (then, msg = '촬영을 시작할게요.') => {
    st.phase = 'countdown'; drawAll(); srStop();
    // 3·2·1: 숫자마다 보라색 원이 1초 동안 줄어들고, 3초가 되는 순간 원을 지우고 촬영을 시작한다
    clearTimeout(st.cdT); const t0 = performance.now();
    const step = n => {
      if (!st.alive) return;
      if (n <= 0) { gestOverlay(''); then(); return; }
      gestOverlay(ringBox(`<span class="countdown">${n}</span>`, 1, 'cd') + (msg ? `<p class="gfb">${msg}</p>` : ''));
      st.cdT = setTimeout(() => step(n - 1), Math.max(0, t0 + (4 - n) * 1000 - performance.now()));
    };
    step(3);
  };
  const runLine = () => {
    if (!scripted) return;
    if (st.idx >= lines.length) { st.phase = 'end'; srStop(); drawAll(); return; }
    if (myLineAt(st.idx)) { st.phase = 'await'; drawAll(); return; }
    partner();
  };
  const recordMyLine = (msg) => countdown(() => { st.upto = 0; if (!segStart()) return; st.phase = 'rec'; drawAll(); srStart(); }, msg);
  const lineDone = () => {
    if (st.phase !== 'rec') return;
    srStop();
    segClose(true).then(() => { if (!st.alive) return; st.phase = 'linedone'; drawAll(); chime('done'); notice('대사 완료', '촬영이 일시정지되었어요.'); try { navigator.vibrate && navigator.vibrate(30); } catch {} });
  };
  /* 상대역 대사 */
  const pip = $('#pip'), pipv = $('#pipv');
  const pipShow = (url, label, k, { loop = false, muted = false } = {}) => {
    pip.hidden = false; pip.style.cssText = rc(k); $('#pipl').textContent = label; pipv.loop = loop; pipv.muted = muted;
    if (pipv.dataset.u !== url) { pipv.src = url; pipv.dataset.u = url; }
    try { pipv.currentTime = 0; } catch {}
    pipv.play().catch(() => { if (!pipv.muted) { pipv.muted = true; pipv.play().catch(() => {}); toast('화면을 탭하면 상대역 소리가 켜져요'); } });
  };
  const pipHide = () => { try { pipv.pause(); } catch {} pip.hidden = true; };
  $('#stage').addEventListener('click', () => { if (!pip.hidden && pipv.muted && !pipv.loop) { pipv.muted = false; } });
  const pStep = () => {
    if (!st.alive || st.phase !== 'partner') return;
    const l = lines[st.idx];
    const e = st.pElapsed + (performance.now() - st.pT0);
    const n = Math.round(l.t.length * Math.min(1, e / Math.max(300, st.pDur - 500)));
    if (n !== st.pUpto) { st.pUpto = n; drawK(); }
    if (st.pVid ? (st.pEnded || e >= st.pDur + 2500) : e >= st.pDur) { partnerNext(); return; }
    st.pRaf = requestAnimationFrame(pStep);
  };
  // 상대역 대사가 끝나면 바로 내 대사 녹화를 이어서 시작한다 (대화 호흡 유지)
  // 상대역 재생 완료 → 일시정지(다음 대사 준비) → 사용자 재개 명령 → 3·2·1 → 다음 대사 녹화. 시간이 지나도 자동으로 녹화하지 않는다.
  const partnerNext = () => { cancelAnimationFrame(st.pRaf); if (st.pVid) pipHide(); st.pVid = false; st.idx++; runLine(); if (st.phase === 'await') { st.cue = true; chime('pause'); notice('상대역 대사 완료', '다음 대사를 준비하세요.', 2400); } };
  /* 다시 듣기: 바로 앞 상대역 대사 묶음을 처음부터 다시 진행(영상이 있으면 영상·음성 재생). 끝나면 다시 준비 상태로 돌아온다. */
  const replayPartner = () => { if (st.phase !== 'await') return; let j = st.idx - 1; if (j < 0 || myLineAt(j)) return; while (j > 0 && !myLineAt(j - 1)) j--; st.idx = j; partner(); };
  const partner = () => {
    const l = lines[st.idx]; const pv = ctx.partner[st.idx];
    st.phase = 'partner'; st.pUpto = 0; st.pElapsed = 0; st.pEnded = false; srStop();
    // 상대역 영상이 없으면 대사 길이와 감정 지문으로 예상 발화 시간을 잡는다 (음성 인식과는 별개)
    const slow = /천천히|조용히|낮게|말을 고르|목이 메|눈물|속삭/.test(l.d || '') ? 1.25 : 1;
    st.pVid = !!pv; st.pDur = pv ? Math.max(800, (pv.dur || 1) * 1000) : (900 + l.t.length * 150) * slow;
    drawAll();
    if (pv) { pipv.onended = () => { st.pEnded = true; }; pipShow(pURL[st.idx], `${l.r} · ${rlabel(sc, l.r)}`, l.r); }
    st.pT0 = performance.now();
    st.pRaf = requestAnimationFrame(pStep);
  };
  const skipPartner = () => { if (st.phase === 'partner' || (st.phase === 'paused' && st.resumeTo === 'partner')) partnerNext(); };
  const pauseAny = () => {
    if (st.phase === 'rec') { tick(); try { st.cur && st.cur.r.pause(); } catch {} srStop(); st.resumeTo = 'rec'; st.phase = 'paused'; drawAll(); chime('pause'); notice('촬영 일시정지', '', 1800); }
    else if (st.phase === 'partner') { cancelAnimationFrame(st.pRaf); st.pElapsed += performance.now() - st.pT0; if (st.pVid) { try { pipv.pause(); } catch {} } st.resumeTo = 'partner'; st.phase = 'paused'; drawAll(); chime('pause'); notice('재생 일시정지', '', 1800); }
  };
  const resumeAny = () => {
    if (st.phase !== 'paused') return;
    if (st.resumeTo === 'partner') { st.phase = 'partner'; st.pT0 = performance.now(); drawAll(); if (st.pVid) pipv.play().catch(() => {}); st.pRaf = requestAnimationFrame(pStep); return; }
    countdown(() => { try { st.cur && st.cur.r.resume(); } catch {} st.lastTick = performance.now(); st.phase = 'rec'; drawAll(); if (scripted) srStart(); }, '촬영을 시작할게요.');
  };
  const canRetake = () => st.phase === 'rec' || st.phase === 'linedone' || (st.phase === 'paused' && st.resumeTo === 'rec') || (st.phase === 'end' && scripted);
  const retake = () => {
    if (!canRetake()) return;
    srStop();
    if (st.phase === 'end') { st.idx = [...lines.keys()].filter(i => lines[i].r === me).pop(); }
    const target = st.idx;
    // 기존 클립은 새 클립 저장(segClose)에 성공할 때 교체된다. 진행 중이던 미완성 구간만 버린다.
    const go2 = () => { if (scripted) { st.idx = target; recordMyLine('다시 촬영할게요.'); } else countdown(() => { if (segStart()) { st.phase = 'rec'; drawAll(); } }, '다시 촬영할게요.'); };
    if (st.cur) segClose(false).then(go2); else go2();
  };
  const continueNext = () => { if (st.phase !== 'linedone') return; st.idx++; runLine(); if (st.phase === 'await' && !hadSeg(st.idx)) recordMyLine('촬영을 시작할게요.'); };
  const skipRecorded = () => { if (st.phase !== 'await' || !hadSeg(st.idx)) return; st.idx++; runLine(); };
  const canFinish = () => ['rec', 'paused', 'linedone', 'partner', 'end', 'await'].includes(st.phase) && (st.cur || st.segs.length);
  const finish = (confirmed = false) => {
    if (!['rec', 'paused', 'linedone', 'partner', 'end', 'await'].includes(st.phase)) return;
    if (!st.cur && !st.segs.length) { toast('아직 촬영한 대사가 없어요'); return; }
    const shot = new Set(st.segs.filter(s => s.lineIdx >= 0).map(s => s.lineIdx)); if (st.cur && st.cur.lineIdx >= 0) shot.add(st.cur.lineIdx);
    const left = scripted ? myCount - shot.size : 0;
    if (left > 0 && !confirmed) { pauseAny(); confirmBox('촬영을 끝낼까요?', `남은 내 대사 ${left}개는 촬영되지 않아요.`, '촬영 완료', () => finish(true)); return; }
    cancelAnimationFrame(st.pRaf); srStop();
    st.phase = 'stopping'; drawAll(); gestOverlay(`<div class="ghint"><div class="spin"></div><p>영상 정리 중</p></div>`);
    segClose(true).then(() => { const segs = st.segs.slice().sort((a, b) => a.lineIdx - b.lineIdx); stopAll(); if (!segs.length) { toast('녹화된 영상이 없어요'); go('shoot'); return; } review(sc, me, segs, ctx.post ? ctx.post.id : null, { ...st.fx }); });
  };
  const mainAction = () => {
    const p = st.phase;
    if (st.mode !== 'main') return;
    if (p === 'ready' && !st.pipe && !st.pipeFail) { toast('카메라를 준비하고 있어요'); return; }
    if (p === 'ready') { if (scripted) { st.idx = startIdx(); runLine(); if (st.phase === 'await' && !hadSeg(st.idx) && !st.cue) recordMyLine('촬영을 시작할게요.'); } else countdown(() => { if (segStart()) { st.phase = 'rec'; drawAll(); } }); }
    else if (p === 'await') { st.cue = false; recordMyLine('촬영을 시작할게요.'); }
    else if (p === 'paused') resumeAny();
    else if (p === 'linedone') continueNext();
  };

  /* ----- rendering ----- */
  const gestOverlay = html => { const g = $('#gest'); if (g) g.innerHTML = html; };
  const flash = (html, ms = 900) => { clearTimeout(st.fbT); gestOverlay(html); st.fbT = setTimeout(() => { if (!st.gesture) idleHint(); }, ms); };
  const ALLOWED = () => ({
    ready: ['Open_Palm', 'Pointing_Up', 'Pinch'], await: ['Open_Palm', 'Thumb_Up'], rec: ['Closed_Fist', 'Victory', 'Thumb_Up'],
    linedone: ['Open_Palm', 'Victory', 'Thumb_Up'], partner: ['Closed_Fist'],
    paused: st.resumeTo === 'rec' ? ['Open_Palm', 'Victory', 'Thumb_Up'] : ['Open_Palm', 'Thumb_Up'], end: scripted ? ['Thumb_Up', 'Victory'] : ['Thumb_Up']
  }[st.phase] || []);
  const GLABEL = { ready: { Open_Palm: '촬영 시작', Pointing_Up: '필터 설정', Pinch: '목소리 설정' }, await: { Open_Palm: '촬영 시작', Thumb_Up: '촬영 완료' }, rec: { Closed_Fist: '일시정지', Victory: '다시 찍기', Thumb_Up: '촬영 완료' }, linedone: { Open_Palm: '계속 진행', Victory: '다시 찍기', Thumb_Up: '촬영 완료' }, partner: { Closed_Fist: '일시정지' }, paused: { Open_Palm: '촬영 재개', Victory: '다시 찍기', Thumb_Up: '촬영 완료' }, end: { Thumb_Up: '결과 보기', Victory: '다시 찍기' } };
  const STAT = { ready: '대기', await: '일시정지', countdown: '', rec: 'REC', partner: '상대역 차례', paused: '일시정지', linedone: '일시정지', end: '촬영 끝', stopping: '저장 중' };
  const drawTop = () => {
    const p = st.phase; const cs = $('#cstat'); if (!cs) return;
    const t = STAT[p];
    cs.className = 'cstat' + (p === 'rec' ? ' rec' : '');
    cs.innerHTML = !t ? '' : p === 'rec' ? `<i class="blink"></i>REC ${fmt(recTime())}` : t === '일시정지' ? `${ico('pause', 's16')}${t} ${fmt(recTime())}` : t;
    $('#ccount').textContent = scripted ? `${Math.max(1, Math.min(myNo(Math.min(st.idx, lines.length - 1)) + (myLineAt(st.idx) ? 0 : 1), myCount))}/${myCount}` : '';
    const cam = $('#cam'); cam.dataset.phase = p; cam.classList.toggle('recording', p === 'rec');
  };
  const drawK = () => {
    const mk = $('#mk'); if (!mk) return;
    if (st.mode !== 'main') { mk.innerHTML = ''; return; }
    if (!scripted) {
      mk.style.cssText = rc(me);
      mk.innerHTML = st.phase === 'ready' ? `<p class="msg">대본 없이 촬영해요</p>${sc.quote ? `<p class="sub">“${esc(sc.quote)}”</p>` : ''}` : '';
      return;
    }
    if (st.phase === 'end') { const n = new Set(st.segs.filter(s => s.lineIdx >= 0).map(s => s.lineIdx)).size; mk.style.cssText = rc(me); mk.innerHTML = `<p class="msg">모든 대사를 촬영했어요</p><p class="sub">내 대사 ${n}/${myCount}</p>`; return; }
    const i = Math.min(st.idx, lines.length - 1);
    const l = lines[i]; const mine = l.r === me;
    mk.style.cssText = rc(l.r);
    const who = `<p class="who"><span class="rk">${l.r}</span><b>${esc(rlabel(sc, l.r))}</b>${l.d ? `<span class="dir">${esc(l.d)}</span>` : ''}</p>`;
    let cur;
    if (!mine) cur = `<p class="cur">${hl(l.t, st.phase === 'partner' || st.phase === 'paused' ? st.pUpto : 0)}</p>`;
    else cur = st.phase === 'linedone' ? `<p class="cur done">${esc(l.t)}</p>` : `<p class="cur">${hl(l.t, st.phase === 'rec' || st.phase === 'paused' ? st.upto : 0)}</p>`;
    let nx = '';
    if (!mine) { const nm = nextMyIdx(i + 1); if (nm >= 0) nx = `<div class="nx"><span>다음 · 내 차례</span><p>${esc(lines[nm].t)}</p></div>`; }
    else { const n = lines[i + 1]; nx = n ? `<div class="nx"><span>다음 · ${n.r === me ? '내 대사' : esc(rlabel(sc, n.r))}</span><p>${esc(n.t)}</p></div>` : ''; }
    const sub = mine && st.phase === 'rec' && !st.srOK ? `<p class="sub">${esc(st.srErr || '음성 인식을 쓸 수 없어요')} · 말한 뒤 ‘대사 완료’를 눌러 주세요</p>` : '';
    mk.innerHTML = who + cur + sub + nx;
  };
  const B = (id, cls, label, gname, { icon = null } = {}) => `<button class="btn ${cls}" id="${id}">${gname ? gi(gname) : ''}${icon && !(gname && gOn()) ? ico(icon, 's20') : ''}${label}</button>`;
  const drawCtl = () => {
    const c = $('#ctrl'); if (!c) return;
    const p = st.phase; let h = '';
    if (st.mode !== 'main') h = '';
    else if (p === 'ready') h = B('bmain', 'grow', '촬영 시작');
    else if (p === 'await') h = (st.idx > 0 && !myLineAt(st.idx - 1) ? B('breplay', 'secondary', '다시 듣기', null, { icon: 'restart' }) : '') + (hadSeg(st.idx) ? B('bskip', 'text', '건너뛰기') : '') + B('bmain', 'grow', '촬영 시작', 'Open_Palm');
    else if (p === 'rec') h = (scripted ? B('bline', 'text', '대사 완료', null, { icon: 'check' }) : B('bdone', 'text', '완료', 'Thumb_Up')) + B('bpause', 'grow', '일시정지', 'Closed_Fist', { icon: 'pause' });
    else if (p === 'partner') h = B('bskipp', 'text', '건너뛰기', null, { icon: 'next' }) + B('bpause', 'secondary grow', '재생 일시정지', 'Closed_Fist', { icon: 'pause' });
    else if (p === 'paused') h = (st.resumeTo === 'rec' ? B('bretake', 'secondary', '다시 찍기', 'Victory') : B('bskipp', 'secondary', '건너뛰기')) + B('bmain', 'grow', '촬영 재개', 'Open_Palm', { icon: 'play' }) + (canFinish() ? B('bdone', 'text', '완료', 'Thumb_Up') : '');
    else if (p === 'linedone') h = B('bretake', 'secondary', '다시 찍기', 'Victory') + B('bmain', 'grow', '계속 진행', 'Open_Palm') + B('bdone', 'text', '완료', 'Thumb_Up');
    else if (p === 'end') h = (scripted ? B('bretake', 'secondary', '다시 찍기', 'Victory') : '') + B('bdone', 'grow', '결과 보기', 'Thumb_Up');
    c.innerHTML = h;
    const on = (id, fn) => { const b = $('#' + id); if (b) b.onclick = fn; };
    on('bmain', mainAction); on('bpause', pauseAny); on('bretake', retake); on('bdone', () => finish()); on('bline', () => lineDone('manual')); on('bskip', skipRecorded); on('bskipp', skipPartner); on('breplay', replayPartner);
    if (p === 'end') { const b = $('#bdone'); if (b) b.className = 'btn grow'; }
  };
  const drawSet = () => {
    const r = $('#setrow'); if (!r) return;
    if (st.phase !== 'ready' || st.mode !== 'main') { r.innerHTML = ''; r.hidden = true; return; }
    r.hidden = false;
    r.innerHTML = `<button class="setbtn" id="fxopen-f" aria-label="필터 설정">${gOn() ? gem('Pointing_Up') : ico('aperture')}<span class="k">필터</span>${fxName(st.fx.filter)}</button>
      <button class="setbtn" id="fxopen-v" aria-label="목소리 설정">${gOn() ? gem('Pinch') : ico('voice')}<span class="k">목소리</span>${pitchLabel(st.fx.pitch)}</button>
      <span class="grow"></span><button class="icbtn" id="ghelp" aria-label="제스처 도움말">${ico('help', 's20')}</button>`;
    $('#fxopen-f').onclick = () => openPanel('filter');
    $('#fxopen-v').onclick = () => openPanel('voice');
    $('#ghelp').onclick = () => gestureHelp();
  };
  const idleHint = () => {
    if (st.mode !== 'main' || st.gesture || st.dropWait) return;
    if ((st.phase === 'ready' || st.phase === 'await') && gOn()) gestOverlay(`${ringBox(gem('Open_Palm'), 0, 'idle')}<p class="gfb">${st.phase === 'await' ? '준비되면 손바닥을 보여주세요.' : '손바닥을 보여주세요'}</p>`);
    else if (st.phase === 'countdown' || st.phase === 'stopping') return;
    else gestOverlay('');
  };
  const drawAll = () => { drawTop(); drawK(); drawCtl(); drawSet(); idleHint(); $('#cam').classList.toggle('xmode', st.mode !== 'main'); };

  /* ----- 표현 설정 패널 (필터 / 목소리) : 촬영 준비 상태에서만 ----- */
  const TEST_LINE = '너한테 꼭 하고 싶은 말이 있어.';
  const xp = $('#xp');
  let vRaf = 0, testRec = null, playSrc = null, playNode = null, playAn = null;
  const setGs = (t, on = false) => { const g = $('#xgs'); if (g) { g.className = 'xp-gs' + (on ? ' on' : ''); g.innerHTML = t; } };
  const xRing = p => { const r = $('#xring'); if (!r) return; if (p == null) { r.innerHTML = ''; return; } const prg = $('.prg', r); if (prg) prg.style.strokeDashoffset = (100 - p * 100).toFixed(1); else r.innerHTML = ringBox(gem('OK'), p, 'sm'); if (p >= 1) $('.gring', r)?.classList.add('done'); };
  const stopPlay = () => { try { playSrc && playSrc.stop(); } catch {} playSrc = null; try { playNode && playNode.disconnect(); } catch {} playNode = null; };
  const openPanel = tab => {
    if (st.phase !== 'ready') return;
    if (st.mode === 'main') st.draft = { ...st.fx };
    st.mode = tab; st.ax = null; st.ok = null; st.y0 = null; st.ys = null; st.gesture = null;
    if (st.pipe) st.pipe.set(st.draft);
    gestOverlay(''); drawPanel(); drawAll();
    st.pipe && st.pipe.beep(1040, 60);
  };
  const closePanel = apply => {
    if (st.mode === 'main') return;
    const kind = st.mode;
    stopPlay(); if (testRec && testRec.state === 'recording') { testRec.onstop = null; testRec.stop(); } testRec = null; cancelAnimationFrame(vRaf);
    if (apply) {
      st.fx = { ...st.draft }; S.fx = S.fx || {}; S.fx[fxKey(sc, me)] = { ...st.fx }; save();
      try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch {} st.pipe && st.pipe.beep(1320, 100);
      toast(kind === 'filter' ? '필터 적용 완료' : '목소리 적용 완료');
    }
    if (st.pipe) { st.pipe.set(st.fx); st.pipe.thumbTargets = null; }
    st.mode = 'main'; st.draft = null; st.vstate = st.testBuf ? 'done' : 'idle'; st.cooldown = performance.now() + 1500;
    xp.hidden = true; xp.innerHTML = ''; drawAll();
  };
  const panelTop = () => `<div class="xp-top"><button class="icbtn glass" data-xclose aria-label="닫기">${ico('close', 's20')}</button><div class="cinfo" style="${rc(me)};display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 12px 0 8px;border-radius:999px;background:var(--overlay-2)">${me ? `<span class="rk">${me}</span>${esc(rlabel(sc, me))}` : '자유 촬영'}</div><button class="icbtn glass" data-xhelp aria-label="제스처 도움말">${ico('help', 's20')}</button></div>`;
  const panelTabs = () => `<div class="seg" role="tablist"><button class="${st.mode === 'filter' ? 'on' : ''}" data-xtab="filter" role="tab">필터</button><button class="${st.mode === 'voice' ? 'on' : ''}" data-xtab="voice" role="tab">목소리</button></div>`;
  const drawPanel = () => {
    xp.hidden = false;
    const d = st.draft;
    if (st.mode === 'filter') {
      xp.innerHTML = `${panelTop()}
        <div class="xp-mid"><p class="xp-big" id="xfname">${fxName(d.filter)}</p><span class="xp-gs" id="xgs"></span><div id="xring"></div></div>
        <div class="xp-bot">${panelTabs()}
          <div class="fthumbs" role="listbox" aria-label="필터">${FX.FILTERS.map(f => `<button class="fth ${d.filter === f.k ? 'on' : ''}" data-f="${f.k}" role="option" aria-selected="${d.filter === f.k}"><canvas width="72" height="72"></canvas><span>${f.n}</span></button>`).join('')}</div>
          <label class="xp-slider" id="xsl" ${d.filter === 'orig' ? 'hidden' : ''}><span class="mic">강도</span><input type="range" min="0" max="100" step="5" id="xstr" value="${Math.round(d.strength * 100)}" aria-label="필터 강도"><b id="xstrv">${Math.round(d.strength * 100)}%</b></label>
          ${gOn() ? `<div class="xp-hint"><span>${gem('Swipe')}검지로 필터 변경</span><span>${gem('OK')}OK로 적용</span></div>` : ''}
          <button class="btn" id="xapply">필터 적용</button></div>`;
      if (st.pipe) st.pipe.thumbTargets = $$('.fth canvas', xp);
      $$('[data-f]', xp).forEach(b => b.onclick = () => setFilter(b.dataset.f));
      $('#xstr').oninput = e => { d.strength = +e.target.value / 100; $('#xstrv').textContent = e.target.value + '%'; st.pipe && st.pipe.set({ strength: d.strength }); };
      if (st.pipe && !st.pipe.glOK) setGs('이 기기에서는 필터를 쓸 수 없어요');
    } else {
      if (st.pipe) st.pipe.thumbTargets = null;
      xp.innerHTML = `${panelTop()}
        <div class="xp-mid voice">
          <div class="vbig"><div class="vscale" id="vscale">${[6, 4, 2, 0, -2, -4, -6].map(v => `<span style="top:${(6 - v) / 12 * 100}%">${pitchLabel(v)}</span>`).join('')}<i id="vmark"></i></div>
            <div><p class="vnum" id="vnum"></p><p class="vdesc" id="vdesc"></p></div></div>
          <canvas class="vwave" id="vwave" width="600" height="90"></canvas><span class="xp-gs" id="xgs"></span><div id="xring"></div></div>
        <div class="xp-bot">${panelTabs()}
          <div class="vtest"><p class="vline">“${TEST_LINE}”</p><p class="vst" id="vst"></p>
            <div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm secondary auto" id="vrec"></button><button class="btn sm text" id="vorig">원본 듣기</button><button class="btn sm text" id="vmod">변경 듣기</button></div></div>
          <div class="row" style="gap:8px"><button class="icbtn" id="vminus" aria-label="한 단계 낮게">−</button><input type="range" min="-6" max="6" step="1" id="vrange" value="${d.pitch}" aria-label="목소리 높낮이"><button class="icbtn" id="vplus" aria-label="한 단계 높게">+</button></div>
          ${gOn() ? `<div class="xp-hint"><span>${gem('PinchMove')}핀치로 높낮이 조절</span><span>${gem('OK')}OK로 적용</span></div>` : ''}
          <div class="row" style="gap:8px"><button class="btn secondary auto" id="vreset">초기화</button><button class="btn grow" id="xapply">목소리 적용</button></div></div>`;
      $('#vrange').oninput = e => setPitch(+e.target.value);
      $('#vminus').onclick = () => setPitch(d.pitch - 1); $('#vplus').onclick = () => setPitch(d.pitch + 1);
      $('#vreset').onclick = () => setPitch(0);
      $('#vrec').onclick = recordTest; $('#vorig').onclick = () => playTest(false); $('#vmod').onclick = () => playTest(true);
      drawVoice(); drawVst(); waveLoop();
      if (st.pipe && !st.pipe.pitchOK) setGs('이 브라우저에서는 목소리 변환을 쓸 수 없어요');
    }
    $('[data-xclose]', xp).onclick = () => closePanel(false);
    $('[data-xhelp]', xp).onclick = () => gestureHelp();
    $('#xapply', xp).onclick = () => closePanel(true);
    $$('[data-xtab]', xp).forEach(b => b.onclick = () => { if (b.dataset.xtab !== st.mode) { stopPlay(); cancelAnimationFrame(vRaf); st.mode = b.dataset.xtab; st.ax = null; st.ok = null; st.y0 = null; drawPanel(); } });
  };
  const setFilter = k => {
    const d = st.draft; d.filter = k; st.pipe && st.pipe.set({ filter: k });
    $$('.fth', xp).forEach(b => { b.classList.toggle('on', b.dataset.f === k); b.setAttribute('aria-selected', b.dataset.f === k); });
    const n = $('#xfname'); if (n) { n.textContent = fxName(k); n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); }
    const sl = $('#xsl'); if (sl) sl.hidden = k === 'orig';
    $('.fth.on', xp)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };
  const stepFilter = dir => { const Lf = FX.FILTERS; const i = Lf.findIndex(f => f.k === st.draft.filter); const j = Math.max(0, Math.min(Lf.length - 1, i + dir)); if (j !== i) { setFilter(Lf[j].k); st.pipe && st.pipe.beep(dir > 0 ? 990 : 760, 50); } };
  const drawVoice = () => {
    const v = st.draft.pitch; const n = $('#vnum'); if (!n) return;
    n.textContent = pitchLabel(v); $('#vdesc').textContent = PITCH_DESC(v);
    $('#vmark').style.top = `${(6 - v) / 12 * 100}%`; $('#vrange').value = v;
  };
  const setPitch = v => {
    v = Math.max(-6, Math.min(6, Math.round(v))); if (v === st.draft.pitch) { drawVoice(); return; }
    st.draft.pitch = v; st.pipe && st.pipe.set({ pitch: v }); if (playNode && playNode.setSemi) playNode.setSemi(v);
    drawVoice(); st.pipe && st.pipe.beep(600 * Math.pow(2, v / 12), 40);
  };
  const VST = { idle: ['mic', '테스트 대사를 녹음해 보세요'], rec: ['mic', '녹음 중'], proc: ['voice', '처리 중'], 'play-orig': ['voice', '원본 재생 중'], 'play-mod': ['voice', '변경된 목소리 재생 중'], done: ['check', '높낮이를 바꾼 뒤 다시 들어 보세요'] };
  const drawVst = (extra = '') => { const e = $('#vst'); if (!e) return; const [ic, t] = VST[st.vstate]; e.className = 'vst' + (st.vstate === 'rec' ? ' rec' : ''); e.innerHTML = `${ico(ic, 's16')} ${t}${extra}`;
    const busy = st.vstate === 'rec' || st.vstate === 'proc'; ['vorig', 'vmod'].forEach(id => { const b = $('#' + id); if (b) b.hidden = !st.testBuf; if (b) b.disabled = busy; }); const r = $('#vrec'); if (r) { r.disabled = busy; r.innerHTML = `${ico('mic', 's18')} ${st.testBuf ? '다시 녹음' : '테스트 녹음'}`; } };
  const recordTest = () => {
    if (!st.pipe || !st.pipe.rawAudio) { toast('마이크를 사용할 수 없어요'); return; }
    stopPlay();
    let r; try { r = new MediaRecorder(new MediaStream([st.pipe.rawAudio])); } catch { toast('이 브라우저는 음성 녹음을 지원하지 않아요'); return; }
    const ch = []; r.ondataavailable = e => { if (e.data.size) ch.push(e.data); };
    testRec = r; st.vstate = 'rec'; let left = 4; drawVst(` · ${left}초`);
    const tk = setInterval(() => { left--; if (st.vstate === 'rec') drawVst(` · ${Math.max(0, left)}초`); }, 1000);
    r.onstop = async () => {
      clearInterval(tk); if (testRec !== r) return; testRec = null; st.vstate = 'proc'; drawVst();
      try { const buf = await new Blob(ch, { type: r.mimeType }).arrayBuffer(); st.testBuf = await st.pipe.ac.decodeAudioData(buf); st.vstate = 'done'; playTest(true); }
      catch (e) { console.warn('[voice test]', e); st.vstate = 'idle'; drawVst(' · 다시 시도해 주세요'); }
    };
    r.start(); setTimeout(() => { if (r.state === 'recording') r.stop(); }, 4000);
  };
  const playTest = async mod => {
    if (!st.testBuf || st.vstate === 'rec' || st.vstate === 'proc') return;
    stopPlay(); const ac = st.pipe.ac; try { await ac.resume(); } catch {}
    const src = ac.createBufferSource(); src.buffer = st.testBuf;
    playAn = ac.createAnalyser(); playAn.fftSize = 1024;
    if (mod) { playNode = await FX.pitchNode(ac, st.draft.pitch); src.connect(playNode); playNode.connect(playAn); } else src.connect(playAn);
    playAn.connect(ac.destination);
    playSrc = src; st.vstate = mod ? 'play-mod' : 'play-orig'; drawVst();
    src.onended = () => { if (playSrc !== src) return; playSrc = null; st.vstate = 'done'; drawVst(); };
    src.start();
  };
  const waveLoop = () => {
    const c = $('#vwave'); if (!c) return; const g = c.getContext('2d'); const W = c.width, H = c.height; const arr = new Uint8Array(512);
    const f = () => {
      if (!c.isConnected || st.mode !== 'voice') return;
      g.clearRect(0, 0, W, H);
      const an = (st.vstate === 'play-orig' || st.vstate === 'play-mod') ? playAn : st.pipe && st.pipe.analyser;
      g.strokeStyle = st.vstate.startsWith('play') || st.vstate === 'rec' ? '#FFFFFF' : '#808080'; g.lineWidth = 3; g.beginPath();
      if (an) { an.getByteTimeDomainData(arr); for (let i = 0; i < arr.length; i++) { const x = i / (arr.length - 1) * W, y = H / 2 + (arr[i] - 128) / 128 * H * 1.2; i ? g.lineTo(x, y) : g.moveTo(x, y); } }
      else { g.moveTo(0, H / 2); g.lineTo(W, H / 2); }
      g.stroke(); vRaf = requestAnimationFrame(f);
    };
    cancelAnimationFrame(vRaf); f();
  };
  /* OK 제스처: 엄지·검지 원 + 나머지 손가락 펼침, 손을 고정한 채 1초 */
  const okHold = (h, now) => {
    if (!st.ok || Math.hypot(h.px - st.ok.x, h.py - st.ok.y) > 0.05) { if (st.ok) setGs('손을 고정해 주세요'); st.ok = { t0: now, x: h.px, y: h.py }; }
    st.ok.seen = now;
    const p = Math.min(1, (now - st.ok.t0) / 1000); xRing(p);
    if (p > 0.05) setGs('OK 인식 중', true);
    if (p >= 1) { st.ok = null; setGs(`${ico('check', 's16')}적용`, true); setTimeout(() => closePanel(true), 300); }
  };
  const okLost = now => { if (st.ok && now - st.ok.seen > 300) { const p = (st.ok.seen - st.ok.t0) / 1000; st.ok = null; xRing(null); if (p > 0.25) setGs('1초 동안 유지해 주세요'); } };
  const filterGesture = (h, now) => {
    if (h.name === 'OK') { st.ax = null; okHold(h, now); return; }
    okLost(now);
    if (h.name === 'Pointing_Up') {
      st.pLast = now; if (st.ax == null) st.ax = h.ix;
      const dx = h.ix - st.ax;
      if (now > (st.swCool || 0) && Math.abs(dx) > 0.12) { stepFilter(dx > 0 ? 1 : -1); st.ax = h.ix; st.swCool = now + 550; }
      if (!st.ok) setGs(`${gem('Swipe')}${dx > 0.03 ? '다음 필터' : dx < -0.03 ? '이전 필터' : '좌우로 움직이세요'}`, true);
    } else if (now - (st.pLast || 0) > 300 && !st.ok) { st.ax = null; setGs(''); }
  };
  const voiceGesture = (h, now) => {
    if (h.name === 'OK') { st.y0 = null; st.ys = null; okHold(h, now); return; }
    okLost(now);
    if (h.name === 'Pinch') {
      const k = st.ys == null ? 1 : 1 - Math.exp(-(now - (st.pinLast || now)) / 120); st.pinLast = now; st.ys = st.ys == null ? h.py : st.ys + (h.py - st.ys) * k;
      if (st.y0 == null) { st.y0 = st.ys; st.v0 = st.draft.pitch; }
      const raw = (st.y0 - st.ys) / 0.045; const n = raw > 0 ? Math.floor(raw) : Math.ceil(raw);
      const v = Math.max(-6, Math.min(6, st.v0 + n));
      if (v !== st.draft.pitch) setPitch(v);
      if ((v === 6 && raw > 0) || (v === -6 && raw < 0)) { st.y0 = st.ys; st.v0 = v; }
      setGs(`${gem('PinchMove')}${raw > 0.4 ? '높게' : raw < -0.4 ? '낮게' : '위아래로 움직이세요'}`, true);
    } else if (now - (st.pinLast || 0) > 250 && !st.ok) { if (st.y0 != null) setGs(`${pitchLabel(st.draft.pitch)} 유지`); else setGs(''); st.y0 = null; st.ys = null; }
  };

  $('#bexit').onclick = () => { const busy = st.cur || st.segs.length; if (st.mode !== 'main') { closePanel(false); return; } if (st.phase === 'rec' || st.phase === 'partner') pauseAny(); if (busy) confirmBox('촬영을 닫을까요?', '저장하지 않은 영상은 사라져요.', '닫기', () => { stopAll(); go('shoot'); }, true); else { stopAll(); go('shoot'); } };

  /* ----- gestures (1초 유지) ----- */
  const ACT = { Open_Palm: mainAction, Closed_Fist: pauseAny, Victory: retake, Thumb_Up: () => finish(), Pointing_Up: () => openPanel('filter'), Pinch: () => openPanel('voice') };
  const HOLD = 1000;
  const ringSet = (name, p, label, cls = '') => {
    const g = $('#gest'); if (!g) return;
    let r = $('.gring', g);
    if (!r || r.dataset.k !== name || r.classList.contains('cd')) { g.innerHTML = `${ringBox(gem(name), p, cls)}<p class="gfb"></p>`; r = $('.gring', g); r.dataset.k = name; }
    else { $('.prg', r).style.strokeDashoffset = (100 - p * 100).toFixed(1); r.className = 'gring ' + cls; }
    $('.gfb', g).innerHTML = label;
  };
  const onGesture = (name, now) => {
    if (!st.alive) return;
    if (now < st.cooldown || st.phase === 'countdown' || st.phase === 'stopping' || $('#sheet-root').children.length) { st.gesture = null; return; }
    if (name && ALLOWED().includes(name)) {
      // State 02. 인식 중: 실제로 같은 손 모양이 연속 인식된 시간으로 진행률을 계산한다
      if (st.gesture !== name) { st.gesture = name; st.gStart = now; clearTimeout(st.fbT); }
      st.gLastSeen = now;
      const p = Math.min(1, (now - st.gStart) / HOLD);
      const label = (GLABEL[st.phase] || {})[name] || GNAME[name].a;
      ringSet(name, p, label);
      if (p >= 1) { // State 04. 완료: 100% + 짧은 완료 애니메이션 후 기능 실행
        st.gesture = null; st.cooldown = now + 1500;
        ringSet(name, 1, `${ico('check', 's18')}${label}`, 'done');
        try { navigator.vibrate && navigator.vibrate(40); } catch {} st.pipe && st.pipe.beep(880, 70);
        if (name === 'Open_Palm') { // 손바닥 → 손 내림 확인 → 3·2·1
          st.dropWait = { t0: now, last: now, act: ACT[name] };
          setTimeout(() => { if (st.dropWait) ringSet(name, 1, '손을 내려 주세요', 'done'); }, 450);
        } else { const act = ACT[name]; st.fbT = setTimeout(() => { if (!st.gesture) idleHint(); }, 700); act(); }
      }
    } else if (st.gesture && now - st.gLastSeen > 300) { // State 03. 중단: 진행률 초기화 · 회색 복귀 · 실행 안 함
      const k = st.gesture, p = (st.gLastSeen - st.gStart) / HOLD; st.gesture = null;
      if (p > 0.2) { ringSet(k, 0, '다시 1초 유지해 주세요', 'idle'); clearTimeout(st.fbT); st.fbT = setTimeout(() => { if (!st.gesture) idleHint(); }, 1100); } else idleHint();
    }
  };
  /* 손바닥 인식 완료 뒤, 손을 내렸는지(손바닥이 0.35초 이상 보이지 않음) 확인하고 카운트다운을 시작한다. 손이 8초 넘게 계속 보이면 그대로 진행. */
  const dropCheck = (name, now) => {
    const d = st.dropWait; if (!d) return false;
    if (name === 'Open_Palm') d.last = now;
    if (now - d.last > 350 || now - d.t0 > 8000) { st.dropWait = null; gestOverlay(''); d.act(); }
    return true;
  };
  const loop = rec => {
    let lastT = 0;
    const f = () => {
      if (!st.alive) return;
      const now = performance.now();
      if (now - lastT > 90 && vid.readyState >= 2) {
        lastT = now;
        try {
          const r = rec.recognizeForVideo(vid, now); const c = r.gestures && r.gestures[0] && r.gestures[0][0];
          const cat = c && c.score > 0.6 && c.categoryName !== 'None' ? c.categoryName : null;
          const h = FX ? FX.classifyHand(r.landmarks && r.landmarks[0], cat, (vid.videoWidth || 9) / (vid.videoHeight || 16)) : { name: cat, cat };
          window.__sm_lastHand = h;
          if (st.mode === 'filter') filterGesture(h, now);
          else if (st.mode === 'voice') voiceGesture(h, now);
          else { const nm = st.phase === 'ready' ? (h.name === 'Pinch' ? (h.wy < 0.62 ? 'Pinch' : null) : h.name) : cat; if (!dropCheck(nm, now)) onGesture(nm, now); }
        } catch (e) { console.warn('[gesture]', e); }
      }
      st.raf = requestAnimationFrame(f);
    };
    f();
  };
  const tutorial = () => {
    if (S.settings.tutorialSeen || !gOn() || !st.alive) return;
    S.settings.tutorialSeen = true; save();
    sheet(`<h2 class="t2">손동작으로 촬영해요</h2>
      <div class="glist">${['Open_Palm', 'Closed_Fist', 'Victory', 'Thumb_Up'].map(k => `<div>${gem(k)}<b>${GNAME[k].n}</b><small>${GNAME[k].a}</small></div>`).join('')}</div>
      <p class="mic">1초 유지하면 실행돼요. 버튼으로도 똑같이 쓸 수 있어요.</p><button class="btn" data-close>확인</button>`, { center: true });
  };
  if (S.settings.gesture && window.__SM_FAKE_HAND) { st.gStatus = 'on'; setTimeout(() => { loop({ recognizeForVideo: () => window.__SM_FAKE_HAND() }); drawAll(); }, 0); } // 자동 테스트용 손 데이터 주입
  else if (S.settings.gesture) {
    loadGesture().then(rec => { if (!st.alive) return; st.gStatus = 'on'; drawAll(); tutorial(); loop(rec); }).catch(e => { console.warn('[gesture load]', e); if (!st.alive) return; st.gStatus = 'fail'; drawAll(); toast('제스처를 쓸 수 없어 버튼으로 촬영해요'); });
  }
  const stopAll = () => { try { stopPlay(); cancelAnimationFrame(vRaf); st.pipe && st.pipe.destroy(); } catch {} try { pipv.pause(); pipv.removeAttribute('src'); pipv.load(); } catch {} Object.values(pURL).forEach(u => URL.revokeObjectURL(u)); fullURL && URL.revokeObjectURL(fullURL); st.alive = false; clearTimeout(st.fbT); cancelAnimationFrame(st.raf); cancelAnimationFrame(st.pRaf); clearTimeout(st.cdT); clearInterval(st.timerT); L && L.stop(); stream.getTracks().forEach(t => t.stop()); };
  cleanup = () => { if (st.cur) { st.cur.r.ondataavailable = null; st.cur.r.onstop = null; try { st.cur.r.stop(); } catch {} } stopAll(); };
  document.addEventListener('visibilitychange', function vis() { if (!st.alive) { document.removeEventListener('visibilitychange', vis); return; } if (document.hidden && (st.phase === 'rec' || st.phase === 'partner')) pauseAny(); });
  window.__sm_rec = st; // for automated checks
  window.__sm_ui = { mainAction, pauseAny, resumeAny, retake, finish, lineDone, skipPartner, openPanel, closePanel };
  drawAll();
  if (!scripted && fullURL) pipShow(fullURL, `${ctx.partnerFull[0].role} · ${rlabel(sc, ctx.partnerFull[0].role)}`, ctx.partnerFull[0].role, { loop: true, muted: true });
}
/* 촬영 결과 → 테이크 저장 / 모집 연결 */
async function attachTake(p, k, t) {
  const old = roleTake(p, k);
  p.takes = { ...(p.takes || {}), [k]: t.id }; p.fx = { ...(p.fx || {}), [k]: t.fx || null }; t.postId = p.id; p.updated = Date.now();
  if (old && old.id !== t.id && old.postId === p.id) { try { for (const sg of old.segs || []) await idb.del(sg.key); } catch {} S.takes = S.takes.filter(x => x.id !== old.id); }
  save();
}
function createPost(sc, me, t, { visibility = 'private', draft = false } = {}) {
  const others = sc.roles.filter(r => r.k !== me).map(r => r.name).join(', ');
  const p = { v: 3, id: 'm' + Date.now().toString(36), ownerId: S.userId, sceneId: sc.id, host: S.profile.name, myRole: me, visibility, draft, takes: t ? { [me]: t.id } : {}, fx: t && t.fx ? { [me]: t.fx } : {}, due: 7,
    note: visibility === 'private' ? '' : `${rlabel(sc, me)} 역을 촬영했어요. ${others} 역으로 함께해 주세요.`, at: Date.now(), updated: Date.now(), composites: {} };
  if (t) t.postId = p.id;
  S.myPosts.unshift(p); save(); return p;
}
function shootRole(p, k, auto = false) {
  S.pick = { sceneId: p.sceneId, role: k, postId: p.id, auto }; save();
  go('shoot'); if (auto) setTimeout(() => $('#sgo')?.click(), 60);
}
/* 촬영 결과 화면: ① 미리보기 ② 주요 저장 ③ 추가 작업(아웃라인 버튼 그리드) ④ 촬영본 삭제(분리) */
const SHARING_ENABLED = false; // 서버(공유 저장소)가 연결되면 true — 그 전에는 '상대역 공개 모집'을 노출하지 않는다
function review(sc, me, segs, postId = null, fx = null) {
  const lines = sc.lines || [];
  const post = postId ? myPost(postId) : null;
  const collab = !post && !!me && sc.roles.length >= 2;
  const urls = segs.map(s => URL.createObjectURL(s.blob));
  const total = segs.reduce((a, s) => a + s.dur, 0), size = segs.reduce((a, s) => a + s.blob.size, 0);
  const label = s => s.lineIdx >= 0 && lines[s.lineIdx] ? lines[s.lineIdx].t : '전체 촬영';
  const others = sc.roles.filter(r => r.k !== me);
  const need = me ? roleNeed(sc, me) : 0, got = new Set(segs.filter(s => s.lineIdx >= 0).map(s => s.lineIdx)).size;
  const replaced = post && roleTake(post, me);
  // 상대역 바로 촬영 대상: 모집이 있으면 아직 촬영되지 않은 배역, 없으면 첫 번째 상대역
  const nextOther = post ? (postRoleStates(post).find(x => x.k !== me && x.st !== 'done') || {}).r : others[0];
  const OPT = (id, icon, t) => `<button class="opt" id="${id}">${ico(icon, 's20')}<span>${t}</span></button>`;
  const primary = post ? `<button class="btn" id="o-post">${ico('lock', 's18')} 내 모집에 저장</button>`
    : collab ? `<button class="btn" id="o-private">${ico('lock', 's18')} 나만 보기로 저장</button>${SHARING_ENABLED ? `<button class="btn secondary" id="o-public">${ico('userPlus', 's18')} 상대역 공개 모집</button>` : ''}`
    : `<button class="btn" id="rsave">${ico('save', 's18')} 영상 저장</button>`;
  const opts = [
    nextOther && (post || collab) ? OPT('o-self', 'camera', `${esc(nextOther.name)} 역 촬영`) : '',
    OPT('rre', 'restart', '다시 찍기'),
    post || collab ? OPT('o-only', 'film', '테이크 저장') : OPT('rdraft', 'clock', '임시 저장'),
    OPT('rdl', 'download', segs.length > 1 ? '클립 내려받기' : '내려받기')
  ].filter(Boolean).join('');
  view.innerHTML = `<div class="immersive-wrap" style="padding:calc(var(--sat) + 8px) 16px calc(20px + var(--sab))">
    <div class="stack" style="max-width:560px;width:100%;margin:0 auto;gap:20px">
    <div class="between"><button class="icbtn" id="rx" aria-label="닫기">${ico('close', 's20')}</button><h1 class="t3">촬영 결과</h1><span style="width:44px"></span></div>
    <section class="stack" style="gap:12px" aria-label="촬영 결과 미리보기">
      <div class="preview"><video id="pv" src="${urls[0]}" controls playsinline></video></div>
      <div class="between"><span class="role" style="${rc(me)}">${me ? `<span class="rk">${me}</span>` : ''}<span class="rn">${esc(rlabel(sc, me))}</span></span><span class="mic num">${fmt(total)}</span></div>
      <p class="cap">${esc(sc.title)} · ${esc(sc.yt ? sc.scene : '오리지널 대본')}</p>
      ${need && got < need ? `<p class="cap" style="color:var(--t1)">내 대사 ${need}개 중 ${got}개를 촬영했어요.</p>` : ''}
      ${segs.length > 1 ? `<div>${segs.map((s, i) => `<button class="line ${i === 0 ? 'cur' : ''}" style="${rc(me)}" data-seg="${i}"><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="txt grow" style="color:var(--t1)">${esc(label(s))}</span><span class="mic num">${fmt(s.dur)}</span></button>`).join('')}</div>` : ''}
      <details class="more"><summary>상세 정보</summary><p class="mic">${(size / 1048576).toFixed(1)}MB${fx ? ` · ${fxSummary(fx)}` : ''} · 대사별 클립 ${segs.length}개</p></details>
    </section>
    <section id="ract" class="stack" style="gap:20px">
      <div class="stack" style="gap:8px">${primary}
        ${post ? `<p class="mic" style="text-align:center">${replaced ? `기존 ${esc(rlabel(sc, me))} 영상을 이 촬영으로 바꿔요.` : `비어 있던 ${esc(rlabel(sc, me))} 역에 저장돼요.`} 다른 배역 영상은 그대로예요.</p>` : ''}</div>
      <div class="opts" role="group" aria-label="추가 작업">${opts}</div>
      <div class="divider"></div>
      <button class="opt danger-lite" id="rdel">${ico('trash', 's20')}<span>촬영본 삭제</span></button>
    </section>
  </div></div>`;
  let curI = 0;
  const pv = $('#pv');
  const show = (i, play) => { curI = i; pv.src = urls[i]; $$('[data-seg]').forEach(b => b.classList.toggle('cur', +b.dataset.seg === i)); if (play) pv.play().catch(() => {}); };
  pv.onended = () => { if (curI < urls.length - 1) show(curI + 1, true); };
  $$('[data-seg]').forEach(b => b.onclick = () => show(+b.dataset.seg, true));
  let handled = false;
  const busy = on => { $$('#ract button').forEach(b => { b.disabled = on; }); };
  const persist = async (status) => {
    if (handled) return null; handled = true; busy(true);
    const id = 't' + Date.now().toString(36);
    try { for (let i = 0; i < segs.length; i++) await idb.put(`${id}_${i}`, segs[i].blob); }
    catch (e) { console.warn('[save]', e); handled = false; busy(false); toast('저장하지 못했어요 · 저장 공간을 확인해 주세요'); return null; }
    let th = null; try { th = await grabThumb(segs[0].blob); } catch {}
    const t = { id, ownerId: S.userId, sceneId: sc.id, role: me, dur: Math.round(total), size, type: segs[0].blob.type, at: Date.now(), status, thumb: th, fx: fx || { ...FX_DEFAULT }, segs: segs.map((s, i) => ({ key: `${id}_${i}`, lineIdx: s.lineIdx, dur: Math.round(s.dur * 100) / 100, t0: Math.round((s.t0 || 0) * 100) / 100 })) };
    S.takes.unshift(t); save(); return t;
  };
  const on = (id, fn) => { const b = $('#' + id); if (b) b.onclick = fn; };
  on('rsave', async () => { if (await persist('saved')) { toast('저장 완료'); go('my-takes'); } });
  on('rdraft', async () => { if (await persist('draft')) { toast('임시 저장 완료'); go('my-drafts'); } });
  on('o-private', async () => { const t = await persist('saved'); if (!t) return; const p = createPost(sc, me, t, { visibility: 'private' }); collabTab = 'mine'; toast('나만 보기로 저장했어요'); go('post-' + p.id); });
  on('o-public', async () => { const t = await persist('saved'); if (!t) return; const p = createPost(sc, me, t, { visibility: 'public' }); collabTab = 'mine'; toast('모집을 등록했어요'); go('post-' + p.id); });
  on('o-only', async () => { if (await persist('saved')) { toast('테이크 저장 완료'); go('my-takes'); } });
  // 상대역 바로 촬영: 지금 촬영본을 먼저 저장(기존 모집이 있으면 같은 모집에) → 같은 작품·장면·모집으로 상대역 촬영 준비 화면 진입
  on('o-self', async () => {
    const t = await persist('saved'); if (!t) return;
    let p = post && myPost(postId);
    if (p) await attachTake(p, me, t); else p = createPost(sc, me, t, { visibility: 'private' });
    const nx = (postRoleStates(p).find(x => x.k !== me && x.st !== 'done') || {}).k || nextRoleOf(p) || (nextOther && nextOther.k);
    toast(`${rlabel(sc, me)} 영상을 저장했어요`); shootRole(p, nx, true);
  });
  on('o-post', async () => {
    const p = myPost(postId); if (!p) { if (await persist('saved')) go('my-takes'); return; }
    const t = await persist(p.draft ? 'draft' : 'saved'); if (!t) return;
    await attachTake(p, me, t);
    toast(myStatus(p) === 'done' ? '모든 배역 촬영 완료' : '내 모집에 저장했어요');
    go('post-' + p.id);
  });
  on('rre', () => { urls.forEach(URL.revokeObjectURL); handled = true; go('shoot'); setTimeout(() => $('#sgo')?.click(), 50); });
  on('rdl', () => { const a = document.createElement('a'); a.href = urls[curI]; a.download = `scenemate-${sc.id}-${me || 'x'}-${curI + 1}.${segs[curI].blob.type.includes('mp4') ? 'mp4' : 'webm'}`; document.body.appendChild(a); a.click(); a.remove(); });
  const discard = () => confirmBox('촬영본을 삭제할까요?', '삭제하면 복구할 수 없어요.', '삭제', () => { handled = true; urls.forEach(URL.revokeObjectURL); go('shoot'); }, true);
  on('rdel', discard);
  $('#rx').onclick = () => handled ? go('shoot') : discard();
  cleanup = () => { setTimeout(() => urls.forEach(URL.revokeObjectURL), 1000); };
}

/* ---------- COLLAB ---------- */
const postStatus = p => { const a = appFor(p.id); if (p.mine) return [MST[myStatus(myPost(p.id))][0]]; if (a) return ['신청함']; if (!p.open.length) return ['모집 완료']; return [`D-${p.due}`]; };
const takeThumb = t => t && t.thumb ? `<img src="${t.thumb}" alt="">` : '';
function slotsHTML(p, sc) {
  const a = appFor(p.id);
  const mp = p.mine ? myPost(p.id) : null;
  return `<div class="slots">${sc.roles.map(r => {
    const lab = st => `<span class="sl" style="${rc(r.k)}"><span class="rk">${r.k}</span><span class="ell">${esc(r.name)}${st ? ` · ${st}` : ''}</span></span>`;
    if (mp) { const t = roleTake(mp, r.k), s2 = roleState(mp, sc, r.k); return t ? `<div class="slot">${takeThumb(t)}${lab(s2 === 'done' ? '' : '일부')}</div>` : `<div class="slot open">${ico('camera', 's20')}${lab('미촬영')}</div>`; }
    if (p.filled[r.k]) return `<div class="slot">${lab(esc(p.filled[r.k]))}</div>`;
    if (a && a.role === r.k) return `<div class="slot open">${ico('check', 's20')}${lab('신청함')}</div>`;
    if (p.open.includes(r.k) && !p.closed) return `<div class="slot open">${ico('plus', 's20')}${lab('모집 중')}</div>`;
    return `<div class="slot open" style="opacity:.5">${lab('')}</div>`;
  }).join('')}</div>`;
}
const postCard = p => { const sc = scene(p.sceneId); const [lbl] = postStatus(p); return `<a class="card post" href="#post-${p.id}">${slotsHTML(p, sc)}<div class="between"><p class="t3 ell">${esc(sc.title)}</p><span class="tag">${lbl}</span></div><p class="cap ell">${esc(p.host)} · ${esc(sc.yt ? sc.scene : '오리지널 대본')}</p></a>`; };
/* ---------- 내 모집: 카드 · 상세 · 수정 · 삭제 · 합성 ---------- */
const roleTile = (p, sc, x) => x.t
  ? `<button class="rtile" style="${rc(x.k)}" data-pv="${p.id}:${x.k}" aria-label="${esc(x.r.name)} 역 영상 보기">${takeThumb(x.t)}<span class="rtplay">${ico('play', 's18')}</span><span class="rtinfo"><span class="role" style="font-size:13px"><span class="rk">${x.k}</span>${esc(x.r.name)}</span><span class="mic" style="color:var(--t2)">${x.st === 'done' ? '촬영 완료' : `일부 ${x.got}/${x.need}`}</span></span></button>`
  : `<button class="rtile empty" style="${rc(x.k)}" data-shoot="${p.id}:${x.k}"><span class="role" style="font-size:13px"><span class="rk">${x.k}</span>${esc(x.r.name)}</span><span class="mic">미촬영</span><span class="rtcta">${ico('camera', 's16')}촬영</span></button>`;
const roleCard = (p, sc, x) => `<div class="rcx ${x.t ? 'done' : 'empty'}" style="${rc(x.k)}">
  ${x.t ? `<button class="rcx-media" data-pv="${p.id}:${x.k}" aria-label="${esc(x.r.name)} 역 영상 미리보기">${takeThumb(x.t)}<span class="rtplay">${ico('play', 's18')}</span></button>` : `<div class="rcx-media">${ico('camera', 's20')}</div>`}
  <div class="rcx-body"><span class="role"><span class="rk">${x.k}</span><span class="rn">${esc(x.r.name)}</span></span>
    <p class="mic">${x.st === 'done' ? `촬영 완료 · ${fmt(x.t.dur)}` : x.st === 'partial' ? `일부 촬영 · 대사 ${x.got}/${x.need}` : `미촬영${x.need ? ` · 대사 ${x.need}줄` : ''}`}${x.t && x.t.fx ? ` · ${fxSummary(x.t.fx)}` : ''}</p>
    <div class="row" style="gap:6px">${x.st === 'done' ? `<button class="btn sm secondary" data-reshoot="${p.id}:${x.k}">다시 촬영</button>`
      : x.st === 'partial' ? `<button class="btn sm" data-shoot="${p.id}:${x.k}">이어서 촬영</button>`
      : `<button class="btn sm" data-shoot="${p.id}:${x.k}">${ico('camera', 's16')} 촬영하기</button>`}</div></div></div>`;
const progressHTML = p => { const rs = postRoleStates(p); const d = rs.filter(x => x.st === 'done').length; const pct = rs.length ? Math.round(d / rs.length * 100) : 0; return `<div class="stack" style="gap:6px"><div class="pbar"><i style="width:${pct}%"></i></div><p class="mic num">${d}/${rs.length} 배역 촬영</p></div>`; };
const cmpValid = (p, k) => p.composites && p.composites[k] && p.composites[k].sig === takesSig(p);
const visLabel = p => `<span class="lockt">${ico(p.visibility === 'private' ? 'lock' : 'users', 's16')}${p.visibility === 'private' ? '나만 보기' : '공개 모집'}</span>`;
function myPostCard(p) {
  const sc = scene(p.sceneId); if (!sc) return '';
  const st = myStatus(p); const rs = postRoleStates(p);
  const made = Object.keys(SM_FX.LAYOUTS).filter(k => cmpValid(p, k));
  return `<div class="card mpost">
    <a class="mp-head" href="#post-${p.id}">${posterHTML(workOf(sc))}<div class="stack" style="gap:4px"><p class="t3 ell">${esc(sc.title)}</p><p class="cap ell">${esc(sc.yt ? sc.scene : '오리지널 대본')}</p><div class="row" style="gap:8px">${visLabel(p)}${st === 'draft' ? '<span class="tag">임시 저장</span>' : ''}</div></div></a>
    <div class="rtiles">${rs.map(x => roleTile(p, sc, x)).join('')}</div>
    <div class="row">${st === 'done' ? `<a class="btn sm grow" href="#post-${p.id}">${ico('film', 's18')} ${made.length ? '완성 영상 보기' : '영상 합성하기'}</a>` : `<button class="btn sm grow" data-cont="${p.id}">이어서 촬영하기</button>`}<button class="icbtn" data-edit="${p.id}" aria-label="모집 설정">${ico('settings', 's20')}</button><button class="icbtn" data-delp="${p.id}" aria-label="모집 삭제">${ico('trash', 's20')}</button></div>
  </div>`;
}
function bindMyPosts(root, refresh) {
  $$('[data-pv]', root).forEach(b => b.onclick = e => { e.preventDefault(); const [pid, k] = b.dataset.pv.split(':'); const t = roleTake(myPost(pid), k); t && openTake(t); });
  $$('[data-shoot]', root).forEach(b => b.onclick = e => { e.preventDefault(); const [pid, k] = b.dataset.shoot.split(':'); shootRole(myPost(pid), k); });
  $$('[data-reshoot]', root).forEach(b => b.onclick = e => { e.preventDefault(); const [pid, k] = b.dataset.reshoot.split(':'); const p = myPost(pid); confirmBox(`${rlabel(scene(p.sceneId), k)} 역을 다시 촬영할까요?`, '새 영상을 저장할 때만 기존 영상이 바뀌어요.', '다시 촬영', () => shootRole(p, k)); });
  $$('[data-cont]', root).forEach(b => b.onclick = () => { const p = myPost(b.dataset.cont); const k = nextRoleOf(p); if (k) shootRole(p, k); else go('post-' + p.id); });
  $$('[data-edit]', root).forEach(b => b.onclick = () => editPostSheet(myPost(b.dataset.edit), refresh));
  $$('[data-delp]', root).forEach(b => b.onclick = () => deletePost(myPost(b.dataset.delp), refresh));
}
const myPostsHTML = () => {
  const list = ownPosts();
  if (!list.length) return emptyBox('userPlus', '등록한 모집이 없어요', '배역을 촬영한 뒤 나만 보기나 공개 모집으로 저장해 보세요.', '#shoot', '촬영하기');
  return `<div class="stack" style="gap:12px">${list.map(myPostCard).join('')}</div><a class="btn text" href="#write" style="align-self:center">${ico('plus', 's18')} 영상 없이 모집 만들기</a>`;
};
function editPostSheet(p, refresh) {
  const sc = scene(p.sceneId);
  sheet(`<div class="between"><h2 class="t2">모집 설정</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <p class="cap">${esc(sc.title)} · ${esc(sc.yt ? sc.scene : '오리지널 대본')}</p>
    <div class="field"><span>공개 범위</span>
      <label class="check"><input type="radio" name="evis" value="private" ${p.visibility === 'private' ? 'checked' : ''}>${ico('lock', 's18')}<span class="lbl grow">나만 보기</span></label>
      ${SHARING_ENABLED || p.visibility === 'public' ? `<label class="check"><input type="radio" name="evis" value="public" ${p.visibility === 'public' ? 'checked' : ''}>${ico('users', 's18')}<span class="lbl grow">공개 모집</span></label>` : ''}</div>
    <label class="field"><span>모집 기간</span><select id="edue">${[1, 3, 7, 14].map(d => `<option value="${d}" ${p.due === d ? 'selected' : ''}>${d}일</option>`).join('')}</select></label>
    <label class="field"><span>안내</span><textarea id="enote" maxlength="200">${esc(p.note)}</textarea></label>
    <label class="check"><input type="checkbox" id="edraft" ${p.draft ? 'checked' : ''}><span class="lbl">임시 저장</span></label>
    <div class="row"><button class="btn secondary" data-close>취소</button><button class="btn" id="eok">저장</button></div>`, {
    onMount: (el, close) => {
      $('#eok', el).onclick = () => {
        p.visibility = $('input[name=evis]:checked', el).value; p.due = +$('#edue', el).value; p.note = $('#enote', el).value.trim(); p.draft = $('#edraft', el).checked; p.updated = Date.now();
        if (!p.draft) Object.values(p.takes || {}).forEach(id => { const t = takeById(id); if (t && t.status === 'draft') t.status = 'saved'; });
        save(); close(); toast('저장 완료'); refresh ? refresh() : render();
      };
    }
  });
}
function deletePost(p, refresh) {
  const n = Object.keys(p.takes || {}).length;
  sheet(`<h2 class="t2">모집을 삭제할까요?</h2><p class="cap">모집과 완성 영상이 삭제돼요.</p>
    ${n ? `<label class="check"><input type="checkbox" id="dvid"><span class="lbl">배역 영상 ${n}개도 삭제</span></label>` : ''}
    <div class="row"><button class="btn secondary" data-close>취소</button><button class="btn danger" id="dok">삭제</button></div>`, {
    center: true, onMount: (el, close) => {
      $('#dok', el).onclick = async () => {
        const withVid = $('#dvid', el) && $('#dvid', el).checked;
        for (const id of Object.values(p.takes || {})) {
          const t = takeById(id); if (!t) continue;
          if (withVid) { try { for (const sg of t.segs || []) await idb.del(sg.key); } catch {} S.takes = S.takes.filter(x => x.id !== id); }
          else { delete t.postId; if (t.status === 'draft') t.status = 'saved'; }
        }
        for (const c of Object.values(p.composites || {})) { try { await idb.del(c.key); } catch {} }
        S.myPosts = S.myPosts.filter(x => x.id !== p.id); save(); close(); toast('삭제했어요');
        if (location.hash === '#post-' + p.id) { collabTab = 'mine'; go('collab'); } else (refresh ? refresh() : render());
      };
    }
  });
}

/* 합성 계획: 대본 순서대로 각 배역의 실제 촬영 구간. 촬영되지 않은 대사는 자막 카드로 채운다. */
async function compositePlan(p) {
  const sc = scene(p.sceneId); const items = [];
  if (sc.lines.length) sc.lines.forEach((l, i) => { const t = roleTake(p, l.r); const sg = t && (t.segs || []).find(x => x.lineIdx === i); items.push({ role: l.r, text: l.t, key: sg ? sg.key : null, dur: sg ? sg.dur : (900 + l.t.length * 120) / 1000 }); });
  else sc.roles.forEach(r => { const t = roleTake(p, r.k); (t && t.segs || []).forEach(sg => items.push({ role: r.k, text: '', key: sg.key, dur: sg.dur })); });
  for (const it of items) if (it.key) { try { it.blob = await idb.get(it.key); } catch {} if (!it.blob) it.key = null; }
  return { sc, items, roles: sc.roles.map(r => r.k) };
}
const cmpOpts = (sc) => ({ title: `${sc.title} · ${sc.yt ? sc.scene : '오리지널 대본'}`, labelOf: k => `${k} · ${rlabel(sc, k)}` });
function compositePreview(p, layout = 'cut') {
  sheet(`<div class="between"><p class="t2">장면 미리보기</p><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <div class="seg" role="tablist">${Object.entries(SM_FX.LAYOUTS).map(([k, v]) => `<button data-lay="${k}" class="${k === layout ? 'on' : ''}">${v.n}</button>`).join('')}</div>
    <div class="cmpstage"><canvas id="cvs"></canvas></div>
    <p class="mic" id="cpos"></p><div class="row"><button class="btn secondary" id="cstop">정지</button><button class="btn" id="cplay">${ico('play', 's18')} 재생</button></div>`, {
    onMount: (el) => {
      let ctl = null; let lay = layout;
      const stop = () => { if (ctl) { ctl.aborted = true; ctl = null; } };
      const obs = new MutationObserver(() => { if (!el.isConnected) { stop(); obs.disconnect(); } }); obs.observe(document.body, { childList: true, subtree: true });
      $$('[data-lay]', el).forEach(b => b.onclick = () => { stop(); lay = b.dataset.lay; $$('[data-lay]', el).forEach(x => x.classList.toggle('on', x === b)); });
      $('#cstop', el).onclick = stop;
      $('#cplay', el).onclick = async () => {
        stop(); const me = ctl = { aborted: false };
        const plan = await compositePlan(p); const pos = $('#cpos', el);
        const r = await SM_FX.runComposite({ ...plan, ...cmpOpts(plan.sc), layout: lay, record: false, canvas: $('#cvs', el), signal: me, onProg: (x, i, n, it) => { pos.textContent = `${i}/${n} · ${it.role} · ${rlabel(plan.sc, it.role)}`; } });
        if (!r.aborted && pos.isConnected) pos.textContent = '재생 완료';
      };
    }
  });
}
function myPostDetail(p) {
  const sc = scene(p.sceneId); if (!sc) return go('collab');
  const st = myStatus(p); const rs = postRoleStates(p);
  const filledN = rs.filter(x => x.t).length;
  const LAY = SM_FX.LAYOUTS;
  const cmpRow = k => { const c = p.composites && p.composites[k]; const ok = cmpValid(p, k);
    return `<div class="cmprow"><div class="between"><p class="lbl">${LAY[k].n}</p><span class="mic num">${ok ? `${fmt(c.dur)} · ${(c.size / 1048576).toFixed(1)}MB` : c ? '다시 만들어야 해요' : ''}</span></div>
      ${ok ? `<div class="preview"><video data-cv="${k}" controls playsinline></video></div>` : ''}
      <div class="row" style="gap:6px">${ok ? `<button class="btn sm" data-cdl="${k}">${ico('save', 's16')} 영상 저장</button>` : ''}<button class="btn sm ${ok ? 'text' : 'secondary'}" data-cmk="${k}">${ok ? '다시 만들기' : `${ico('film', 's16')} 만들기`}</button></div></div>`; };
  view.innerHTML = `<div class="stack" style="gap:20px;max-width:760px;margin:0 auto">
    <div class="page-head"><button class="icbtn" id="pb" aria-label="뒤로">${ico('back', 's20')}</button><div class="row" style="gap:8px"><button class="icbtn" id="pedit2" aria-label="모집 설정">${ico('settings', 's20')}</button><button class="icbtn" id="pdel2" aria-label="모집 삭제">${ico('trash', 's20')}</button></div></div>
    <div class="dhead" style="grid-template-columns:80px 1fr;align-items:center">${posterHTML(workOf(sc))}<div class="stack" style="gap:4px"><h1 class="t2">${esc(sc.title)}</h1><p class="cap">${esc(sc.yt ? sc.scene : '오리지널 대본')}</p><div class="row" style="gap:8px">${visLabel(p)}${st === 'draft' ? '<span class="tag">임시 저장</span>' : ''}</div></div></div>
    ${progressHTML(p)}
    <section class="stack tight"><h2 class="t2">배역</h2>${rs.map(x => roleCard(p, sc, x)).join('')}</section>
    <section class="stack tight" id="cmpbox"><div class="between"><h2 class="t2">완성 영상</h2>${filledN ? `<button class="btn sm text" id="cpv">${ico('play', 's16')} 미리보기</button>` : ''}</div>
      ${st === 'done' ? Object.keys(LAY).map(cmpRow).join('') : `<p class="cap">모든 배역을 촬영하면 합성할 수 있어요.</p>`}
      <div id="cprog"></div></section>
    ${p.visibility === 'public' && p.note ? `<div class="card"><p class="mic">모집 안내</p><p class="bm">${esc(p.note)}</p></div>` : ''}
    ${p.draft ? `<button class="btn secondary" id="ppub">등록하기</button>` : ''}
    <a class="btn text" href="#scene-${sc.id}" style="align-self:center">장면 정보 보기</a></div>`;
  const refresh = () => { const q = myPost(p.id); if (q && location.hash === '#post-' + p.id) myPostDetail(q); };
  $('#pb').onclick = () => history.length > 1 ? history.back() : (collabTab = 'mine', go('collab'));
  bindMyPosts(view, refresh);
  $('#pedit2').onclick = () => editPostSheet(p, refresh);
  $('#pdel2').onclick = () => deletePost(p, refresh);
  $('#ppub') && ($('#ppub').onclick = () => { p.draft = false; p.updated = Date.now(); Object.values(p.takes || {}).forEach(id => { const t = takeById(id); if (t && t.status === 'draft') t.status = 'saved'; }); save(); toast('등록했어요'); refresh(); });
  $('#cpv') && ($('#cpv').onclick = () => compositePreview(p));
  const urls = {};
  Object.keys(LAY).filter(k => cmpValid(p, k)).forEach(k => idb.get(p.composites[k].key).then(b => { const v = $(`[data-cv="${k}"]`); if (!v) return; if (!b) { v.parentElement.outerHTML = '<p class="cap">영상 파일을 찾을 수 없어요. 다시 만들어 주세요.</p>'; return; } urls[k] = URL.createObjectURL(b); v.src = urls[k]; }).catch(() => {}));
  $$('[data-cdl]').forEach(b => b.onclick = () => { const k = b.dataset.cdl; if (!urls[k]) return; const a = document.createElement('a'); a.href = urls[k]; a.download = `scenemate-${sc.id}-${k}.${(p.composites[k].type || '').includes('mp4') ? 'mp4' : 'webm'}`; document.body.appendChild(a); a.click(); a.remove(); });
  let rendering = false;
  $$('[data-cmk]').forEach(btn => btn.onclick = async () => {
    if (rendering) return; rendering = true; const k = btn.dataset.cmk;
    const prog = $('#cprog'); $$('#cmpbox button').forEach(b => { b.disabled = true; });
    prog.innerHTML = `<div class="stack" style="gap:8px"><p class="cap">${LAY[k].n} 합성 중 · 화면을 켜 두세요</p><div class="cmpstage small"><canvas id="cmkc"></canvas></div><div class="pbar"><i id="cpb" style="width:0%"></i></div></div>`;
    try {
      const plan = await compositePlan(p);
      if (!plan.items.some(x => x.blob)) throw new Error('촬영 영상 파일을 찾을 수 없어요');
      if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) throw new Error('이 브라우저는 영상 합성을 지원하지 않아요');
      const { blob, dur } = await SM_FX.runComposite({ ...plan, ...cmpOpts(plan.sc), layout: k, record: true, canvas: $('#cmkc'), onProg: r => { const b = $('#cpb'); if (b) b.style.width = Math.round(r * 100) + '%'; } });
      if (!blob || !blob.size) throw new Error('합성 결과가 비어 있어요');
      const old = p.composites && p.composites[k]; if (old) { try { await idb.del(old.key); } catch {} }
      const key = `cmp_${p.id}_${k}_${Date.now().toString(36)}`;
      await idb.put(key, blob);
      p.composites = { ...(p.composites || {}), [k]: { key, at: Date.now(), dur: Math.round(dur), size: blob.size, type: blob.type, sig: takesSig(p), layout: k } }; p.updated = Date.now(); save();
      toast('합성 완료'); refresh();
    } catch (e) {
      console.warn('[composite]', e);
      rendering = false; $$('#cmpbox button').forEach(b => { b.disabled = false; });
      prog.innerHTML = `<div class="note err">${ico('alert', 's18')}<span>${esc(e && e.message || '합성하지 못했어요')}</span></div>`;
    }
  });
  cleanup = () => { setTimeout(() => Object.values(urls).forEach(u => URL.revokeObjectURL(u)), 1000); };
}
function lockedPost() {
  view.innerHTML = `<div class="stack" style="gap:18px"><div class="page-head"><button class="icbtn" id="pb" aria-label="뒤로">${ico('back', 's20')}</button><span></span></div>
    ${emptyBox('lock', '볼 수 없는 모집이에요', '작성한 계정에서만 볼 수 있어요.', '#collab', '협업으로')}</div>`;
  $('#pb').onclick = () => go('collab');
}
/* 서버가 없을 때 다른 기기와 공유되지 않는 동작은 그 순간에만 짧게 알린다 */
const LOCAL_ONLY = '현재 다른 기기와 공유할 수 없어요';
let collabTab = 'join', collabF = '전체';
routes.collab = () => {
  const posts = allPosts().filter(p => !p.mine || (p.visibility === 'public' && ['recruit', 'progress'].includes(myStatus(myPost(p.id)))));
  const F = { 전체: () => true, '드라마': p => scene(p.sceneId).type === '드라마', '영화': p => scene(p.sceneId).type === '영화', '신청한 글': p => appFor(p.id) };
  view.innerHTML = `<div class="stack" style="gap:16px">
    <div class="page-head"><h1 class="t1">협업</h1><a class="icbtn" href="#write" aria-label="모집 만들기">${ico('plus', 's20')}</a></div>
    <div class="seg" role="tablist"><button class="${collabTab === 'join' ? 'on' : ''}" data-ct="join" role="tab">참여하기</button><button class="${collabTab === 'mine' ? 'on' : ''}" data-ct="mine" role="tab">내 모집 ${ownPosts().length}</button></div>
    <div id="cbody"></div></div>`;
  $$('[data-ct]').forEach(b => b.onclick = () => { collabTab = b.dataset.ct; routes.collab(); });
  const cb = $('#cbody');
  if (collabTab === 'join') {
    const list = posts.filter(F[collabF]);
    cb.innerHTML = `<div class="stack" style="gap:16px"><div class="chips">${Object.keys(F).map(k => `<button class="chip ${collabF === k ? 'on' : ''}" data-cf="${k}">${k}</button>`).join('')}</div>
      ${list.length ? `<div class="stack" style="gap:12px">${list.map(postCard).join('')}</div>` : `<div class="empty"><p class="t3">모집 글이 없어요</p></div>`}</div>`;
    $$('[data-cf]', cb).forEach(b => b.onclick = () => { collabF = b.dataset.cf; routes.collab(); });
  } else {
    cb.innerHTML = myPostsHTML();
    bindMyPosts(cb, () => routes.collab());
  }
};
routes.post = id => {
  const p = allPosts().find(x => x.id === id);
  if (!p) return anyPost(id) ? lockedPost() : go('collab'); // 다른 계정의 비공개·임시 저장 글은 주소로도 열 수 없다
  if (p.mine) return myPostDetail(myPost(id));
  const sc = scene(p.sceneId); const a = appFor(p.id); const [lbl] = postStatus(p);
  view.innerHTML = `<div class="stack" style="gap:18px;max-width:760px;margin:0 auto">
    <div class="page-head"><button class="icbtn" id="pb" aria-label="뒤로">${ico('back', 's20')}</button><span class="tag">${lbl}</span></div>
    <div class="dhead" style="grid-template-columns:80px 1fr;align-items:center">${posterHTML(workOf(sc))}<div class="stack" style="gap:4px"><h1 class="t2">${esc(sc.title)}</h1><p class="cap">${esc(sc.yt ? sc.scene : '오리지널 대본')}</p></div></div>
    ${slotsHTML(p, sc)}
    <div class="card stack" style="gap:8px"><div class="row"><span class="avs">${esc(p.host[0])}</span><p class="lbl grow">${esc(p.host)}</p></div><p class="bm">${esc(p.note)}</p></div>
    <div id="pact"></div>
    <a class="btn text" href="#scene-${sc.id}" style="align-self:center">장면 정보 보기</a></div>`;
  $('#pb').onclick = () => history.length > 1 ? history.back() : go('collab');
  const act = $('#pact');
  if (a) {
    act.innerHTML = `<div class="stack" style="gap:10px"><p class="cap">${esc(rlabel(sc, a.role))} 역으로 신청했어요 · ${ago(a.at)}</p><div class="row"><button class="btn secondary" id="pcancel">신청 취소</button><button class="btn" id="ppr">배역 연습하기</button></div></div>`;
    $('#pcancel').onclick = () => confirmBox('신청을 취소할까요?', '', '신청 취소', () => { S.apps = S.apps.filter(x => x.postId !== id); save(); routes.post(id); });
    $('#ppr').onclick = () => { S.pick = { sceneId: sc.id, role: a.role }; save(); go('practice'); };
  } else if (p.open.length && !p.closed) {
    act.innerHTML = `<div class="stack" style="gap:12px"><h2 class="t2">참여할 배역</h2><div class="grid2">${p.open.map(k => { const r = role(sc, k); return `<button class="rcard empty-role" style="${rc(k)}" data-ap="${k}"><span class="chk">${ico('check', 's16')}</span><span class="rk">${k}</span><span class="t3">${esc(r.name)}</span><span class="mic">${esc(r.desc || r.actor || '')}</span></button>`; }).join('')}</div><button class="btn" id="papply" disabled>참여 신청</button></div>`;
    let pick = p.open.length === 1 ? p.open[0] : null;
    const upd = () => { $$('[data-ap]').forEach(b => { b.classList.toggle('on', b.dataset.ap === pick); }); $('#papply').disabled = !pick; };
    $$('[data-ap]').forEach(b => b.onclick = () => { pick = b.dataset.ap; upd(); });
    upd();
    $('#papply').onclick = () => sheet(`<h2 class="t2">참여 신청</h2><p class="cap">${esc(rlabel(sc, pick))} 역 · ${esc(sc.title)}</p><label class="field"><span>한마디 (선택)</span><textarea id="amsg" maxlength="120"></textarea></label><div class="row"><button class="btn secondary" data-close>취소</button><button class="btn" id="aok">신청하기</button></div>`, {
      onMount: (el, close) => { $('#aok', el).onclick = () => { S.apps.unshift({ postId: id, role: pick, msg: $('#amsg', el).value.slice(0, 120), at: Date.now() }); save(); close(); toast(LOCAL_ONLY); routes.post(id); }; }
    });
  } else {
    act.innerHTML = `<p class="cap">모집이 끝났어요.</p>`;
  }
};
routes.write = () => {
  let sc = (scene(S.pick?.sceneId)?.people > 1 && scene(S.pick.sceneId)) || D.scenes.find(s => s.people > 1);
  let mine = (S.pick?.sceneId === sc.id && role(sc, S.pick.role)) ? S.pick.role : sc.roles[0].k;
  const draw = () => {
    const others = sc.roles.filter(r => r.k !== mine);
    view.innerHTML = `<div class="stack" style="gap:20px;max-width:640px;margin:0 auto">
      <div class="page-head"><button class="icbtn" id="wb" aria-label="뒤로">${ico('back', 's20')}</button><h1 class="t3">모집 만들기</h1><span style="width:44px"></span></div>
      <form id="wf" class="stack" style="gap:16px">
        <label class="field"><span>장면</span><select id="wsc">${D.works.filter(w => clipsOf(w.id).some(c => c.people > 1)).map(w => `<optgroup label="${esc(w.title)}">${clipsOf(w.id).filter(c => c.people > 1).map(c => `<option value="${c.id}" ${c.id === sc.id ? 'selected' : ''}>${esc(c.yt ? c.scene : c.title)}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <div class="field"><span>내 배역</span><div class="grid2">${sc.roles.map(r => `<button type="button" class="rcard ${mine === r.k ? 'on' : ''}" style="${rc(r.k)};min-height:88px" data-mr="${r.k}"><span class="chk">${ico('check', 's16')}</span><span class="rk">${r.k}</span><span class="lbl">${esc(r.name)}</span></button>`).join('')}</div></div>
        <div class="field"><span>모집할 배역</span>${others.map(r => `<label class="check" style="${rc(r.k)}"><input type="checkbox" name="open" value="${r.k}" checked><span class="rk">${r.k}</span><span class="lbl">${esc(r.name)}</span></label>`).join('')}</div>
        <div class="field"><span>공개 범위</span>
          <label class="check"><input type="radio" name="wvis" value="private" ${SHARING_ENABLED ? '' : 'checked'}>${ico('lock', 's18')}<span class="lbl grow">나만 보기</span></label>
          ${SHARING_ENABLED ? `<label class="check"><input type="radio" name="wvis" value="public" checked>${ico('users', 's18')}<span class="lbl grow">공개 모집</span></label>` : ''}</div>
        <label class="field"><span>모집 기간</span><select id="wdue"><option value="1">1일</option><option value="3" selected>3일</option><option value="7">7일</option></select></label>
        <label class="field"><span>안내</span><textarea id="wnote" maxlength="200" placeholder="원하는 톤이나 촬영 방식을 적어 주세요"></textarea></label>
        <div class="row"><button class="btn secondary" type="button" id="wdraft">임시 저장</button><button class="btn" type="submit">등록</button></div>
      </form></div>`;
    $('#wb').onclick = () => history.length > 1 ? history.back() : go('collab');
    $('#wsc').onchange = e => { sc = scene(e.target.value); mine = sc.roles[0].k; draw(); };
    $$('[data-mr]').forEach(b => b.onclick = () => { mine = b.dataset.mr; draw(); });
    const submit = draft => {
      const vis = $('input[name=wvis]:checked').value;
      const open = $$('input[name=open]:checked').map(i => i.value);
      const note = $('#wnote').value.trim();
      if (!draft && !open.length && vis === 'public') { toast('모집할 배역을 골라 주세요'); return; }
      if (!draft && !note && vis === 'public') { toast('안내를 입력해 주세요'); $('#wnote').focus(); return; }
      const p = createPost(sc, mine, null, { visibility: vis, draft });
      p.due = +$('#wdue').value; if (note) p.note = note; save();
      collabTab = 'mine'; toast(draft ? '임시 저장 완료' : vis === 'public' ? LOCAL_ONLY : '등록했어요'); go('post-' + p.id);
    };
    $('#wf').onsubmit = e => { e.preventDefault(); submit(false); };
    $('#wdraft').onclick = () => submit(true);
  };
  draw();
};

/* ---------- MY ---------- */
routes.my = sub => {
  if (sub && MY[sub]) return MY[sub]();
  const practiced = Object.values(S.progress).reduce((a, p) => a + (p.practiced || 0), 0);
  const saved = ownTakes().filter(t => t.status === 'saved').length, drafts = ownTakes().filter(t => t.status === 'draft').length + Object.keys(S.progress).length;
  view.innerHTML = `<div class="stack" style="gap:20px;max-width:640px;margin:0 auto">
    <div class="page-head"><h1 class="t1">마이</h1><a class="icbtn" href="#settings" aria-label="설정">${ico('settings', 's20')}</a></div>
    <div class="prof"><div class="av">${esc(S.profile.name.slice(-2, -1) || S.profile.name[0])}</div><div class="grow stack" style="gap:2px"><p class="t2">${esc(S.profile.name)}</p>${S.profile.bio ? `<p class="cap">${esc(S.profile.bio)}</p>` : ''}</div><button class="btn sm secondary auto" id="pedit">편집</button></div>
    <div class="grid3"><div class="stat"><b>${practiced}</b><span class="mic">연습</span></div><div class="stat"><b>${saved}</b><span class="mic">저장 영상</span></div><div class="stat"><b>${ownPosts().length}</b><span class="mic">내 모집</span></div></div>
    <div class="menu">
      <a href="#my-takes">${ico('film', 's20')}촬영 영상<span class="n">${saved}</span>${ico('chev', 's18')}</a>
      <a href="#my-recruits">${ico('userPlus', 's20')}내 모집<span class="n">${ownPosts().length}</span>${ico('chev', 's18')}</a>
      <a href="#my-drafts">${ico('clock', 's20')}진행 중<span class="n">${drafts}</span>${ico('chev', 's18')}</a>
      <a href="#my-collab">${ico('users', 's20')}참여 신청<span class="n">${S.apps.length}</span>${ico('chev', 's18')}</a>
      <a href="#my-saved">${ico('bookmark', 's20')}저장한 장면<span class="n">${S.bookmarks.length}</span>${ico('chev', 's18')}</a>
    </div></div>`;
  $('#pedit').onclick = () => sheet(`<h2 class="t2">프로필 편집</h2><label class="field"><span>이름</span><input id="pn" maxlength="12" value="${esc(S.profile.name)}"></label><label class="field"><span>소개</span><input id="pbio" maxlength="40" value="${esc(S.profile.bio)}"></label><div class="row"><button class="btn secondary" data-close>취소</button><button class="btn" id="pok">저장</button></div>`, { onMount: (el, close) => { $('#pok', el).onclick = () => { const n = $('#pn', el).value.trim(); if (!n) { toast('이름을 입력해 주세요'); return; } S.profile = { name: n, bio: $('#pbio', el).value.trim() }; const u = curUser(); u.name = n; u.profile = { ...S.profile }; ownPosts().forEach(p => { p.host = n; }); save(); close(); routes.my(); }; } });
};
const subHead = t => `<div class="page-head"><a class="icbtn" href="#my" aria-label="마이로">${ico('back', 's20')}</a><h1 class="t3">${t}</h1><span style="width:44px"></span></div>`;
const takeRow = t => { const sc = scene(t.sceneId); return sc ? `<div class="take" data-t="${t.id}"><div class="th">${t.thumb ? `<img src="${t.thumb}" alt="">` : ''}</div><div class="stack" style="gap:3px"><p class="lbl ell">${esc(sc.title)}</p><span class="role" style="${rc(t.role)};font-size:13px">${t.role ? `<span class="rk">${t.role}</span>` : ''}${esc(rlabel(sc, t.role))}</span><p class="mic num">${fmt(t.dur)} · ${ago(t.at)}${t.postId && myPost(t.postId) && myPost(t.postId).visibility === 'private' ? ' · 나만 보기' : ''}</p></div><button class="icbtn" data-play="${t.id}" aria-label="재생">${ico('play', 's18')}</button></div>` : ''; };
function bindTakes() { $$('[data-play]').forEach(b => b.onclick = () => { const t = takeById(b.dataset.play); t && openTake(t); }); }
async function openTake(t) {
  if (!t || t.ownerId !== S.userId) { toast('이 계정에서 볼 수 없는 영상이에요'); return; }
  const sc = scene(t.sceneId);
  const keys = t.segs && t.segs.length ? t.segs.map(s => s.key) : [t.id];
  const blobs = [];
  try { for (const k of keys) { const bl = await idb.get(k); if (bl) blobs.push(bl); } } catch {}
  if (!blobs.length) { toast('영상 파일을 찾을 수 없어요'); return; }
  const urls = blobs.map(x => URL.createObjectURL(x));
  const lab = i => { const s = t.segs && t.segs[i]; const l = s && s.lineIdx >= 0 && sc.lines[s.lineIdx]; return l ? `${i + 1}/${urls.length} · ${l.t}` : urls.length > 1 ? `${i + 1}/${urls.length}` : ''; };
  sheet(`<div class="between"><p class="t2 ell">${esc(sc.title)}</p><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div><div class="preview"><video id="tv" src="${urls[0]}" controls playsinline autoplay></video></div><p class="mic" id="tvl">${esc(lab(0))}</p>
    <span class="role" style="${rc(t.role)}">${t.role ? `<span class="rk">${t.role}</span>` : ''}${esc(rlabel(sc, t.role))}<span class="ra">${fmt(t.dur)}${t.fx ? ` · ${fxSummary(t.fx)}` : ''}</span></span>
    ${t.postId && myPost(t.postId) ? `<a class="btn sm secondary" href="#post-${t.postId}">${ico('users', 's18')} 연결된 모집 보기</a>` : ''}
    <div class="row">${t.status === 'draft' ? '<button class="btn sm" id="tsave">저장</button>' : ''}<button class="btn sm secondary" id="tdl">내려받기</button><button class="btn sm danger" id="tdel">삭제</button></div>`, {
    onMount: (el, close) => {
      let i = 0; const tv = $('#tv', el);
      tv.onended = () => { if (i < urls.length - 1) { i++; tv.src = urls[i]; $('#tvl', el).textContent = lab(i); tv.play().catch(() => {}); } };
      $('#tdl', el).onclick = () => { const a = document.createElement('a'); a.href = urls[i]; a.download = `scenemate-${t.sceneId}-${i + 1}.${(t.type || '').includes('mp4') ? 'mp4' : 'webm'}`; document.body.appendChild(a); a.click(); a.remove(); };
      $('#tsave', el) && ($('#tsave', el).onclick = () => { t.status = 'saved'; save(); close(); toast('저장 완료'); render(); });
      $('#tdel', el).onclick = () => { close(); confirmBox('영상을 삭제할까요?', `복구할 수 없어요.${t.postId && myPost(t.postId) ? ' 연결된 모집에서 이 배역이 비워져요.' : ''}`, '삭제', async () => { try { for (const k of keys) await idb.del(k); } catch {} S.takes = S.takes.filter(x => x.id !== t.id); S.myPosts.forEach(p => Object.keys(p.takes || {}).forEach(k => { if (p.takes[k] === t.id) { delete p.takes[k]; p.updated = Date.now(); } })); save(); toast('삭제했어요'); render(); }, true); };
    }
  });
}
const emptyBox = (icon, t, d, href, cta) => `<div class="empty"><div class="ring">${ico(icon, 's28')}</div><p class="t3">${t}</p>${d ? `<p class="cap">${d}</p>` : ''}${href ? `<a class="btn sm auto" href="${href}">${cta}</a>` : ''}</div>`;
const MY = {
  recruits: () => { view.innerHTML = `<div class="stack" style="gap:14px;max-width:640px;margin:0 auto">${subHead('내 모집')}${myPostsHTML()}</div>`; bindMyPosts(view, MY.recruits); },
  takes: () => { const list = ownTakes().filter(t => t.status === 'saved'); view.innerHTML = `<div class="stack" style="gap:8px;max-width:640px;margin:0 auto">${subHead('촬영 영상')}${list.length ? `<div>${list.map(takeRow).join('')}</div>` : emptyBox('film', '저장한 영상이 없어요', '', '#shoot', '촬영하기')}</div>`; bindTakes(); },
  drafts: () => {
    const takes = ownTakes().filter(t => t.status === 'draft');
    const prog = Object.entries(S.progress).filter(([id]) => scene(id));
    view.innerHTML = `<div class="stack" style="gap:14px;max-width:640px;margin:0 auto">${subHead('진행 중')}
      ${takes.length ? `<h2 class="lbl muted">임시 저장 영상</h2><div>${takes.map(takeRow).join('')}</div>` : ''}
      <h2 class="lbl muted">연습 기록</h2>
      ${prog.length ? `<div class="list">${prog.map(([id, p]) => { const sc = scene(id); return `<div class="row" style="padding:12px 0"><div class="grow stack" style="gap:3px"><p class="lbl ell">${esc(sc.title)}</p><span class="role" style="${rc(p.role)};font-size:13px">${p.role ? `<span class="rk">${p.role}</span>` : ''}${esc(rlabel(sc, p.role))}<span class="ra">연습 ${p.practiced || 0}회 · ${ago(p.at)}</span></span></div><button class="btn sm auto" data-pc="${id}">이어서</button><button class="icbtn clear" data-px="${id}" aria-label="기록 삭제">${ico('trash', 's18')}</button></div>`; }).join('')}</div>` : '<p class="cap">진행 중인 연습이 없어요.</p>'}</div>`;
    bindTakes();
    $$('[data-pc]').forEach(b => b.onclick = () => { S.pick = { sceneId: b.dataset.pc, role: S.progress[b.dataset.pc].role }; save(); go('practice'); });
    $$('[data-px]').forEach(b => b.onclick = () => { delete S.progress[b.dataset.px]; save(); MY.drafts(); });
  },
  collab: () => {
    view.innerHTML = `<div class="stack" style="gap:14px;max-width:640px;margin:0 auto">${subHead('참여 신청')}${S.apps.length ? `<div class="list">${S.apps.map(a => { const p = allPosts().find(x => x.id === a.postId); const sc = p && scene(p.sceneId); return sc ? `<a class="row" href="#post-${p.id}" style="padding:12px 0">${posterHTML(workOf(sc), { cls: '' }).replace('class="pst', 'style="width:48px" class="pst')}<div class="grow stack" style="gap:3px"><p class="lbl ell">${esc(sc.title)}</p><span class="role" style="${rc(a.role)};font-size:13px"><span class="rk">${a.role}</span>${esc(rlabel(sc, a.role))}</span><p class="mic">${ago(a.at)} · 승인 대기</p></div></a>` : ''; }).join('')}</div>` : emptyBox('users', '참여 신청이 없어요', '', '#collab', '협업 둘러보기')}</div>`;
  },
  saved: () => { const list = S.bookmarks.map(scene).filter(Boolean); view.innerHTML = `<div class="stack" style="gap:8px;max-width:640px;margin:0 auto">${subHead('저장한 장면')}${list.length ? `<div class="list">${list.map(scard).join('')}</div>` : emptyBox('bookmark', '저장한 장면이 없어요', '', '#explore', '탐색하기')}</div>`; }
};
routes.settings = () => {
  view.innerHTML = `<div class="stack" style="gap:16px;max-width:640px;margin:0 auto">
    <div class="page-head"><a class="icbtn" href="#my" aria-label="마이로">${ico('back', 's20')}</a><h1 class="t3">설정</h1><span style="width:44px"></span></div>
    <h2 class="lbl muted">촬영</h2>
    <label class="switch"><span class="lbl">제스처 인식</span><input type="checkbox" id="st-g" ${S.settings.gesture ? 'checked' : ''}></label>
    <label class="switch"><span class="lbl">음성 인식 자막</span><input type="checkbox" id="st-k" ${S.settings.karaoke ? 'checked' : ''}></label>
    <label class="switch"><span class="lbl">대사 완료·일시정지 알림음</span><input type="checkbox" id="st-c" ${S.settings.chime !== false ? 'checked' : ''}></label>
    <button class="menu" id="st-help" style="width:100%"><div>${ico('help', 's20')}<span class="grow">제스처 안내</span>${ico('chev', 's18')}</div></button>
    <h2 class="lbl muted">권한</h2>
    <div class="menu" id="perm"></div>
    <h2 class="lbl muted">개인정보</h2>
    <div class="card cap">촬영한 영상과 모집 정보는 이 기기 브라우저에만 저장돼요. 서버로 업로드하거나 다른 사람에게 공개하지 않아요. 브라우저 데이터를 지우면 함께 삭제돼요.</div>
    <h2 class="lbl muted">계정</h2>
    <label class="field"><span>현재 계정</span><select id="acsel">${S.users.map(u => `<option value="${u.id}" ${u.id === S.userId ? 'selected' : ''}>${esc(u.name)}</option>`).join('')}</select></label>
    <button class="btn sm secondary" id="acnew">${ico('plus', 's18')} 계정 추가</button>
    <h2 class="lbl muted">데이터</h2>
    <button class="btn danger" id="reset">모든 데이터 삭제</button>
    <p class="credit">${posterCredit}</p></div>`;
  $('#st-g').onchange = e => { S.settings.gesture = e.target.checked; save(); };
  $('#st-k').onchange = e => { S.settings.karaoke = e.target.checked; save(); };
  $('#st-c').onchange = e => { S.settings.chime = e.target.checked; save(); };
  $('#st-help').onclick = () => gestureHelp();
  const switchTo = id => { const u = S.users.find(x => x.id === id); if (!u) return; S.userId = id; S.profile = { ...(u.profile || { name: u.name, bio: '' }) }; S.pick = null; save(); toast(`${u.name} 계정으로 전환했어요`); routes.settings(); };
  $('#acsel').onchange = e => switchTo(e.target.value);
  $('#acnew').onclick = () => { const u = newUser(`계정 ${S.users.length + 1}`); S.users.push(u); save(); switchTo(u.id); };
  $('#reset').onclick = () => confirmBox('모든 데이터를 삭제할까요?', '촬영 영상, 연습 기록, 모집, 저장한 장면이 모두 삭제돼요.', '삭제', async () => { try { await idb.clear(); } catch {} try { localStorage.removeItem(KEY); } catch {} S = fresh(); ensureUser(); save(); toast('삭제했어요'); go('home'); }, true);
  (async () => {
    const q = async n => { try { return (await navigator.permissions.query({ name: n })).state; } catch { return 'unknown'; } };
    const L = { granted: '허용됨', denied: '거부됨', prompt: '요청 전', unknown: '확인 불가' };
    const [c, m] = await Promise.all([q('camera'), q('microphone')]);
    const el = $('#perm'); if (!el) return;
    el.innerHTML = [['카메라', L[c] || L.unknown, 'camera', c === 'denied'], ['마이크', L[m] || L.unknown, 'mic', m === 'denied'], ['음성 인식', SR ? '지원' : '미지원', 'voice', !SR]].map(([n, s, i, bad]) => `<div>${ico(i, 's20')}<span class="grow">${n}</span><span class="n" style="${bad ? 'color:var(--err)' : ''}">${s}</span></div>`).join('');
  })();
};


render();
})();

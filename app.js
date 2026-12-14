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
const FIGURE = ''; const FIGURE_OLD = '<div class="figure"><svg viewBox="0 0 100 120"><circle cx="50" cy="38" r="20" fill="rgba(0,0,0,.45)"/><path d="M12 120c2-30 18-48 38-48s36 18 38 48z" fill="rgba(0,0,0,.45)"/></svg></div>';

/* ---------- storage ---------- */
const KEY = 'scenemate.v2';
const fresh = () => ({ bookmarks: ['c-fbXjsgmYbfY'], recent: [], progress: { 'c-r6Ka0xvfjPk': { role: 'A', practiced: 3, at: Date.now() - 864e5 } }, takes: [], apps: [], myPosts: [], pick: null, profile: { name: '윤하린', bio: '감정 연기를 연습하는 배우 지망생' }, settings: { gesture: true, karaoke: true } });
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
const rc = k => `--rc:${k ? `var(--r${k})` : 'var(--lav)'}`;
const rlabel = (sc, k) => role(sc, k)?.name || '배역 미지정';
const ractor = (sc, k) => role(sc, k)?.actor || (role(sc, k)?.extra ? '연습용 상대역' : '');
const rpill = (sc, k, extra = '') => `<span class="rpill" style="${rc(k)}"><i class="rdot"></i>${esc(rlabel(sc, k))}${ractor(sc, k) ? ` <span class="muted" style="font-weight:400">${esc(ractor(sc, k))}</span>` : ''}${extra}</span>`;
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
const MST = { recruit: ['모집 중', 'pink'], progress: ['촬영 진행 중', 'purple'], done: ['촬영 완료', 'ok'], draft: ['임시 저장', ''] };
const VIS = { private: ['🔒 나만 보기', 'warn'], public: ['공개 모집', 'pink'] };
const visTag = p => `<span class="tag ${VIS[p.visibility][1]}">${VIS[p.visibility][0]}</span>`;
const recruitLabel = p => { const s = myStatus(p); return s === 'draft' ? '임시 저장 · 내 모집에서만 보여요' : s === 'done' ? '모든 배역 촬영 완료' : p.visibility === 'private' ? '비공개 · 다른 사용자에게 노출되지 않아요' : '공개 · 협업 피드에서 상대역을 모집 중이에요'; };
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
  sheet(`<h2 class="t3">${title}</h2><p class="cap">${body}</p><div class="row"><button class="btn ghost" data-close>취소</button><button class="btn ${danger ? 'danger' : ''}" id="cfm">${okLabel}</button></div>`, { center: true, onMount: (el, close) => { $('#cfm', el).onclick = () => { close(); onOk(); }; } });
}
const posterStyle = sc => sc.yt ? `--pg:url('${thumb(sc.yt)}') center/cover no-repeat, ${D.GENRE_POSTER[sc.genre] || '#25242A'}` : `--pg:${sc.poster || D.GENRE_POSTER[sc.genre]}`;
const greet = () => { const h = new Date().getHours(); return h < 6 ? '늦은 밤이에요' : h < 12 ? '좋은 아침이에요' : h < 18 ? '좋은 오후예요' : '좋은 저녁이에요'; };
const sceneMeta = sc => `${sc.type} · ${sc.genre} · ${sc.people ? `등장인물 ${sc.people}명` : '등장인물 확인 중'} · ${!sc.yt ? `대사 ${sc.lines.length}줄` : sc.long ? '하이라이트 클립' : '쇼츠'}`;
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
  const fallback = msg => {
    box.innerHTML = `<div class="ytfail" style="${posterStyle(sc)}"><div class="shade"></div><div class="ytfail-in"><p class="lbl">${msg}</p><a class="btn sm" href="${ytUrl(sc)}" target="_blank" rel="noopener">${ico('play', 's18')} YouTube에서 열기</a></div></div>`;
    ev.onFail && ev.onFail();
  };
  if (!sc.yt) { box.className = 'ytbox wide'; box.innerHTML = `<div class="ytfail" style="${posterStyle(sc)}"><div class="shade"></div><div class="ytfail-in"><span class="tag purple" style="align-self:flex-start">SCENE MATE 오리지널</span><p class="t3">${esc(sc.title)}</p><p class="cap">창작 연습 대본 · 참고 영상 없음 · 대사 ${sc.lines.length}줄</p></div></div>`; return { destroy() {} }; }
  if (!sc.embed) { fallback('이 영상은 게시자 설정으로 사이트 안에서 재생할 수 없어요.'); return { destroy() {} }; }
  box.innerHTML = `<div class="ytslot"></div><div class="ytload" style="${posterStyle(sc)}"><span class="playfab" style="position:static!important">${ico('play', 's20')}</span></div>`;
  let player = null, dead = false;
  ytApi().then(YT => {
    if (dead) return;
    player = new YT.Player(box.querySelector('.ytslot'), {
      videoId: sc.yt, width: '100%', height: '100%',
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1, origin: location.origin },
      events: {
        onReady: () => { box.querySelector('.ytload')?.remove(); ev.onReady && ev.onReady(player); },
        onStateChange: e => ev.onState && ev.onState(e.data, player),
        onError: e => { const c = e.data; fallback(c === 101 || c === 150 ? '이 영상은 게시자 설정으로 사이트 안에서 재생할 수 없어요.' : c === 100 ? '영상을 찾을 수 없어요. 삭제되었거나 비공개로 바뀌었을 수 있어요.' : '영상을 불러오지 못했어요.'); }
      }
    });
  }).catch(() => { if (!dead) fallback('YouTube 플레이어를 불러오지 못했어요. 네트워크를 확인해 주세요.'); });
  return { get p() { return player; }, destroy() { dead = true; try { player && player.destroy(); } catch {} } };
}

/* ---------- HOME ---------- */
routes.home = () => {
  const feat = scene('c-gDZqWjjd7mg') || D.scenes[0];
  const prog = Object.entries(S.progress).filter(([id]) => scene(id)).sort((a, b) => b[1].at - a[1].at);
  const officialList = D.scenes.filter(s => s.official && s.people).slice(0, 5);
  const collabScenes = D.scenes.filter(s => s.collab);
  view.innerHTML = `<div class="stack">
    <div class="between">
      <div class="row grow"><div class="avs" style="width:44px;height:44px;border-radius:22px;font-size:18px">${esc(S.profile.name.slice(-2, -1) || S.profile.name[0])}</div>
        <div class="grow"><p class="cap">${esc(S.profile.name.slice(1) || S.profile.name)}님, ${greet()}</p><p class="bm" style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">오늘은 어떤 장면을 연기할까요?</p></div></div>
      <div class="row" style="gap:8px"><a class="icbtn" href="#explore" aria-label="검색">${ico('search', 's20')}</a><button class="icbtn" id="bell" aria-label="알림">${ico('bell', 's20')}${S.apps.length ? '<i class="badge"></i>' : ''}</button></div>
    </div>
    <a class="hero" href="#scene-${feat.id}" style="${posterStyle(feat)}" aria-label="오늘의 장면 ${esc(feat.title)} 보기">
      <div class="poster"></div><div class="shade"></div>
      <div class="tags"><span class="tag purple">${feat.type}</span>${feat.collab ? '<span class="tag pink">협업 가능</span>' : ''}</div>
      <p class="ovl" style="color:rgba(255,255,255,.8)">오늘의 장면 · ${feat.genre}</p>
      <p class="t1">${esc(feat.title)}</p><p class="cap">${esc(feat.scene)} · ${feat.roles.map(r => esc(r.name)).join(' · ')}</p>
      <span class="playfab">${ico('play', 's20')}</span>
    </a>
    <div class="sect-head"><h2 class="t3">이어서 연습하기</h2>${prog.length ? '<a href="#my-drafts">모두 보기</a>' : ''}</div>
    ${prog.length ? `<div class="hs">${prog.map(([id, p]) => { const sc = scene(id); return `<div class="card proj">
      <div class="row" style="gap:12px"><div class="poster" style="width:52px;height:66px;${posterStyle(sc)}"></div>
        <div class="grow"><p class="bm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(sc.title)}</p><p class="cap" style="color:var(--r${p.role || 'A'})">${esc(rlabel(sc, p.role))} 연습 중</p><p class="mic">${ago(p.at)} · 연습 ${p.practiced || 0}회</p></div></div>
      <p class="mic" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(sc.scene)}</p>
      <button class="btn sm" data-cont="${id}">이어서 연습하기</button></div>`; }).join('')}</div>`
      : `<div class="card row"><div class="grow"><p class="bm">아직 연습 기록이 없어요</p><p class="cap">장면과 극중 배역을 고르면 여기에서 이어서 할 수 있어요.</p></div><a class="btn sm" style="width:auto" href="#explore">장면 찾기</a></div>`}
    <h2 class="t3">장르로 찾기</h2>
    <div class="hs" style="gap:8px"><button class="chip" data-type="드라마">드라마</button><button class="chip" data-type="영화">영화</button><button class="chip" data-type="오리지널">오리지널 대본</button>${D.GENRES.map(g => `<button class="chip" data-genre="${g}">${g}</button>`).join('')}</div>
    <div class="sect-head"><h2 class="t3">함께 연기할 수 있는 장면</h2><a href="#collab">협업 보기</a></div>
    <div class="hs">${collabScenes.slice(0, 10).map(vcard).join('')}</div>
    <div class="sect-head"><h2 class="t3">공식 채널 하이라이트</h2><a href="#explore">더 보기</a></div>
    <div class="stack" style="gap:10px">${officialList.map(scard).join('')}</div>
  </div>`;
  $$('[data-genre]').forEach(b => b.onclick = () => { resetEX(); EX.genre = [b.dataset.genre]; go('explore'); });
  $$('[data-type]').forEach(b => b.onclick = () => { resetEX(); EX.type = b.dataset.type; go('explore'); });
  $$('[data-cont]').forEach(b => b.onclick = () => { const id = b.dataset.cont; S.pick = { sceneId: id, role: S.progress[id].role }; save(); go('practice'); });
  $('#bell').onclick = notifSheet;
};
const charLine = sc => sc.roles.some(r => !r.extra) ? sc.roles.filter(r => !r.extra).map(r => esc(r.name)).join(' · ') : '등장인물 확인 중';
const vcard = sc => `<a class="vcard" href="#scene-${sc.id}"><div class="poster" style="${posterStyle(sc)}"><div class="between"><span class="tag" style="background:rgba(0,0,0,.55);color:#fff">${sc.type}</span>${sc.official ? '<span class="tag ok">공식</span>' : ''}</div><div><p class="t3" style="color:#fff;text-shadow:0 1px 8px #000">${esc(sc.title)}</p><p class="mic" style="color:#eee;text-shadow:0 1px 6px #000">${charLine(sc)}</p></div></div><p class="mic" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(sc.scene)}</p></a>`;
const scard = sc => `<a class="scard" href="#scene-${sc.id}"><div class="poster" style="${posterStyle(sc)}"><span class="pmark">${ico('play', 's16')}</span></div><div class="meta"><div class="tags"><span class="tag">${sc.type}</span><span class="tag">${sc.genre}</span>${sc.official ? '<span class="tag ok">공식 채널</span>' : ''}${sc.collab ? '<span class="tag pink">협업 가능</span>' : ''}</div><p class="tit">${esc(sc.title)}</p><p class="cap" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(sc.scene)}</p><p class="mic">${charLine(sc)}</p></div>${isBm(sc.id) ? `<span style="color:var(--pink)">${ico('bookmarkFill', 's18')}</span>` : ''}</a>`;
function notifSheet() {
  const items = [
    ...S.apps.map(a => { const p = allPosts().find(x => x.id === a.postId); const sc = p && scene(p.sceneId); return sc ? `<div class="row card"><span style="color:var(--lav)">${ico('users', 's20')}</span><div class="grow"><p class="lbl">${esc(sc.title)} · ${esc(rlabel(sc, a.role))} 역 참여 신청</p><p class="mic">${ago(a.at)} · 승인 대기 (데모)</p></div></div>` : ''; }),
    `<div class="row card"><span style="color:var(--pink)">${ico('info', 's20')}</span><div class="grow"><p class="lbl">오늘의 장면 「${esc(scene('c-gDZqWjjd7mg')?.title || '')}」이 준비됐어요</p><p class="mic">데모 알림</p></div></div>`
  ];
  sheet(`<div class="between"><h2 class="t3">알림</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div><div class="stack" style="gap:8px">${items.join('')}</div><p class="mic">데모 모드: 실제 푸시 알림은 발송되지 않아요.</p>`);
}

/* ---------- EXPLORE ---------- */
const EX = { q: '', type: '전체', genre: [], people: [], collab: false, sort: 'recent' };
const resetEX = () => Object.assign(EX, { q: '', type: '전체', genre: [], people: [], collab: false, sort: 'recent' });
const exActive = () => EX.q || EX.type !== '전체' || EX.genre.length || EX.people.length || EX.collab;
const PEOPLE = [['0', '인물 확인 중'], ['1', '1명'], ['2', '2명 이상']];
const SORTS = [['recent', '최신 작품순'], ['title', '작품명순'], ['clips', '장면 많은 순'], ['official', '공식 영상 우선']];
const norm2 = s => String(s || '').toLowerCase().replace(/[\s·:,!?.'"()\-]/g, '');
function exClips() {
  const q = norm2(EX.q);
  return D.scenes.filter(sc => {
    if (EX.type !== '전체' && sc.type !== EX.type) return false;
    if (EX.genre.length && !EX.genre.includes(sc.genre)) return false;
    if (EX.people.length && !EX.people.some(p => p === '0' ? sc.people === 0 : p === '1' ? sc.people === 1 : sc.people >= 2)) return false;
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
  list.sort((a, b) => s === 'title' ? a.w.title.localeCompare(b.w.title, 'ko') : s === 'clips' ? b.cs.length - a.cs.length : s === 'official' ? (b.cs.some(c => c.official) - a.cs.some(c => c.official)) || b.w.year - a.w.year : b.w.year - a.w.year);
  return { list, n: clips.length };
}
routes.explore = () => {
  view.innerHTML = `<div class="stack" style="gap:18px">
    <div class="page-head"><h1 class="t1">탐색</h1><div class="row" style="gap:8px"><a class="icbtn" href="#my-saved" aria-label="저장한 장면">${ico('bookmark', 's20')}</a><button class="icbtn" id="fbtn" aria-label="필터 및 정렬">${ico('filter', 's20')}</button></div></div>
    <form class="search" id="sform" role="search"><span class="muted">${ico('search', 's20')}</span><input id="q" type="search" enterkeyhint="search" placeholder="작품, 장면, 캐릭터, 배우로 검색" value="${esc(EX.q)}" aria-label="검색어" autocomplete="off"><button type="button" class="icbtn" id="vsearch" style="width:36px;height:36px;background:none;color:var(--lav)" aria-label="음성으로 검색">${ico('mic', 's20')}</button></form>
    <div id="recent"></div>
    <div class="seg" role="tablist">${['전체', '드라마', '영화', '오리지널'].map(t => `<button role="tab" class="${EX.type === t ? 'on' : ''}" data-t="${t}" aria-selected="${EX.type === t}">${t} <span class="muted">${t === '전체' ? D.works.length : D.works.filter(w => w.type === t).length}</span></button>`).join('')}</div>
    <div class="filter-group"><span>장르</span><div class="hs" style="gap:8px">${D.GENRES.map(g => `<button class="chip ${EX.genre.includes(g) ? 'on' : ''}" data-f="genre" data-v="${g}" aria-pressed="${EX.genre.includes(g)}">${g}</button>`).join('')}</div></div>
    <div class="filter-group"><span>등장인물 수</span><div class="chips">${PEOPLE.map(([v, l]) => `<button class="chip ${EX.people.includes(v) ? 'on' : ''}" data-f="people" data-v="${v}" aria-pressed="${EX.people.includes(v)}">${l}</button>`).join('')}</div></div>
    <label class="switch"><span class="lbl">상대역과 협업 가능한 장면만</span><input type="checkbox" id="fcollab" ${EX.collab ? 'checked' : ''}></label>
    <div id="results"></div>
  </div>`;
  const q = $('#q');
  q.oninput = () => { EX.q = q.value; drawResults(); drawRecent(); };
  q.onfocus = drawRecent;
  $('#sform').onsubmit = e => { e.preventDefault(); addRecent(EX.q); q.blur(); drawRecent(); };
  $$('[data-t]').forEach(b => b.onclick = () => { EX.type = b.dataset.t; routes.explore(); });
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
const workCard = ({ w, cs }) => { const f = cs[0]; const names = [...new Set(cs.flatMap(c => c.roles.filter(r => !r.extra).map(r => r.name)))]; return `<a class="scard" href="#work-${w.id}"><div class="poster" style="${posterStyle(f)}"><span class="pmark">${ico('play', 's16')}</span></div><div class="meta"><div class="tags"><span class="tag ${w.type === '영화' ? 'purple' : ''}">${w.type}</span><span class="tag">${w.genre}</span>${cs.some(c => c.official) ? '<span class="tag ok">공식 영상</span>' : ''}</div><p class="tit">${esc(w.title)}</p><p class="mic">${w.year} · ${esc(w.net)} · 장면 ${cs.length}개</p><p class="cap" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${names.length ? names.map(esc).join(' · ') : '등장인물 확인 중'}</p></div>${ico('chev', 's18')}</a>`; };
function drawResults() {
  const el = $('#results'); if (!el) return;
  const { list, n } = exWorks();
  const act = exActive();
  if (!list.length) {
    el.innerHTML = `<div class="empty"><div class="ring">${ico('search', 's28')}</div><p class="t3">조건에 맞는 장면이 없어요</p><p class="cap">검색어를 바꾸거나 필터를 줄여 보세요.${EX.q ? `<br>「${esc(EX.q)}」` : ''}</p><button class="btn sm ghost" style="width:auto" id="reset">검색·필터 초기화</button></div>`;
    $('#reset').onclick = resetFilters; return;
  }
  const tiles = act ? '' : `<h2 class="t3" style="margin-bottom:12px">장르</h2><div class="grid3" style="margin-bottom:24px">${D.GENRES.map(g => `<button class="genre-tile" data-gt="${g}"><div class="poster" style="--pg:${D.GENRE_POSTER[g]}"></div><div class="shade"></div><b>${g}</b><small>작품 ${D.works.filter(w => w.genre === g).length}편</small></button>`).join('')}</div>`;
  el.innerHTML = tiles + `<div class="sect-head" style="margin-bottom:12px;gap:8px"><h2 class="t3">${act ? `작품 ${list.length}편 · 장면 ${n}개` : `전체 작품 ${list.length}편`}</h2><div class="row" style="gap:4px">${act ? '<button id="reset">초기화</button>' : ''}<label class="sr" for="sort">정렬</label><select id="sort" class="sortsel">${SORTS.map(([v, l]) => `<option value="${v}" ${EX.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div><div class="stack" style="gap:10px">${list.map(workCard).join('')}</div>`;
  $('#reset') && ($('#reset').onclick = resetFilters);
  $('#sort').onchange = e => { EX.sort = e.target.value; drawResults(); };
  $$('[data-gt]', el).forEach(t => t.onclick = () => { EX.genre = [t.dataset.gt]; routes.explore(); });
}
function resetFilters() { resetEX(); routes.explore(); toast('검색과 필터를 초기화했어요'); }
function filterSheet() {
  const g = (k, opts) => opts.map(([v, l]) => `<button class="chip ${EX[k].includes(v) ? 'on' : ''}" data-sf="${k}" data-v="${v}">${l}</button>`).join('');
  sheet(`<div class="between"><h2 class="t3">필터 · 정렬</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <div class="filter-group"><span>구분</span><div class="chips">${['전체', '드라마', '영화', '오리지널'].map(t => `<button class="chip ${EX.type === t ? 'on' : ''}" data-st="${t}">${t}</button>`).join('')}</div></div>
    <div class="filter-group"><span>장르</span><div class="chips">${g('genre', D.GENRES.map(x => [x, x]))}</div></div>
    <div class="filter-group"><span>등장인물 수</span><div class="chips">${g('people', PEOPLE)}</div></div>
    <div class="filter-group"><span>정렬</span><div class="chips">${SORTS.map(([v, l]) => `<button class="chip ${EX.sort === v ? 'on' : ''}" data-ss="${v}">${l}</button>`).join('')}</div></div>
    <label class="switch"><span class="lbl">협업 가능한 장면만</span><input type="checkbox" id="sfc" ${EX.collab ? 'checked' : ''}></label>
    <div class="row"><button class="btn ghost" id="sfr">초기화</button><button class="btn" id="sfa">결과 보기</button></div>`, {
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
  if (!SR) { toast('이 브라우저는 음성 검색을 지원하지 않아요. 키보드로 입력해 주세요.'); $('#q').focus(); return; }
  const r = new SR(); r.lang = 'ko-KR'; r.interimResults = true;
  toast('듣고 있어요… 작품이나 캐릭터 이름을 말해 주세요');
  r.onresult = e => { const t = [...e.results].map(x => x[0].transcript).join(''); EX.q = t; const q = $('#q'); if (q) { q.value = t; drawResults(); } if (e.results[e.results.length - 1].isFinal) addRecent(t); };
  r.onerror = e => toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? '마이크 권한이 거부되어 음성 검색을 쓸 수 없어요. 키보드로 입력해 주세요.' : '음성을 인식하지 못했어요. 다시 시도하거나 입력해 주세요.');
  try { r.start(); } catch { toast('음성 검색을 시작하지 못했어요.'); }
}

/* ---------- WORK (작품) ---------- */
routes.work = wid => {
  const w = WORK[wid]; if (!w) return go('explore');
  const cs = clipsOf(wid);
  view.innerHTML = `<div class="stack" style="gap:18px">
    <div class="page-head"><button class="icbtn" id="wb" aria-label="뒤로">${ico('back', 's20')}</button><span class="tag ${w.type === '영화' ? 'purple' : ''}">${w.type} · ${w.genre}</span></div>
    <div><h1 class="t1">${esc(w.title)}</h1><p class="cap">${w.year} · ${esc(w.net)}</p></div>
    <p class="bm" style="color:var(--t2);font-weight:400">${esc(w.logline)}</p>
    <div class="sect-head"><h2 class="t3">하이라이트 장면 ${cs.length}개</h2></div>
    <div class="stack" style="gap:10px">${cs.map(scard).join('')}</div>
    <p class="mic">영상은 YouTube 임베드로 재생되며 저작권은 각 채널·권리자에게 있어요. 공식 채널 표시는 방송사·제작사·배급사 채널이에요.</p></div>`;
  $('#wb').onclick = () => history.length > 1 ? history.back() : go('explore');
};

/* ---------- SCENE DETAIL (장면) ---------- */
routes.scene = id => {
  const sc = scene(id); if (!sc) return go('explore');
  let tab = 'info';
  let sel = S.pick?.sceneId === id ? S.pick.role : (S.progress[id]?.role || null);
  if (sel && !role(sc, sel)) sel = null;
  view.classList.add('full'); document.body.classList.add('immersive');
  view.innerHTML = `<div class="dtop"><button class="icbtn" id="back" aria-label="뒤로">${ico('back', 's20')}</button><a class="lbl" href="#work-${sc.work}" style="flex:1;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(sc.title)}</a><button class="icbtn" id="share" aria-label="링크 복사">${ico('share', 's20')}</button></div>
    <div style="padding:0 20px"><div id="player"></div></div>
    <div class="dbody" style="margin-top:16px">
      <div class="row" style="gap:6px;flex-wrap:wrap"><span class="tag ${sc.type === '영화' ? 'purple' : ''}">${sc.type}</span><span class="tag">${sc.genre}</span>${sc.official ? '<span class="tag ok">공식 채널</span>' : ''}${sc.collab ? '<span class="tag pink">협업 가능</span>' : ''}</div>
      <div><h1 class="t2">${esc(sc.yt ? sc.scene : sc.title)}</h1><p class="cap">${esc(sc.title)} · ${sc.year} · ${sc.yt ? `출처 ${esc(sc.channel)}` : '창작 연습 대본'}</p></div>
      ${sc.yt ? `<a class="btn sm outline" href="${ytUrl(sc)}" target="_blank" rel="noopener" style="width:auto;align-self:flex-start">${ico('share', 's16')} YouTube에서 열기</a>` : '<p class="mic">SCENE MATE가 연습용으로 만든 창작 대본이에요. 실제 드라마·영화 대사가 아니에요.</p>'}
      <div class="seg" role="tablist" id="seg"></div>
      <div id="tabbody"></div>
    </div>
    <div class="dock"><button class="icbtn" id="bm"></button><button class="btn" id="cta"></button></div>`;
  const pl = mountPlayer($('#player'), sc);
  cleanup = () => pl.destroy();
  $('#back').onclick = () => history.length > 1 ? history.back() : go('work-' + sc.work);
  $('#share').onclick = async () => { try { await navigator.clipboard.writeText(location.href); toast('장면 링크를 복사했어요'); } catch { toast('링크 복사를 지원하지 않는 브라우저예요'); } };
  const draw = () => {
    $('#seg').innerHTML = [['info', '정보'], ['line', '대사'], ['roles', '배역']].map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('');
    $$('#seg [data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
    const bm = $('#bm'); bm.className = 'icbtn ' + (isBm(id) ? 'on' : ''); bm.innerHTML = ico(isBm(id) ? 'bookmarkFill' : 'bookmark', 's20'); bm.setAttribute('aria-label', '장면 저장'); bm.onclick = () => { toggleBm(id); draw(); };
    const cta = $('#cta');
    cta.textContent = !sc.roles.length ? '배역 없이 연습하기' : sel ? `${rlabel(sc, sel)} 역으로 시작하기` : '배역 선택하기';
    cta.onclick = () => { if (sc.roles.length && !sel) { tab = 'roles'; draw(); toast('연기할 극중 배역을 골라 주세요'); return; } startSheet(sc, sel); };
    const tb = $('#tabbody');
    if (tab === 'info') {
      tb.innerHTML = `<div class="stack" style="gap:16px"><p class="bm" style="color:var(--t2);font-weight:400">${esc(sc.logline)}</p>
        <h2 class="t3">이 장면의 등장인물</h2>
        ${sc.roles.length ? `<div class="stack" style="gap:8px">${sc.roles.map(r => `<div class="card row" style="${rc(r.k)}"><span class="rav">${esc(r.name[0])}</span><div class="grow"><p class="bm" style="font-weight:700">${esc(r.name)}</p><p class="mic">${r.actor ? `배우 ${esc(r.actor)}` : r.extra ? '연습용 상대역 · 영상 속 실제 인물은 확인되지 않았어요' : r.desc ? esc(r.desc) : '배우 정보는 영상에서 확인'}</p></div></div>`).join('')}</div>`
          : `<div class="notice">${ico('info', 's20')}<div>이 영상의 등장인물은 아직 확인되지 않아 배역을 등록하지 않았어요. 영상을 보고 자유롭게 연습할 수 있어요.</div></div>`}
        <div class="card"><dl class="kv"><dt>작품</dt><dd>${esc(sc.title)} (${sc.type}, ${sc.year})</dd><dt>방송·배급</dt><dd>${esc(sc.net)}</dd><dt>영상 출처</dt><dd>${esc(sc.channel)}${sc.official ? ' · 공식 채널' : ' · 개인 편집 채널'}</dd><dt>형식</dt><dd>${sc.long ? '하이라이트 클립' : 'YouTube Shorts'}</dd></dl></div>
        <a class="btn sm ghost" href="#work-${sc.work}">「${esc(sc.title)}」의 다른 장면 보기 (${clipsOf(sc.work).length})</a></div>`;
    } else if (tab === 'line' && sc.lines.length) {
      tb.innerHTML = `<div class="stack" style="gap:6px"><p class="cap" style="margin-bottom:6px">${sc.yt ? 'SCENE MATE가 장면 상황에 맞춰 쓴 연습용 창작 대사예요. 실제 극중 대사가 아니니, 실제 대사는 영상에서 확인해 주세요.' : 'SCENE MATE 오리지널 창작 대본이에요.'} ${sel ? `내 배역 ${rpill(sc, sel)} 대사는 굵게 표시돼요.` : ''}</p>${sc.lines.map((l, i) => `<div class="line ${l.r === sel ? 'mine' : ''}" style="${rc(l.r)}"><span class="no">${String(i + 1).padStart(2, '0')}</span><div><p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, l.r))}<span class="dir">(${esc(l.d)})</span></p><p class="txt">${esc(l.t)}</p></div></div>`).join('')}</div>`;
    } else if (tab === 'line') {
      tb.innerHTML = `<div class="stack" style="gap:12px">${sc.quote ? `<div class="karaoke"><p class="mic">영상 제목에 인용된 대사</p><p class="big" style="color:var(--t1)">“${esc(sc.quote)}”</p><p class="mic">말한 인물과 앞뒤 대사는 영상에서 확인해 주세요.</p></div>` : ''}
        <div class="card row"><span style="color:var(--lav)">${ico('eye', 's20')}</span><div class="grow"><p class="bm" style="font-weight:700">${QUOTE_NONE}</p><p class="cap">SCENE MATE는 대본을 임의로 만들지 않아요. 영상을 재생해 실제 대사를 듣고 따라 해 보세요.</p></div></div>
        <button class="btn sm ghost" id="playnow">${ico('play', 's18')} 영상 재생</button></div>`;
      $('#playnow').onclick = () => { try { pl.p ? pl.p.playVideo() : toast('플레이어를 준비하고 있어요'); } catch { window.open(ytUrl(sc), '_blank'); } window.scrollTo({ top: 0, behavior: 'smooth' }); };
    } else {
      tb.innerHTML = sc.roles.length ? `<div class="stack" style="gap:12px"><p class="cap">이 장면에 실제로 등장하는 극중 인물 중에서 연기할 배역을 고르세요. 역할 색은 연습·촬영 화면에서도 같은 색으로 표시돼요.</p>
        <div class="grid2">${sc.roles.map(r => `<button class="rcard ${sel === r.k ? 'on' : ''}" style="${rc(r.k)}" data-role="${r.k}" aria-pressed="${sel === r.k}"><span class="chk">${ico('check', 's16')}</span><span class="rav">${esc(r.name[0])}</span><span class="bm" style="font-weight:700">${esc(r.name)}</span><span class="cap">${r.actor ? esc(r.actor) : r.extra ? '연습용 상대역' : r.desc ? esc(r.desc) : '배우 정보 영상에서 확인'}</span>${sc.lines.length ? `<span class="mic">대사 ${sc.lines.filter(l => l.r === r.k).length}줄</span>` : ''}</button>`).join('')}</div>
        ${sel ? `<div class="card"><p class="lbl" style="margin-bottom:8px">내 배역 ${rpill(sc, sel)}</p><p class="cap">상대역: ${sc.roles.filter(r => r.k !== sel).map(r => esc(r.name)).join(', ') || '없음 (혼자 연기하는 장면)'}</p>${sc.collab ? `<button class="btn sm ghost" id="recruit" style="margin-top:12px">${ico('userPlus', 's18')} 상대역을 협업으로 모집하기</button>` : ''}</div>` : ''}</div>`
        : `<div class="notice">${ico('info', 's20')}<div>등장인물이 확인되지 않은 영상이라 선택할 배역이 없어요. ‘배역 없이 연습하기’로 영상을 따라 연습할 수 있어요.</div></div>`;
      $$('[data-role]', tb).forEach(b => b.onclick = () => { sel = b.dataset.role; S.pick = { sceneId: id, role: sel }; save(); draw(); });
      $('#recruit') && ($('#recruit').onclick = () => { S.pick = { sceneId: id, role: sel }; save(); go('write'); });
    }
  };
  draw();
};
function startSheet(sc, k) {
  S.pick = { sceneId: sc.id, role: k || null }; save();
  sheet(`<h2 class="t3">어떻게 시작할까요?</h2><p class="cap">${rpill(sc, k)} · ${esc(sc.title)}</p>
    <button class="card row" id="m-practice" style="text-align:left;width:100%"><span class="rav" style="--rc:var(--lav)">${ico('script', 's18')}</span><div class="grow"><p class="bm" style="font-weight:700">연습 모드</p><p class="cap">영상을 반복 재생하며 내 배역을 따라 연습해요</p></div>${ico('chev', 's20')}</button>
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

/* ---------- PRACTICE (영상 따라 연습) ---------- */
routes.practice = () => {
  const pk = S.pick; const sc = pk && scene(pk.sceneId);
  if (!sc) { toast('먼저 장면과 배역을 골라 주세요'); return go('explore'); }
  const me = role(sc, pk.role) ? pk.role : null;
  document.body.classList.add('immersive'); view.classList.add('full');
  const prev = S.progress[sc.id];
  const st = { count: prev && prev.role === me ? prev.practiced || 0 : 0, playing: false, dur: 0, t: 0, upto: 0, voice: false, failed: false };
  const persist = () => { S.progress[sc.id] = { role: me, practiced: st.count, at: Date.now() }; save(); };
  const partners = sc.roles.filter(r => r.k !== me);
  view.innerHTML = `<div class="immersive-wrap" style="padding-bottom:calc(14px + var(--sab))">
    <div class="ptop"><button class="icbtn" id="px" aria-label="연습 종료">${ico('close', 's20')}</button><span class="pill" id="pstate"></span>${rpill(sc, me)}</div>
    <div style="padding:0 16px" class="stack" id="pbody">
      <div id="player"></div>
      <div><div class="between mic" style="margin-bottom:6px"><span>${esc(sc.title)} · ${esc(sc.scene)}</span><span id="ptime">00:00 / --:--</span></div><div class="pbar" id="pseek" role="progressbar" aria-label="영상 진행"><i id="pbar"></i></div></div>
      <div class="karaoke" style="${rc(me)}">
        <p class="rlabel"><i class="rdot"></i>${me ? `내 배역 · ${esc(rlabel(sc, me))}${ractor(sc, me) ? ` (${esc(ractor(sc, me))})` : ''}` : '배역 미지정 · 자유 연습'}</p>
        ${sc.lines.length ? (me && sc.lines.some(l => l.r === me) ? `<p class="mic">${sc.yt ? '연습용 창작 대사 (실제 극중 대사 아님)' : '오리지널 창작 대본'} · 내 대사 ${sc.lines.filter(l => l.r === me).length}줄 · 촬영 화면에서 상대역과 번갈아 진행돼요</p><div class="stack" style="gap:2px;max-height:30dvh;overflow:auto">${sc.lines.map((l, i) => `<div class="line ${l.r === me ? 'mine' : ''}" style="${rc(l.r)};padding:8px"><span class="no">${String(i + 1).padStart(2, '0')}</span><div><p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, l.r))}${l.r === me ? ' (나)' : ''}<span class="dir">${esc(l.d)}</span></p><p class="txt">${esc(l.t)}</p></div></div>`).join('')}</div>` : `<p class="kstatus warn">선택한 배역에 연결된 대사가 없어요</p><p class="cap">이 장면에 등록된 대사는 다른 배역의 것이라 대신 표시하지 않아요.</p>`) : sc.quote ? `<p class="mic">영상 제목에 인용된 대사 (화자 미확인)</p><p class="big" id="kbig">${hl(sc.quote, 0)}</p>` : `<p class="big partner" style="color:var(--t1)">${QUOTE_NONE}</p><p class="cap">대사는 영상을 재생해 직접 듣고 따라 해 보세요. 대본은 임의로 만들지 않았어요.</p>`}
        <p class="next">${partners.length ? `상대역 · ${partners.map(r => `<span style="color:var(--r${r.k})">${esc(r.name)}</span>`).join(', ')} — 영상 속 상대 연기에 맞춰 반응해 보세요` : '혼자 연기하는 장면이에요'}</p>
        ${sc.quote && !sc.lines.length ? `<button class="btn sm ghost" id="pvoice">${ico('mic', 's18')} 음성으로 따라 말하기</button>` : ''}
      </div>
      <div id="pnote"></div>
      <div class="row"><button class="round" id="prestart" aria-label="처음부터 다시 연습">${ico('restart', 's20')}</button><button class="btn" id="pmain" style="min-height:60px;border-radius:30px"></button><button class="round pur" id="pdone" aria-label="연습 1회 완료">${ico('check', 's20')}</button></div>
      <div class="between"><span class="cap">연습 횟수 <b id="pcount" style="color:var(--t1)">${st.count}</b>회</span><button class="btn sm" style="width:auto" id="pshoot">${ico('camera', 's18')} 이 배역으로 촬영</button></div>
    </div></div>`;
  const drawCtl = () => {
    if (!sc.yt) { $('#pmain').innerHTML = `${ico('camera', 's20')} 이 대본으로 촬영`; $('#pstate').innerHTML = `<i class="live" style="background:var(--t4)"></i>대본 연습`; $('#pcount').textContent = st.count; return; }
    $('#pmain').innerHTML = st.failed ? `${ico('share', 's20')} YouTube에서 열기` : st.playing ? `${ico('pause', 's20')} 일시정지` : `${ico('play', 's20')} ${st.t > 0.5 ? '이어서 재생' : '영상 재생'}`;
    $('#pstate').innerHTML = st.playing ? `<i class="live blink" style="background:var(--pink)"></i>재생 중` : `<i class="live" style="background:var(--t4)"></i>${st.t > 0.5 ? '일시정지' : '연습 대기'}`;
    $('#pcount').textContent = st.count;
  };
  let tickT = 0;
  const pl = mountPlayer($('#player'), sc, {
    onReady: p => { st.dur = p.getDuration() || 0; tickT = setInterval(() => { try { st.t = p.getCurrentTime() || 0; st.dur = p.getDuration() || st.dur; $('#pbar').style.width = (st.dur ? st.t / st.dur * 100 : 0) + '%'; $('#ptime').textContent = `${fmt(st.t)} / ${st.dur ? fmt(st.dur) : '--:--'}`; } catch {} }, 300); },
    onState: s => { st.playing = s === 1; if (s === 0) { st.count++; persist(); toast(`연습 ${st.count}회 완료! 다시 재생해 반복해 보세요`); } drawCtl(); },
    onFail: () => { st.failed = true; drawCtl(); $('#pnote').innerHTML = `<div class="notice">${ico('alert', 's20')}<div>영상을 사이트 안에서 재생할 수 없어요. YouTube에서 영상을 본 뒤 돌아와 ✓ 버튼으로 연습 횟수를 기록하세요.</div></div>`; }
  });
  $('#pmain').onclick = () => { if (!sc.yt) { persist(); go('shoot'); return; } if (st.failed) { window.open(ytUrl(sc), '_blank', 'noopener'); return; } const p = pl.p; if (!p) { toast('플레이어를 준비하고 있어요'); return; } st.playing ? p.pauseVideo() : p.playVideo(); };
  $('#prestart').onclick = () => { const p = pl.p; st.upto = 0; if ($('#kbig')) $('#kbig').innerHTML = hl(sc.quote, 0); if (p) { p.seekTo(0, true); p.playVideo(); } toast('처음부터 다시 연습해요'); };
  $('#pdone').onclick = () => { st.count++; persist(); drawCtl(); toast(`연습 ${st.count}회를 기록했어요`); };
  $('#pseek').onclick = e => { const p = pl.p; if (!p || !st.dur) return; const r = e.currentTarget.getBoundingClientRect(); p.seekTo(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * st.dur, true); };
  $('#pshoot').onclick = () => { persist(); go('shoot'); };
  $('#px').onclick = () => { persist(); history.length > 1 ? history.back() : go('home'); };
  let L = null;
  $('#pvoice') && ($('#pvoice').onclick = () => {
    if (!SR) { $('#pnote').innerHTML = `<div class="notice">${ico('alert', 's20')}<div>이 브라우저는 음성 인식을 지원하지 않아요. 대사를 소리 내어 말한 뒤 ✓ 버튼으로 연습을 기록하세요.</div></div>`; return; }
    if (st.voice) { L && L.stop(); st.voice = false; $('#pvoice').innerHTML = `${ico('mic', 's18')} 음성으로 따라 말하기`; return; }
    try { pl.p && pl.p.pauseVideo(); } catch {}
    L = L || makeListener({
      onText: t => { const m = matchLen(sc.quote, t); if (m.upto > st.upto) { st.upto = m.upto; $('#kbig').innerHTML = hl(sc.quote, st.upto); } if (m.lastRatio >= 0.85) { st.upto = sc.quote.length; $('#kbig').innerHTML = hl(sc.quote, st.upto); L.stop(); st.voice = false; $('#pvoice').innerHTML = `${ico('restart', 's18')} 다시 말하기`; st.count++; persist(); drawCtl(); toast('대사를 끝까지 말했어요! 연습 1회 기록'); setTimeout(() => { st.upto = 0; }, 100); } },
      onState: s => { if (st.voice) $('#pvoice').innerHTML = `${ico('micOff', 's18')} ${s === 'listening' ? '듣고 있어요 · 탭하여 중지' : '마이크 준비 중…'}`; },
      onFatal: err => { st.voice = false; $('#pvoice').innerHTML = `${ico('mic', 's18')} 음성으로 따라 말하기`; $('#pnote').innerHTML = `<div class="notice err">${ico('micOff', 's20')}<div><b>${err === 'audio-capture' ? '마이크를 찾을 수 없어요.' : '마이크 권한이 거부되었어요.'}</b><br>대사를 소리 내어 말한 뒤 ✓ 버튼을 눌러 연습을 기록할 수 있어요. 브라우저 사이트 설정에서 마이크를 허용하면 음성 하이라이트를 다시 쓸 수 있어요.</div></div>`; }
    });
    st.voice = true; st.upto = 0; $('#kbig').innerHTML = hl(sc.quote, 0); L.start();
  });
  drawCtl();
  cleanup = () => { clearInterval(tickT); L && L.stop(); pl.destroy(); persist(); };
};

/* ---------- SHOOT (setup) ---------- */
routes.shoot = () => {
  const pk = S.pick && scene(S.pick.sceneId) ? S.pick : { sceneId: 'c-gDZqWjjd7mg', role: 'A' };
  let sc = scene(pk.sceneId), me = pk.role;
  let postId = pk.postId && myPost(pk.postId) && myPost(pk.postId).sceneId === sc.id ? pk.postId : null;
  const setPick = () => { S.pick = { sceneId: sc.id, role: me, postId }; save(); };
  const ctxCard = () => {
    const p = postId && myPost(postId); if (!p) return '';
    const rs = postRoleStates(p); const cur = rs.find(x => x.k === me);
    const partners = rs.filter(x => x.k !== me && x.t);
    return `<div class="card stack" style="gap:10px;border-color:rgba(155,107,255,.4)"><div class="between"><p class="lbl">${ico('users', 's18')} 내 모집 이어서 촬영</p><span class="tag ${MST[myStatus(p)][1]}">${MST[myStatus(p)][0]}</span></div>
      <div class="row" style="gap:6px;flex-wrap:wrap">${rs.map(x => `<span class="rpill" style="${rc(x.k)}"><i class="rdot"></i>${esc(x.r.name)} · ${x.st === 'done' ? '촬영 완료' : x.st === 'partial' ? `일부 ${x.got}/${x.need}` : '촬영 가능'}</span>`).join('')}</div>
      <p class="cap">${cur && cur.st === 'done' ? `${esc(cur.r.name)} 역은 이미 촬영했어요. 새로 촬영해 저장하면 기존 영상을 바꿔요.` : cur && cur.st === 'partial' ? `${esc(cur.r.name)} 역의 촬영하지 않은 대사부터 이어서 찍어요.` : `${esc(rlabel(sc, me))} 역을 촬영해요.`} ${partners.length ? `상대역 차례에는 ${partners.map(x => esc(x.r.name)).join(', ')} 역 촬영 영상이 재생돼요.` : '상대역 차례에는 대사 자막이 진행돼요.'}</p>
      <button class="btn sm outline" id="sunlink" type="button">모집과 연결 해제하고 따로 촬영</button></div>`;
  };
  const secure = window.isSecureContext;
  const hasMedia = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
  const hasRec = 'MediaRecorder' in window;
  const draw = () => {
    view.innerHTML = `<div class="stack" style="gap:18px">
      <div class="page-head"><h1 class="t1">촬영 준비</h1></div>
      ${ctxCard()}
      <div class="hero" style="${posterStyle(sc)};min-height:160px"><div class="poster"></div>${FIGURE}<div class="shade"></div><p class="ovl" style="color:rgba(255,255,255,.8)">${sc.type} · ${sc.genre}</p><p class="t2">${esc(sc.title)}</p><p class="cap" style="color:#eee">${esc(sc.scene)}</p><div>${rpill(sc, me)}</div></div>
      <label class="field"><span>장면</span><select id="ssc">${D.works.map(w => `<optgroup label="${esc(w.title)} (${w.type})">${clipsOf(w.id).map(s => `<option value="${s.id}" ${s.id === sc.id ? 'selected' : ''}>${esc(s.scene)}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <label class="field"><span>내 극중 배역</span><select id="srl">${sc.roles.length ? sc.roles.map(r => `<option value="${r.k}" ${r.k === me ? 'selected' : ''}>${esc(r.name)}${r.actor ? ` (${esc(r.actor)})` : ''}</option>`).join('') : '<option value="">등장인물 확인 중 · 배역 없이 촬영</option>'}</select></label>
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
    $('#ssc').onchange = e => { sc = scene(e.target.value); me = sc.roles[0]?.k || null; postId = null; setPick(); draw(); };
    $('#srl').onchange = e => { me = e.target.value || null; setPick(); draw(); };
    $('#sunlink') && ($('#sunlink').onclick = () => { postId = null; setPick(); draw(); toast('모집과 연결을 해제했어요'); });
    $('#sg').onchange = e => { S.settings.gesture = e.target.checked; save(); };
    $('#sk').onchange = e => { S.settings.karaoke = e.target.checked; save(); };
    $('#spr').onclick = () => { setPick(); go('practice'); };
    $('#sgo').onclick = () => { setPick(); camera(sc, me); };
  };
  draw();
};
const GEST_INFO = [
  { k: 'Open_Palm', e: '✋', n: '손바닥', a: '시작 · 재개' },
  { k: 'Closed_Fist', e: '✊', n: '주먹', a: '일시정지' },
  { k: 'Victory', e: '✌️', n: '브이', a: '다시 촬영' },
  { k: 'Thumb_Up', e: '👍', n: '엄지', a: '완료 · 저장' },
  { k: 'Pointing_Up', e: '☝️', n: '검지 올리기', a: '촬영 전 · 필터 설정' },
  { k: 'Pinch', e: '🤏', n: '핀치 들어 올리기', a: '촬영 전 · 목소리 설정' },
  { k: 'OK', e: '👌', n: 'OK', a: '설정 확정' }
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
/* Recording with alternating dialogue:
 * - 내 대사(rec): 대사 1줄 = 녹화 구간 1개. 음성 인식으로 대사가 끝나면 구간을 닫고 'linedone'에서 다시 촬영/계속/완료를 고른다.
 * - 상대역 대사(partner): 녹화는 멈춘 채, 대사 길이에 맞춰 자막만 순차 진행한다 (음성 인식 결과로 기록하지 않음).
 * - 제스처는 기존 MediaPipe GestureRecognizer 인식(1초 유지)을 그대로 쓰고, 상태별 동작에만 연결한다.
 */
function recordUI(sc, me, stream, ctx = { post: null, partner: {}, partnerFull: [], own: [] }) {
  const lines = sc.lines || [];
  const myCount = me ? lines.filter(l => l.r === me).length : 0;
  const scripted = myCount > 0;
  const noScriptMsg = !lines.length ? '이 장면에는 등록된 대본이 없어요.' : !me ? '배역이 선택되지 않아 대본을 표시할 수 없어요.' : `선택한 배역 ‘${rlabel(sc, me)}’에 연결된 대사가 없어요.`;
  const noScriptWhy = !lines.length ? (sc.yt ? '실제 영상의 대사는 임의로 받아 적지 않아요. 영상에서 확인한 대사로 자유롭게 연기하세요.' : '대본 데이터가 비어 있어요.') : '이 장면에 등록된 대사는 다른 배역의 것이에요. 다른 배역의 대사는 대신 표시하지 않아요.';
  const pURL = {}; Object.entries(ctx.partner).forEach(([i, x]) => { pURL[i] = URL.createObjectURL(x.blob); });
  const fullURL = ctx.partnerFull[0] ? URL.createObjectURL(ctx.partnerFull[0].blob) : null;
  const hasPartnerVid = Object.keys(pURL).length > 0 || !!fullURL;
  const FX = window.SM_FX;
  const fx = loadFx(sc, me, ctx.post);
  const st = { mode: 'main', pipe: null, fx, draft: null, vstate: 'idle', testBuf: null, pVid: false, pEnded: false, phase: 'ready', idx: 0, resumeTo: null, elapsed: 0, lastTick: 0, segs: [], cur: null, upto: 0, pUpto: 0, pT0: 0, pDur: 0, pElapsed: 0, pRaf: 0, srFrom: 0, gesture: null, gStart: 0, gLastSeen: 0, cooldown: 0, gStatus: S.settings.gesture ? 'load' : 'off-user', raf: 0, cdT: 0, timerT: 0, alive: true, srOK: !!SR && S.settings.karaoke, srErr: '' };
  st.segs = ctx.own.map(x => ({ blob: x.blob, lineIdx: x.lineIdx, dur: x.dur || 0 }));
  st.elapsed = st.segs.reduce((a, x) => a + x.dur, 0);
  const hadSeg = i => st.segs.some(x => x.lineIdx === i);
  // 이어서 촬영: 아직 촬영하지 않은 첫 내 대사부터, 바로 앞의 상대역 대사(큐)를 포함해 시작한다
  const startIdx = () => { if (!st.segs.length) return 0; let i = lines.findIndex((l, j) => l.r === me && !hadSeg(j)); if (i < 0) return 0; while (i > 0 && lines[i - 1].r !== me) i--; return i; };
  view.innerHTML = `<div class="cam" id="cam">
    <video class="live" id="vid" playsinline muted autoplay></video><div class="camshade"></div>
    <div class="fxbar" id="fxbar"></div>
    <div class="xpanel" id="xp" hidden></div>
    <div class="ctop"><span class="pill" id="cstate"></span><span class="gstat" id="gstat"></span>${rpill(sc, me, ` <span class="muted" id="ccount"></span>`)}${ctx.post ? `<span class="pill" style="background:rgba(155,107,255,.28)">${ico('users', 's16')}내 모집${hasPartnerVid ? ' · 상대역 연결' : ''}</span>` : ''}</div>
    <div class="pip" id="pip" hidden style="${rc(me)}"><video id="pipv" playsinline></video><span class="pipl" id="pipl"></span></div>
    <div class="gest" id="gest" aria-live="polite"></div>
    <div class="cbottom">
      <div class="mini-k" id="mk" aria-live="polite"></div>
      <p class="ghint" id="ghint"></p>
      <div class="cctl">
        <button id="bexit" aria-label="촬영 종료">${ico('close', 's20')}나가기<span class="g">&nbsp;</span></button>
        <button id="bretake"></button>
        <button id="bmain" class="main"></button>
        <button id="bdone"></button>
      </div>
    </div></div>`;
  const vid = $('#vid'); vid.srcObject = stream; vid.play().catch(() => {});
  /* 필터·피치가 적용된 녹화용 스트림: 화면 미리보기와 저장 영상이 같은 캔버스에서 나온다 */
  FX && FX.createPipe(stream, vid, fx).then(pipe => {
    if (!st.alive) { pipe.destroy(); return; }
    st.pipe = pipe;
    if (pipe.glOK) { vid.insertAdjacentElement('afterend', pipe.canvas); vid.classList.add('srcvid'); }
    drawAll();
  }).catch(e => { console.warn(e); st.pipeFail = true; drawAll(); });
  const recSrc = () => st.pipe ? st.pipe.recStream : stream;
  const mime = pickMime();
  const myLineAt = i => lines[i] && lines[i].r === me;
  const nextMyIdx = from => { for (let i = from; i < lines.length; i++) if (lines[i].r === me) return i; return -1; };
  const myNo = i => lines.slice(0, i + 1).filter(l => l.r === me).length;

  /* ----- speech recognition (existing listener) ----- */
  const L = st.srOK ? makeListener({
    onText: t => {
      if (st.phase !== 'rec' || !scripted || performance.now() < st.srFrom) return;
      const l = lines[st.idx]; if (!l || l.r !== me) return;
      const m = matchLen(l.t, t);
      if (m.upto > st.upto) { st.upto = m.upto; drawK(); }
      if (m.lastRatio >= 0.85) { st.upto = l.t.length; drawK(); lineDone('voice'); }
    },
    onState: s => { st.srState = s; if (st.phase === 'rec') drawK(); },
    onFatal: err => { st.srOK = false; st.srErr = err === 'audio-capture' ? '마이크를 찾을 수 없어 음성 인식을 쓸 수 없어요.' : '음성 인식 권한이 거부되었어요.'; drawK(); }
  }) : null;
  const srStart = () => { if (L && st.srOK) { st.srFrom = performance.now() + 450; L.reset(); L.start(); } };
  const srStop = () => { L && L.stop(); };

  /* ----- segment recorder ----- */
  const segStart = () => {
    if (!window.MediaRecorder) { toast('이 브라우저는 녹화를 지원하지 않아요'); return false; }
    let r; try { r = mime ? new MediaRecorder(recSrc(), { mimeType: mime }) : new MediaRecorder(recSrc()); } catch { try { r = new MediaRecorder(recSrc()); } catch { recFail(); return false; } }
    const seg = { r, chunks: [], lineIdx: scripted ? st.idx : -1, dur: 0, keep: true, t0: st.elapsed };
    r.ondataavailable = e => { if (e.data && e.data.size) seg.chunks.push(e.data); };
    r.onerror = () => recFail();
    try { r.start(1000); } catch { recFail(); return false; }
    st.cur = seg; st.lastTick = performance.now(); return true;
  };
  const tick = () => { if (st.phase === 'rec' && st.cur) { const n = performance.now(); const d = (n - st.lastTick) / 1000; st.lastTick = n; st.cur.dur += d; st.elapsed += d; const cs = $('#cstate'); if (cs) cs.innerHTML = `<i class="live blink"></i>REC ${fmt(st.elapsed)}`; } };
  st.timerT = setInterval(tick, 250);
  const segClose = keep => new Promise(res => {
    const seg = st.cur; st.cur = null; if (!seg) return res(null);
    tick();
    if (!keep) { st.elapsed -= seg.dur; seg.r.ondataavailable = null; try { seg.r.stop(); } catch {} return res(null); }
    seg.r.onstop = () => { const blob = new Blob(seg.chunks, { type: seg.r.mimeType || mime || 'video/webm' }); if (blob.size) { st.segs = st.segs.filter(s => s.lineIdx !== seg.lineIdx || seg.lineIdx < 0); st.segs.push({ blob, lineIdx: seg.lineIdx, dur: seg.dur, t0: seg.t0 }); } res(blob); };
    try { seg.r.stop(); } catch { res(null); }
  });
  const recFail = () => { st.cur = null; st.phase = scripted ? 'await' : 'ready'; drawAll(); gestOverlay(`<div class="notice err" style="text-align:left">${ico('alert', 's20')}<div><b>녹화에 실패했어요.</b><br>다시 시도하거나, 다른 앱이 카메라를 쓰고 있지 않은지 확인해 주세요.</div></div>`); };

  /* ----- flow ----- */
  const countdown = (msg, then) => {
    st.phase = 'countdown'; drawAll(); srStop();
    let n = 3; const show = () => gestOverlay(`<div class="countdown">${n}</div><p class="cap" style="color:#eee;text-shadow:0 1px 8px #000">${msg}</p>`);
    show(); clearInterval(st.cdT);
    st.cdT = setInterval(() => { n--; if (n <= 0) { clearInterval(st.cdT); gestOverlay(''); then(); } else show(); }, 1000);
  };
  const runLine = () => {
    if (!scripted) return;
    if (st.idx >= lines.length) { st.phase = 'end'; srStop(); drawAll(); toast('장면의 마지막 대사까지 끝났어요'); return; }
    if (myLineAt(st.idx)) { st.phase = 'await'; drawAll(); return; }
    partner();
  };
  const recordMyLine = () => countdown(`${rlabel(sc, me)} · 대사 ${myNo(st.idx)} 촬영`, () => { st.upto = 0; if (!segStart()) return; st.phase = 'rec'; drawAll(); srStart(); });
  const lineDone = how => {
    if (st.phase !== 'rec') return;
    srStop();
    segClose(true).then(() => { if (!st.alive) return; st.phase = 'linedone'; drawAll(); try { navigator.vibrate && navigator.vibrate(30); } catch {} toast(how === 'voice' ? '대사 인식 완료 · 녹화를 일시정지했어요' : '대사 완료 · 녹화를 일시정지했어요'); });
  };
  /* 상대역 대사: 같은 모집에 촬영된 상대 배역 영상이 있으면 그 구간을 재생하고, 없으면 자막만 대사 길이에 맞춰 진행한다 */
  const pip = $('#pip'), pipv = $('#pipv');
  const pipShow = (url, label, { loop = false, muted = false } = {}) => {
    pip.hidden = false; $('#pipl').textContent = label; pipv.loop = loop; pipv.muted = muted;
    if (pipv.dataset.u !== url) { pipv.src = url; pipv.dataset.u = url; }
    try { pipv.currentTime = 0; } catch {}
    pipv.play().catch(() => { if (!pipv.muted) { pipv.muted = true; pipv.play().catch(() => {}); toast('브라우저 정책으로 상대역 영상이 음소거로 재생돼요. 화면을 한 번 탭하면 소리가 켜져요.'); } });
  };
  const pipHide = () => { try { pipv.pause(); } catch {} pip.hidden = true; };
  $('#cam').addEventListener('click', () => { if (!pip.hidden && pipv.muted && !pipv.loop) { pipv.muted = false; } });
  const pStep = () => {
    if (!st.alive || st.phase !== 'partner') return;
    const l = lines[st.idx];
    const e = st.pElapsed + (performance.now() - st.pT0);
    const n = Math.round(l.t.length * Math.min(1, e / Math.max(300, st.pDur - 500)));
    if (n !== st.pUpto) { st.pUpto = n; drawK(); }
    if (st.pVid ? (st.pEnded || e >= st.pDur + 2500) : e >= st.pDur) { if (st.pVid) pipHide(); st.pVid = false; st.idx++; runLine(); return; }
    st.pRaf = requestAnimationFrame(pStep);
  };
  const partner = () => {
    const l = lines[st.idx]; const pv = ctx.partner[st.idx];
    st.phase = 'partner'; st.pUpto = 0; st.pElapsed = 0; st.pEnded = false; srStop();
    st.pVid = !!pv; st.pDur = pv ? Math.max(800, (pv.dur || 1) * 1000) : 900 + l.t.length * 150;
    drawAll();
    if (pv) { pipv.onended = () => { st.pEnded = true; }; pipShow(pURL[st.idx], `${rlabel(sc, l.r)} · 상대역 영상`); }
    st.pT0 = performance.now();
    st.pRaf = requestAnimationFrame(pStep);
  };
  const pauseAny = () => {
    if (st.phase === 'rec') { tick(); try { st.cur && st.cur.r.pause(); } catch {} srStop(); st.resumeTo = 'rec'; st.phase = 'paused'; drawAll(); toast('촬영을 일시정지했어요'); }
    else if (st.phase === 'partner') { cancelAnimationFrame(st.pRaf); st.pElapsed += performance.now() - st.pT0; if (st.pVid) { try { pipv.pause(); } catch {} } st.resumeTo = 'partner'; st.phase = 'paused'; drawAll(); toast(st.pVid ? '상대역 영상을 일시정지했어요' : '상대역 자막을 일시정지했어요'); }
  };
  const resumeAny = () => {
    if (st.phase !== 'paused') return;
    if (st.resumeTo === 'partner') { st.phase = 'partner'; st.pT0 = performance.now(); drawAll(); if (st.pVid) pipv.play().catch(() => {}); st.pRaf = requestAnimationFrame(pStep); return; }
    countdown('촬영을 재개해요', () => { try { st.cur && st.cur.r.resume(); } catch {} st.lastTick = performance.now(); st.phase = 'rec'; drawAll(); if (scripted) srStart(); });
  };
  const retake = () => {
    const can = st.phase === 'rec' || st.phase === 'linedone' || (st.phase === 'paused' && st.resumeTo === 'rec') || (st.phase === 'end' && scripted);
    if (!can) return;
    srStop();
    if (st.phase === 'end') { const last = [...lines.keys()].filter(i => lines[i].r === me).pop(); st.idx = last; }
    const target = st.idx;
    const drop = () => { st.segs = st.segs.filter(s => s.lineIdx !== target || target < 0); if (!scripted) { st.segs = []; st.elapsed = 0; } };
    const go2 = () => { drop(); toast(scripted ? `대사 ${myNo(target)}을(를) 다시 촬영해요` : '녹화를 지우고 다시 촬영해요'); if (scripted) { st.idx = target; recordMyLine(); } else countdown('다시 촬영을 시작해요', () => { if (segStart()) { st.phase = 'rec'; drawAll(); } }); };
    if (st.cur) segClose(false).then(go2); else { const kept = st.segs.find(s => s.lineIdx === target); if (kept) st.elapsed -= kept.dur; go2(); }
  };
  const continueNext = () => { if (st.phase !== 'linedone') return; st.idx++; runLine(); };
  const skipRecorded = () => { if (st.phase !== 'await' || !hadSeg(st.idx)) return; st.idx++; runLine(); };
  const finish = () => {
    if (!['rec', 'paused', 'linedone', 'partner', 'end', 'await'].includes(st.phase)) return;
    cancelAnimationFrame(st.pRaf); srStop();
    if (!st.cur && !st.segs.length) { toast('아직 녹화된 대사가 없어요. 내 대사를 먼저 촬영해 주세요.'); return; }
    st.phase = 'stopping'; drawAll(); gestOverlay('<p class="t3">영상을 정리하고 있어요…</p>');
    segClose(true).then(() => { const segs = st.segs.slice().sort((a, b) => a.lineIdx - b.lineIdx); stopAll(); if (!segs.length) { toast('녹화된 영상이 없어요. 다시 촬영해 주세요.'); go('shoot'); return; } review(sc, me, segs, ctx.post ? ctx.post.id : null, { ...st.fx }); });
  };
  const mainAction = () => {
    const p = st.phase;
    if (st.mode !== 'main') return;
    if (p === 'ready' && !st.pipe && !st.pipeFail) { toast('카메라 효과를 준비하고 있어요'); return; }
    if (p === 'ready') { if (scripted) { st.idx = startIdx(); if (st.idx > 0) toast('이미 촬영한 대사는 그대로 두고 이어서 촬영해요'); runLine(); if (st.phase === 'await') recordMyLine(); } else countdown('촬영을 시작해요', () => { if (segStart()) { st.phase = 'rec'; drawAll(); } }); }
    else if (p === 'await') recordMyLine();
    else if (p === 'rec' || p === 'partner') pauseAny();
    else if (p === 'paused') resumeAny();
    else if (p === 'linedone') continueNext();
  };

  /* ----- rendering ----- */
  const gestOverlay = html => { const g = $('#gest'); if (g) g.innerHTML = html; };
  const ALLOWED = () => ({
    ready: ['Open_Palm', 'Pointing_Up', 'Pinch'], await: ['Open_Palm', 'Thumb_Up'], rec: ['Closed_Fist', 'Victory', 'Thumb_Up'],
    linedone: ['Open_Palm', 'Victory', 'Thumb_Up'], partner: ['Closed_Fist', 'Thumb_Up'],
    paused: st.resumeTo === 'rec' ? ['Open_Palm', 'Victory', 'Thumb_Up'] : ['Open_Palm', 'Thumb_Up'], end: scripted ? ['Thumb_Up', 'Victory'] : ['Thumb_Up']
  }[st.phase] || []);
  const GLABEL = { ready: { Open_Palm: '촬영 시작', Pointing_Up: '필터 설정', Pinch: '목소리 설정' }, await: { Open_Palm: '녹화 재개', Thumb_Up: '촬영 완료' }, rec: { Closed_Fist: '일시정지', Victory: '현재 대사 다시', Thumb_Up: '촬영 완료' }, linedone: { Open_Palm: '다음 대사로', Victory: '현재 대사 다시', Thumb_Up: '전체 완료' }, partner: { Closed_Fist: '일시정지', Thumb_Up: '촬영 완료' }, paused: { Open_Palm: '재개', Victory: '현재 대사 다시', Thumb_Up: '촬영 완료' }, end: { Thumb_Up: '결과 확인', Victory: '마지막 대사 다시' } };
  const drawTop = () => {
    const p = st.phase;
    $('#cstate').innerHTML = p === 'rec' ? `<i class="live blink"></i>REC ${fmt(st.elapsed)}` : p === 'paused' ? `<i class="live" style="background:var(--warn)"></i>일시정지 ${fmt(st.elapsed)}` : p === 'countdown' ? `<i class="live" style="background:var(--pink)"></i>곧 녹화 시작` : p === 'partner' ? `<i class="live" style="background:var(--lav)"></i>상대역 대사 진행 중 · 녹화 멈춤` : p === 'linedone' ? `<i class="live" style="background:var(--ok)"></i>대사 인식 완료 · 일시정지` : p === 'end' ? `<i class="live" style="background:var(--ok)"></i>장면 끝 · ${fmt(st.elapsed)}` : p === 'await' ? `<i class="live" style="background:var(--t3)"></i>내 차례 · 녹화 대기` : `<i class="live" style="background:var(--t3)"></i>촬영 대기`;
    $('#ccount').textContent = scripted ? `${Math.max(1, Math.min(myNo(Math.min(st.idx, lines.length - 1)) + (myLineAt(st.idx) ? 0 : 1), myCount))}/${myCount}` : '';
    const gs = $('#gstat'); const g = st.gStatus;
    gs.className = 'gstat ' + (g === 'on' ? 'on' : g === 'load' ? 'load' : 'off');
    gs.innerHTML = `<i></i>${g === 'on' ? '제스처 켜짐' : g === 'load' ? '제스처 준비 중' : g === 'off-user' ? '제스처 꺼짐' : '제스처 사용 불가'}`;
    $('#cam').classList.toggle('recording', p === 'rec');
  };
  const drawK = () => {
    const mk = $('#mk'); if (!mk) return;
    if (!scripted) {
      mk.style.cssText = rc(me);
      mk.innerHTML = `<p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, me))}</p><p class="kstatus warn">${esc(noScriptMsg)}</p><p class="mic">${esc(noScriptWhy)}${sc.quote && !lines.length ? ` 영상 제목 대사: “${esc(sc.quote)}” (화자 미확인)` : ''}</p>`;
      return;
    }
    if (st.phase === 'end') { mk.style.cssText = rc(me); mk.innerHTML = `<p class="kstatus ok">장면의 모든 대사가 끝났어요</p><p class="mic">녹화한 내 대사 ${st.segs.length}/${myCount}개 · 👍 엄지 또는 ‘완료’로 결과를 확인하세요.</p>`; return; }
    const l = lines[Math.min(st.idx, lines.length - 1)]; const mine = l.r === me;
    const nm = nextMyIdx(st.idx + 1);
    mk.style.cssText = rc(l.r);
    const head = `<p class="rlabel"><i class="rdot"></i>${esc(rlabel(sc, l.r))}${mine ? ' · 내 대사' : ' · 상대역'} <span class="dir">${esc(l.d || (sc.yt ? '연습용 대사' : ''))}</span></p>`;
    let status, body;
    if (!mine) {
      status = st.phase === 'ready' ? `<p class="kstatus">${ctx.partner[st.idx] ? '시작하면 상대역 영상부터 재생돼요' : '시작하면 상대역 대사부터 자막으로 진행돼요'}</p>` : `<p class="kstatus partner">${ico('wave', 's16')} ${st.pVid ? '상대역 영상 재생 중' : '상대역 대사 진행 중'} · 녹화 멈춤</p>`;
      body = `<p class="big partner-line">${hl(l.t, st.pUpto)}</p>`;
    } else {
      const s = st.phase;
      status = s === 'rec' ? `<p class="kstatus rec">${st.srOK ? `${ico('mic', 's16')} ${st.srState === 'listening' ? '음성 인식 중 · 대사를 말해 주세요' : '마이크 준비 중…'}` : `${ico('micOff', 's16')} 음성 인식 사용 불가 · 말한 뒤 ‘대사 완료’를 누르세요`}</p>`
        : s === 'linedone' ? `<p class="kstatus ok">${ico('check', 's16')} 대사 인식 완료 · 녹화 일시정지</p>`
        : s === 'paused' ? `<p class="kstatus warn">일시정지됨</p>`
        : hadSeg(st.idx) ? `<p class="kstatus ok">${ico('check', 's16')} 이미 촬영한 대사 · 다시 찍거나 ‘건너뛰기’</p>`
        : `<p class="kstatus">내 차례 · ✋ 손바닥 또는 버튼으로 녹화 시작</p>`;
      body = `<p class="big">${hl(l.t, s === 'linedone' ? l.t.length : st.upto)}</p>`;
    }
    const nx = lines[st.idx + 1];
    const next = nx ? `<p class="mic">다음 · <span style="color:var(--r${nx.r})">${esc(rlabel(sc, nx.r))}</span> ${esc(nx.t)}</p>` : '<p class="mic">마지막 대사예요</p>';
    const manual = mine && st.phase === 'rec' ? `<button class="btn sm ghost" id="kdone" style="margin-top:6px">${ico('check', 's16')} 대사 완료 (수동)</button>` : '';
    mk.innerHTML = status + head + body + next + (st.srErr && mine ? `<p class="mic" style="color:var(--warn)">${esc(st.srErr)}</p>` : '') + manual;
    $('#kdone') && ($('#kdone').onclick = () => lineDone('manual'));
  };
  const drawBtns = () => {
    const p = st.phase;
    const B = (id, icon, label, g, dis) => { const b = $('#' + id); b.innerHTML = `${ico(icon, 's20')}${label}<span class="g">${g}</span>`; b.disabled = !!dis; };
    const canRetake = p === 'rec' || p === 'linedone' || (p === 'paused' && st.resumeTo === 'rec') || (p === 'end' && scripted);
    if (p === 'await' && hadSeg(st.idx)) { B('bretake', 'next', '촬영됨 · 건너뛰기', '', false); $('#bretake').onclick = skipRecorded; }
    else { B('bretake', 'restart', scripted ? '현재 대사 다시' : '다시 촬영', '✌️ 브이', !canRetake); $('#bretake').onclick = retake; }
    const main = { ready: ['play', '촬영 시작', '✋ 손바닥'], await: ['play', '녹화 재개', '✋ 손바닥'], rec: ['pause', '일시정지', '✊ 주먹'], partner: ['pause', '일시정지', '✊ 주먹'], paused: ['play', '재개', '✋ 손바닥'], linedone: ['next', '계속 진행', '✋ 손바닥'], end: ['check', '장면 끝', ''], countdown: ['play', '준비 중', ''], stopping: ['check', '정리 중', ''] }[p] || ['play', '시작', ''];
    B('bmain', main[0], main[1], main[2], p === 'countdown' || p === 'stopping' || p === 'end');
    B('bdone', 'check', p === 'linedone' ? '전체 완료' : '완료', '👍 엄지', !['rec', 'paused', 'linedone', 'partner', 'end', 'await'].includes(p) || (!st.cur && !st.segs.length && p !== 'rec'));
    const al = ALLOWED(); const lb = GLABEL[p] || {};
    $('#ghint').innerHTML = st.gStatus === 'on' && al.length ? '제스처 · ' + al.map(k => `${GNAME[k].e} ${lb[k] || GNAME[k].a}`).join('  ') : al.length ? '버튼으로 조작하세요' + (st.gStatus === 'load' ? ' (제스처 준비 중)' : '') : '';
  };
  const idleHint = () => {
    const p = st.phase;
    if (st.mode !== 'main') { gestOverlay(''); return; }
    if (p === 'ready') gestOverlay(`<p class="t3" style="text-shadow:0 2px 12px #000">준비되면 ✋ 손바닥을 보여 주세요</p><p class="cap" style="color:#ddd;text-shadow:0 1px 8px #000">☝️ 검지 올리기 · 필터 설정 &nbsp; 🤏 핀치 들어 올리기 · 목소리 설정</p>`);
    else if (p === 'linedone') gestOverlay(`<p class="t3" style="text-shadow:0 2px 12px #000">이 대사, 어떻게 할까요?</p><p class="cap" style="color:#ddd;text-shadow:0 1px 8px #000">✌️ 현재 대사 다시 · ✋ 계속 진행 · 👍 전체 완료</p>`);
    else if (p === 'paused') gestOverlay(`<p class="t3" style="text-shadow:0 2px 12px #000">일시정지됨</p>`);
    else gestOverlay('');
  };
  /* 촬영 준비 요약 (ready 단계에서만) */
  const drawFx = () => {
    const bar = $('#fxbar'); if (!bar) return;
    if (st.phase !== 'ready' || st.mode !== 'main') { bar.hidden = true; return; }
    bar.hidden = false;
    const camOK = stream.getVideoTracks().some(t => t.readyState === 'live'), micOK = stream.getAudioTracks().some(t => t.readyState === 'live');
    const gs = st.gStatus === 'on' ? '인식 가능' : st.gStatus === 'load' ? '준비 중' : st.gStatus === 'off-user' ? '꺼짐 · 버튼 사용' : '사용 불가 · 버튼 사용';
    const row = (k, v, ok = true) => `<span class="fxi ${ok ? '' : 'warn'}"><b>${k}</b>${v}</span>`;
    bar.innerHTML = `<div class="fxgrid">${row('현재 배역', `${esc(me || '-')} · ${esc(rlabel(sc, me))}`)}${row('필터', `${fxName(st.fx.filter)}${st.fx.filter !== 'orig' ? ` ${Math.round(st.fx.strength * 100)}%` : ''}`, !!(st.pipe && st.pipe.glOK) || st.fx.filter === 'orig')}${row('목소리', pitchLabel(st.fx.pitch), !!(st.pipe && st.pipe.pitchOK) || st.fx.pitch === 0)}${row('카메라', camOK ? (st.pipe ? '준비 완료' : '효과 준비 중') : '연결 안 됨', camOK)}${row('마이크', micOK ? '준비 완료' : '연결 안 됨', micOK)}${row('제스처', gs, st.gStatus === 'on')}</div>
      <div class="row" style="gap:6px"><button class="fxchip" id="fxopen-f">☝️ 필터</button><button class="fxchip" id="fxopen-v">🤏 목소리</button></div>
      ${st.pipe && !st.pipe.glOK ? '<p class="mic" style="color:var(--warn)">이 기기에서는 WebGL을 쓸 수 없어 필터 없이 촬영돼요.</p>' : ''}${st.pipe && !st.pipe.pitchOK ? '<p class="mic" style="color:var(--warn)">이 브라우저에서는 목소리 변환을 쓸 수 없어 원래 목소리로 촬영돼요.</p>' : ''}`;
    $('#fxopen-f').onclick = () => openPanel('filter');
    $('#fxopen-v').onclick = () => openPanel('voice');
  };
  const drawAll = () => { drawTop(); drawK(); drawBtns(); idleHint(); drawFx(); $('#cam').classList.toggle('xmode', st.mode !== 'main'); };

  /* ----- 표현 설정 패널 (필터 / 목소리) : 대본 촬영 전(ready)에만 열린다 ----- */
  const TEST_LINE = '너한테 꼭 하고 싶은 말이 있어.';
  const xp = $('#xp');
  let vRaf = 0, testRec = null, playSrc = null, playNode = null, playAn = null;
  const setGs = (t, cls = '') => { const g = $('#xgs'); if (g) { g.className = 'xp-gs ' + cls; g.innerHTML = t; } };
  const xRing = p => { const r = $('#xring'); if (!r) return; if (p == null) { r.innerHTML = ''; return; } const C = 2 * Math.PI * 26; r.innerHTML = `<svg viewBox="0 0 60 60" width="60" height="60"><circle cx="30" cy="30" r="26" stroke="rgba(255,255,255,.2)" stroke-width="4" fill="none"/><circle cx="30" cy="30" r="26" stroke="#F348A0" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}" transform="rotate(-90 30 30)"/><text x="30" y="37" text-anchor="middle" font-size="22">👌</text></svg>`; };
  const stopPlay = () => { try { playSrc && playSrc.stop(); } catch {} playSrc = null; try { playNode && playNode.disconnect(); } catch {} playNode = null; };
  const openPanel = tab => {
    if (st.phase !== 'ready') { toast('표현 설정은 대본 촬영을 시작하기 전에만 바꿀 수 있어요'); return; }
    if (st.mode === 'main') st.draft = { ...st.fx };
    st.mode = tab; st.ax = null; st.ok = null; st.y0 = null; st.ys = null; st.gesture = null;
    if (st.pipe) st.pipe.set(st.draft);
    drawPanel(); drawAll();
    st.pipe && st.pipe.beep(1040, 70);
  };
  const closePanel = apply => {
    if (st.mode === 'main') return;
    const kind = st.mode;
    stopPlay(); if (testRec && testRec.state === 'recording') { testRec.onstop = null; testRec.stop(); } testRec = null; cancelAnimationFrame(vRaf);
    if (apply) {
      st.fx = { ...st.draft }; S.fx = S.fx || {}; S.fx[fxKey(sc, me)] = { ...st.fx }; save();
      try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch {} st.pipe && st.pipe.beep(1320, 120);
      toast(kind === 'filter' ? '필터가 적용되었어요.' : '목소리 설정이 완료되었어요.');
    }
    if (st.pipe) { st.pipe.set(st.fx); st.pipe.thumbTargets = null; }
    st.mode = 'main'; st.draft = null; st.vstate = st.testBuf ? 'done' : 'idle'; st.cooldown = performance.now() + 1500;
    xp.hidden = true; xp.innerHTML = ''; drawAll();
  };
  const panelTop = () => `<div class="xp-top"><button class="icbtn" data-xclose aria-label="닫기">${ico('close', 's20')}</button><div class="xp-title">${rpill(sc, me)}<span class="mic">표현 설정</span></div><button class="icbtn" data-xhelp aria-label="도움말">?</button></div>`;
  const panelTabs = () => `<div class="xp-tabs" role="tablist"><button class="${st.mode === 'filter' ? 'on' : ''}" data-xtab="filter">필터</button><button class="${st.mode === 'voice' ? 'on' : ''}" data-xtab="voice">목소리</button><button disabled title="이번 버전에서는 지원하지 않아요">속도 · 준비 중</button></div>`;
  const drawPanel = () => {
    xp.hidden = false;
    const d = st.draft;
    if (st.mode === 'filter') {
      xp.innerHTML = `${panelTop()}
        <div class="xp-mid"><span class="xp-gs" id="xgs"></span><div id="xring"></div><p class="xp-big" id="xfname">${fxName(d.filter)}</p>
          <p class="xp-guide">검지를 좌우로 움직여 필터를 변경하세요.<br>마음에 드는 필터를 찾았다면 OK 제스처를 취해 주세요.</p><div class="xp-help" id="xhelp" hidden>☝️ 검지만 편 채 오른쪽으로 움직이면 다음 필터, 왼쪽이면 이전 필터예요. 👌 엄지·검지로 원을 만들고 나머지 손가락을 편 채 1초 유지하면 확정돼요. 화면을 직접 눌러도 돼요.</div></div>
        <div class="xp-bot">${panelTabs()}
          <div class="fthumbs">${FX.FILTERS.map(f => `<button class="fth ${d.filter === f.k ? 'on' : ''}" data-f="${f.k}"><canvas width="72" height="72"></canvas><span>${f.n}</span></button>`).join('')}</div>
          <label class="xp-slider"><span class="mic">강도</span><input type="range" min="0" max="100" step="5" id="xstr" value="${Math.round(d.strength * 100)}" ${d.filter === 'orig' ? 'disabled' : ''}><b id="xstrv">${Math.round(d.strength * 100)}%</b></label>
          <button class="btn" id="xapply">${ico('check', 's20')} 이 역할에 적용</button></div>`;
      if (st.pipe) st.pipe.thumbTargets = $$('.fth canvas', xp);
      $$('[data-f]', xp).forEach(b => b.onclick = () => setFilter(b.dataset.f));
      $('#xstr').oninput = e => { d.strength = +e.target.value / 100; $('#xstrv').textContent = e.target.value + '%'; st.pipe && st.pipe.set({ strength: d.strength }); };
      setGs(st.gStatus === 'on' ? '☝️ 검지를 펴서 보여 주세요' : '제스처 대신 필터를 눌러 고를 수 있어요', 'idle');
    } else {
      if (st.pipe) st.pipe.thumbTargets = null;
      xp.innerHTML = `${panelTop()}
        <div class="xp-mid voice"><span class="xp-gs" id="xgs"></span>
          <div class="vbig"><div class="vscale" id="vscale">${[6, 4, 2, 0, -2, -4, -6].map(v => `<span style="top:${(6 - v) / 12 * 100}%">${pitchLabel(v)}</span>`).join('')}<i id="vmark"></i></div>
            <div><p class="vnum" id="vnum"></p><p class="vdesc" id="vdesc"></p><p class="mic">반음 단위 · -6 ~ +6</p></div><div id="xring"></div></div>
          <canvas class="vwave" id="vwave" width="600" height="90"></canvas>
          <p class="xp-guide">엄지와 검지를 맞댄 채 위아래로 움직여 주세요.<br>위로 올리면 높게, 아래로 내리면 낮게 설정돼요.</p><div class="xp-help" id="xhelp" hidden>🤏 엄지와 검지를 맞대고 나머지 손가락은 접은 채 손을 위아래로 움직이세요. 손을 떼면 값이 그대로 유지돼요. 👌 원을 만들고 나머지 손가락을 편 채 손을 고정해 1초 유지하면 확정돼요. 스피커 소리가 다시 마이크로 들어가지 않도록 테스트 녹음 중에는 재생하지 않아요.</div></div>
        <div class="xp-bot">${panelTabs()}
          <div class="vtest"><p class="mic">테스트 대사를 통해 변경된 목소리를 확인해 보세요.</p><p class="vline">“${TEST_LINE}”</p><p class="vst" id="vst"></p>
            <div class="row" style="gap:6px"><button class="btn sm" id="vrec">${ico('mic', 's18')} 테스트 대사로 들어보기</button></div>
            <div class="row" style="gap:6px"><button class="btn sm ghost" id="vorig">원래 목소리 듣기</button><button class="btn sm ghost" id="vmod">변경된 목소리 듣기</button></div></div>
          <div class="row" style="gap:6px"><button class="icbtn" id="vminus" aria-label="한 단계 낮게">−</button><input type="range" min="-6" max="6" step="1" id="vrange" class="grow" value="${d.pitch}" aria-label="목소리 높낮이"><button class="icbtn" id="vplus" aria-label="한 단계 높게">+</button></div>
          <div class="row" style="gap:6px"><button class="btn sm outline" id="vreset">원래 목소리로 초기화</button><button class="btn sm" id="xapply">${ico('check', 's18')} 이 목소리로 적용</button></div></div>`;
      $('#vrange').oninput = e => setPitch(+e.target.value);
      $('#vminus').onclick = () => setPitch(d.pitch - 1); $('#vplus').onclick = () => setPitch(d.pitch + 1);
      $('#vreset').onclick = () => setPitch(0);
      $('#vrec').onclick = recordTest; $('#vorig').onclick = () => playTest(false); $('#vmod').onclick = () => playTest(true);
      drawVoice(); drawVst(); waveLoop();
      setGs(st.gStatus === 'on' ? '🤏 엄지와 검지를 맞대 주세요' : '제스처 대신 슬라이더로 조절할 수 있어요', 'idle');
      if (st.pipe && !st.pipe.pitchOK) setGs('이 브라우저는 목소리 변환을 지원하지 않아요', 'fail');
    }
    $('[data-xclose]', xp).onclick = () => closePanel(false);
    $('[data-xhelp]', xp).onclick = () => { const h = $('#xhelp'); h.hidden = !h.hidden; };
    $('#xapply', xp).onclick = () => closePanel(true);
    $$('[data-xtab]', xp).forEach(b => b.onclick = () => { if (b.dataset.xtab !== st.mode) { stopPlay(); cancelAnimationFrame(vRaf); st.mode = b.dataset.xtab; st.ax = null; st.ok = null; st.y0 = null; drawPanel(); } });
  };
  const setFilter = k => {
    const d = st.draft; d.filter = k; st.pipe && st.pipe.set({ filter: k });
    $$('.fth', xp).forEach(b => b.classList.toggle('on', b.dataset.f === k));
    const n = $('#xfname'); if (n) { n.textContent = fxName(k); n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); }
    const r = $('#xstr'); if (r) r.disabled = k === 'orig';
    $('.fth.on', xp)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  };
  const stepFilter = dir => { const L = FX.FILTERS; const i = L.findIndex(f => f.k === st.draft.filter); const j = Math.max(0, Math.min(L.length - 1, i + dir)); if (j !== i) { setFilter(L[j].k); st.pipe && st.pipe.beep(dir > 0 ? 990 : 760, 50); } else toast(dir > 0 ? '마지막 필터예요' : '첫 번째 필터예요'); };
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
  const VST = { idle: ['mic', '녹음 대기 · 버튼을 누르고 대사를 말해 주세요', ''], rec: ['mic', '녹음 중 · 대사를 말해 주세요', 'rec'], proc: ['wave', '음성 처리 중…', ''], 'play-orig': ['wave', '원래 목소리 재생 중', 'play'], 'play-mod': ['wave', '변경된 목소리 재생 중', 'play'], done: ['check', '재생 완료 · 높낮이를 바꾸면 같은 녹음으로 다시 들을 수 있어요', 'ok'] };
  const drawVst = (extra = '') => { const e = $('#vst'); if (!e) return; const [ic, t, c] = VST[st.vstate]; e.className = 'vst ' + c; e.innerHTML = `${ico(ic, 's16')} ${t}${extra}`;
    const busy = st.vstate === 'rec' || st.vstate === 'proc'; ['vorig', 'vmod'].forEach(id => { const b = $('#' + id); if (b) b.disabled = !st.testBuf || busy; }); const r = $('#vrec'); if (r) { r.disabled = busy; r.innerHTML = `${ico('mic', 's18')} ${st.testBuf ? '다시 녹음하기' : '테스트 대사로 들어보기'}`; } };
  const recordTest = () => {
    if (!st.pipe || !st.pipe.rawAudio) { toast('마이크를 사용할 수 없어요'); return; }
    stopPlay();
    let r; try { r = new MediaRecorder(new MediaStream([st.pipe.rawAudio])); } catch { toast('이 브라우저는 음성 녹음을 지원하지 않아요'); return; }
    const ch = []; r.ondataavailable = e => { if (e.data.size) ch.push(e.data); };
    testRec = r; st.vstate = 'rec'; let left = 4; drawVst(` · ${left}초`);
    const tick = setInterval(() => { left--; if (st.vstate === 'rec') drawVst(` · ${Math.max(0, left)}초`); }, 1000);
    r.onstop = async () => {
      clearInterval(tick); if (testRec !== r) return; testRec = null; st.vstate = 'proc'; drawVst();
      try { const buf = await new Blob(ch, { type: r.mimeType }).arrayBuffer(); st.testBuf = await st.pipe.ac.decodeAudioData(buf); st.vstate = 'done'; playTest(true); }
      catch (e) { console.warn(e); st.vstate = 'idle'; drawVst(' · 녹음을 처리하지 못했어요. 다시 시도해 주세요.'); }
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
      const col = st.vstate === 'rec' ? '#FF4D5E' : st.vstate.startsWith('play') ? '#F348A0' : '#B7A4FA';
      g.strokeStyle = col; g.lineWidth = 3; g.beginPath();
      if (an) { an.getByteTimeDomainData(arr); for (let i = 0; i < arr.length; i++) { const x = i / (arr.length - 1) * W, y = H / 2 + (arr[i] - 128) / 128 * H * (st.vstate === 'idle' || st.vstate === 'done' ? 0.9 : 1.4); i ? g.lineTo(x, y) : g.moveTo(x, y); } }
      else { g.moveTo(0, H / 2); g.lineTo(W, H / 2); }
      g.stroke(); vRaf = requestAnimationFrame(f);
    };
    cancelAnimationFrame(vRaf); f();
  };
  /* OK 제스처: 엄지·검지 원 + 나머지 손가락 펼침, 손을 고정한 채 1초 */
  const okHold = (h, now) => {
    if (!st.ok || Math.hypot(h.px - st.ok.x, h.py - st.ok.y) > 0.05) { if (st.ok) setGs('👌 손을 움직이지 말고 고정해 주세요', 'warn'); st.ok = { t0: now, x: h.px, y: h.py }; }
    st.ok.seen = now;
    const p = Math.min(1, (now - st.ok.t0) / 1000); xRing(p);
    if (p > 0.05) setGs(`👌 OK 인식 중 · ${Math.round(p * 100)}%`, 'on');
    if (p >= 1) { xRing(null); st.ok = null; setGs('👌 OK 인식 완료', 'ok'); closePanel(true); }
  };
  const okLost = now => { if (st.ok && now - st.ok.seen > 300) { const p = (st.ok.seen - st.ok.t0) / 1000; st.ok = null; xRing(null); if (p > 0.25) setGs('OK 인식이 끊겼어요 · 다시 1초 유지해 주세요', 'fail'); } };
  const filterGesture = (h, now) => {
    if (h.name === 'OK') { st.ax = null; okHold(h, now); return; }
    okLost(now);
    if (h.name === 'Pointing_Up') {
      st.pLast = now; if (st.ax == null) st.ax = h.ix;
      const dx = h.ix - st.ax;
      if (now > (st.swCool || 0) && Math.abs(dx) > 0.12) { stepFilter(dx > 0 ? 1 : -1); st.ax = h.ix; st.swCool = now + 550; }
      if (!st.ok) setGs(`☝️ 검지 인식 중 · ${dx > 0.03 ? '오른쪽 →' : dx < -0.03 ? '← 왼쪽' : '좌우로 움직이세요'}`, 'on');
    } else if (now - (st.pLast || 0) > 300 && !st.ok) { st.ax = null; setGs(h.name ? '☝️ 검지만 펴 주세요' : '손이 보이지 않아요', 'idle'); }
  };
  const voiceGesture = (h, now) => {
    if (h.name === 'OK') { st.y0 = null; st.ys = null; okHold(h, now); return; }
    okLost(now);
    if (h.name === 'Pinch') {
      // 손 떨림 안정화: 프레임 속도와 무관한 시간 기반 지수 평활(약 0.12초)
      const k = st.ys == null ? 1 : 1 - Math.exp(-(now - (st.pinLast || now)) / 120); st.pinLast = now; st.ys = st.ys == null ? h.py : st.ys + (h.py - st.ys) * k;
      if (st.y0 == null) { st.y0 = st.ys; st.v0 = st.draft.pitch; }
      const raw = (st.y0 - st.ys) / 0.045; const n = raw > 0 ? Math.floor(raw) : Math.ceil(raw);
      const v = Math.max(-6, Math.min(6, st.v0 + n));
      if (v !== st.draft.pitch) setPitch(v);
      if ((v === 6 && raw > 0) || (v === -6 && raw < 0)) { st.y0 = st.ys; st.v0 = v; }
      setGs(`🤏 핀치 인식 중 · ${raw > 0.4 ? '↑ 높게' : raw < -0.4 ? '↓ 낮게' : '위아래로 움직이세요'}`, 'on');
    } else if (now - (st.pinLast || 0) > 250 && !st.ok) { if (st.y0 != null) setGs(`핀치를 풀었어요 · ${pitchLabel(st.draft.pitch)} 유지`, 'idle'); else setGs(h.name ? '🤏 엄지와 검지를 맞대 주세요' : '손이 보이지 않아요', 'idle'); st.y0 = null; st.ys = null; }
  };

  $('#bmain').onclick = mainAction;
  $('#bretake').onclick = retake;
  $('#bdone').onclick = finish;
  $('#bexit').onclick = () => { const busy = st.cur || st.segs.length; if (st.phase === 'rec' || st.phase === 'partner') pauseAny(); if (busy) confirmBox('촬영을 그만둘까요?', '지금까지 녹화한 대사는 저장되지 않아요. 저장하려면 ‘완료’를 눌러 주세요.', '나가기', () => { stopAll(); go('shoot'); }, true); else { stopAll(); go('shoot'); } };

  /* ----- gestures (existing recognizer, 1초 유지) ----- */
  const ACT = { Open_Palm: mainAction, Closed_Fist: pauseAny, Victory: retake, Thumb_Up: finish, Pointing_Up: () => openPanel('filter'), Pinch: () => openPanel('voice') };
  const HOLD = 1000;
  const ringHTML = (g, p, label) => { const C = 2 * Math.PI * 54; return `<div class="gring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" stroke="rgba(255,255,255,.18)" stroke-width="6" fill="none"/><circle cx="60" cy="60" r="54" stroke="url(#gg)" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}"/><defs><linearGradient id="gg"><stop offset="0" stop-color="#F348A0"/><stop offset="1" stop-color="#FF8A3D"/></linearGradient></defs></svg><div class="core"><span style="font-size:44px">${g.e}</span></div></div><p class="t3" style="text-shadow:0 2px 12px #000">${g.n} 인식 중</p><p class="cap" style="color:#eee">1초 유지하면 ‘${label}’ 실행</p>`; };
  const onGesture = (name, now) => {
    if (!st.alive) return;
    if (now < st.cooldown || st.phase === 'countdown' || st.phase === 'stopping') { st.gesture = null; return; }
    if (name && ALLOWED().includes(name)) {
      if (st.gesture !== name) { st.gesture = name; st.gStart = now; }
      st.gLastSeen = now;
      const p = Math.min(1, (now - st.gStart) / HOLD);
      const label = (GLABEL[st.phase] || {})[name] || GNAME[name].a;
      gestOverlay(ringHTML(GNAME[name], p, label));
      if (p >= 1) { st.gesture = null; st.cooldown = now + 1500; gestOverlay(`<p class="t3" style="text-shadow:0 2px 12px #000">${GNAME[name].e} ${GNAME[name].n} 인식 완료 · ${label}</p>`); try { navigator.vibrate && navigator.vibrate(40); } catch {} st.pipe && st.pipe.beep(880, 80); ACT[name](); }
    } else if (st.gesture && now - st.gLastSeen > 300) { const p = (st.gLastSeen - st.gStart) / HOLD; const g = GNAME[st.gesture]; st.gesture = null; if (p > 0.25) { gestOverlay(`<p class="t3" style="text-shadow:0 2px 12px #000">${g.e} 인식이 끊겼어요</p><p class="cap" style="color:#eee">손 모양을 1초 동안 유지해 주세요</p>`); setTimeout(() => { if (!st.gesture) idleHint(); }, 1200); } else idleHint(); }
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
          // 화면 상태별로 인식 가능한 제스처를 제한한다
          if (st.mode === 'filter') filterGesture(h, now);
          else if (st.mode === 'voice') voiceGesture(h, now);
          else if (st.phase === 'ready') onGesture(h.name === 'Pinch' ? (h.wy < 0.62 ? 'Pinch' : null) : h.name, now);
          else onGesture(cat, now);
        } catch (e) { console.warn(e); }
      }
      st.raf = requestAnimationFrame(f);
    };
    f();
  };
  if (S.settings.gesture && window.__SM_FAKE_HAND) { st.gStatus = 'on'; setTimeout(() => loop({ recognizeForVideo: () => window.__SM_FAKE_HAND() }), 0); } // 자동 테스트용 손 데이터 주입
  else if (S.settings.gesture) {
    const to = setTimeout(() => { if (st.gStatus === 'load') toast('제스처 모델을 불러오는 중이에요. 그동안 버튼으로 촬영할 수 있어요.'); }, 6000);
    loadGesture().then(rec => { clearTimeout(to); if (!st.alive) return; st.gStatus = 'on'; drawTop(); drawBtns(); drawFx(); loop(rec); }).catch(() => { clearTimeout(to); if (!st.alive) return; st.gStatus = 'fail'; drawTop(); drawBtns(); drawFx(); toast('제스처 인식을 불러오지 못했어요. 버튼으로 촬영해 주세요.'); });
  }
  const stopAll = () => { try { stopPlay(); cancelAnimationFrame(vRaf); st.pipe && st.pipe.destroy(); } catch {} try { pipv.pause(); pipv.removeAttribute('src'); pipv.load(); } catch {} Object.values(pURL).forEach(u => URL.revokeObjectURL(u)); fullURL && URL.revokeObjectURL(fullURL); st.alive = false; cancelAnimationFrame(st.raf); cancelAnimationFrame(st.pRaf); clearInterval(st.cdT); clearInterval(st.timerT); L && L.stop(); stream.getTracks().forEach(t => t.stop()); };
  cleanup = () => { if (st.cur) { st.cur.r.ondataavailable = null; st.cur.r.onstop = null; try { st.cur.r.stop(); } catch {} } stopAll(); };
  document.addEventListener('visibilitychange', function vis() { if (!st.alive) { document.removeEventListener('visibilitychange', vis); return; } if (document.hidden && (st.phase === 'rec' || st.phase === 'partner')) pauseAny(); });
  window.__sm_rec = st; // for automated checks
  drawAll();
  if (!scripted && fullURL) pipShow(fullURL, `${rlabel(sc, ctx.partnerFull[0].role)} · 참고용 (음소거)`, { loop: true, muted: true });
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
    note: visibility === 'private' ? `${others} 역까지 직접 촬영해서 장면을 완성할 예정이에요.` : `${rlabel(sc, me)} 역 촬영을 마쳤어요. ${others} 역으로 함께해 주세요!`, at: Date.now(), updated: Date.now(), composites: {} };
  if (t) t.postId = p.id;
  S.myPosts.unshift(p); save(); return p;
}
function shootRole(p, k, auto = false) {
  S.pick = { sceneId: p.sceneId, role: k, postId: p.id }; save();
  go('shoot'); if (auto) setTimeout(() => $('#sgo')?.click(), 60);
}
function review(sc, me, segs, postId = null, fx = null) {
  const lines = sc.lines || [];
  const post = postId ? myPost(postId) : null;
  const collab = !post && !!me && sc.roles.length >= 2;
  const urls = segs.map(s => URL.createObjectURL(s.blob));
  const total = segs.reduce((a, s) => a + s.dur, 0), size = segs.reduce((a, s) => a + s.blob.size, 0);
  const label = s => s.lineIdx >= 0 && lines[s.lineIdx] ? `대사 ${lines.slice(0, s.lineIdx + 1).filter(l => l.r === me).length} · ${lines[s.lineIdx].t}` : '전체 촬영';
  const others = sc.roles.filter(r => r.k !== me);
  const need = me ? roleNeed(sc, me) : 0, got = new Set(segs.filter(s => s.lineIdx >= 0).map(s => s.lineIdx)).size;
  const opt = (id, icon, tone, t, d) => `<button class="card row ropt" id="${id}" style="text-align:left;width:100%;${tone}"><span class="rav">${ico(icon, 's18')}</span><div class="grow"><p class="bm" style="font-weight:700">${t}</p><p class="cap">${d}</p></div>${ico('chev', 's20')}</button>`;
  const replaced = post && roleTake(post, me);
  const actions = post ? `<div class="stack" style="gap:8px">
      ${opt('o-post', 'users', '--rc:var(--pink)', `내 모집에 ${esc(rlabel(sc, me))} 역으로 저장`, replaced ? `기존 ${esc(rlabel(sc, me))} 역 영상을 이번 촬영으로 바꿔요` : `비어 있던 ${esc(rlabel(sc, me))} 역 자리에 이 영상을 넣어요`)}
      ${opt('o-only', 'film', '--rc:var(--lav)', '내 테이크로만 저장', '모집에는 넣지 않고 촬영 테이크에 보관해요')}</div>
      <p class="mic">같은 모집 글(${esc(postId)})에 저장돼요. 새 모집 글을 만들지 않고, 다른 배역의 영상은 그대로 유지돼요.</p>
      <div class="row"><button class="btn ghost sm" id="rre">${ico('restart', 's18')} 다시 촬영</button><button class="btn outline sm" id="rdl">구간 내려받기</button><button class="btn outline sm" id="rdel" style="color:var(--err)">버리기</button></div>`
    : collab ? `<p class="lbl">이 영상을 어떻게 할까요?</p><div class="stack" style="gap:8px">
      ${opt('o-private', 'lock', '--rc:var(--lav)', '나만 보기', `비공개 모집으로 등록해요. ${others.map(r => esc(r.name)).join(', ')} 역은 비워 두고, 같은 계정으로 나중에 이어서 촬영할 수 있어요`)}
      ${opt('o-public', 'userPlus', '--rc:var(--pink)', '공개 상대역 모집', `협업 피드에 공개해 ${others.map(r => esc(r.name)).join(', ')} 역을 함께할 사람을 모집해요`)}
      ${opt('o-draft', 'clock', '--rc:var(--t3)', '임시 저장', '게시하지 않고 ‘내 모집’에 임시 저장해 두고 나중에 이어서 해요')}</div>
      <div class="row" style="gap:6px"><button class="btn sm outline" id="o-self">${ico('camera', 's18')} 나만 보기 + ${esc(others[0].name)} 역 바로 촬영</button><button class="btn sm outline" id="o-save">테이크로만 저장</button></div>
      <div class="row"><button class="btn ghost sm" id="rre">${ico('restart', 's18')} 다시 촬영</button><button class="btn outline sm" id="rdl">구간 내려받기</button><button class="btn outline sm" id="rdel" style="color:var(--err)">버리기</button></div>`
    : `<div class="row"><button class="btn ghost" id="rre">${ico('restart', 's20')} 다시 촬영</button><button class="btn" id="rsave">${ico('save', 's20')} 저장</button></div>
    <div class="row"><button class="btn outline sm" id="rdraft">임시 저장</button><button class="btn outline sm" id="rdl">구간 내려받기</button><button class="btn outline sm" id="rdel" style="color:var(--err)">버리기</button></div>`;
  view.innerHTML = `<div class="immersive-wrap" style="padding:calc(var(--sat) + 10px) 16px calc(16px + var(--sab));gap:14px">
    <div class="between"><button class="icbtn" id="rx" aria-label="닫기">${ico('close', 's20')}</button><span class="pill"><i class="live" style="background:var(--ok)"></i>촬영 완료 · ${fmt(total)}</span>${rpill(sc, me)}</div>
    <div class="preview"><video id="pv" src="${urls[0]}" controls playsinline></video></div>
    <p class="cap" id="pvlabel">${esc(label(segs[0]))}</p>
    ${segs.length > 1 ? `<div class="stack" style="gap:6px">${segs.map((s, i) => `<button class="line ${i === 0 ? 'cur' : ''}" style="${rc(me)}" data-seg="${i}"><span class="no">${String(i + 1).padStart(2, '0')}</span><div class="grow"><p class="txt" style="color:var(--t1)">${esc(label(s))}</p><p class="mic">${fmt(s.dur)}</p></div></button>`).join('')}<p class="mic">대사 구간이 순서대로 이어서 재생돼요.</p></div>` : ''}
    <div><p class="t3">${esc(sc.title)}</p><p class="cap">${esc(rlabel(sc, me))} · ${fx ? fxSummary(fx) + ' · ' : ''}구간 ${segs.length}개 · ${(size / 1048576).toFixed(1)}MB · 이 기기에만 저장돼요</p></div>
    ${need && got < need ? `<div class="notice">${ico('info', 's20')}<div>내 대사 ${need}개 중 <b>${got}개</b>를 촬영했어요. 모집에 저장하면 나중에 ‘이어서 촬영하기’로 남은 대사만 찍을 수 있어요.</div></div>` : ''}
    ${post ? `<div class="notice info">${ico('users', 's20')}<div><b>내 모집 이어서 촬영 중</b><br>${postRoleStates(post).map(x => `${esc(x.r.name)} ${x.k === me ? '· 방금 촬영' : x.st === 'done' ? '· 촬영 완료' : x.st === 'partial' ? '· 일부 촬영' : '· 비어 있음'}`).join(' / ')}</div></div>` : ''}
    <div id="ract" class="stack" style="gap:12px">${actions}</div>
  </div>`;
  let curI = 0;
  const pv = $('#pv');
  const show = (i, play) => { curI = i; pv.src = urls[i]; $('#pvlabel').textContent = label(segs[i]); $$('[data-seg]').forEach(b => b.classList.toggle('cur', +b.dataset.seg === i)); if (play) pv.play().catch(() => {}); };
  pv.onended = () => { if (curI < urls.length - 1) show(curI + 1, true); };
  $$('[data-seg]').forEach(b => b.onclick = () => show(+b.dataset.seg, true));
  let handled = false;
  const busy = on => { $$('#ract button').forEach(b => { b.disabled = on; }); if (on) toast('영상을 저장하고 있어요…'); };
  const persist = async (status) => {
    if (handled) return null; handled = true; busy(true);
    const id = 't' + Date.now().toString(36);
    try { for (let i = 0; i < segs.length; i++) await idb.put(`${id}_${i}`, segs[i].blob); }
    catch { handled = false; busy(false); toast('저장 공간이 부족하거나 저장소를 쓸 수 없어 저장하지 못했어요. ‘구간 내려받기’를 이용해 주세요.'); return null; }
    let th = null; try { th = await grabThumb(segs[0].blob); } catch {}
    const t = { id, ownerId: S.userId, sceneId: sc.id, role: me, dur: Math.round(total), size, type: segs[0].blob.type, at: Date.now(), status, thumb: th, fx: fx || { ...FX_DEFAULT }, segs: segs.map((s, i) => ({ key: `${id}_${i}`, lineIdx: s.lineIdx, dur: Math.round(s.dur * 100) / 100, t0: Math.round((s.t0 || 0) * 100) / 100 })) };
    S.takes.unshift(t); save(); return t;
  };
  const on = (id, fn) => { const b = $('#' + id); if (b) b.onclick = fn; };
  on('rsave', async () => { if (await persist('saved')) { toast('테이크를 저장했어요'); go('my-takes'); } });
  on('rdraft', async () => { if (await persist('draft')) { toast('임시 저장했어요'); go('my-drafts'); } });
  on('o-save', async () => { if (await persist('saved')) { toast('내 연기 영상으로 저장했어요'); go('my-takes'); } });
  on('o-private', async () => { const t = await persist('saved'); if (!t) return; const p = createPost(sc, me, t, { visibility: 'private' }); collabTab = 'mine'; toast('나만 보기로 등록했어요 · 내 모집에서 이어서 촬영할 수 있어요'); go('post-' + p.id); });
  on('o-public', async () => { const t = await persist('saved'); if (!t) return; const p = createPost(sc, me, t, { visibility: 'public' }); collabTab = 'mine'; toast('공개 상대역 모집을 등록했어요'); go('post-' + p.id); });
  on('o-self', async () => { const t = await persist('saved'); if (!t) return; const p = createPost(sc, me, t, { visibility: 'private' }); const nx = (postRoleStates(p).find(x => x.k !== me && x.st !== 'done') || {}).k || nextRoleOf(p); toast(`${rlabel(sc, nx)} 역을 이어서 촬영해요`); shootRole(p, nx, true); });
  on('o-draft', async () => { const t = await persist('draft'); if (!t) return; createPost(sc, me, t, { visibility: 'private', draft: true }); toast('내 모집에 임시 저장했어요'); go('my-recruits'); });
  on('o-only', async () => { if (await persist('saved')) { toast('촬영 테이크에 저장했어요'); go('my-takes'); } });
  on('o-post', async () => {
    const p = myPost(postId); if (!p) { toast('모집 글을 찾을 수 없어요. 테이크로 저장할게요.'); if (await persist('saved')) go('my-takes'); return; }
    const t = await persist(p.draft ? 'draft' : 'saved'); if (!t) return;
    await attachTake(p, me, t);
    const nx = nextRoleOf(p);
    toast(myStatus(p) === 'done' ? '모든 배역 촬영 완료! 합성 영상을 만들 수 있어요' : `${rlabel(sc, me)} 역을 모집에 저장했어요${nx ? ` · 남은 배역: ${rlabel(sc, nx)}` : ''}`);
    go('post-' + p.id);
  });
  on('rre', () => { urls.forEach(URL.revokeObjectURL); handled = true; go('shoot'); setTimeout(() => $('#sgo')?.click(), 50); });
  on('rdl', () => { const a = document.createElement('a'); a.href = urls[curI]; a.download = `scenemate-${sc.id}-${curI + 1}.${segs[curI].blob.type.includes('mp4') ? 'mp4' : 'webm'}`; document.body.appendChild(a); a.click(); a.remove(); });
  const discard = () => confirmBox('이 촬영을 버릴까요?', '저장하지 않은 영상은 복구할 수 없어요.', '버리기', () => { handled = true; urls.forEach(URL.revokeObjectURL); go('shoot'); }, true);
  on('rdel', discard);
  $('#rx').onclick = () => handled ? go('shoot') : discard();
  cleanup = () => { setTimeout(() => urls.forEach(URL.revokeObjectURL), 1000); };
}

/* ---------- COLLAB ---------- */
const postStatus = p => { const a = appFor(p.id); if (p.mine) { const [l, t] = MST[myStatus(myPost(p.id))]; return [`내 모집 · ${l}`, t]; } if (a) return ['참여 신청함', 'ok']; if (!p.open.length) return ['모집 완료', '']; if (p.due <= 1) return [`마감 임박 D-${p.due}`, 'warn']; return [`모집 중 D-${p.due}`, 'pink']; };
const DEMO_BANNER = `<div class="demo">${ico('info', 's16')}<span>데모 모드 · 서버가 연결되지 않아 모집 글과 신청 내역은 이 기기 브라우저에만 저장돼요. 다른 사용자에게 전달되지 않아요.</span></div>`;
function slotsHTML(p, sc) {
  const a = appFor(p.id);
  const mp = p.mine ? myPost(p.id) : null;
  return `<div class="slots">${sc.roles.map(r => {
    if (mp) { const t = roleTake(mp, r.k), s2 = roleState(mp, sc, r.k); return t ? `<div class="slot filled" style="${rc(r.k)};--pg:${t.thumb ? `url('${t.thumb}') center/cover no-repeat` : '#25242A'}"><span class="rpill"><i class="rdot"></i>${esc(r.name)} · ${s2 === 'done' ? '촬영 완료' : '일부 촬영'}</span></div>` : `<div class="slot open" style="${rc(r.k)}"><span class="plus">${ico('camera', 's18')}</span><span class="rlabel"><i class="rdot"></i>${esc(r.name)}</span><span class="mic">촬영 가능</span></div>`; }
    const name = p.filled[r.k];
    if (name) return `<div class="slot filled" style="${posterStyle(sc)};${rc(r.k)}"><div class="poster" style="position:absolute;inset:0;border-radius:0"></div>${FIGURE}<span class="rpill"><i class="rdot"></i>${esc(r.name)} · ${esc(name)}</span></div>`;
    if (a && a.role === r.k) return `<div class="slot mine" style="${rc(r.k)}"><span class="plus">${ico('check', 's18')}</span><span class="rlabel"><i class="rdot"></i>${esc(r.name)}</span><span class="mic" style="color:var(--t1)">내가 신청함</span></div>`;
    if (p.open.includes(r.k) && !p.closed) return `<div class="slot open" style="${rc(r.k)}"><span class="plus">${ico('plus', 's18')}</span><span class="rlabel"><i class="rdot"></i>${esc(r.name)}</span><span class="mic">이 역할이 비어 있어요</span></div>`;
    return `<div class="slot open" style="${rc(r.k)};opacity:.5"><span class="rlabel"><i class="rdot"></i>${esc(r.name)}</span><span class="mic">모집 안 함</span></div>`;
  }).join('')}</div>`;
}
const postCard = p => { const sc = scene(p.sceneId); const [lbl, tone] = postStatus(p); return `<a class="card post" href="#post-${p.id}">${slotsHTML(p, sc)}<div class="between"><p class="t3">${esc(sc.title)}</p><span class="tag ${tone}">${lbl}</span></div><div class="row"><span class="avs">${esc(p.host[0])}</span><p class="cap grow">${esc(p.host)} · ${sc.type} · ${esc(sc.scene)}</p>${p.open.length && !p.closed ? `<span class="mic">빈 배역 ${p.open.length}</span>` : ''}</div></a>`; };
/* ---------- 내 모집: 카드 · 상세 · 수정 · 삭제 · 합성 ---------- */
const roleTile = (p, sc, x) => x.t
  ? `<button class="rtile done" style="${rc(x.k)}" data-pv="${p.id}:${x.k}" aria-label="${esc(x.r.name)} 역 영상 보기">${x.t.thumb ? `<img src="${x.t.thumb}" alt="">` : `<div class="poster" style="position:absolute;inset:0;border-radius:0;${posterStyle(sc)}"></div>`}<span class="rtplay">${ico('play', 's18')}</span><span class="rtinfo"><span class="rlabel"><i class="rdot"></i>${esc(x.r.name)}</span><span class="mic" style="color:#eee">${x.st === 'done' ? '촬영 완료' : `일부 촬영 ${x.got}/${x.need}`} · ${fmt(x.t.dur)}</span></span></button>`
  : `<button class="rtile empty" style="${rc(x.k)}" data-shoot="${p.id}:${x.k}"><span class="plus">${ico('camera', 's18')}</span><span class="rlabel"><i class="rdot"></i>${esc(x.r.name)}</span><span class="mic">미촬영</span><span class="rtcta">이 배역 촬영하기</span></button>`;
/* 상세 화면 배역 카드: 촬영 완료(썸네일·미리보기·다시 촬영) / 미촬영(빈 영역·이 배역 촬영하기) */
const roleCard = (p, sc, x) => `<div class="rcx ${x.t ? 'done' : 'empty'}" style="${rc(x.k)}">
  ${x.t ? `<button class="rcx-media" data-pv="${p.id}:${x.k}" aria-label="${esc(x.r.name)} 역 영상 미리보기">${x.t.thumb ? `<img src="${x.t.thumb}" alt="">` : ''}<span class="rtplay">${ico('play', 's18')}</span></button>`
    : `<div class="rcx-media"><span class="plus">${ico('camera', 's18')}</span><span class="mic">빈 영상 영역</span></div>`}
  <div class="rcx-body"><p class="rlabel"><i class="rdot"></i>${esc(x.k)} · ${esc(x.r.name)}${x.k === p.myRole ? ' <span class="mic">내 배역</span>' : ''}</p>
    <p class="mic">${x.st === 'done' ? `<span class="tag ok">촬영 완료</span> 대사 ${x.need ? `${x.got}/${x.need}` : '전체'} · ${fmt(x.t.dur)}` : x.st === 'partial' ? `<span class="tag warn">일부 촬영</span> 대사 ${x.got}/${x.need}` : `<span class="tag">미촬영</span> 대사 ${x.need || '자유'}${x.need ? '줄' : ''}`}</p>
    ${x.t && x.t.fx ? `<p class="mic">${fxSummary(x.t.fx)}</p>` : ''}
    <div class="row" style="gap:6px">${x.st === 'done' ? `<button class="btn sm ghost" data-pv="${p.id}:${x.k}">${ico('play', 's16')} 미리보기</button><button class="btn sm outline" data-reshoot="${p.id}:${x.k}">${ico('restart', 's16')} 다시 촬영하기</button>`
      : x.st === 'partial' ? `<button class="btn sm" data-shoot="${p.id}:${x.k}">이어서 촬영</button><button class="btn sm ghost" data-pv="${p.id}:${x.k}">미리보기</button>`
      : `<button class="btn sm" data-shoot="${p.id}:${x.k}">${ico('camera', 's16')} 이 배역 촬영하기</button>`}</div></div></div>`;
const progressHTML = p => { const rs = postRoleStates(p); const d = rs.filter(x => x.st === 'done').length; const pct = rs.length ? Math.round(d / rs.length * 100) : 0; return `<div class="stack" style="gap:6px"><div class="between mic"><span>전체 촬영 진행률 ${pct}%</span><span>${d}/${rs.length} 배역 완료</span></div><div class="pbar"><i style="width:${pct}%"></i></div></div>`; };
const cmpValid = (p, k) => p.composites && p.composites[k] && p.composites[k].sig === takesSig(p);
function myPostCard(p) {
  const sc = scene(p.sceneId); if (!sc) return '';
  const st = myStatus(p); const [lbl, tone] = MST[st]; const rs = postRoleStates(p);
  const made = Object.keys(SM_FX.LAYOUTS).filter(k => cmpValid(p, k));
  const ls = lastShot(p);
  return `<div class="card mpost stack" style="gap:12px">
    <a class="row" href="#post-${p.id}" style="align-items:flex-start"><div class="poster" style="width:56px;height:74px;flex:none;${posterStyle(sc)}"></div><div class="grow"><p class="mic">${esc(sc.title)} · ${sc.type} · ${sc.genre}</p><p class="bm" style="font-weight:700">${esc(sc.scene)}</p><p class="mic">등록 ${dstr(p.at)}${ls ? ` · 마지막 촬영 ${dstr(ls)}` : ''}</p></div><div class="stack" style="gap:4px;align-items:flex-end"><span class="tag ${tone}">${lbl}</span>${visTag(p)}</div></a>
    <div class="rtiles">${rs.map(x => roleTile(p, sc, x)).join('')}</div>
    ${progressHTML(p)}
    <p class="mic">${recruitLabel(p)}${made.length ? ` · 합성 영상 ${made.length}개` : ''}</p>
    <div class="row">${st === 'done' ? `<a class="btn sm" href="#post-${p.id}">${ico('film', 's18')} ${made.length ? '합성 영상 보기' : '합성 영상 만들기'}</a>` : `<button class="btn sm" data-cont="${p.id}">${ico('camera', 's18')} 이어서 촬영하기</button>`}<button class="icbtn" data-edit="${p.id}" aria-label="모집 수정">${ico('settings', 's20')}</button><button class="icbtn" data-delp="${p.id}" aria-label="모집 삭제" style="color:var(--err)">${ico('trash', 's20')}</button></div>
  </div>`;
}
function bindMyPosts(root, refresh) {
  $$('[data-pv]', root).forEach(b => b.onclick = e => { e.preventDefault(); const [pid, k] = b.dataset.pv.split(':'); const t = roleTake(myPost(pid), k); t && openTake(t); });
  $$('[data-shoot]', root).forEach(b => b.onclick = e => { e.preventDefault(); const [pid, k] = b.dataset.shoot.split(':'); shootRole(myPost(pid), k); });
  $$('[data-reshoot]', root).forEach(b => b.onclick = e => { e.preventDefault(); const [pid, k] = b.dataset.reshoot.split(':'); const p = myPost(pid); confirmBox(`${rlabel(scene(p.sceneId), k)} 역을 다시 촬영할까요?`, '새로 촬영해 모집에 저장할 때만 기존 영상이 바뀌어요. 촬영을 취소하면 기존 영상이 그대로 남아요. 다른 배역 영상은 바뀌지 않아요.', '다시 촬영', () => shootRole(p, k)); });
  $$('[data-cont]', root).forEach(b => b.onclick = () => { const p = myPost(b.dataset.cont); const k = nextRoleOf(p); if (k) shootRole(p, k); else go('post-' + p.id); });
  $$('[data-edit]', root).forEach(b => b.onclick = () => editPostSheet(myPost(b.dataset.edit), refresh));
  $$('[data-delp]', root).forEach(b => b.onclick = () => deletePost(myPost(b.dataset.delp), refresh));
}
const myPostsHTML = () => {
  const list = ownPosts();
  if (!list.length) return `<div class="empty"><div class="ring">${ico('userPlus', 's28')}</div><p class="t3">아직 등록한 모집이 없어요</p><p class="cap">장면에서 내 배역을 촬영한 뒤 ‘나만 보기’나 ‘공개 상대역 모집’을 고르면 여기에 등록돼요.</p><a class="btn sm" style="width:auto" href="#shoot">촬영하러 가기</a><a class="btn sm ghost" style="width:auto" href="#write">영상 없이 모집 글 쓰기</a></div>`;
  const cnt = k => list.filter(p => myStatus(p) === k).length;
  return `<div class="hs" style="gap:8px">${Object.entries(MST).map(([k, [l, t]]) => `<span class="tag ${t}">${l} ${cnt(k)}</span>`).join('')}<span class="tag warn">🔒 나만 보기 ${list.filter(p => p.visibility === 'private').length}</span></div>
    <div class="stack" style="gap:14px">${list.map(myPostCard).join('')}</div><a class="btn ghost" href="#write">${ico('plus', 's20')} 영상 없이 모집 글 쓰기</a>`;
};
function editPostSheet(p, refresh) {
  const sc = scene(p.sceneId);
  sheet(`<div class="between"><h2 class="t3">모집 수정</h2><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <p class="cap">${esc(sc.title)} · ${esc(sc.scene)}</p>
    <div class="field"><span>공개 범위</span>
      <label class="check"><input type="radio" name="evis" value="private" ${p.visibility === 'private' ? 'checked' : ''}><span class="lbl">🔒 나만 보기</span><span class="mic" style="margin-left:auto">내 모집에서만 보여요</span></label>
      <label class="check"><input type="radio" name="evis" value="public" ${p.visibility === 'public' ? 'checked' : ''}><span class="lbl">공개 상대역 모집</span><span class="mic" style="margin-left:auto">협업 피드에 노출</span></label></div>
    <label class="field"><span>모집 기간</span><select id="edue">${[1, 3, 7, 14].map(d => `<option value="${d}" ${p.due === d ? 'selected' : ''}>${d}일</option>`).join('')}</select></label>
    <label class="field"><span>모집 안내</span><textarea id="enote" maxlength="200">${esc(p.note)}</textarea></label>
    <label class="check"><input type="checkbox" id="edraft" ${p.draft ? 'checked' : ''}><span class="lbl">임시 저장 (아직 등록하지 않음)</span></label>
    <div class="row"><button class="btn ghost" data-close>취소</button><button class="btn" id="eok">저장</button></div>`, {
    onMount: (el, close) => {
      $('#eok', el).onclick = () => {
        p.visibility = $('input[name=evis]:checked', el).value; p.due = +$('#edue', el).value; p.note = $('#enote', el).value.trim(); p.draft = $('#edraft', el).checked; p.updated = Date.now();
        if (!p.draft) Object.values(p.takes || {}).forEach(id => { const t = takeById(id); if (t && t.status === 'draft') t.status = 'saved'; });
        save(); close(); toast('모집 정보를 수정했어요'); refresh ? refresh() : render();
      };
    }
  });
}
function deletePost(p, refresh) {
  const n = Object.keys(p.takes || {}).length;
  sheet(`<h2 class="t3">모집을 삭제할까요?</h2><p class="cap">모집 글과 합성 영상이 삭제돼요. 삭제한 모집은 복구할 수 없어요.</p>
    ${n ? `<label class="check"><input type="checkbox" id="dvid"><span class="lbl">촬영한 배역 영상 ${n}개도 함께 삭제</span></label><p class="mic">체크하지 않으면 영상은 마이 › 촬영 테이크에 남아요.</p>` : ''}
    <div class="row"><button class="btn ghost" data-close>취소</button><button class="btn danger" id="dok">삭제</button></div>`, {
    center: true, onMount: (el, close) => {
      $('#dok', el).onclick = async () => {
        const withVid = $('#dvid', el) && $('#dvid', el).checked;
        for (const id of Object.values(p.takes || {})) {
          const t = takeById(id); if (!t) continue;
          if (withVid) { try { for (const sg of t.segs || []) await idb.del(sg.key); } catch {} S.takes = S.takes.filter(x => x.id !== id); }
          else { delete t.postId; if (t.status === 'draft') t.status = 'saved'; }
        }
        for (const c of Object.values(p.composites || {})) { try { await idb.del(c.key); } catch {} }
        S.myPosts = S.myPosts.filter(x => x.id !== p.id); save(); close(); toast('모집을 삭제했어요');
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
const cmpOpts = (sc, p) => ({ title: `${sc.title} · ${sc.scene}`, labelOf: k => `${k} · ${rlabel(sc, k)}` });
/* 전체 장면 미리보기: 같은 합성 엔진을 녹화 없이 화면·스피커로 재생 */
function compositePreview(p, layout = 'cut') {
  sheet(`<div class="between"><p class="t3">전체 장면 미리보기</p><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div>
    <div class="seg" role="tablist" id="clay">${Object.entries(SM_FX.LAYOUTS).map(([k, v]) => `<button data-lay="${k}" class="${k === layout ? 'on' : ''}">${v.n}</button>`).join('')}</div>
    <div class="cmpstage"><canvas id="cvs"></canvas></div>
    <p class="mic" id="cpos">재생을 누르면 대사 순서대로 재생돼요. 한 번에 한 배역의 목소리만 나와요.</p><div class="row"><button class="btn sm" id="cplay">${ico('play', 's18')} 재생</button><button class="btn sm ghost" id="cstop">정지</button></div>`, {
    onMount: (el, close) => {
      let ctl = null; let lay = layout;
      const stop = () => { if (ctl) { ctl.aborted = true; ctl = null; } };
      const obs = new MutationObserver(() => { if (!el.isConnected) { stop(); obs.disconnect(); } }); obs.observe(document.body, { childList: true, subtree: true });
      $$('[data-lay]', el).forEach(b => b.onclick = () => { stop(); lay = b.dataset.lay; $$('[data-lay]', el).forEach(x => x.classList.toggle('on', x === b)); });
      $('#cstop', el).onclick = stop;
      $('#cplay', el).onclick = async () => {
        stop(); const me = ctl = { aborted: false };
        const plan = await compositePlan(p); const pos = $('#cpos', el);
        const r = await SM_FX.runComposite({ ...plan, ...cmpOpts(plan.sc, p), layout: lay, record: false, canvas: $('#cvs', el), signal: me, onProg: (x, i, n, it) => { pos.textContent = `${i}/${n} · ${rlabel(plan.sc, it.role)}${it.blob ? '' : ' · 촬영 안 된 대사'}`; } });
        if (!r.aborted && pos.isConnected) pos.textContent = '재생 완료';
      };
    }
  });
}
function myPostDetail(p) {
  const sc = scene(p.sceneId); if (!sc) return go('collab');
  const st = myStatus(p); const [lbl, tone] = MST[st]; const rs = postRoleStates(p);
  const filledN = rs.filter(x => x.t).length; const ls = lastShot(p);
  const LAY = SM_FX.LAYOUTS;
  const cmpRow = k => { const c = p.composites && p.composites[k]; const ok = cmpValid(p, k);
    return `<div class="cmprow"><div class="between"><p class="lbl">${LAY[k].n}</p>${ok ? `<span class="tag ok">${fmt(c.dur)} · ${(c.size / 1048576).toFixed(1)}MB · ${dstr(c.at)}</span>` : c ? '<span class="tag warn">배역 영상이 바뀜 · 다시 만들기 필요</span>' : '<span class="tag">아직 안 만듦</span>'}</div>
      ${ok ? `<div class="preview"><video data-cv="${k}" controls playsinline></video></div>` : ''}
      <div class="row" style="gap:6px">${ok ? `<button class="btn sm ghost" data-cdl="${k}">${ico('save', 's16')} 내려받기</button>` : ''}<button class="btn sm ${ok ? 'outline' : ''}" data-cmk="${k}" ${st === 'done' ? '' : 'disabled'}>${ok ? '다시 만들기' : `${ico('film', 's16')} 만들기`}</button></div></div>`; };
  view.innerHTML = `<div class="stack" style="gap:18px">
    <div class="page-head"><button class="icbtn" id="pb" aria-label="뒤로">${ico('back', 's20')}</button><div class="row" style="gap:6px">${visTag(p)}<span class="tag ${tone}">${lbl}</span></div></div>
    <div class="row" style="align-items:flex-start;gap:14px"><div class="poster" style="width:72px;height:96px;flex:none;${posterStyle(sc)}"></div><div class="grow"><p class="ovl" style="color:var(--t3)">${esc(sc.title)} · ${sc.type} · ${sc.genre}</p><h1 class="t2" style="margin:2px 0">${esc(sc.scene)}</h1><p class="mic">등록 ${dstr(p.at)} · 마지막 촬영 ${ls ? dstr(ls) : '없음'} · 모집 ID ${esc(p.id)}</p></div></div>
    <p class="cap">${recruitLabel(p)}</p>
    ${progressHTML(p)}
    <div class="stack" style="gap:10px"><h2 class="lbl muted">배역별 촬영 상태</h2>${rs.map(x => roleCard(p, sc, x)).join('')}<p class="mic">같은 계정으로도 모든 배역을 직접 촬영할 수 있어요. 촬영된 배역의 영상과 목소리는 상대역 차례에 그대로 재생되고, 새로 찍는 배역만 이 모집에 추가돼요.</p></div>
    <div class="card stack" style="gap:14px" id="cmpbox"><div class="between"><p class="lbl">${ico('film', 's18')} A·B 합성 영상</p>${filledN ? `<button class="btn sm ghost" style="width:auto" id="cpv">${ico('play', 's16')} 전체 장면 미리보기</button>` : ''}</div>
      <p class="cap">${st === 'done' ? '대사 순서대로 각 배역의 실제 촬영 구간을 이어 붙여요. 한 번에 말하는 배역 한 명의 소리만 들어가 목소리가 겹치지 않아요.' : `모든 배역이 촬영되면 합성 영상을 만들 수 있어요. 남은 배역: ${rs.filter(x => x.st !== 'done').map(x => esc(x.r.name)).join(', ')}`}</p>
      ${Object.keys(LAY).map(cmpRow).join('')}
      <div id="cprog"></div></div>
    <div class="card"><div class="row" style="margin-bottom:8px"><span class="avs">${esc(p.host[0])}</span><p class="lbl">${esc(p.host)} (나)</p><span class="mic" style="margin-left:auto">${p.visibility === 'private' ? '비공개' : st === 'done' ? '모집 종료' : p.draft ? '등록 전' : `모집 기간 ${p.due}일`}</span></div><p class="cap" style="color:var(--t1)">${esc(p.note) || '모집 안내가 없어요'}</p></div>
    ${DEMO_BANNER}
    <div class="row">${p.draft ? `<button class="btn" id="ppub">등록하기</button>` : ''}<button class="btn ghost" id="pedit2">${ico('settings', 's18')} 모집 수정</button><button class="btn danger" id="pdel2">${ico('trash', 's18')} 삭제</button></div>
    <a class="btn ghost" href="#scene-${sc.id}">장면 영상과 극중 배역 보기</a></div>`;
  const refresh = () => { const q = myPost(p.id); if (q && location.hash === '#post-' + p.id) myPostDetail(q); };
  $('#pb').onclick = () => history.length > 1 ? history.back() : (collabTab = 'mine', go('collab'));
  bindMyPosts(view, refresh);
  $('#pedit2').onclick = () => editPostSheet(p, refresh);
  $('#pdel2').onclick = () => deletePost(p, refresh);
  $('#ppub') && ($('#ppub').onclick = () => { p.draft = false; p.updated = Date.now(); Object.values(p.takes || {}).forEach(id => { const t = takeById(id); if (t && t.status === 'draft') t.status = 'saved'; }); save(); toast('내 모집에 등록했어요'); refresh(); });
  $('#cpv') && ($('#cpv').onclick = () => compositePreview(p));
  const urls = {};
  Object.keys(LAY).filter(k => cmpValid(p, k)).forEach(k => idb.get(p.composites[k].key).then(b => { const v = $(`[data-cv="${k}"]`); if (!v) return; if (!b) { v.parentElement.outerHTML = '<p class="cap" style="color:var(--warn)">합성 영상 파일을 찾을 수 없어요. 다시 만들어 주세요.</p>'; return; } urls[k] = URL.createObjectURL(b); v.src = urls[k]; }).catch(() => {}));
  $$('[data-cdl]').forEach(b => b.onclick = () => { const k = b.dataset.cdl; if (!urls[k]) return toast('영상을 불러오는 중이에요'); const a = document.createElement('a'); a.href = urls[k]; a.download = `scenemate-${sc.id}-${k}.${(p.composites[k].type || '').includes('mp4') ? 'mp4' : 'webm'}`; document.body.appendChild(a); a.click(); a.remove(); });
  let rendering = false;
  $$('[data-cmk]').forEach(btn => btn.onclick = async () => {
    if (rendering) return; rendering = true; const k = btn.dataset.cmk;
    const prog = $('#cprog'); $$('#cmpbox button').forEach(b => { b.disabled = true; });
    prog.innerHTML = `<div class="stack" style="gap:8px"><p class="cap">${LAY[k].n} 영상을 만드는 중이에요. 실제 길이만큼 재생하며 만들기 때문에 화면을 켜 둔 채 기다려 주세요.</p><div class="cmpstage small"><canvas id="cmkc"></canvas></div><div class="pbar"><i id="cpb" style="width:0%"></i></div><p class="mic" id="cpt">준비 중…</p></div>`;
    try {
      const plan = await compositePlan(p);
      if (!plan.items.some(x => x.blob)) throw new Error('촬영된 영상 파일을 찾을 수 없어요');
      if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) throw new Error('이 브라우저는 영상 합성을 지원하지 않아요');
      const { blob, dur } = await SM_FX.runComposite({ ...plan, ...cmpOpts(plan.sc, p), layout: k, record: true, canvas: $('#cmkc'), onProg: (r, i, n) => { const b = $('#cpb'); if (b) b.style.width = Math.round(r * 100) + '%'; const t = $('#cpt'); if (t) t.textContent = `구간 ${i}/${n} 합성 완료`; } });
      if (!blob || !blob.size) throw new Error('합성 결과가 비어 있어요');
      const old = p.composites && p.composites[k]; if (old) { try { await idb.del(old.key); } catch {} }
      const key = `cmp_${p.id}_${k}_${Date.now().toString(36)}`;
      await idb.put(key, blob);
      p.composites = { ...(p.composites || {}), [k]: { key, at: Date.now(), dur: Math.round(dur), size: blob.size, type: blob.type, sig: takesSig(p), layout: k } }; p.updated = Date.now(); save();
      toast(`${LAY[k].n} 영상을 저장했어요`); refresh();
    } catch (e) {
      rendering = false; $$('#cmpbox button').forEach(b => { b.disabled = false; }); $$('[data-cmk]').forEach(b => { b.disabled = myStatus(p) !== 'done'; });
      prog.innerHTML = `<div class="notice err">${ico('alert', 's20')}<div><b>합성하지 못했어요.</b><br>${esc(e && e.message || '알 수 없는 오류')} · ‘전체 장면 미리보기’는 계속 쓸 수 있어요.</div></div>`;
    }
  });
  cleanup = () => { setTimeout(() => Object.values(urls).forEach(u => URL.revokeObjectURL(u)), 1000); };
}
function lockedPost() {
  view.innerHTML = `<div class="stack" style="gap:18px"><div class="page-head"><button class="icbtn" id="pb" aria-label="뒤로">${ico('back', 's20')}</button><span></span></div>
    ${emptyBox('lock', '볼 수 없는 모집이에요', '비공개(나만 보기) 모집이거나 임시 저장된 글이라, 작성한 계정에서만 볼 수 있어요.', '#collab', '협업으로 돌아가기')}</div>`;
  $('#pb').onclick = () => go('collab');
}

let collabTab = 'join', collabF = '전체';
routes.collab = () => {
  // 참여 피드: 내 글은 '공개'인 것만, 다른 계정의 글은 allPosts 에서 이미 공개 글만 포함
  const posts = allPosts().filter(p => !p.mine || (p.visibility === 'public' && ['recruit', 'progress'].includes(myStatus(myPost(p.id)))));
  const waiting = posts.filter(p => p.open.length).length;
  const F = { 전체: () => true, '마감 임박': p => p.open.length && p.due <= 2, '드라마': p => scene(p.sceneId).type === '드라마', '영화': p => scene(p.sceneId).type === '영화', '신청한 글': p => appFor(p.id) };
  view.innerHTML = `<div class="stack" style="gap:18px">
    <div class="page-head"><h1 class="t1">협업</h1><div class="row" style="gap:8px"><a class="icbtn" href="#write" aria-label="모집 글 작성">${ico('plus', 's20')}</a><button class="icbtn" id="cbell" aria-label="알림">${ico('bell', 's20')}</button></div></div>
    <div class="seg" role="tablist"><button class="${collabTab === 'join' ? 'on' : ''}" data-ct="join" role="tab">참여하기</button><button class="${collabTab === 'mine' ? 'on' : ''}" data-ct="mine" role="tab">내 모집 ${ownPosts().length}</button></div>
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
    cb.innerHTML = `<div class="stack" style="gap:14px">${myPostsHTML()}</div>`;
    bindMyPosts(cb, () => routes.collab());
  }
};
routes.post = id => {
  const p = allPosts().find(x => x.id === id);
  if (!p) return anyPost(id) ? lockedPost() : go('collab'); // 다른 계정의 비공개·임시 저장 글은 주소로도 열 수 없다
  if (p.mine) return myPostDetail(myPost(id));
  const sc = scene(p.sceneId); const a = appFor(p.id); const [lbl, tone] = postStatus(p);
  view.innerHTML = `<div class="stack" style="gap:18px">
    <div class="page-head"><button class="icbtn" id="pb" aria-label="뒤로">${ico('back', 's20')}</button><span class="tag ${tone}">${lbl}</span></div>
    <div><p class="ovl" style="color:var(--t3)">${sc.type} · ${sc.genre}</p><h1 class="t1">${esc(sc.title)}</h1><p class="cap">${esc(sc.scene)}</p></div>
    ${slotsHTML(p, sc)}
    <div class="card"><div class="row" style="margin-bottom:8px"><span class="avs">${esc(p.host[0])}</span><p class="lbl">${esc(p.host)}${p.mine ? ' (나)' : ''}</p><span class="mic" style="margin-left:auto">${p.open.length && !p.closed ? `마감 D-${p.due}` : '모집 종료'}</span></div><p class="cap" style="color:var(--t1)">${esc(p.note)}</p></div>
    <p class="cap">${esc(sc.synopsis)}</p>
    ${DEMO_BANNER}
    <div id="pact"></div>
    <a class="btn ghost" href="#scene-${sc.id}">장면 영상과 극중 배역 보기</a></div>`;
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
    act.innerHTML = `<p class="lbl" style="margin-bottom:10px">참여할 빈 배역을 선택하세요</p><div class="grid2" style="margin-bottom:12px">${p.open.map(k => { const r = role(sc, k); return `<button class="rcard empty-role" style="${rc(k)}" data-ap="${k}"><span class="chk">${ico('check', 's16')}</span><span class="rav">${esc(r.name[0])}</span><span class="bm" style="font-weight:700">${esc(r.name)}</span><span class="cap">${esc(r.desc)}</span></button>`; }).join('')}</div><button class="btn" id="papply" disabled>참여 신청하기</button>`;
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
  let mine = (S.pick?.sceneId === sc.id && role(sc, S.pick.role)) ? S.pick.role : sc.roles[0].k;
  const draw = () => {
    const others = sc.roles.filter(r => r.k !== mine);
    view.innerHTML = `<div class="stack" style="gap:18px">
      <div class="page-head"><button class="icbtn" id="wb" aria-label="뒤로">${ico('back', 's20')}</button><h1 class="t3">협업 모집 글 작성</h1><span style="width:44px"></span></div>
      ${DEMO_BANNER}
      <form id="wf" class="stack" style="gap:16px">
        <label class="field"><span>장면</span><select id="wsc">${D.works.filter(w => clipsOf(w.id).some(c => c.people > 1)).map(w => `<optgroup label="${esc(w.title)}">${clipsOf(w.id).filter(c => c.people > 1).map(c => `<option value="${c.id}" ${c.id === sc.id ? 'selected' : ''}>${esc(c.scene)}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <div class="field"><span>내가 맡을 배역</span><div class="grid2">${sc.roles.map(r => `<button type="button" class="rcard ${mine === r.k ? 'on' : ''}" style="${rc(r.k)};min-height:96px" data-mr="${r.k}"><span class="chk">${ico('check', 's16')}</span><span class="rav">${esc(r.name[0])}</span><span class="lbl">${esc(r.name)}</span></button>`).join('')}</div></div>
        <div class="field"><span>모집할 배역</span>${others.map(r => `<label class="check" style="${rc(r.k)}"><input type="checkbox" name="open" value="${r.k}" checked><span class="rlabel"><i class="rdot"></i>${esc(r.name)}</span><span class="mic" style="margin-left:auto">${esc(r.desc)}</span></label>`).join('')}</div>
        <label class="field"><span>공개 범위</span><select id="wvis"><option value="private">🔒 나만 보기 (내 모집에서만)</option><option value="public" selected>공개 상대역 모집</option></select></label>
        <label class="field"><span>모집 기간</span><select id="wdue"><option value="1">1일</option><option value="3" selected>3일</option><option value="7">7일</option></select></label>
        <label class="field"><span>모집 안내</span><textarea id="wnote" maxlength="200" placeholder="원하는 톤, 촬영 방식 등을 적어 주세요"></textarea></label>
        <p class="mic">영상 없이 먼저 모집 글을 올리면, 내 배역도 ‘촬영 가능’ 상태로 표시되고 내 모집에서 언제든 촬영할 수 있어요.</p>
        <div class="row"><button class="btn ghost" type="button" id="wdraft">임시 저장</button><button class="btn" type="submit">모집 글 게시하기</button></div>
      </form></div>`;
    $('#wb').onclick = () => history.length > 1 ? history.back() : go('collab');
    $('#wsc').onchange = e => { sc = scene(e.target.value); mine = sc.roles[0].k; draw(); };
    $$('[data-mr]').forEach(b => b.onclick = () => { mine = b.dataset.mr; draw(); });
    const submit = draft => {
      const open = $$('input[name=open]:checked').map(i => i.value);
      const note = $('#wnote').value.trim();
      if (!draft && !open.length && $('#wvis').value === 'public') { toast('모집할 배역을 하나 이상 선택해 주세요'); return; }
      if (!draft && !note && $('#wvis').value === 'public') { toast('모집 안내를 입력해 주세요'); $('#wnote').focus(); return; }
      const p = createPost(sc, mine, null, { visibility: $('#wvis').value, draft });
      p.due = +$('#wdue').value; if (note) p.note = note; save();
      collabTab = 'mine'; toast(draft ? '내 모집에 임시 저장했어요' : '모집 글을 게시했어요 (이 기기에만 표시)'); go('post-' + p.id);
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
  view.innerHTML = `<div class="stack" style="gap:20px">
    <div class="page-head"><h1 class="t1">마이</h1><div class="row" style="gap:8px"><a class="icbtn" href="#settings" aria-label="설정">${ico('settings', 's20')}</a></div></div>
    <div class="prof"><div class="av">${esc(S.profile.name.slice(-2, -1) || S.profile.name[0])}</div><div class="grow"><p class="t2">${esc(S.profile.name)}</p><p class="mic">로컬 계정 ${esc(S.userId)} · <a href="#settings" style="text-decoration:underline">계정 전환</a></p><p class="cap">${esc(S.profile.bio)}</p></div></div>
    <div class="row"><button class="btn ghost sm" id="pedit">프로필 편집</button><a class="btn sm" href="#my-takes">${ico('film', 's18')} 내 테이크</a></div>
    <div class="grid3"><div class="stat"><b>${practiced}</b><span class="mic">연습 완료</span></div><div class="stat"><b>${saved}</b><span class="mic">저장 테이크</span></div><div class="stat"><b>${S.apps.length + ownPosts().length}</b><span class="mic">협업</span></div></div>
    <div class="menu">
      <a href="#my-drafts">${ico('clock', 's20')}임시 저장 · 진행 중<span class="n">${drafts}</span>${ico('chev', 's18')}</a>
      <a href="#my-takes">${ico('film', 's20')}촬영 테이크<span class="n">${saved}</span>${ico('chev', 's18')}</a>
      <a href="#my-collab">${ico('users', 's20')}협업 참여 내역<span class="n">${S.apps.length}</span>${ico('chev', 's18')}</a>
      <a href="#my-recruits">${ico('userPlus', 's20')}내 모집<span class="n">${ownPosts().length}</span>${ico('chev', 's18')}</a>
      <a href="#my-saved">${ico('bookmark', 's20')}저장한 장면 · 대본<span class="n">${S.bookmarks.length}</span>${ico('chev', 's18')}</a>
      <a href="#settings">${ico('settings', 's20')}설정 · 데이터 관리<span class="n"></span>${ico('chev', 's18')}</a>
    </div>
    <p class="mic">기록은 이 기기 브라우저에 저장되어 새로고침 후에도 유지돼요.</p></div>`;
  $('#pedit').onclick = () => sheet(`<h2 class="t3">프로필 편집</h2><label class="field"><span>이름</span><input id="pn" maxlength="12" value="${esc(S.profile.name)}"></label><label class="field"><span>소개</span><input id="pbio" maxlength="40" value="${esc(S.profile.bio)}"></label><div class="row"><button class="btn ghost" data-close>취소</button><button class="btn" id="pok">저장</button></div>`, { onMount: (el, close) => { $('#pok', el).onclick = () => { const n = $('#pn', el).value.trim(); if (!n) { toast('이름을 입력해 주세요'); return; } S.profile = { name: n, bio: $('#pbio', el).value.trim() }; const u = curUser(); u.name = n; u.profile = { ...S.profile }; ownPosts().forEach(p => { p.host = n; }); save(); close(); routes.my(); toast('프로필을 저장했어요'); }; } });
};
const subHead = t => `<div class="page-head"><a class="icbtn" href="#my" aria-label="마이로">${ico('back', 's20')}</a><h1 class="t3">${t}</h1><span style="width:44px"></span></div>`;
const takeRow = t => { const sc = scene(t.sceneId); return sc ? `<div class="take" data-t="${t.id}"><div class="th">${t.thumb ? `<img src="${t.thumb}" alt="" style="position:absolute;inset:0">` : `<div class="poster" style="position:absolute;inset:0;${posterStyle(sc)}"></div>`}<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff">${ico('play', 's20')}</span></div><div class="grow"><p class="bm" style="font-weight:700">${esc(sc.title)}</p><p class="rlabel" style="${rc(t.role)}"><i class="rdot"></i>${esc(rlabel(sc, t.role))}</p><p class="mic">${fmt(t.dur)} · ${(t.size / 1048576).toFixed(1)}MB · ${ago(t.at)}${t.fx ? ' · ' + fxSummary(t.fx) : ''}</p>${t.postId && myPost(t.postId) ? `<span class="tag purple" style="margin-top:4px">내 모집 · ${MST[myStatus(myPost(t.postId))][0]}${myPost(t.postId).visibility === 'private' ? ' · 🔒' : ''}</span>` : ''}</div><button class="icbtn" data-play="${t.id}" aria-label="재생">${ico('eye', 's20')}</button></div>` : ''; };
function bindTakes() { $$('[data-play]').forEach(b => b.onclick = () => { const t = takeById(b.dataset.play); t && openTake(t); }); }
async function openTake(t) {
  if (!t || t.ownerId !== S.userId) { toast('이 계정에서 볼 수 없는 영상이에요'); return; }
  {
    const sc = scene(t.sceneId);
    const keys = t.segs && t.segs.length ? t.segs.map(s => s.key) : [t.id];
    const blobs = [];
    try { for (const k of keys) { const bl = await idb.get(k); if (bl) blobs.push(bl); } } catch {}
    if (!blobs.length) { toast('영상 파일을 찾을 수 없어요. 브라우저 데이터가 지워졌을 수 있어요.'); return; }
    const urls = blobs.map(x => URL.createObjectURL(x));
    const lab = i => { const s = t.segs && t.segs[i]; const l = s && s.lineIdx >= 0 && sc.lines[s.lineIdx]; return l ? `구간 ${i + 1}/${urls.length} · ${l.t}` : urls.length > 1 ? `구간 ${i + 1}/${urls.length}` : ''; };
    sheet(`<div class="between"><p class="t3">${esc(sc.title)}</p><button class="icbtn" data-close aria-label="닫기">${ico('close', 's20')}</button></div><div class="preview"><video id="tv" src="${urls[0]}" controls playsinline autoplay></video></div><p class="mic" id="tvl">${esc(lab(0))}</p><p class="cap">${rpill(sc, t.role)} · ${fmt(t.dur)} · ${t.status === 'saved' ? '저장됨' : '임시 저장'}</p>
      ${t.postId && myPost(t.postId) ? `<a class="btn sm outline" href="#post-${t.postId}">${ico('users', 's18')} 연결된 내 모집 보기</a>` : ''}
      <div class="row">${t.status === 'draft' ? '<button class="btn sm" id="tsave">저장으로 옮기기</button>' : ''}<button class="btn sm ghost" id="tdl">내려받기</button><button class="btn sm danger" id="tdel">삭제</button></div>`, {
      onMount: (el, close) => {
        let i = 0; const tv = $('#tv', el);
        tv.onended = () => { if (i < urls.length - 1) { i++; tv.src = urls[i]; $('#tvl', el).textContent = lab(i); tv.play().catch(() => {}); } };
        $('#tdl', el).onclick = () => { const a = document.createElement('a'); a.href = urls[i]; a.download = `scenemate-${t.sceneId}-${i + 1}.${(t.type || '').includes('mp4') ? 'mp4' : 'webm'}`; document.body.appendChild(a); a.click(); a.remove(); };
        $('#tsave', el) && ($('#tsave', el).onclick = () => { t.status = 'saved'; save(); close(); toast('테이크를 저장했어요'); render(); });
        $('#tdel', el).onclick = () => { close(); confirmBox('테이크를 삭제할까요?', `삭제한 영상은 복구할 수 없어요.${t.postId && myPost(t.postId) ? ' 연결된 내 모집에서도 이 배역이 ‘촬영 가능’ 상태로 비워져요.' : ''}`, '삭제', async () => { try { for (const k of keys) await idb.del(k); } catch {} S.takes = S.takes.filter(x => x.id !== t.id); S.myPosts.forEach(p => Object.keys(p.takes || {}).forEach(k => { if (p.takes[k] === t.id) { delete p.takes[k]; p.updated = Date.now(); } })); save(); toast('삭제했어요'); render(); }, true); };
      }
    });
  }
}
const emptyBox = (icon, t, d, href, cta) => `<div class="empty"><div class="ring">${ico(icon, 's28')}</div><p class="t3">${t}</p><p class="cap">${d}</p>${href ? `<a class="btn sm" style="width:auto" href="${href}">${cta}</a>` : ''}</div>`;
const MY = {
  recruits: () => { view.innerHTML = `<div class="stack" style="gap:14px">${subHead('내 모집')}${DEMO_BANNER}${myPostsHTML()}<p class="mic">촬영 영상과 모집 정보는 이 기기 브라우저(IndexedDB·localStorage)에 저장돼 앱을 닫거나 링크로 다시 들어와도 유지돼요. 브라우저 데이터를 지우면 함께 지워져요.</p></div>`; bindMyPosts(view, MY.recruits); },
  takes: () => { const list = ownTakes().filter(t => t.status === 'saved'); view.innerHTML = `<div class="stack" style="gap:14px">${subHead('촬영 테이크')}${list.length ? list.map(takeRow).join('') : emptyBox('film', '저장한 테이크가 없어요', '촬영 후 ‘저장’을 누르면 여기에 모여요.', '#shoot', '촬영하러 가기')}<p class="mic">영상은 이 기기 브라우저(IndexedDB)에만 보관되며 업로드되지 않아요.</p></div>`; bindTakes(); },
  drafts: () => {
    const takes = ownTakes().filter(t => t.status === 'draft');
    const prog = Object.entries(S.progress).filter(([id]) => scene(id));
    view.innerHTML = `<div class="stack" style="gap:14px">${subHead('임시 저장 · 진행 중')}
      <h2 class="lbl muted">임시 저장 테이크 ${takes.length}</h2>${takes.length ? takes.map(takeRow).join('') : '<p class="cap">임시 저장한 테이크가 없어요.</p>'}
      <h2 class="lbl muted" style="margin-top:8px">진행 중인 연습 ${prog.length}</h2>
      ${prog.length ? prog.map(([id, p]) => { const sc = scene(id); return `<div class="card stack" style="gap:10px"><div class="between"><div><p class="bm" style="font-weight:700">${esc(sc.title)}</p><p class="rlabel" style="${rc(p.role)}"><i class="rdot"></i>${esc(rlabel(sc, p.role))}</p></div><span class="mic">${ago(p.at)}</span></div><p class="cap">${esc(sc.scene)}</p><div class="between mic"><span>연습 ${p.practiced || 0}회</span></div><div class="row"><button class="btn sm" data-pc="${id}">이어서 연습</button><button class="btn sm ghost" data-px="${id}">기록 삭제</button></div></div>`; }).join('') : '<p class="cap">진행 중인 연습이 없어요.</p>'}</div>`;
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
    <label class="switch"><span><span class="lbl">제스처 인식 기본 사용</span><br><span class="mic">꺼도 버튼으로 모든 촬영 기능을 쓸 수 있어요</span></span><input type="checkbox" id="st-g" ${S.settings.gesture ? 'checked' : ''}></label>
    <label class="switch"><span><span class="lbl">촬영 중 대사 자막</span></span><input type="checkbox" id="st-k" ${S.settings.karaoke ? 'checked' : ''}></label>
    <h2 class="lbl muted">권한 상태</h2>
    <div class="menu" id="perm"><div style="padding:16px" class="cap">확인 중…</div></div>
    <div class="card cap">${ico('lock', 's16')} 카메라·마이크는 촬영 시작 버튼이나 음성 연습을 선택했을 때만 요청해요. 녹화물은 이 기기에만 저장되며 업로드·공개되지 않아요.</div>
    <h2 class="lbl muted">계정 (이 브라우저)</h2>
    <div class="card stack" style="gap:10px"><p class="lbl">현재 계정 · ${esc(S.profile.name)} <span class="mic">${esc(S.userId)}</span></p>
      <label class="field"><span>계정 전환</span><select id="acsel">${S.users.map(u => `<option value="${u.id}" ${u.id === S.userId ? 'selected' : ''}>${esc(u.name)} (${esc(u.id)})</option>`).join('')}</select></label>
      <button class="btn sm ghost" id="acnew">${ico('plus', 's18')} 테스트용 계정 추가</button>
      <p class="mic">서버가 없는 데모라 계정은 이 브라우저 안에서만 구분돼요. 다른 계정으로 바꾸면 그 계정의 내 모집·테이크만 보이고, 다른 계정의 ‘나만 보기’ 모집은 목록과 주소 모두에서 열리지 않아요. 여러 기기 동기화와 서버 쪽 접근 제한은 로그인·저장 서버가 연결되어야 해요.</p></div>
    <h2 class="lbl muted">데이터</h2>
    <div class="card cap">현재 계정 테이크 ${ownTakes().length}개 · 협업 신청 ${S.apps.length}건 · 내 모집 ${ownPosts().length}개 · 저장한 장면 ${S.bookmarks.length}개</div>
    <button class="btn danger" id="reset">데모 데이터 초기화</button>
    <p class="mic">SCENE MATE 데모 · 협업 기능은 서버 없이 이 기기 브라우저에서만 동작해요. 하이라이트 영상은 YouTube 임베드로만 재생되며, 협업 사용자 이름은 데모용 예시예요.</p></div>`;
  $('#st-g').onchange = e => { S.settings.gesture = e.target.checked; save(); };
  const switchTo = id => { const u = S.users.find(x => x.id === id); if (!u) return; S.userId = id; S.profile = { ...(u.profile || { name: u.name, bio: '' }) }; S.pick = null; save(); toast(`${u.name} 계정으로 전환했어요`); routes.settings(); };
  $('#acsel').onchange = e => switchTo(e.target.value);
  $('#acnew').onclick = () => { const u = newUser(`테스트 계정 ${S.users.length + 1}`); S.users.push(u); save(); switchTo(u.id); };
  $('#st-k').onchange = e => { S.settings.karaoke = e.target.checked; save(); };
  $('#reset').onclick = () => confirmBox('데모 데이터를 초기화할까요?', '저장한 테이크 영상, 연습 기록, 협업 신청·모집 글, 북마크가 모두 지워지고 처음 상태로 돌아가요.', '초기화', async () => { try { await idb.clear(); } catch {} try { localStorage.removeItem(KEY); } catch {} S = fresh(); ensureUser(); save(); toast('데모 데이터를 초기화했어요'); go('home'); }, true);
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

/* SCENE MATE — media FX
 * 1) 필터: WebGL 색 변환으로 카메라 프레임을 캔버스에 그리고, 그 캔버스 스트림을 녹화에 사용한다 (CSS 필터 아님 → 저장 영상에 반영).
 * 2) 목소리: AudioWorklet 지연선(dual-tap crossfade) 피치 시프터. 재생 속도를 바꾸지 않고 반음 단위로 높낮이만 바꾼다.
 *    음성 인식(Web Speech API)은 브라우저가 별도로 원본 마이크를 사용하고, 녹화에는 피치가 적용된 스트림만 들어간다.
 * 3) 손 모양 분류: MediaPipe 손 랜드마크(21점)로 검지·핀치·OK·손바닥을 구분한다.
 * 4) 합성: 대사 순서대로 배역별 실제 촬영 구간을 재생하며 캔버스에 컷/좌우/상하 레이아웃으로 그려 하나의 영상으로 녹화한다.
 */
window.SM_FX = (() => {
  /* ---------- filters ---------- */
  const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const mul = (a, b) => a.map(r => [0, 1, 2].map(j => r[0] * b[0][j] + r[1] * b[1][j] + r[2] * b[2][j]));
  const LUM = [0.299, 0.587, 0.114];
  const sat = s => [0, 1, 2].map(i => [0, 1, 2].map(j => LUM[j] * (1 - s) + (i === j ? s : 0)));
  const scale = (r, g, b) => [[r, 0, 0], [0, g, 0], [0, 0, b]];
  // build(matrix ops, contrast, offset)
  const F = (k, n, m, { c = 1, o = [0, 0, 0], vig = 0, grain = 0 } = {}) => ({ k, n, m: m.map(r => r.map(x => x * c)), o: o.map(x => x * c + 0.5 * (1 - c)), vig, grain });
  const SEPIA = [[0.393, 0.769, 0.189], [0.349, 0.686, 0.168], [0.272, 0.534, 0.131]];
  const FILTERS = [
    F('orig', '원본', I),
    F('warm', '따뜻하게', mul(scale(1.08, 1.0, 0.84), sat(1.08)), { o: [0.035, 0.012, -0.01] }),
    F('cool', '차갑게', mul(scale(0.88, 1.0, 1.14), sat(0.95)), { o: [-0.01, 0.012, 0.045] }),
    F('mono', '흑백', sat(0), { c: 1.12 }),
    F('film', '필름', mul(scale(1.03, 1.0, 0.94), sat(0.72)), { c: 0.88, o: [0.05, 0.035, 0.02], vig: 0.25, grain: 0.07 }),
    F('cine', '시네마틱', [[1.12, -0.06, -0.02], [-0.02, 1.0, 0.02], [-0.08, 0.1, 0.98]], { c: 1.16, o: [-0.01, 0.0, 0.035], vig: 0.55 }),
    F('vintage', '빈티지', mul(SEPIA, sat(0.9)).map(r => r.map(x => x * 0.92)), { c: 0.92, o: [0.06, 0.04, 0.02], vig: 0.6, grain: 0.05 })
  ];
  const FMAP = Object.fromEntries(FILTERS.map(f => [f.k, f]));

  const VS = 'attribute vec2 p;uniform vec4 tx;varying vec2 uv;void main(){vec2 t=(p+1.0)*0.5;uv=vec2(t.x,1.0-t.y)*tx.xy+tx.zw;gl_Position=vec4(p,0.0,1.0);}';
  const FS = 'precision mediump float;varying vec2 uv;uniform sampler2D tex;uniform vec3 R,G,B,O;uniform float amt,vig,grain,time;' +
    'void main(){vec3 c=texture2D(tex,uv).rgb;vec3 f=vec3(dot(R,c),dot(G,c),dot(B,c))+O;f=mix(c,f,amt);' +
    'float d=distance(uv,vec2(0.5));f*=mix(1.0,smoothstep(0.9,0.3,d),vig*amt);' +
    'float n=fract(sin(dot(uv*vec2(12.9898,78.233)+time,vec2(1.0)))*43758.5453);f+=(n-0.5)*grain*amt;' +
    'gl_FragColor=vec4(clamp(f,0.0,1.0),1.0);}';
  function glRenderer(canvas) {
    const gl = canvas.getContext('webgl', { preserveDrawingBuffer: false, premultipliedAlpha: false, antialias: false }) || canvas.getContext('experimental-webgl');
    if (!gl) return null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const U = n => gl.getUniformLocation(pr, n);
    const u = { R: U('R'), G: U('G'), B: U('B'), O: U('O'), amt: U('amt'), vig: U('vig'), grain: U('grain'), time: U('time'), tx: U('tx') };
    return {
      upload(src) { try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); return true; } catch { return false; } },
      draw(fk, amt, vp, tx = [1, 1, 0, 0]) {
        const f = FMAP[fk] || FILTERS[0];
        gl.viewport(vp[0], vp[1], vp[2], vp[3]);
        gl.uniform3fv(u.R, f.m[0]); gl.uniform3fv(u.G, f.m[1]); gl.uniform3fv(u.B, f.m[2]); gl.uniform3fv(u.O, f.o);
        gl.uniform1f(u.amt, fk === 'orig' ? 0 : amt); gl.uniform1f(u.vig, f.vig); gl.uniform1f(u.grain, f.grain); gl.uniform1f(u.time, (performance.now() % 10000) / 1000); gl.uniform4fv(u.tx, tx);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
  }

  /* ---------- pitch shifter ---------- */
  // 지연선을 두 개의 탭으로 읽으며 sin/cos 크로스페이드. 지연 시간이 일정한 속도로 변해 주파수만 2^(n/12)배가 된다.
  const PITCH_SRC = `
  class SMPitch { constructor(sr){ this.win=Math.round(sr*0.045); this.L=this.win*4; this.buf=new Float32Array(this.L); this.w=0; this.ph=0; this.semi=0; }
    read(pos){ const L=this.L; pos=((pos%L)+L)%L; const i=Math.floor(pos), f=pos-i; return this.buf[i]*(1-f)+this.buf[(i+1)%L]*f; }
    run(inp, out){ const n=out.length, ratio=Math.pow(2,this.semi/12), win=this.win;
      for(let i=0;i<n;i++){ const x=inp?inp[i]:0; this.buf[this.w]=x; let y;
        if(Math.abs(ratio-1)<1e-4){ y=x; } else {
          this.ph+=(1-ratio)/win; if(this.ph>=1)this.ph-=1; if(this.ph<0)this.ph+=1;
          const p1=this.ph, p2=(this.ph+0.5)%1;
          y=this.read(this.w-p1*win)*Math.sin(Math.PI*p1)+this.read(this.w-p2*win)*Math.sin(Math.PI*p2); }
        out[i]=y; this.w=(this.w+1)%this.L; } } }`;
  const WORKLET = PITCH_SRC + `
  class P extends AudioWorkletProcessor { constructor(){ super(); this.c=new SMPitch(sampleRate); this.port.onmessage=e=>{ this.c.semi=e.data.semi; }; }
    process(ins, outs){ const o=outs[0]; if(!o||!o[0]) return true; const i=ins[0]&&ins[0][0]; this.c.run(i,o[0]); for(let k=1;k<o.length;k++) o[k].set(o[0]); return true; } }
  registerProcessor('sm-pitch', P);`;
  const SMPitch = new Function(PITCH_SRC + '; return SMPitch;')();
  const workletReady = new WeakMap();
  async function pitchNode(ac, semi = 0) {
    if (ac.audioWorklet) {
      try {
        if (!workletReady.has(ac)) workletReady.set(ac, ac.audioWorklet.addModule(URL.createObjectURL(new Blob([WORKLET], { type: 'application/javascript' }))));
        await workletReady.get(ac);
        const n = new AudioWorkletNode(ac, 'sm-pitch', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
        n.setSemi = s => n.port.postMessage({ semi: s }); n.setSemi(semi); n.kind = 'worklet';
        return n;
      } catch (e) { console.warn('AudioWorklet unavailable, using ScriptProcessor', e); }
    }
    const sp = ac.createScriptProcessor(2048, 1, 1); const core = new SMPitch(ac.sampleRate); core.semi = semi;
    sp.onaudioprocess = e => core.run(e.inputBuffer.getChannelData(0), e.outputBuffer.getChannelData(0));
    sp.setSemi = s => { core.semi = s; }; sp.kind = 'script';
    return sp;
  }

  /* ---------- live pipeline: camera → (WebGL filter) canvas + mic → pitch → recording stream ---------- */
  async function createPipe(stream, vid, fx) {
    const pipe = { fx: { filter: 'orig', strength: 1, pitch: 0, ...(fx || {}) }, glOK: false, pitchOK: false, alive: true };
    const canvas = document.createElement('canvas'); canvas.className = 'live fxlive';
    const vt = stream.getVideoTracks()[0]; const s = vt && vt.getSettings ? vt.getSettings() : {};
    canvas.width = s.width || 720; canvas.height = s.height || 1280;
    let gl = null; try { gl = glRenderer(canvas); } catch (e) { console.warn(e); }
    pipe.canvas = canvas; pipe.glOK = !!gl;
    const thumbC = document.createElement('canvas'); thumbC.width = 96 * FILTERS.length; thumbC.height = 96;
    let tgl = null; try { tgl = glRenderer(thumbC); } catch {}
    pipe.thumbTargets = null; let lastThumb = 0;
    const frame = () => {
      if (!pipe.alive) return;
      if (gl && vid.readyState >= 2 && vid.videoWidth) {
        if (canvas.width !== vid.videoWidth || canvas.height !== vid.videoHeight) { canvas.width = vid.videoWidth; canvas.height = vid.videoHeight; }
        if (gl.upload(vid)) gl.draw(pipe.fx.filter, pipe.fx.strength, [0, 0, canvas.width, canvas.height]);
        const now = performance.now();
        if (tgl && pipe.thumbTargets && now - lastThumb > 180 && tgl.upload(vid)) {
          lastThumb = now; const vw = vid.videoWidth, vh = vid.videoHeight; const sq = Math.min(vw, vh);
          const tx = [sq / vw, sq / vh, (1 - sq / vw) / 2, (1 - sq / vh) / 2];
          FILTERS.forEach((f, i) => tgl.draw(f.k, pipe.fx.strength, [i * 96, 0, 96, 96], tx));
          pipe.thumbTargets.forEach((c, i) => { if (c && c.isConnected) { const g = c.getContext('2d'); g.drawImage(thumbC, i * 96, 0, 96, 96, 0, 0, c.width, c.height); } });
        }
      }
      pipe.raf = requestAnimationFrame(frame);
    };
    frame();
    // audio
    const AC = window.AudioContext || window.webkitAudioContext;
    const ac = new AC(); pipe.ac = ac; try { await ac.resume(); } catch {}
    const aTrack = stream.getAudioTracks()[0];
    let audioOut = aTrack ? [aTrack] : [];
    if (aTrack) {
      try {
        const src = ac.createMediaStreamSource(new MediaStream([aTrack])); pipe.src = src;
        const pn = await pitchNode(ac, pipe.fx.pitch); pipe.pn = pn;
        const dest = ac.createMediaStreamDestination(); src.connect(pn); pn.connect(dest);
        pipe.analyser = ac.createAnalyser(); pipe.analyser.fftSize = 1024; src.connect(pipe.analyser);
        audioOut = dest.stream.getAudioTracks(); pipe.pitchOK = true;
      } catch (e) { console.warn('pitch pipeline failed', e); }
    }
    const videoOut = gl && canvas.captureStream ? canvas.captureStream(30).getVideoTracks() : stream.getVideoTracks();
    pipe.recStream = new MediaStream([...videoOut, ...audioOut]);
    pipe.rawAudio = aTrack;
    pipe.set = (patch) => { Object.assign(pipe.fx, patch); if ('pitch' in patch && pipe.pn) pipe.pn.setSemi(pipe.fx.pitch); };
    pipe.beep = (f = 880, ms = 90) => { try { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.12, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + ms / 1000); o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + ms / 1000 + 0.02); } catch {} };
    pipe.destroy = () => { pipe.alive = false; cancelAnimationFrame(pipe.raf); videoOut.forEach(t => { if (!stream.getTracks().includes(t)) t.stop(); }); try { ac.close(); } catch {} };
    return pipe;
  }

  /* ---------- hand-shape classifier (MediaPipe 21 landmarks) ---------- */
  function classifyHand(lm, cat, aspect = 1) {
    if (!lm || lm.length < 21) return { name: cat && cat !== 'None' ? cat : null, cat };
    const P = i => [lm[i].x * aspect, lm[i].y];
    const d = (a, b) => { const p = P(a), q = P(b); return Math.hypot(p[0] - q[0], p[1] - q[1]); };
    const palm = d(0, 9) || 1e-3;
    const ext = (tip, pip) => d(0, tip) > d(0, pip) * 1.12;
    const idx = ext(8, 6), mid = ext(12, 10), ring = ext(16, 14), pink = ext(20, 18);
    const ti = d(4, 8) / palm;              // 엄지 끝–검지 끝 거리 (손바닥 크기 기준)
    const touch = ti < 0.33;
    const others = [mid, ring, pink].filter(Boolean).length;
    const indexOut = d(0, 8) > d(0, 6) * 0.95; // 주먹처럼 검지가 손바닥 안으로 말린 상태 제외
    let name = null;
    if (touch && mid && others >= 2 && indexOut) name = 'OK';                    // 원 + 나머지 손가락 펼침
    else if (touch && others <= 1 && indexOut && cat !== 'Closed_Fist') name = 'Pinch'; // 맞댐 + 나머지 접음
    else if (idx && others === 0 && ti > 0.45 && lm[8].y < lm[6].y) name = 'Pointing_Up'; // 검지만 위로
    else if (idx && others === 3 && ti > 0.45) name = 'Open_Palm';
    else if (cat === 'Pointing_Up' && !touch) name = 'Pointing_Up';
    else if (cat === 'Open_Palm' && !touch) name = 'Open_Palm';
    else if (cat && ['Closed_Fist', 'Victory', 'Thumb_Up'].includes(cat)) name = cat;
    return { name, cat, ti, ix: 1 - lm[8].x, iy: lm[8].y, px: 1 - (lm[4].x + lm[8].x) / 2, py: (lm[4].y + lm[8].y) / 2, wy: lm[0].y, cx: 1 - lm[9].x, cy: lm[9].y };
  }

  /* ---------- composite engine ---------- */
  const ROLE_HEX = { A: '#B08CFF', B: '#4FE0B6', C: '#FFD25A', D: '#7FB2FF' };
  const LAYOUTS = { cut: { n: '컷 전환', W: 720, H: 1280 }, lr: { n: '좌우 분할', W: 1080, H: 960 }, tb: { n: '상하 분할', W: 720, H: 1280 } };
  function cover(g, src, sw, sh, x, y, w, h) { if (!sw || !sh) return; const s = Math.max(w / sw, h / sh); const dw = sw * s, dh = sh * s; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(src, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); g.restore(); }
  function wrap(g, text, maxW) { const out = []; let line = ''; for (const ch of String(text)) { const t = line + ch; if (g.measureText(t).width > maxW && line) { out.push(line); line = ch.trimStart(); } else line = t; } if (line) out.push(line); return out; }
  async function firstFrame(blob, w = 360, h = 640) {
    return new Promise(res => {
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; const u = URL.createObjectURL(blob); let fin = false;
      const done = c => { if (fin) return; fin = true; URL.revokeObjectURL(u); res(c); };
      v.onloadeddata = () => { try { v.currentTime = 0.25; } catch { done(null); } };
      v.onseeked = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; cover(c.getContext('2d'), v, v.videoWidth, v.videoHeight, 0, 0, w, h); done(c); };
      v.onerror = () => done(null); setTimeout(() => done(null), 4000); v.src = u;
    });
  }
  /* items: [{role, text, blob|null, dur}] 대사 순서. roles: ['A','B'] 화면 배치 순서.
   * 한 시점에는 말하는 배역의 구간 하나만 소리와 함께 재생 → 두 목소리가 겹치지 않는다.
   * 분할 레이아웃에서 듣는 배역 칸은 그 배역의 가장 최근(없으면 첫) 프레임을 어둡게 유지한다. */
  async function runComposite({ items, roles, layout = 'cut', record = true, canvas, title = '', labelOf = k => k, onProg, signal }) {
    const L = LAYOUTS[layout] || LAYOUTS.cut; const W = L.W, H = L.H;
    const c = canvas || document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    const cache = {};
    for (const k of roles) { const it = items.find(x => x.role === k && x.blob); cache[k] = it ? await firstFrame(it.blob) : null; }
    const AC = window.AudioContext || window.webkitAudioContext; const ac = new AC(); try { await ac.resume(); } catch {}
    const v = document.createElement('video'); v.playsInline = true; v.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0'; document.body.appendChild(v);
    const node = ac.createMediaElementSource(v);
    let rec = null, dest = null, osc = null, chunks = [], stream = null;
    if (record) {
      dest = ac.createMediaStreamDestination(); node.connect(dest);
      osc = ac.createOscillator(); const gz = ac.createGain(); gz.gain.value = 0; osc.connect(gz); gz.connect(dest); osc.start();
      stream = new MediaStream([...c.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
      const mime = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => { try { return MediaRecorder.isTypeSupported(m); } catch { return false; } });
      try { rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); } catch { rec = new MediaRecorder(stream); }
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    } else node.connect(ac.destination);
    const FONT = '"Noto Sans KR", -apple-system, sans-serif';
    let cur = null;
    const panels = () => {
      const n = roles.length;
      if (layout === 'lr') return roles.map((k, i) => ({ k, x: Math.round(i * W / n), y: 0, w: Math.round(W / n), h: H }));
      if (layout === 'tb') return roles.map((k, i) => ({ k, x: 0, y: Math.round(i * H / n), w: W, h: Math.round(H / n) }));
      return null;
    };
    const PN = panels();
    const draw = () => {
      g.fillStyle = '#0B0A0D'; g.fillRect(0, 0, W, H);
      const live = cur && cur.blob && v.readyState >= 2 && v.videoWidth;
      if (live) { const cc = cache[cur.role] || (cache[cur.role] = document.createElement('canvas')); if (cc.width !== 360) { cc.width = 360; cc.height = 640; } cover(cc.getContext('2d'), v, v.videoWidth, v.videoHeight, 0, 0, 360, 640); }
      if (!PN) {
        if (live) cover(g, v, v.videoWidth, v.videoHeight, 0, 0, W, H);
        else if (cur && !cur.blob) { g.fillStyle = '#7D7984'; g.font = `500 26px ${FONT}`; g.textAlign = 'center'; g.fillText('아직 촬영되지 않은 대사', W / 2, H / 2 - 40); g.textAlign = 'left'; }
      } else {
        PN.forEach(pn => {
          const active = cur && cur.role === pn.k;
          if (active && live) cover(g, v, v.videoWidth, v.videoHeight, pn.x, pn.y, pn.w, pn.h);
          else if (cache[pn.k]) cover(g, cache[pn.k], 360, 640, pn.x, pn.y, pn.w, pn.h);
          else { g.fillStyle = '#1B1A1F'; g.fillRect(pn.x, pn.y, pn.w, pn.h); g.fillStyle = '#55525B'; g.font = `500 24px ${FONT}`; g.textAlign = 'center'; g.fillText('촬영 영상 없음', pn.x + pn.w / 2, pn.y + pn.h / 2); g.textAlign = 'left'; }
          if (!active) { g.fillStyle = 'rgba(0,0,0,.42)'; g.fillRect(pn.x, pn.y, pn.w, pn.h); }
          const col = ROLE_HEX[pn.k] || '#B7A4FA';
          if (active) { g.strokeStyle = col; g.lineWidth = 6; g.strokeRect(pn.x + 3, pn.y + 3, pn.w - 6, pn.h - 6); }
          g.font = `700 22px ${FONT}`; const nm = labelOf(pn.k); const tw = g.measureText(nm).width + 40;
          g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(pn.x + 16, pn.y + (layout === 'tb' && pn.y > 0 ? 16 : 120), tw, 38);
          g.fillStyle = col; g.beginPath(); g.arc(pn.x + 32, pn.y + (layout === 'tb' && pn.y > 0 ? 35 : 139), 6, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#F6F5F6'; g.fillText(nm, pn.x + 44, pn.y + (layout === 'tb' && pn.y > 0 ? 43 : 147));
        });
        if (layout === 'lr') { g.fillStyle = '#0B0A0D'; for (let i = 1; i < roles.length; i++) g.fillRect(Math.round(i * W / roles.length) - 2, 0, 4, H); }
        if (layout === 'tb') { g.fillStyle = '#0B0A0D'; for (let i = 1; i < roles.length; i++) g.fillRect(0, Math.round(i * H / roles.length) - 2, W, 4); }
      }
      const th = g.createLinearGradient(0, 0, 0, 110); th.addColorStop(0, 'rgba(0,0,0,.6)'); th.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = th; g.fillRect(0, 0, W, 110);
      g.fillStyle = '#F6F5F6'; g.font = `600 24px ${FONT}`; g.fillText('SCENE MATE', 30, 50); g.fillStyle = '#B9B5BC'; g.font = `500 20px ${FONT}`; g.fillText(title.slice(0, 40), 30, 82);
      if (cur && cur.text) {
        g.font = `700 ${layout === 'lr' ? 34 : 38}px ${FONT}`; const lines = wrap(g, cur.text, W - 80).slice(0, 2);
        const by = H - 50 - lines.length * 50;
        const sh = g.createLinearGradient(0, by - 90, 0, H); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.8)'); g.fillStyle = sh; g.fillRect(0, by - 90, W, H - by + 90);
        if (!PN) { const col = ROLE_HEX[cur.role] || '#B7A4FA'; g.font = `700 24px ${FONT}`; const nm = labelOf(cur.role); g.fillStyle = col; g.beginPath(); g.arc(46, by - 22, 7, 0, Math.PI * 2); g.fill(); g.fillStyle = '#F6F5F6'; g.fillText(nm, 62, by - 13); g.font = `700 38px ${FONT}`; }
        lines.forEach((ln, j) => { g.fillStyle = 'rgba(0,0,0,.6)'; g.fillText(ln, 42, by + 42 + j * 50); g.fillStyle = '#F6F5F6'; g.fillText(ln, 40, by + 40 + j * 50); });
      }
    };
    const iv = setInterval(draw, 33);
    rec && rec.start(500);
    const total = items.reduce((a, x) => a + x.dur, 0) || 1; let done = 0;
    try {
      for (let i = 0; i < items.length; i++) {
        if (signal && signal.aborted) break;
        const it = items[i]; cur = it;
        if (it.blob) {
          const u = URL.createObjectURL(it.blob); v.src = u;
          await new Promise(res => { let ok = false; const fin = () => { if (ok) return; ok = true; clearTimeout(to); clearInterval(ab); res(); }; const to = setTimeout(fin, (it.dur + 3) * 1000); const ab = setInterval(() => { if (signal && signal.aborted) { v.pause(); fin(); } }, 100); v.onended = fin; v.onerror = fin; v.play().catch(fin); });
          URL.revokeObjectURL(u);
        } else { draw(); await new Promise(r => setTimeout(r, it.dur * 1000)); }
        done += it.dur; onProg && onProg(Math.min(1, done / total), i + 1, items.length, it);
      }
      await new Promise(r => setTimeout(r, 300));
    } finally { clearInterval(iv); }
    let out = null;
    if (rec) out = await new Promise(res => { rec.onstop = () => res(new Blob(chunks, { type: rec.mimeType || 'video/webm' })); try { rec.stop(); } catch { res(new Blob(chunks)); } });
    try { osc && osc.stop(); } catch {} v.remove(); try { ac.close(); } catch {} stream && stream.getTracks().forEach(t => t.stop());
    return { blob: out, dur: total, aborted: !!(signal && signal.aborted) };
  }

  return { FILTERS, FMAP, createPipe, pitchNode, classifyHand, runComposite, LAYOUTS, SMPitch };
})();

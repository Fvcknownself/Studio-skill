/*
 * PixelExplainer — mesin video explainer pixel 3D + HUD 2D yang digerakkan data (spec).
 * Konten (bagian, langkah, kamera, HUD, label, debris) ditulis di spec; file ini tidak perlu diubah
 * untuk topik baru.
 *
 * Pemakaian:
 *   <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
 *   <canvas id="gl" width="216" height="384"></canvas>
 *   <canvas id="ov" width="720" height="1280"></canvas>
 *   <script src="pixel-explainer.js"></script>
 *   <script src="contoh.spec.js"></script>   // mendefinisikan const SPEC = {...}
 *   <script>
 *     const px = PixelExplainer.mount({ spec: SPEC, glCanvas: 'gl', ovCanvas: 'ov' });
 *     px.render(12.5);   // deterministik: satu waktu -> satu frame
 *   </script>
 *
 * Opsi mount: spec, glCanvas, ovCanvas, controls {play,scrub,time,jumps} (id, opsional),
 *   onTime(t) (opsional), keys (default true: spasi, panah kiri/kanan).
 * Kontrol opsional: tanpa elemen kontrol, komponen tetap jalan tanpa error.
 * API: render(t), setT(t), play(), pause(), toggle(), t(), DUR, STEPS.
 *
 * Spec (lihat contoh di mesin-poles.spec.js dan lampu.spec.js):
 *   duration (detik), fps (default 24), fov, light {ambient,sun,bg,ground,grid}, groundY,
 *   plaque {lines:[..], accent: indeks baris merah}, hudTag (fallback),
 *   parts: [{ id, geo:{type:'box'|'cyl'|'cone'|'sphere', args}, color, pos, rot, side:'double', alpha, amt, shine, cast }]
 *   steps: [{ id, label, start, dur, kind:'plaque'|'banner'|'end', title,
 *             explode:{at,dur,steps, [partId]:[dx,dy,dz]},
 *             spin:{[partId]: rpm},  hide:[partId], hideAt:{[partId]: detik},
 *             opacity:{[partId]: 0..1}, travel:{from,to,at,dur,steps},
 *             debris:{count,at,area:[x,z],y:[min,max],size:[min,max],color,jitter},
 *             hud:{tag,unit,from,to,at,dur,steps,max,sub},
 *             claim:{at,text},
 *             labels:[{at, text, to: partId | [x,y,z], dx, dy, ring}],
 *             camera:{window:[w0,w1], zoom, from:{pos,look}, to:{pos,look}} }]
 */
(function (root) {
'use strict';
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const eio = k => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const stepQ = (k, n) => (n ? Math.round(clamp(k) * n) / n : clamp(k));
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const toHex = c => (typeof c === 'number' ? c : parseInt(String(c).replace('#', ''), 16));
const shade = (c, k) => {
  const v = toHex(c), f = s => Math.max(0, Math.min(255, Math.round(s * (1 + k))));
  return `rgb(${f((v >> 16) & 255)},${f((v >> 8) & 255)},${f(v & 255)})`;
};
const $el = x => (typeof x === 'string' ? document.getElementById(x.replace(/^#/, '')) : x);
const F = s => `${s}px "Press Start 2P", ui-monospace, monospace`;

function mkTex(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function noiseTex(color, seed, amt) {
  return mkTex(16, 16, x => {
    for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
      x.fillStyle = shade(color, (rnd(i + j * 16 + seed * 377) - .5) * amt * 2); x.fillRect(i, j, 1, 1);
    }
  });
}
function geometryOf(g) {
  const a = g.args || [];
  switch (g.type) {
    // cyl: [r, tinggi, segmen, terbuka, thetaStart, thetaLength]
    case 'cyl': return new THREE.CylinderGeometry(a[0], a[0], a[1], a[2] || 16, 1, !!a[3], a[4] || 0, a[5] || TAU);
    case 'box': return new THREE.BoxGeometry(a[0], a[1], a[2]);
    case 'cone': return new THREE.ConeGeometry(a[0], a[1], a[2] || 4);
    case 'sphere': return new THREE.SphereGeometry(a[0], a[1] || 12, a[2] || 8);
    default: throw new Error('geo tidak dikenal: ' + g.type);
  }
}

function mount(opts) {
  const spec = opts.spec, DUR = spec.duration, FPS = spec.fps || 24;
  const glc = $el(opts.glCanvas), ovc = $el(opts.ovCanvas), g = ovc.getContext('2d');
  const L = Object.assign({ ambient: 0x7d8cff, sun: 0xffe0a8, bg: 0x0E1430, ground: '#0B0F24', grid: '#3A3416' }, spec.light || {});
  const W = glc.width, H = glc.height;

  const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(W, H, false); renderer.setClearColor(L.bg);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(spec.fov || 34, W / H, .1, 200);
  scene.add(new THREE.AmbientLight(L.ambient, .6));
  const sun = new THREE.DirectionalLight(L.sun, .95); sun.position.set(7, 16, 10); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 50 }); scene.add(sun);

  const gridTex = mkTex(16, 16, x => { x.fillStyle = L.ground; x.fillRect(0, 0, 16, 16); x.fillStyle = L.grid; x.fillRect(0, 0, 1, 1); });
  gridTex.repeat.set(44, 44);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshPhongMaterial({ map: gridTex, shininess: 0 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = spec.groundY ?? -0.62; scene.add(ground);

  // bagian-bagian objek; world = grup yang bisa digeser (travel)
  const world = new THREE.Group(); scene.add(world);
  const meshes = {};
  spec.parts.forEach((p, i) => {
    const m = new THREE.Mesh(geometryOf(p.geo), new THREE.MeshPhongMaterial({
      map: noiseTex(p.color, i + 1, p.amt ?? .12), color: 0xffffff, flatShading: true,
      shininess: p.shine ?? 5, specular: 0x222222,
      side: p.side === 'double' ? THREE.DoubleSide : THREE.FrontSide, transparent: !!p.alpha
    }));
    m.castShadow = p.cast !== false; m.receiveShadow = true;
    world.add(m); meshes[p.id] = m;
  });

  // debris: satu InstancedMesh untuk semua langkah (serbuk, percikan)
  const steps = spec.steps.slice().sort((a, b) => a.start - b.start);
  const maxDebris = Math.max(1, ...steps.map(s => (s.debris ? s.debris.count : 0)));
  const debrisMat = new THREE.MeshPhongMaterial({ color: 0xF5EFD8, flatShading: true, shininess: 0 });
  const debris = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), debrisMat, maxDebris);
  debris.visible = false; scene.add(debris);
  const dummy = new THREE.Object3D();

  const stepAt = t => { let s = steps[0]; for (const x of steps) if (t >= x.start) s = x; return s; };
  const bannerIdx = steps.filter(s => s.kind === 'banner' || !s.kind).reduce((m, s, i) => (m.set(s, i + 1), m), new Map());
  let ST = {};

  function hudOf(st, lt) {
    const h = st.hud, k = stepQ(clamp((lt - (h.at ?? 0)) / (h.dur ?? st.dur)), h.steps ?? 12), val = lerp(h.from, h.to, k);
    return { tag: h.tag, unit: h.unit || '', sub: typeof h.sub === 'function' ? h.sub(val) : h.sub, val,
      max: h.max ?? Math.max(Math.abs(h.from), Math.abs(h.to), 1) };
  }

  function setup(tt) {
    const st = stepAt(tt), lt = tt - st.start, tq = Math.floor(lt * FPS) / FPS;
    const ex = st.explode ? stepQ(eio(clamp((lt - (st.explode.at ?? .5)) / (st.explode.dur ?? 1.2))), st.explode.steps ?? 6) : 0;

    for (const p of spec.parts) {
      const m = meshes[p.id], b = p.pos || [0, 0, 0], d = (st.explode && st.explode[p.id]) || [0, 0, 0], r = p.rot || [0, 0, 0];
      m.position.set(b[0] + d[0] * ex, b[1] + d[1] * ex, b[2] + d[2] * ex);
      const rpm = st.spin && st.spin[p.id];
      m.rotation.set(r[0], r[1] + (rpm ? (rpm / 60) * TAU * tq : 0), r[2]);
      const hidden = (st.hide || []).includes(p.id) || (st.hideAt && st.hideAt[p.id] !== undefined && lt >= st.hideAt[p.id]);
      m.visible = !hidden;
      const op = st.opacity && st.opacity[p.id] !== undefined ? st.opacity[p.id] : 1;
      m.material.opacity = op; m.material.transparent = op < 1 || !!p.alpha; m.material.depthWrite = op >= .98;
    }

    if (st.travel) {
      const tr = st.travel, k = stepQ(eio(clamp((lt - (tr.at ?? 0)) / (tr.dur ?? st.dur))), tr.steps ?? 16);
      world.position.set(lerp(tr.from[0], tr.to[0], k), lerp(tr.from[1], tr.to[1], k), lerp(tr.from[2], tr.to[2], k));
    } else world.position.set(0, 0, 0);

    debris.visible = !!st.debris && lt >= (st.debris.at ?? 0);
    if (debris.visible) {
      const d = st.debris, n = Math.min(d.count, maxDebris), [sx, sz] = d.area || [2, 2], [y0, y1] = d.y || [0, .5];
      const [s0, s1] = d.size || [.06, .12], jit = d.jitter ?? 1;
      debrisMat.color.setHex(toHex(d.color || 0xF5EFD8));
      for (let i = 0; i < n; i++) {
        const jx = Math.sin(tq * 9 + i * 1.7) * .12 * jit, jz = Math.cos(tq * 7 + i * 2.3) * .12 * jit;
        dummy.position.set((rnd(i) * 2 - 1) * sx + jx, lerp(y0, y1, rnd(i + 90)), (rnd(i + 50) * 2 - 1) * sz + jz);
        dummy.scale.setScalar(lerp(s0, s1, rnd(i + 200)));
        dummy.rotation.set(rnd(i) * 3, rnd(i + 1) * 3, 0); dummy.updateMatrix(); debris.setMatrixAt(i, dummy.matrix);
      }
      debris.count = n; debris.instanceMatrix.needsUpdate = true;
    }

    const C = st.camera;
    if (C) {
      const w = C.window || [0, st.dur], k = eio(clamp((lt - w[0]) / ((w[1] - w[0]) || 1))), z = C.zoom ?? 1;
      const l = C.to ? C.from.look.map((v, i) => lerp(v, C.to.look[i], k)) : C.from.look.slice();
      const c = C.to ? C.from.pos.map((v, i) => lerp(v, C.to.pos[i], k)) : C.from.pos.slice();
      cam.position.set(...c.map((v, i) => l[i] + (v - l[i]) * z)); cam.lookAt(...l);
    } else { cam.position.set(0, 9, 19); cam.lookAt(0, 2, 0); }

    ST = { st, lt, hud: st.hud ? hudOf(st, lt) : null };
  }

  /* ---------- overlay 2D ---------- */
  function box(x, y, w, h, fill, stroke, lw = 4, sh = true) {
    if (sh) { g.fillStyle = '#000'; g.fillRect(x + 4, y + 4, w, h); }
    g.fillStyle = fill; g.fillRect(x, y, w, h);
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.strokeRect(x + lw / 2, y + lw / 2, w - lw, h - lw); }
  }
  function hazard(x, y, w, h) {
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#F5C518'; g.fillRect(x, y, w, h);
    g.strokeStyle = '#111'; g.lineWidth = 12;
    for (let k = -h; k < w + h; k += 26) { g.beginPath(); g.moveTo(x + k, y + h); g.lineTo(x + k + h, y); g.stroke(); }
    g.restore();
  }
  function fit(s, maxW, size) { while (size > 10) { g.font = F(size); if (g.measureText(s).width <= maxW) break; size -= 2; } return size; }
  const pad5 = v => String(Math.max(0, Math.round(v))).padStart(5, '0');

  function hudDraw(H) {
    g.textBaseline = 'middle'; g.font = F(20);
    const tw = g.measureText(H.tag).width + 32;
    box(24, 24, tw, 54, '#F5C518', '#111', 4); g.fillStyle = '#111'; g.textAlign = 'left'; g.fillText(H.tag, 40, 52);
    g.font = F(12); g.fillStyle = 'rgba(245,239,216,.8)'; g.fillText(spec.credit || '', 26, 102);
    const x0 = 720 - 24 - 5 * 46 + 4, s = pad5(H.val);
    for (let i = 0; i < 5; i++) {
      box(x0 + i * 46, 24, 42, 62, '#0B0F24', '#C9A227', 3);
      g.font = F(34); g.textAlign = 'center'; g.fillStyle = '#FFD21F'; g.fillText(s[i], x0 + i * 46 + 21, 57);
    }
    g.font = F(13); g.textAlign = 'right'; g.fillStyle = '#F5EFD8'; g.fillText(H.unit, 696, 106);
    if (H.sub) { g.font = F(13); g.fillStyle = '#FFD21F'; g.fillText(H.sub, 696, 128); }
    const r = clamp(H.val / H.max);
    for (let i = 0; i < 8; i++) {
      const h = 18 + i * 8, x = Math.max(tw + 40, 260) + i * 24, filled = (i + 1) / 8 <= r + .001 || (r > 0 && i === Math.floor(r * 8));
      g.fillStyle = '#000'; g.fillRect(x + 3, 84 - h + 3, 18, h);
      g.fillStyle = filled ? '#FFD21F' : '#1b2150'; g.fillRect(x, 84 - h, 18, h);
      g.strokeStyle = '#C9A227'; g.lineWidth = 2; g.strokeRect(x + 1, 84 - h + 1, 16, h - 2);
    }
  }
  function bannerDraw(n, text) {
    g.beginPath(); g.arc(74, 186, 34, 0, TAU); g.fillStyle = '#000'; g.fill();
    g.beginPath(); g.arc(70, 182, 34, 0, TAU); g.fillStyle = '#D92B1F'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#F5EFD8'; g.stroke();
    if (n) { g.font = F(30); g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(String(n), 70, 184); }
    box(112, 154, 584, 64, '#0B0F24', '#FFD21F', 4);
    const sz = fit(text, 548, 26); g.font = F(sz); g.textAlign = 'center'; g.fillStyle = '#F5EFD8'; g.fillText(text, 404, 188);
  }
  function endDraw(text) { box(112, 154, 584, 64, '#D92B1F', '#111', 4); g.font = F(28); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(text, 404, 188); }
  function claimDraw(text) {
    box(36, 1140, 648, 72, '#D92B1F', '#111', 4);
    const sz = fit(text, 600, 24); g.font = F(sz); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(text, 360, 1177);
  }
  function plaqueDraw(p) {
    hazard(60, 196, 44, 196); hazard(616, 196, 44, 196); box(104, 196, 512, 196, '#F5EFD8', '#111', 4, false);
    g.textBaseline = 'middle'; g.font = F(40);
    p.lines.forEach((ln, i) => {
      g.fillStyle = i === p.accent ? '#D92B1F' : '#111';
      g.textAlign = 'center'; g.fillText(ln, 360, p.lines.length === 1 ? 294 : (i === 0 ? 262 : 332));
    });
  }
  function anchorOf(a) {
    if (typeof a === 'string') { const v = new THREE.Vector3(); meshes[a].getWorldPosition(v); return v; }
    return new THREE.Vector3(a[0], a[1], a[2]);
  }
  function labelDraw(text, w, dx, dy) {
    const v = w.clone().project(cam), px = (v.x * .5 + .5) * ovc.width, py = (-v.y * .5 + .5) * ovc.height;
    g.font = F(16); const tw = g.measureText(text).width + 20, bh = 34;
    let bx = dx >= 0 ? px + dx : px + dx - tw, by = py + dy - bh / 2;
    bx = clamp(bx, 16, ovc.width - 16 - tw); by = clamp(by, 236, ovc.height - 210);
    const ex = dx >= 0 ? bx : bx + tw, ey = by + bh / 2;
    g.strokeStyle = '#FFD21F'; g.lineWidth = 3; g.beginPath(); g.moveTo(px, py); g.lineTo(ex, ey); g.stroke();
    g.fillStyle = '#FFD21F'; g.fillRect(px - 5, py - 5, 10, 10);
    box(bx, by, tw, bh, '#0B0F24', '#FFD21F', 3, false);
    g.fillStyle = '#F5EFD8'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, bx + 10, by + bh / 2 + 1);
    return [px, py];
  }
  function ringDraw(px, py, t0, lt) {
    const q = Math.floor((lt - t0) * 10); if (q < 0 || q > 9) return; if (q % 2 === 1 && q > 5) return;
    g.strokeStyle = '#fff'; g.lineWidth = 4; g.setLineDash([10, 8]); g.beginPath(); g.arc(px, py, 46, 0, TAU); g.stroke(); g.setLineDash([]);
  }

  function overlay() {
    g.clearRect(0, 0, ovc.width, ovc.height);
    const { st, lt, hud } = ST;
    if (hud) hudDraw(hud);
    if (st.kind === 'plaque') { if (lt >= .3) plaqueDraw(spec.plaque || { lines: [spec.title || ''], accent: -1 }); }
    else if (st.kind === 'end') endDraw(st.title);
    else if (st.title) bannerDraw(bannerIdx.get(st), st.title);
    if (st.claim && lt >= (st.claim.at ?? 0)) claimDraw(st.claim.text);
    let ringed = false;
    for (const lb of st.labels || []) {
      if (lt < (lb.at ?? 0)) continue;
      const [px, py] = labelDraw(lb.text, anchorOf(lb.to), lb.dx ?? 110, lb.dy ?? 0);
      if (lb.ring && !ringed) { ringDraw(px, py, lb.at, lt); ringed = true; }
    }
  }

  function render(tt) { tt = clamp(tt, 0, DUR - 0.001); setup(tt); renderer.render(scene, cam); overlay(); }

  /* ---------- kontrol (opsional) ---------- */
  const c = opts.controls || {};
  const playBtn = $el(c.play || 'play'), scrub = $el(c.scrub || 'scrub'), timeEl = $el(c.time || 'time'), jumps = $el(c.jumps || 'jumps');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0, playing = true, last = null;
  function ui() {
    if (scrub) scrub.value = t;
    if (timeEl) timeEl.textContent = t.toFixed(1) + '/' + DUR;
    if (playBtn) playBtn.textContent = playing ? 'JEDA' : 'PUTAR';
    if (jumps) { const idx = steps.indexOf(stepAt(t)); jumps.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === idx)); }
    if (opts.onTime) opts.onTime(t);
  }
  function setT(v) { t = clamp(v, 0, DUR - 0.001); render(t); ui(); }
  if (jumps) steps.forEach((s, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ghost';
    b.textContent = s.label || (s.kind === 'plaque' ? 'JUDUL' : String(bannerIdx.get(s) ?? i)); b.addEventListener('click', () => setT(s.start + .05));
    jumps.appendChild(b);
  });
  if (playBtn) playBtn.addEventListener('click', () => { playing = !playing; last = null; ui(); });
  if (scrub) scrub.addEventListener('input', () => { playing = false; setT(parseFloat(scrub.value)); });
  if (opts.keys !== false) addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); playing = !playing; last = null; ui(); }
    if (e.code === 'ArrowRight') setT(t + 1); if (e.code === 'ArrowLeft') setT(t - 1);
  });
  function loop(ts) {
    if (playing) { if (last == null) last = ts; t += (ts - last) / 1000; last = ts; if (t >= DUR) t = 0; render(t); ui(); }
    else last = null;
    requestAnimationFrame(loop);
  }
  const api = {
    DUR, STEPS: steps, render, setT,
    play() { playing = true; last = null; ui(); },
    pause() { playing = false; last = null; ui(); },
    toggle() { playing = !playing; last = null; ui(); },
    t() { return t; }
  };
  const font = (document.fonts && document.fonts.load) ? document.fonts.load('20px "Press Start 2P"').catch(() => {}) : Promise.resolve();
  font.then(() => {
    window.READY = true;
    playing = !reduce;
    if (reduce) setT(spec.reduceAt ?? 0); else { render(0); ui(); }
    requestAnimationFrame(loop);
  });
  return api;
}

root.PixelExplainer = { mount };
})(typeof window !== 'undefined' ? window : globalThis);

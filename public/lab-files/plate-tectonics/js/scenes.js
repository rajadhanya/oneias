import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const ZD = 1.5; // half depth of the block
const bell = (x, c, w) => Math.exp(-((((x - c) / w)) ** 2));
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lin = (a, b, n) => Array.from({length: n}, (_, i) => a + (b - a) * i / (n - 1));
const col = h => new THREE.Color(h);

function resample(poly, n) {
  const S = [0];
  for (let i = 1; i < poly.length; i++) S.push(S[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]));
  const L = S[S.length - 1], out = []; let j = 1;
  for (let k = 0; k < n; k++) {
    const s = L * k / (n - 1);
    while (j < S.length - 1 && S[j] < s) j++;
    const f = (s - S[j - 1]) / ((S[j] - S[j - 1]) || 1);
    out.push([poly[j - 1][0] + (poly[j][0] - poly[j - 1][0]) * f, poly[j - 1][1] + (poly[j][1] - poly[j - 1][1]) * f]);
  }
  return out;
}
// subducting slab top line, ordered left→right. side 1: plate left of trench, dives to +x. side -1: plate right, dives to -x.
function slabPath({xFar, xT, side = 1, y0 = -0.6, dip = 30, R = 1.2, L = 4, n = 160}) {
  const xs = side === 1 ? xFar : 2 * xT - xFar;
  const p = [[xs, y0], [xT, y0]];
  const dr = dip * Math.PI / 180;
  for (let k = 1; k <= 24; k++) { const a = dr * k / 24; p.push([xT + R * Math.sin(a), y0 - R + R * Math.cos(a)]); }
  const e = p[p.length - 1]; p.push([e[0] + Math.cos(dr) * L, e[1] - Math.sin(dr) * L]);
  let r = resample(p, n);
  if (side === -1) r = r.map(([x, y]) => [2 * xT - x, y]).reverse();
  return r;
}
// highest y of a polyline at x (or null)
function yAt(pts, x) {
  let best = null;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    if ((x - x0) * (x - x1) <= 0 && x0 !== x1) { const y = y0 + (y1 - y0) * (x - x0) / (x1 - x0); if (best === null || y > best) best = y; }
  }
  return best;
}
function xAtDepth(pts, y) { for (let i = 1; i < pts.length; i++) if ((pts[i - 1][1] - y) * (pts[i][1] - y) <= 0 && pts[i][1] < pts[0][1] - 0.2 || (pts[i - 1][1] - y) * (pts[i][1] - y) <= 0 && i > 2) { const f = (y - pts[i - 1][1]) / ((pts[i][1] - pts[i - 1][1]) || 1); return pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f; } return null; }

let glowTex = null;
function glow() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.35, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); glowTex = new THREE.CanvasTexture(c); return glowTex;
}

class Ribbon {
  constructor(group, n, o = {}) {
    this.n = n; this.o = o;
    const g = this.g = new THREE.BufferGeometry();
    this.pos = new Float32Array((8 * n + 8) * 3); this.colA = new Float32Array((8 * n + 8) * 3);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.colA, 3));
    const idx = [];
    for (const b of [0, 2 * n, 4 * n, 6 * n]) for (let i = 0; i < n - 1; i++) { const a = b + 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    for (const c of [8 * n, 8 * n + 4]) idx.push(c, c + 1, c + 2, c + 1, c + 3, c + 2);
    g.setIndex(idx);
    this.mat = new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.88, metalness: 0, side: THREE.DoubleSide, transparent: !!o.opacity, opacity: o.opacity || 1, depthWrite: !o.opacity, emissive: o.emissive ? col(o.emissive) : 0x000000, emissiveIntensity: o.emissive ? 0.35 : 0});
    this.mesh = new THREE.Mesh(g, this.mat); if (o.opacity) this.mesh.renderOrder = 2;
    group.add(this.mesh);
    this.top = []; this.bot = []; this.S = []; this.N = [];
    this.cF = col(o.front || '#556'); this.cT = col(o.top || o.front || '#778'); this.cB = this.cF;
    this.g0 = o.grad ? [col(o.grad[0]), col(o.grad[1]), o.grad[2], o.grad[3]] : null;
  }
  set(pts, up = 0, down = 0.3) {
    const n = this.n, P = this.pos, C = this.colA, z1 = this.o.z1 ?? ZD, z0 = this.o.z0 ?? -ZD;
    let s = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
      const nx = -ty, ny = tx, ox = this.o.slab ? nx : 0, oy = this.o.slab ? ny : 1, u = typeof up === 'number' ? up : up[i], d = typeof down === 'number' ? down : down[i];
      const [x, y] = pts[i];
      this.top[i] = [x + ox * u, y + oy * u]; this.bot[i] = [x - ox * d, y - oy * d]; this.N[i] = [nx, ny];
      if (i) s += Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]); this.S[i] = s;
    }
    const put = (k, xy, z) => { P[k * 3] = xy[0]; P[k * 3 + 1] = xy[1]; P[k * 3 + 2] = z; };
    for (let i = 0; i < n; i++) {
      put(2 * i, this.top[i], z1); put(2 * i + 1, this.bot[i], z1);
      put(2 * n + 2 * i, this.top[i], z0); put(2 * n + 2 * i + 1, this.bot[i], z0);
      put(4 * n + 2 * i, this.top[i], z1); put(4 * n + 2 * i + 1, this.top[i], z0);
      put(6 * n + 2 * i, this.bot[i], z1); put(6 * n + 2 * i + 1, this.bot[i], z0);
    }
    put(8 * n, this.top[0], z1); put(8 * n + 1, this.bot[0], z1); put(8 * n + 2, this.top[0], z0); put(8 * n + 3, this.bot[0], z0);
    put(8 * n + 4, this.top[n - 1], z1); put(8 * n + 5, this.bot[n - 1], z1); put(8 * n + 6, this.top[n - 1], z0); put(8 * n + 7, this.bot[n - 1], z0);
    // colours
    const tmp = new THREE.Color();
    const cf = (k, i, face) => {
      let c;
      const f = this.o.fn && this.o.fn(i, face, k);
      if (f) c = f;
      else if (face === 'top') c = this.cT;
      else if (this.g0) c = (k % 2 === 0) ? this.g0[0] : this.g0[1];
      else c = this.cF;
      C[k * 3] = c.r; C[k * 3 + 1] = c.g; C[k * 3 + 2] = c.b;
    };
    for (let i = 0; i < n; i++) {
      cf(2 * i, i, 'front'); cf(2 * i + 1, i, 'front'); cf(2 * n + 2 * i, i, 'front'); cf(2 * n + 2 * i + 1, i, 'front');
      cf(4 * n + 2 * i, i, 'top'); cf(4 * n + 2 * i + 1, i, 'top'); cf(6 * n + 2 * i, i, 'bot'); cf(6 * n + 2 * i + 1, i, 'bot');
    }
    for (let k = 8 * n; k < 8 * n + 8; k++) cf(k, k < 8 * n + 4 ? 0 : n - 1, 'front');
    this.g.attributes.position.needsUpdate = true; this.g.attributes.color.needsUpdate = true;
    this.g.computeVertexNormals(); this.g.computeBoundingSphere();
    return this;
  }
  at(s) { // point on top at arc length s
    const S = this.S, n = this.n; if (s <= 0) return this._p(0, 0); if (s >= S[n - 1]) return this._p(n - 2, 1);
    let lo = 0, hi = n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] < s) lo = m; else hi = m; }
    return this._p(lo, (s - S[lo]) / ((S[hi] - S[lo]) || 1));
  }
  _p(i, f) { const a = this.top[i], b = this.top[i + 1], na = this.N[i], nb = this.N[i + 1]; return {x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, nx: na[0] + (nb[0] - na[0]) * f, ny: na[1] + (nb[1] - na[1]) * f}; }
  get len() { return this.S[this.n - 1]; }
  show(v) { this.mesh.visible = v; }
}

function makeKit(lab, group) {
  const K = {
    THREE, group, bell, sm, lin, slabPath, yAt, xAtDepth, ZD,
    ribbon: (n, o) => new Ribbon(group, n, o),
    water(n, x0, x1) {
      const r = new Ribbon(group, n, {front: '#1d6fc4', top: '#3b9cf5', opacity: 0.42, z0: -ZD + 0.004, z1: ZD - 0.004});
      r.xs = lin(x0, x1, n);
      r.fill = (floor, level = 0) => r.set(r.xs.map(x => [x, level]), 0, r.xs.map(x => Math.max(0.0001, level - floor(x))));
      return r;
    },
    astheno(y = -1.6, x0 = -6.6, x1 = 6.6) {
      const r = new Ribbon(group, 2, {grad: ['#e2733a', '#6d1a0c', y, -5.2], top: '#e2733a', emissive: '#7a2a10', z0: -ZD * 0.985, z1: ZD * 0.985});
      r.set([[x0, y], [x1, y]], 0, y + 5.2); return r;
    },
    volcano(h = 0.55, r = 0.42, z = 0.25) {
      const g = new THREE.Group();
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 28, 4), new THREE.MeshStandardMaterial({color: '#5b4033', roughness: 0.9, flatShading: true}));
      cone.position.y = h / 2; g.add(cone);
      const lava = new THREE.Mesh(new THREE.SphereGeometry(r * 0.16, 12, 8), new THREE.MeshBasicMaterial({color: '#ffb340'}));
      lava.position.y = h * 0.98; g.add(lava);
      g.position.z = z; group.add(g);
      const v = {g, h, lava, active: true, place(x, y, s = 1) { g.position.x = x; g.position.y = y - 0.02; g.scale.set(s, s, s); }, set(a) { v.active = a; lava.visible = a; cone.material.color.set(a ? '#5b4033' : '#6b6560'); }};
      return v;
    },
    particles(n, size, color, blend = true) {
      const g = new THREE.BufferGeometry(); const p = new Float32Array(n * 3), c = new Float32Array(n * 3);
      g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
      const m = new THREE.Points(g, new THREE.PointsMaterial({size, map: glow(), vertexColors: true, transparent: true, depthWrite: false, blending: blend ? THREE.AdditiveBlending : THREE.NormalBlending}));
      m.frustumCulled = false; m.renderOrder = 3; group.add(m);
      const cc = col(color); for (let i = 0; i < n; i++) { c[i * 3] = cc.r; c[i * 3 + 1] = cc.g; c[i * 3 + 2] = cc.b; }
      return {m, p, c, n, upd() { g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; }};
    },
    magma(n, getPaths) { // paths: [[x0,y0,x1,y1,z]]
      const P = K.particles(n, 0.16, '#ff9a2e'); const ph = Array.from({length: n}, () => Math.random()), jz = Array.from({length: n}, () => (Math.random() - 0.5) * 0.9);
      P.tick = (time, on = true) => {
        const paths = getPaths(); const c1 = col('#ffd36b'), c2 = col('#ff4b1f'), tc = new THREE.Color();
        for (let i = 0; i < n; i++) {
          if (!on || !paths.length) { P.p[i * 3 + 1] = -99; continue; }
          const pa = paths[i % paths.length]; const f = (time * 0.18 + ph[i]) % 1;
          const x = pa[0] + (pa[2] - pa[0]) * f + Math.sin(f * 9 + i) * 0.08, y = pa[1] + (pa[3] - pa[1]) * f;
          P.p[i * 3] = x; P.p[i * 3 + 1] = y; P.p[i * 3 + 2] = ZD + 0.04 + Math.abs(jz[i]) * 0.05;
          tc.copy(c2).lerp(c1, f); P.c[i * 3] = tc.r; P.c[i * 3 + 1] = tc.g; P.c[i * 3 + 2] = tc.b;
        }
        P.upd();
      };
      return P;
    },
    plume(n, vol) { // ash from a volcano
      const P = K.particles(n, 0.22, '#9a9a9a', false); P.m.material.opacity = 0.75;
      const ph = Array.from({length: n}, () => Math.random()), dx = Array.from({length: n}, () => (Math.random() - 0.5));
      P.tick = (time) => {
        const g = vol.g, on = vol.active && g.visible;
        for (let i = 0; i < n; i++) {
          const f = (time * 0.25 + ph[i]) % 1;
          if (!on) { P.p[i * 3 + 1] = -99; continue; }
          P.p[i * 3] = g.position.x + dx[i] * f * 0.9 + f * 0.5; P.p[i * 3 + 1] = g.position.y + vol.h * g.scale.y + f * 1.4; P.p[i * 3 + 2] = g.position.z + dx[(i + 7) % n] * f * 0.6;
          const k = 0.55 - f * 0.35; P.c[i * 3] = P.c[i * 3 + 1] = P.c[i * 3 + 2] = k;
        }
        P.upd();
      };
      return P;
    },
    riders(n, color = '#26364a', size = 0.16) {
      const m = new THREE.InstancedMesh(new THREE.ConeGeometry(size, size * 1.1, 10), new THREE.MeshStandardMaterial({color, roughness: 0.8}), n);
      m.frustumCulled = false; group.add(m); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), sc = new THREE.Vector3();
      return {m, place(i, x, y, z, nx = 0, ny = 1, s = 1) { q.setFromUnitVectors(up, v.set(nx, ny, 0).normalize()); M.compose(new THREE.Vector3(x + nx * size * 0.45 * s, y + ny * size * 0.45 * s, z), q, sc.set(s, s, s)); m.setMatrixAt(i, M); }, done() { m.instanceMatrix.needsUpdate = true; }};
    },
    quakes(n) {
      const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.95}), n);
      m.frustumCulled = false; m.renderOrder = 4; group.add(m);
      const M = new THREE.Matrix4(), ph = Array.from({length: n}, () => Math.random()), rate = Array.from({length: n}, () => 0.25 + Math.random() * 0.4), cc = new THREE.Color();
      const q = {m, pts: [], tick(time, on = true) {
        for (let i = 0; i < n; i++) {
          const p = q.pts[i % Math.max(1, q.pts.length)];
          const f = (time * rate[i] + ph[i]) % 1, s = on && p ? Math.max(0, 1 - f * 5) * 1.4 : 0;
          M.makeScale(s, s, s); if (p) M.setPosition(p[0], p[1], q.z ?? ZD + 0.05); m.setMatrixAt(i, M);
          if (p) { const d = Math.min(1, Math.max(0, -p[1] / 4.5)); cc.setHSL(0.02 + d * 0.14, 1, 0.6); m.setColorAt(i, cc); }
        }
        m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }};
      return q;
    },
    arrow(color = '#ffffff', len = 1.2, flat = false) {
      const s = new THREE.Shape(); const w = 0.09, hw = 0.24, hl = 0.36;
      s.moveTo(-len / 2, -w); s.lineTo(len / 2 - hl, -w); s.lineTo(len / 2 - hl, -hw); s.lineTo(len / 2, 0); s.lineTo(len / 2 - hl, hw); s.lineTo(len / 2 - hl, w); s.lineTo(-len / 2, w); s.closePath();
      const g = new THREE.ExtrudeGeometry(s, {depth: 0.05, bevelEnabled: false}); if (flat) g.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({color, emissive: color, emissiveIntensity: 0.35, roughness: 0.5}));
      group.add(m);
      return {m, base: null, set(x, y, z, ang = 0) { m.position.set(x, y, z); m.rotation.y = ang; this.base = [x, y, z, ang]; }, tick(time, amp = 0.25) { if (!this.base) return; const [x, y, z, a] = this.base; const k = (time * 0.6) % 1 * amp; m.position.set(x + Math.cos(a) * k, y, z - Math.sin(a) * k); }};
    },
    plane(x, y0, y1, color = '#4fe3a0') { // vertical fault plane at x spanning z
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * ZD, y1 - y0), new THREE.MeshBasicMaterial({color, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false}));
      m.rotation.y = Math.PI / 2; m.position.set(x, (y0 + y1) / 2, 0); group.add(m); return m;
    },
    label: (id, text, fn) => lab.addLabel(id, text, fn),
    V: (x, y, z) => new THREE.Vector3(x, y, z)
  };
  return K;
}

export class Lab {
  constructor(canvas, labelsEl, stage) {
    this.cv = canvas; this.lbEl = labelsEl; this.stage = stage;
    const R = this.renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
    this.controls = new OrbitControls(this.camera, canvas);
    Object.assign(this.controls, {enableDamping: true, dampingFactor: 0.08, minDistance: 4, maxDistance: 34, maxPolarAngle: Math.PI * 0.62});
    this.scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x3a2a20, 1.25));
    const d = new THREE.DirectionalLight(0xffffff, 1.6); d.position.set(4, 8, 9); this.scene.add(d);
    const d2 = new THREE.DirectionalLight(0x8fd3ff, 0.5); d2.position.set(-6, 3, -4); this.scene.add(d2);
    this.labels = []; this.t = 0; this.time = 0; this.playing = true; this.clock = new THREE.Clock();
    new ResizeObserver(() => this.resize()).observe(stage); this.resize();
    this.visible = true; new IntersectionObserver(e => { this.visible = e[0].isIntersecting; }).observe(stage);
    const loop = () => { requestAnimationFrame(loop); if (this.visible) this.frame(); }; loop();
  }
  resize() { const w = this.stage.clientWidth, h = this.stage.clientHeight; if (!w) return; this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.W = w; this.H = h; this.fit(); }
  fit() { const a = this.camera.aspect || 1.5; this.distK = a < 1 ? 1.75 : a < 1.3 ? 1.3 : 1; }
  addLabel(id, text, fn) { const el = document.createElement('div'); el.className = 'sl'; el.textContent = text; this.lbEl.appendChild(el); this.labels.push({id, el, fn}); }
  load(def) {
    if (this.group) { this.scene.remove(this.group); this.group.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); }
    this.lbEl.innerHTML = ''; this.labels = [];
    this.group = new THREE.Group(); this.scene.add(this.group);
    this.def = def; this.t = 0; this.time = 0; this.hot = new Set();
    const K = makeKit(this, this.group);
    this.upd = def.build(K) || (() => {});
    const c = def.cam || [3.2, 3.4, 19.5], tg = def.target || [0, -1.0, 0];
    this.controls.target.set(...tg);
    this.camera.position.set(tg[0] + c[0] * this.distK, tg[1] + c[1] * this.distK, tg[2] + c[2] * this.distK);
    this.controls.update();
    this.upd(0, 0); this.lastPhase = -1;
  }
  seek(t) { this.t = t; }
  frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    if (!this.def) return;
    if (this.playing) { this.t = (this.t + dt / this.def.dur) % 1; this.time += dt; }
    this.upd(this.t, this.time);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    const steps = this.def.steps; let ph = 0; steps.forEach((s, i) => { if (this.t >= s.at) ph = i; });
    if (ph !== this.lastPhase) { this.lastPhase = ph; this.hot = new Set(steps[ph].hot || []); this.onPhase && this.onPhase(ph); }
    this.onTime && this.onTime(this.t);
    const v = new THREE.Vector3();
    for (const L of this.labels) {
      const p = L.fn(this.t); if (!p) { L.el.style.display = 'none'; continue; }
      v.copy(p).project(this.camera);
      if (v.z > 1) { L.el.style.display = 'none'; continue; }
      L.el.style.display = ''; L.el.style.left = ((v.x * 0.5 + 0.5) * this.W).toFixed(1) + 'px'; L.el.style.top = ((-v.y * 0.5 + 0.5) * this.H - 10).toFixed(1) + 'px';
      const hot = this.hot.has(L.id); L.el.classList.toggle('hot', hot); L.el.style.opacity = this.hot.size && !hot ? 0.38 : 1;
    }
  }
}

/* ---------------- scenes ---------------- */
const OC = {front: '#2e4257', top: '#3d5873'}, OM = {grad: ['#5d5048', '#3f342e', -0.6, -3]}, CC = {front: '#8b6a48', top: '#6f8a46', grad: ['#a07c55', '#5d4c3f', 0.8, -1.8]};

function oceanSlab(K, n, path, crustT = 0.12, mantleT = 0.5, fn) {
  const c = K.ribbon(n, {...OC, fn, slab: true}); c.set(path, 0, crustT);
  const m = K.ribbon(n, {...OM, slab: true}); m.set(path, -crustT, mantleT);
  return {c, m, set(p) { c.set(p, 0, crustT); m.set(p, -crustT, mantleT); }};
}
function sampleSlab(r, s0, s1, k, depthOff = 0.05, z = 0) { const out = []; for (let i = 0; i < k; i++) { const s = s0 + (s1 - s0) * ((i * 0.618) % 1); const p = r.at(s); out.push([p.x - p.nx * depthOff, p.y - p.ny * depthOff, (Math.random() - 0.5) * 2 * ZD * 0.85 + z * 0]); } return out; }
function ridersOn(K, R, rib, gap, speed, time, z = 0.6, sMin = 0, sMax = null, scaleFn) {
  const L = sMax ?? rib.len; const span = L - sMin; let i = 0;
  for (let k = 0; k < R.m.count; k++) {
    let s = ((k * gap + time * speed) % span + span) % span + sMin;
    const p = rib.at(s); const zz = ((k * 0.37) % 1 - 0.5) * 2 * ZD * 0.75;
    R.place(i++, p.x, p.y, zz, p.nx, p.ny, scaleFn ? scaleFn(s, p) : 1);
  }
  R.done();
}

export const SCENES = [
/* ---- divergent: mid-ocean ridge ---- */
{id: 'ridge', grp: 'A', tab: 'Divergent: ocean ridge', title: 'Mid-ocean ridge (ocean–ocean divergence)', sub: 'Mid-Atlantic Ridge, East Pacific Rise, Carlsberg Ridge, Iceland', dur: 26,
 globe: {lat: 25, lon: -40, d: 2.3, f: ['NA', 'EU', 'AF', 'SA']},
 steps: [
  {at: 0, cap: 'Two oceanic plates pull apart. Hot mantle rises under the gap (a convection upwelling, as Arthur Holmes proposed).', hot: ['conv', 'ch']},
  {at: 0.22, cap: 'Rock melts as pressure drops; magma fills the crack and cools into new basalt crust at the ridge crest.', hot: ['crest', 'ch']},
  {at: 0.44, cap: 'As it cools, the new rock locks in the direction of Earth’s magnetic field. The field keeps reversing, so the floor gets striped.', hot: ['stripe']},
  {at: 0.66, cap: 'The stripes are mirror images on both sides of the ridge — Vine–Matthews–Morley’s proof of sea-floor spreading (Hess, 1960).', hot: ['stripe', 'mirror']},
  {at: 0.84, cap: 'Away from the ridge the plate gets older, colder, thicker and deeper; sediment cover thickens. Quakes here are shallow only.', hot: ['old']}],
 results: ['New oceanic crust and oceanic lithosphere', 'Mid-ocean ridge (a 65,000 km submarine mountain chain) with a central rift valley', 'Symmetric magnetic stripes; ocean floor youngest at the ridge (no ocean floor older than ~180 Ma)', 'Shallow earthquakes, fissure (basaltic) volcanism, hydrothermal vents', 'Where a plume adds magma, the ridge rises above sea: Iceland'],
 traps: ['Divergent boundaries create crust; Earth does not grow because subduction destroys the same amount.', 'Ridges are offset by transform faults; only the part between ridge tips is an active boundary.', 'Slow ridges (Mid-Atlantic) have a deep rift valley; fast ridges (East Pacific Rise) a smooth crest.'],
 build(K) {
  const N = 200, v = 0.22;
  const topY = x => -0.32 - 0.62 * Math.sqrt(Math.abs(x) / 6.5) - 0.09 * K.bell(x, 0, 0.16);
  const thick = x => 0.05 + 0.9 * Math.sqrt(Math.abs(x) / 6.5);
  let T = 0;
  const pol = tau => (Math.sin(tau * 1.9) + 0.75 * Math.sin(tau * 0.71 + 2.1) + 0.3 * Math.sin(tau * 4.3)) > 0;
  const cN = col('#f0b44c'), cR = col('#2d5d86');
  const mk = (xs) => {
    const fn = (i, face) => { if (face === 'bot') return null; const x = xs[i]; const tau = T - Math.abs(x) / v; return pol(tau) ? cN : cR; };
    const c = K.ribbon(N, {front: '#2e4257', fn}); const m = K.ribbon(N, OM);
    return {xs, c, m, set() { const p = xs.map(x => [x, topY(x)]); c.set(p, 0, 0.1); m.set(p, -0.1, xs.map(x => thick(x))); }};
  };
  const L = mk(lin(-6.5, -0.01, N)), Rr = mk(lin(0.01, 6.5, N));
  K.astheno(-2.05);
  const ch = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({color: '#ff7a2a', emissive: '#ff4a10', emissiveIntensity: 0.8, roughness: 0.6}));
  ch.scale.set(0.55, 0.28, ZD * 0.95); ch.position.set(0, -0.95, 0); K.group.add(ch);
  const W = K.water(140, -6.5, 6.5);
  W.fill(topY);
  const mag = K.magma(70, () => [[0, -2.2, 0, -0.5, 0.3], [-0.2, -2.4, -0.05, -0.6, -0.4], [0.25, -2.4, 0.05, -0.6, 0.6]]);
  // convection loops
  const conv = K.particles(160, 0.14, '#ffb36b'); const cph = Array.from({length: 160}, () => Math.random());
  const R = K.riders(18, '#e8eef5', 0.09);
  const Q = K.quakes(10); Q.pts = Array.from({length: 10}, (_, i) => [(Math.random() - 0.5) * 0.5, -0.55 - Math.random() * 0.25, (Math.random() - 0.5) * 2.4]);
  const aL = K.arrow('#ffffff', 1.4), aR = K.arrow('#ffffff', 1.4); aL.set(-3.4, 0.35, 0, Math.PI); aR.set(3.4, 0.35, 0, 0);
  K.label('crest', 'Ridge crest · rift valley', () => K.V(0, -0.2, 0.2));
  K.label('stripe', 'New basalt: magnetic stripes', () => K.V(1.6, topY(1.6), ZD));
  K.label('mirror', 'Mirror image', () => K.V(-1.6, topY(-1.6), ZD));
  K.label('old', 'Older → colder, thicker, deeper', () => K.V(5.2, topY(5.2) - 0.4, ZD));
  K.label('ch', 'Magma chamber', () => K.V(0, -1.15, ZD));
  K.label('conv', 'Convection current', () => K.V(-3, -3.2, ZD));
  K.label('ast', 'Asthenosphere', () => K.V(4.2, -4.2, ZD));
  return (t, time) => {
   T = time * 0.9; L.set(); Rr.set();
   mag.tick(time);
   for (let i = 0; i < 160; i++) {
     const side = i % 2 ? 1 : -1; const a = ((time * 0.05 + cph[i]) % 1) * Math.PI * 2;
     const x = side * (2.9 + 2.5 * Math.cos(a)), y = -3.35 + 1.0 * Math.sin(a);
     conv.p[i * 3] = x; conv.p[i * 3 + 1] = y; conv.p[i * 3 + 2] = ZD + 0.05;
   }
   conv.upd();
   let k = 0;
   for (let j = 0; j < 18; j++) { const side = j % 2 ? 1 : -1; const x = side * (((time * v + j * 0.73) % 6.3) + 0.1); R.place(k++, x, topY(x), ((j * 0.41) % 1 - 0.5) * 2.2, 0, 1, 0.8); }
   R.done(); Q.tick(time); aL.tick(time, -0.3); aR.tick(time, 0.3);
  };
 }},
/* ---- divergent: continental rift ---- */
{id: 'rift', grp: 'A', tab: 'Divergent: continental rift', title: 'Continental rift → new ocean', sub: 'East African Rift, Afar, Red Sea, Baikal, Narmada–Tapi (old rifts)', dur: 30,
 globe: {tour: 'afr', step: 0},
 steps: [
  {at: 0, cap: 'Hot mantle (often a plume) heats the continent from below. The crust bulges up into a dome — like Afar and the East African plateau.', hot: ['dome']},
  {at: 0.22, cap: 'The dome is stretched; blocks drop down between parallel normal faults. That sunken strip is a rift valley (graben).', hot: ['graben']},
  {at: 0.42, cap: 'Lakes fill the rift floor; magma reaches the surface as volcanoes on the rift shoulders (Kilimanjaro, Nyiragongo).', hot: ['lake', 'volc']},
  {at: 0.6, cap: 'The continent breaks. The sea floods in: a narrow young ocean like the Red Sea.', hot: ['sea']},
  {at: 0.8, cap: 'Real oceanic crust now forms at a new ridge. Given time it widens into an ocean like the Atlantic (Wilson cycle).', hot: ['newoc', 'sea']}],
 results: ['Rift valleys (graben) and horsts; East African Rift ~6,000 km', 'Deep rift lakes: Tanganyika, Malawi; Baikal (deepest lake)', 'Volcanoes: Kilimanjaro, Nyiragongo, Erta Ale', 'Young seas: Red Sea, Gulf of Aden, Gulf of California', 'In India, the Narmada and Tapi flow west through old rift valleys'],
 traps: ['A rift valley is bounded by normal (tension) faults, not thrust faults.', 'The Red Sea already has oceanic crust; the East African Rift does not yet.', 'Block mountains (horsts) like the Vosges and Black Forest come from the same tension.'],
 build(K) {
  const N = 140;
  const shape = (x, p) => { // top before split, centered
   const dome = 0.42 * K.bell(x, 0, 2.4) * K.sm(0, 0.2, p);
   const w = 0.55 + 1.05 * K.sm(0.2, 0.6, p), g = 0.85 * K.sm(0.2, 0.6, p), a = Math.abs(x);
   const drop = g * (0.5 * K.sm(w, w * 0.78, a) + 0.5 * K.sm(w * 0.7, w * 0.45, a));
   return 0.25 + dome - drop;
  };
  const thin = (x, p) => 1.55 - 0.95 * K.bell(x, 0, 1.6) * K.sm(0.05, 0.75, p);
  const Lc = K.ribbon(N, CC), Rc = K.ribbon(N, CC);
  const oc = K.ribbon(40, OC);
  K.astheno(-1.3);
  const W = K.water(160, -6.5, 6.5);
  const vol = K.volcano(0.75, 0.5, -0.2), vol2 = K.volcano(0.45, 0.32, 0.6);
  const ash = K.plume(40, vol);
  const mag = K.magma(60, () => []);
  const Q = K.quakes(14);
  const aL = K.arrow('#ffffff', 1.2), aR = K.arrow('#ffffff', 1.2);
  let H = 0, P = 0;
  const topL = x => shape(x + H, P), topR = x => shape(x - H, P);
  K.label('dome', 'Doming over hot mantle', t => t < 0.3 ? K.V(0, shape(0, P) + 0.25, 0) : null);
  K.label('graben', 'Rift valley (graben) between normal faults', t => t > 0.2 && t < 0.62 ? K.V(0, shape(0, P) + 0.15, ZD) : null);
  K.label('lake', 'Rift lake', t => t > 0.38 && t < 0.6 ? K.V(0, shape(0, P) + 0.32, -0.6) : null);
  K.label('volc', 'Rift-shoulder volcano', t => vol.g.visible ? K.V(vol.g.position.x, vol.g.position.y + 0.85, -0.2) : null);
  K.label('sea', 'Sea floods in (Red Sea stage)', t => t > 0.6 ? K.V(0, 0.08, 0.4) : null);
  K.label('newoc', 'New oceanic crust', t => t > 0.72 ? K.V(0, -0.85, ZD) : null);
  K.label('ast', 'Hot mantle rises', () => K.V(0, -2.1, ZD));
  return (t, time) => {
   P = t; H = 1.7 * K.sm(0.6, 1, t);
   const xl = lin(-6.5, -H - 0.001, N), xr = lin(H + 0.001, 6.5, N);
   Lc.set(xl.map(x => [x, topL(x)]), 0, xl.map(x => topL(x) - (-thin(x + H, t))));
   Rc.set(xr.map(x => [x, topR(x)]), 0, xr.map(x => topR(x) - (-thin(x - H, t))));
   const ow = H + 0.35; const ox = lin(-ow, ow, 40);
   const ocTop = x => -0.92 + 0.18 * K.bell(x, 0, 0.35);
   oc.show(t > 0.6); oc.set(ox.map(x => [x, ocTop(x)]), 0, 0.3);
   // water: lake or sea
   if (t > 0.6) W.fill(x => Math.max(x < 0 ? topL(Math.max(x, -6.5)) : topR(x), Math.abs(x) <= ow ? ocTop(x) : -9), 0.02);
   else if (t > 0.36) { const lvl = shape(0, t) + 0.3 * K.sm(0.36, 0.45, t); W.fill(x => Math.abs(x) < 1.6 ? shape(x, t) : 9, lvl); }
   else W.fill(() => 9, -3);
   W.show(t > 0.36);
   const vx = 1.05 + H + 0.55 * K.sm(0.2, 0.6, t), vs = K.sm(0.32, 0.45, t) * (1 - 0.5 * K.sm(0.8, 1, t));
   vol.g.visible = vs > 0.02; vol.place(vx, topR(vx), Math.max(0.02, vs)); ash.tick(time);
   vol2.g.visible = vs > 0.02; vol2.place(-vx + 0.3, topL(-vx + 0.3), Math.max(0.02, vs * 0.9));
   mag.tick(time, t > 0.15); const mp = [[0, -2.0, 0, shape(0, t) - 0.3, 0.3], [0.4, -2.0, vx, topR(vx) + 0.3, -0.2]];
   mag.tick = ((orig) => orig)(mag.tick);
   // custom magma paths
   (function () { const n = mag.n; for (let i = 0; i < n; i++) { const pa = mp[i % 2]; if (t < 0.15) { mag.p[i * 3 + 1] = -99; continue; } const f = (time * 0.18 + i / n) % 1; mag.p[i * 3] = pa[0] + (pa[2] - pa[0]) * f + Math.sin(i + f * 8) * 0.07; mag.p[i * 3 + 1] = pa[1] + (pa[3] - pa[1]) * f; mag.p[i * 3 + 2] = ZD + 0.05; } mag.upd(); })();
   Q.pts = Array.from({length: 14}, (_, i) => [((i % 2) ? 1 : -1) * (0.55 + 1.0 * K.sm(0.2, 0.6, t) * 0.7) + (i % 2 ? H : -H), -0.2 - (i * 0.13) % 1.1, ((i * 0.37) % 1 - 0.5) * 2.4]);
   Q.tick(time, t > 0.15);
   aL.set(-4.2, 0.9, 0.9, Math.PI); aR.set(4.2, 0.9, 0.9, 0); aL.tick(time); aR.tick(time);
  };
 }},
/* ---- ocean–continent ---- */
{id: 'oc', grp: 'A', tab: 'Convergent: ocean–continent', title: 'Ocean–continent subduction', sub: 'Andes (Nazca–South America), Cascades, Java–Sumatra, Mexico', dur: 28,
 globe: {lat: -18, lon: -72, d: 1.9, f: ['NZ', 'SA']},
 steps: [
  {at: 0, cap: 'Dense oceanic plate (basalt, ~3.0 g/cm³) meets light continental plate (granite, ~2.7). The ocean floor is the one that sinks.', hot: ['ocp', 'conp']},
  {at: 0.2, cap: 'It bends down at a deep-sea trench and slides beneath the continent: subduction. Seamounts and sediment ride along into the trench.', hot: ['trench']},
  {at: 0.4, cap: 'The continental edge is squeezed: sediments are scraped off into a wedge and the crust folds and thickens into fold mountains.', hot: ['fold', 'wedge']},
  {at: 0.6, cap: 'At ~100 km the slab releases water. Water lowers the melting point of the mantle above; magma rises to build a volcanic arc.', hot: ['melt', 'arc']},
  {at: 0.8, cap: 'Quakes occur along the sinking slab and get deeper inland — the Wadati–Benioff zone — down to ~700 km.', hot: ['beni']}],
 results: ['Deep-sea trench parallel to the coast (Peru–Chile, ~8 km)', 'Young fold mountains along the continent edge (Andes, Rockies)', 'Chain of explosive andesitic volcanoes (Cotopaxi, Tungurahua, Mt St Helens)', 'Shallow-to-deep quakes in a dipping Benioff zone; megathrust quakes and tsunamis (Chile 1960 M9.5)', 'Mineral belts (copper of Chile and Peru)'],
 traps: ['Subduction volcanoes are not right above the trench; they sit 100–300 km inland, above ~100 km slab depth.', 'Earthquake focus depth increases towards the continent, not the ocean.', 'The trench is on the ocean side of the mountains.'],
 build(K) {
  const xT = -1.5, path = slabPath({xFar: -6.6, xT, side: 1, y0: -0.78, dip: 28, R: 1.7, L: 5.4, n: 180});
  const S = oceanSlab(K, 180, path, 0.13, 0.52);
  K.astheno(-1.62);
  const slabTop = x => yAt(path, x);
  let xv = xT; for (const [x, y] of path) if (y > -2.45) xv = x;
  const top = x => { const u = x - xT; let y = u < 0.9 ? -0.98 + u / 0.9 * 0.72 : u < 1.6 ? -0.26 + (u - 0.9) / 0.7 * 0.5 : 0.24; return y + 1.0 * bell(x, xv - 0.2, 0.85) + 0.25 * bell(x, xv + 1.3, 0.7) + 0.04 * Math.sin(x * 7); };
  const xs = lin(xT + 0.04, 6.6, 170);
  const cont = K.ribbon(170, CC);
  cont.set(xs.map(x => [x, top(x)]), 0, xs.map(x => Math.max(0.03, top(x) - Math.max(-1.6, (slabTop(x) ?? -9) + 0.04))));
  const W = K.water(150, -6.6, xT + 2); W.fill(x => Math.max(slabTop(x) ?? -9, x > xT ? top(x) : -9));
  const vol = K.volcano(0.55, 0.42, 0.25); vol.place(xv, top(xv)); const ash = K.plume(40, vol);
  const mag = K.magma(60, () => [[xv - 0.15, -2.35, xv, top(xv) + 0.4, 0.25], [xv - 0.3, -2.45, xv - 0.05, top(xv) - 0.1, -0.5]]);
  const R = K.riders(8, '#22313f', 0.2);
  const sT = xT + 6.6;
  const Q = K.quakes(34); Q.pts = sampleSlab(S.c, sT - 0.2, sT + 5.6, 34, 0.08);
  const a1 = K.arrow('#ffffff', 1.4); a1.set(-4.6, 0.25, 0.4, 0);
  const a2 = K.arrow('#ffd9a0', 1.0); a2.set(4.6, 0.75, 0.6, Math.PI);
  K.label('ocp', 'Oceanic plate (denser)', () => K.V(-4.6, -0.95, ZD));
  K.label('conp', 'Continental plate (lighter)', () => K.V(4.6, -0.35, ZD));
  K.label('trench', 'Trench', () => K.V(xT + 0.1, -1.05, 0.3));
  K.label('wedge', 'Accretionary wedge', () => K.V(xT + 0.6, top(xT + 0.6), ZD));
  K.label('fold', 'Fold mountains (Andes)', () => K.V(xv - 0.9, top(xv - 0.9) + 0.15, -0.4));
  K.label('arc', 'Volcanic arc', () => K.V(xv, top(xv) + 0.75, 0.25));
  K.label('melt', 'Slab releases water → mantle melts', () => K.V(xv + 0.4, -2.05, ZD));
  K.label('beni', 'Benioff zone quakes', () => { const p = S.c.at(sT + 4.6); return K.V(p.x, p.y - 0.3, ZD); });
  K.label('ast', 'Asthenosphere', () => K.V(4.8, -3.9, ZD));
  return (t, time) => { ridersOn(K, R, S.c, 1.5, 0.22, time, 0.6, 0, sT + 1.2, s => s > sT + 0.5 ? Math.max(0, 1 - (s - sT - 0.5) / 0.7) : 1); mag.tick(time); ash.tick(time); Q.tick(time); a1.tick(time); a2.tick(time, -0.2); };
 }},
/* ---- ocean–ocean ---- */
{id: 'oo', grp: 'A', tab: 'Convergent: ocean–ocean', title: 'Ocean–ocean subduction: island arcs', sub: 'Japan, Philippines, Marianas, Aleutians, Lesser Antilles, Tonga', dur: 28,
 globe: {tour: 'japan', step: 6},
 steps: [
  {at: 0, cap: 'Two oceanic plates converge. The older one is colder and denser, so it is the one that sinks.', hot: ['old']},
  {at: 0.22, cap: 'Where it bends down, the deepest trenches form — the Mariana Trench reaches ~10.9 km.', hot: ['trench']},
  {at: 0.44, cap: 'The sinking slab melts the mantle above it. Volcanoes grow on the sea floor until they break the surface as a curved island arc.', hot: ['arc']},
  {at: 0.66, cap: 'Behind the arc the overriding plate is stretched and splits: a back-arc basin with its own small spreading ridge.', hot: ['back']},
  {at: 0.84, cap: 'Quakes follow the steep slab down to ~700 km: deep-focus earthquakes.', hot: ['deep']}],
 results: ['Curved (arcuate) volcanic island arcs: Japan, Philippines, Marianas, Aleutians', 'Deepest ocean trenches (Mariana, Tonga, Kuril, Philippine)', 'Back-arc basins: Sea of Japan, Mariana Trough, Andaman Sea', 'Deep-focus quakes and tsunamis'],
 traps: ['Arcs curve convex towards the ocean (the trench side).', 'Back-arc basins are divergent features created inside a convergent setting.'],
 build(K) {
  const xT = -2.1, path = slabPath({xFar: -6.6, xT, side: 1, y0: -1.0, dip: 52, R: 1.1, L: 4.4, n: 170});
  const S = oceanSlab(K, 170, path, 0.12, 0.6);
  K.astheno(-1.7);
  const slabTop = x => yAt(path, x);
  let xv = xT; for (const [x, y] of path) if (y > -2.35) xv = x;
  const xB = xv + 1.7;
  const top = x => -0.78 + 0.05 * Math.sin(x * 5) + (x < xT + 0.6 ? -0.22 * (1 - (x - xT) / 0.6) : 0);
  const xa = lin(xT + 0.03, xB - 0.08, 130), xb = lin(xB + 0.08, 6.6, 110);
  const A = K.ribbon(130, {front: '#33475c', top: '#3f5a74'}); A.set(xa.map(x => [x, top(x)]), 0, xa.map(x => Math.max(0.03, Math.min(0.55, top(x) - (slabTop(x) ?? -9) - 0.04))));
  const B = K.ribbon(110, {front: '#33475c', top: '#3f5a74'}); B.set(xb.map(x => [x, top(x)]), 0, xb.map(x => Math.min(0.55, 0.15 + (x - xB) * 0.25)));
  const W = K.water(170, -6.6, 6.6); W.fill(x => Math.max(slabTop(x) ?? -9, x > xT ? top(x) : -9));
  const vol = K.volcano(1.35, 0.75, 0.1); vol.place(xv, top(xv)); const ash = K.plume(40, vol);
  const v2 = K.volcano(1.1, 0.6, -0.9); v2.place(xv + 0.35, top(xv));
  const mag = K.magma(80, () => [[xv - 0.15, -2.3, xv, top(xv) + 1.0, 0.1], [xB, -1.7, xB, top(xB), 0], [xv + 0.1, -2.4, xv + 0.35, top(xv) + 0.8, -0.9]]);
  const R = K.riders(7, '#22313f', 0.2);
  const sT = xT + 6.6; const Q = K.quakes(40); Q.pts = sampleSlab(S.c, sT - 0.2, sT + 4.6, 40, 0.1);
  const a1 = K.arrow('#ffffff', 1.4); a1.set(-4.8, 0.25, 0.3, 0);
  K.label('old', 'Older, denser plate sinks', () => K.V(-4.8, -1.0, ZD));
  K.label('trench', 'Trench (Mariana ~10.9 km)', () => K.V(xT + 0.05, -1.2, 0.3));
  K.label('arc', 'Island arc', () => K.V(xv, top(xv) + 1.5, 0.1));
  K.label('back', 'Back-arc basin spreading', () => K.V(xB, -0.6, ZD));
  K.label('deep', 'Deep-focus quakes', () => { const p = S.c.at(sT + 4.0); return K.V(p.x, p.y, ZD); });
  K.label('sea', 'Sea level', () => K.V(5.4, 0.05, ZD));
  return (t, time) => { ridersOn(K, R, S.c, 1.6, 0.22, time, 0.6, 0, sT + 1.0, s => s > sT + 0.4 ? Math.max(0, 1 - (s - sT - 0.4) / 0.6) : 1); mag.tick(time); ash.tick(time); Q.tick(time); a1.tick(time); };
 }},
/* ---- continent–continent (and arc–continent variant) ---- */
{id: 'cc', grp: 'A', tab: 'Convergent: continent–continent', title: 'Continent–continent collision', sub: 'Himalaya & Tibet (India–Eurasia), Alps, Zagros; old: Urals, Appalachians', dur: 34,
 globe: {tour: 'him', step: 0},
 steps: [
  {at: 0, cap: 'India drifts north. The Tethys Ocean floor in front of it sinks under Asia, building an Andean-type volcanic arc (the Trans-Himalayan / Ladakh batholith).', hot: ['tethys', 'tharc']},
  {at: 0.3, cap: 'The ocean is used up. India’s continental crust reaches the trench (~50 Ma) — but it is too light to sink.', hot: ['coll']},
  {at: 0.5, cap: 'The old ocean slab tears off and sinks. Volcanism stops. India pushes under Asia at a low angle.', hot: ['brk', 'under']},
  {at: 0.66, cap: 'The crust stacks up and doubles in thickness: Tethys sediments are folded and thrust into the Himalaya; behind them rises the Tibetan Plateau.', hot: ['him', 'tib', 'sut']},
  {at: 0.84, cap: 'The weight of the mountains bends India down in front of them; rivers fill this trough — the Indo-Gangetic plain, home to Uttar Pradesh.', hot: ['igp']}],
 results: ['Highest fold mountains: Himalaya (Everest 8,849 m), with marine fossils at the top', 'Plateaus of thick crust: Tibet (~70 km crust)', 'Suture zone of the vanished ocean: Indus–Tsangpo Suture (ophiolites)', 'Foreland basin: Indo-Gangetic plain', 'Big shallow thrust quakes (Nepal 2015, Assam 1950); almost no volcanoes'],
 traps: ['No trench and no active volcanoes: no oceanic slab is melting.', 'Himalayan rivers like the Indus, Sutlej and Brahmaputra are antecedent: older than the ranges they cut.', 'Alps = Africa (Adria) vs Europe; Zagros = Arabia vs Eurasia; Urals = an old (Palaeozoic) collision, now intraplate.'],
 build(K) { return collision(K, false); }},
/* ---- transform ---- */
{id: 'tf', grp: 'A', tab: 'Transform fault', title: 'Transform boundary: plates slide past', sub: 'San Andreas, Alpine Fault, North Anatolian, Dead Sea, Sagaing (2025), El Pilar (Venezuela 2026)', dur: 30,
 cam: [3, 9, 12.5], target: [0, -0.3, 0], globe: {lat: 36, lon: -121, d: 1.55, f: ['PA', 'NA']},
 steps: [
  {at: 0, cap: 'Two plates slide past each other horizontally. Crust is neither created nor destroyed — a conservative boundary.', hot: ['fault']},
  {at: 0.12, cap: 'The fault is locked by friction. Far away the plates keep moving, so the rock near the fault bends — watch the road and stream curve.', hot: ['strain']},
  {at: 0.3, cap: 'Earthquake! The fault slips suddenly and the bent rock snaps back: elastic rebound (H. F. Reid, after San Francisco 1906).', hot: ['quake']},
  {at: 0.42, cap: 'The road and stream are now offset across the fault. Strain starts building again: the earthquake cycle.', hot: ['off']},
  {at: 0.72, cap: 'Each quake adds offset. Over millions of years rivers along the San Andreas are offset by hundreds of metres to kilometres.', hot: ['off', 'quake']}],
 results: ['Shallow but destructive earthquakes (San Francisco 1906, Türkiye 2023, Myanmar 2025, Venezuela 2026)', 'Offset streams and ridges, linear valleys, sag ponds', 'Pull-apart basins at fault bends: Dead Sea, Cayman Trough', 'No volcanoes, no mountains of note'],
 traps: ['Most transform faults are on the ocean floor, offsetting mid-ocean ridges (J. Tuzo Wilson, 1965).', 'Fracture zones beyond the ridge tips are inactive scars, not plate boundaries.'],
 build(K) {
  const N = 2;
  const A = K.ribbon(N, {...CC, z0: 0.04, z1: ZD}), B = K.ribbon(N, {...CC, z0: -ZD, z1: -0.04});
  A.set([[-6, 0.3], [6, 0.3]], 0, 1.6); B.set([[-6, 0.3], [6, 0.3]], 0, 1.6);
  K.plane(0, -1.3, 0.3, '#4fe3a0').rotation.y = 0;
  const pl = K.group.children[K.group.children.length - 1]; pl.geometry = new THREE.PlaneGeometry(12, 1.6); pl.position.set(0, -0.5, 0); pl.rotation.set(0, 0, 0);
  const nRoad = 34, road = K.riders(nRoad * 2, '#3b3b44', 0.07), trees = K.riders(36, '#2f6b3a', 0.2);
  const boxes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.03, 0.1), new THREE.MeshStandardMaterial({color: '#2a2a33'}), nRoad);
  const stream = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.03, 0.1), new THREE.MeshStandardMaterial({color: '#3b9cf5', emissive: '#1d6fc4', emissiveIntensity: 0.4}), nRoad);
  K.group.add(boxes, stream); boxes.frustumCulled = stream.frustumCulled = false;
  road.m.visible = false;
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 48), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0, side: THREE.DoubleSide}));
  ring.rotation.x = -Math.PI / 2; ring.position.set(0.5, 0.33, 0); K.group.add(ring);
  const Q = K.quakes(16);
  const aA = K.arrow('#ffffff', 1.4, true), aB = K.arrow('#ffffff', 1.4, true); aA.set(3.6, 0.42, 1.0, 0); aB.set(-3.6, 0.42, -1.0, Math.PI);
  const quakesAt = [0.3, 0.6, 0.9]; const M = new THREE.Matrix4();
  let disp = z => 0;
  K.label('fault', 'Transform fault', () => K.V(-4.5, 0.4, 0));
  K.label('strain', 'Rock bends near the locked fault', t => K.V(0.2 + disp(0.9), 0.45, 0.9));
  K.label('quake', 'Earthquake: elastic rebound', t => quakesAt.some(q => t > q && t < q + 0.09) ? K.V(0.5, 0.9, 0) : null);
  K.label('off', 'Offset road and stream', t => t > 0.32 ? K.V(-2.2 + disp(-0.3), 0.45, -0.3) : null);
  K.label('pa', 'Plate A moves this way', () => K.V(3.6, 0.65, 1.0));
  K.label('pb', 'Plate B moves this way', () => K.V(-3.6, 0.65, -1.0));
  return (t, time) => {
   const F = 2.4 * t; let last = 0; quakesAt.forEach(q => { if (t >= q) last = q; }); const Sl = 2.4 * last;
   disp = z => Math.sign(z) * (Sl / 2 + (F - Sl) / 2 * Math.min(Math.abs(z) / ZD, 1));
   for (let i = 0; i < nRoad; i++) {
     const z = -ZD + (2 * ZD) * (i + 0.5) / nRoad; const d = disp(z);
     M.makeTranslation(0.5 + d, 0.315, z); boxes.setMatrixAt(i, M);
     M.makeTranslation(-2.2 + d, 0.315, z); stream.setMatrixAt(i, M);
   }
   boxes.instanceMatrix.needsUpdate = stream.instanceMatrix.needsUpdate = true;
   for (let k = 0; k < 36; k++) { const z = ((k * 0.618) % 1) * 2 * ZD - ZD; const z2 = Math.abs(z) < 0.15 ? Math.sign(z || 1) * 0.2 : z; const x0 = -5.5 + (k * 1.37 % 11); trees.place(k, x0 + disp(z2), 0.3, z2, 0, 1, 0.8); }
   trees.done();
   const qa = quakesAt.find(q => t > q && t < q + 0.1); const k = qa ? (t - qa) / 0.1 : 1;
   ring.material.opacity = qa ? 1 - k : 0; ring.scale.setScalar(0.3 + k * 3);
   Q.z = 0; Q.pts = Array.from({length: 16}, (_, i) => [-5 + i * 0.66, 0.33, 0]);
   Q.tick(time * 1.5, !!qa);
   aA.tick(time); aB.tick(time);
  };
 }},
/* ---- hotspot ---- */
{id: 'hs', grp: 'A', tab: 'Hotspot (mantle plume)', title: 'Hotspot: a plate moving over a mantle plume', sub: 'Hawaii–Emperor chain, Réunion (Deccan Traps), Yellowstone, Iceland, Galápagos, Kerguelen', dur: 30,
 globe: {lat: 22, lon: -165, d: 2.0, f: ['PA'], m: ['haw', 'emp']},
 steps: [
  {at: 0, cap: 'A narrow column of hot rock — a mantle plume — rises from deep in the mantle. It stays roughly fixed while plates move over it.', hot: ['plume']},
  {at: 0.22, cap: 'Melt punches through the plate and builds a volcano. Today’s active volcano sits right above the plume (Hawaii’s Big Island, Kilauea).', hot: ['act']},
  {at: 0.45, cap: 'The plate carries the volcano away; it dies, erodes and sinks as the plate cools. A new volcano grows over the plume.', hot: ['old']},
  {at: 0.68, cap: 'The result is a line of islands getting older away from the plume: a record of the plate’s direction and speed. Drowned flat-topped ones are guyots.', hot: ['guy', 'dir']},
  {at: 0.86, cap: 'India crossed the Réunion plume ~66 Ma: its plume head poured out the Deccan Traps; the track runs Lakshadweep–Maldives–Chagos–Réunion.', hot: ['act']}],
 results: ['Intraplate volcanoes and age-progressive island chains (Hawaii–Emperor)', 'Flood basalts (Large Igneous Provinces): Deccan Traps, Rajmahal Traps', 'Plume under a ridge: Iceland; under a continent: Yellowstone, Afar', 'Hotspot tracks give the absolute direction of plate motion (bend in Hawaii–Emperor chain ~47 Ma)'],
 traps: ['Hawaii is far from any plate boundary — it is intraplate volcanism.', 'Deccan Traps are fissure-type flood basalts, not the cones of a subduction arc.'],
 build(K) {
  const xs = lin(-6.6, 6.6, 60); const plate = K.ribbon(60, {front: '#33475c', top: '#3f5a74'}); plate.set(xs.map(x => [x, -0.85]), 0, 0.85);
  K.astheno(-1.72);
  const W = K.water(60, -6.6, 6.6); W.fill(() => -0.85);
  const xp = 2.6;
  const pl = K.particles(140, 0.38, '#ffb05a'); const ph = Array.from({length: 140}, () => Math.random()), r = Array.from({length: 140}, () => Math.random());
  const NV = 7, vols = Array.from({length: NV}, (_, i) => K.volcano(1.3, 0.85, ((i * 0.43) % 1 - 0.5) * 0.8));
  const mag = K.magma(40, () => [[xp, -1.7, xp + 0.05, 0.2, 0.0]]);
  const a = K.arrow('#ffffff', 1.6); a.set(-1.5, 0.95, 1.0, Math.PI);
  let ages = [];
  K.label('plume', 'Fixed mantle plume', () => K.V(xp, -3.4, ZD));
  K.label('act', 'Active volcano over the plume', () => K.V(xp, 0.75, 0));
  K.label('old', 'Older islands: eroded, sinking', () => K.V(-1.8, 0.35, 0));
  K.label('guy', 'Seamount / guyot', () => K.V(-4.7, -0.3, 0));
  K.label('dir', 'Plate motion', () => K.V(-1.5, 1.25, 1.0));
  return (t, time) => {
   for (let i = 0; i < 140; i++) { const f = (time * 0.12 + ph[i]) % 1; const sp = f > 0.85 ? (f - 0.85) * 6 : 0; const ang = r[i] * Math.PI * 2; pl.p[i * 3] = xp + Math.cos(ang) * (0.25 + sp) * r[i]; pl.p[i * 3 + 1] = -5 + f * 3.3; pl.p[i * 3 + 2] = ZD + 0.05; }
   pl.upd();
   const span = 8.6, rate = 0.035;
   for (let i = 0; i < NV; i++) {
     const age = ((time * rate + i / NV) % 1); const x = xp - age * span;
     const grow = Math.min(1, age / 0.06), shrink = 1 - 0.78 * Math.min(1, age / 0.9);
     const s = grow * shrink; const v = vols[i]; v.place(x, -0.85 - age * 0.25, Math.max(0.02, s)); v.set(age < 0.08); v.g.visible = x > -6.4;
   }
   mag.tick(time); a.tick(time, -0.3);
  };
 }},
/* ---- complex: Sumatra / Andaman ---- */
{id: 'sumatra', grp: 'B', tab: 'Sumatra & Andaman arc', title: 'Sunda arc: oblique subduction off Sumatra (and the Andamans)', sub: 'Australia/India under Sunda and Burma plates', dur: 30,
 globe: {tour: 'indo', step: 2},
 steps: [
  {at: 0, cap: 'The Australian plate approaches Sumatra at a slant (oblique), not head-on.', hot: ['obl']},
  {at: 0.2, cap: 'Sediment scraped off at the Sunda Trench piles into an accretionary prism that rises above the sea as a chain of forearc islands — Nias and Mentawai. Further north the same ridge forms the Andaman & Nicobar Islands.', hot: ['prism']},
  {at: 0.4, cap: 'Behind them is a forearc basin (sea), then the mainland with the volcanic arc: Toba, the Barisan range. In the north this arc is Barren Island and Narcondam.', hot: ['basin', 'arc']},
  {at: 0.6, cap: 'The slanted squeeze splits: head-on thrusting at the trench (megathrust quakes, 2004 M9.1) and sideways slip on the Great Sumatran Fault inland.', hot: ['fault', 'mega']},
  {at: 0.8, cap: 'In the north, the Andaman Sea behind the arc is opening by back-arc spreading.', hot: ['back']}],
 results: ['Outer (non-volcanic) arc islands: Nias, Mentawai, Andaman & Nicobar', 'Inner volcanic arc: Toba, Krakatoa, Merapi; Barren Island and Narcondam', 'Great Sumatran Fault and the Sagaing Fault (strike-slip)', 'Megathrust quakes and tsunamis (2004, 2005 Nias)', 'Andaman Sea back-arc basin'],
 traps: ['Andaman & Nicobar Islands are an uplifted accretionary prism (sedimentary), not volcanic.', 'Barren Island (active) and Narcondam (dormant) lie east of the main Andaman islands, on the volcanic arc.'],
 build(K) {
  const xT = -3.6, path = slabPath({xFar: -6.6, xT, side: 1, y0: -0.85, dip: 24, R: 2.0, L: 6, n: 190});
  const S = oceanSlab(K, 190, path, 0.12, 0.52); K.astheno(-1.7);
  const slabTop = x => yAt(path, x); let xv = xT; for (const [x, y] of path) if (y > -2.4) xv = x;
  const top = x => { const u = x - xT; let y = -1.05 + 1.35 * K.sm(0, 1.1, u) - 0.95 * K.bell(u, 2.05, 0.45) + 0.55 * K.sm(2.3, 3.0, u) - 0.25 * K.sm(4.5, 6, u); return y + 0.75 * K.bell(x, xv, 0.6) + 0.03 * Math.sin(x * 9); };
  const xs = lin(xT + 0.04, 6.6, 200); const C = K.ribbon(200, {front: '#7d6a52', top: '#5f7a43', grad: ['#a08060', '#4f4238', 0.5, -1.8]});
  C.set(xs.map(x => [x, top(x)]), 0, xs.map(x => Math.max(0.03, top(x) - Math.max(-1.65, (slabTop(x) ?? -9) + 0.04))));
  const W = K.water(200, -6.6, 6.6); W.fill(x => Math.max(slabTop(x) ?? -9, x > xT ? top(x) : -9));
  const vol = K.volcano(0.5, 0.4, 0.3); vol.place(xv, top(xv)); const ash = K.plume(36, vol);
  const mag = K.magma(50, () => [[xv - 0.2, -2.4, xv, top(xv) + 0.4, 0.3]]);
  const fx = xv + 0.75; K.plane(fx, -1.4, top(fx) + 0.05, '#4fe3a0');
  const fa = K.arrow('#4fe3a0', 1.0), fb = K.arrow('#4fe3a0', 1.0); fa.m.rotation.y = Math.PI / 2; fb.m.rotation.y = -Math.PI / 2;
  const ob = K.arrow('#ffffff', 1.6); ob.set(-5.1, 0.25, 0.2, -0.65);
  const R = K.riders(6, '#22313f', 0.18); const sT = xT + 6.6;
  const Q = K.quakes(30); Q.pts = sampleSlab(S.c, sT - 0.1, sT + 3.5, 30, 0.08);
  K.label('obl', 'Plate arrives at a slant', () => K.V(-5.6, 0.75, 0.2));
  K.label('trench', 'Sunda Trench', () => K.V(xT + 0.05, -1.2, 0.3));
  K.label('prism', 'Forearc islands: accretionary prism', () => K.V(xT + 1.05, top(xT + 1.05) + 0.15, 0));
  K.label('basin', 'Forearc basin', () => K.V(xT + 2.05, -0.2, ZD));
  K.label('arc', 'Volcanic arc', () => K.V(xv, top(xv) + 0.7, 0.3));
  K.label('fault', 'Great Sumatran Fault (strike-slip)', () => K.V(fx, top(fx) + 0.4, -ZD));
  K.label('mega', 'Megathrust (2004 M9.1)', () => { const p = S.c.at(sT + 2.6); return K.V(p.x, p.y - 0.25, ZD); });
  K.label('back', 'Back-arc (Andaman Sea in the north)', () => K.V(5.4, top(5.4) + 0.2, 0));
  return (t, time) => {
   ridersOn(K, R, S.c, 1.4, 0.2, time, 0.6, 0, sT + 1, s => s > sT + 0.4 ? Math.max(0, 1 - (s - sT - 0.4) / 0.6) : 1);
   const k = (time * 0.5) % 1 * 0.35; fa.m.position.set(fx + 0.12, top(fx) + 0.12, -0.6 + k); fb.m.position.set(fx - 0.12, top(fx) + 0.12, 0.6 - k);
   mag.tick(time); ash.tick(time); Q.tick(time); ob.tick(time, 0.3);
  };
 }},
/* ---- complex: Molucca Sea double subduction ---- */
{id: 'molucca', grp: 'B', tab: 'Molucca Sea: double subduction', title: 'Molucca Sea: one plate sinking on both sides', sub: 'Sangihe arc (west) and Halmahera arc (east) colliding', dur: 32,
 globe: {tour: 'indo', step: 6},
 steps: [
  {at: 0, cap: 'The Molucca Sea plate is sinking on two sides at once: west under the Sangihe arc and east under the Halmahera arc — an upside-down U.', hot: ['ms']},
  {at: 0.25, cap: 'Each sinking side feeds its own volcanic arc. As the plate is consumed, the two arcs move towards each other.', hot: ['sang', 'halm']},
  {at: 0.5, cap: 'Sediments and slices of ocean floor caught between them are crumpled and pushed up: a collision complex of mélange and ophiolite (Talaud, Mayu islands).', hot: ['mel']},
  {at: 0.75, cap: 'Arc–arc collision is happening right now. The 2 April 2026 M7.4 quake (small tsunami up to ~0.75 m) shook Ternate and Bitung.', hot: ['q26']}],
 results: ['Two facing volcanic arcs: Sangihe (Sulawesi side) and Halmahera', 'A rising central ridge of mélange and ophiolite (Talaud, Mayu)', 'Intense, frequent earthquakes (Apr 2026 M7.4)', 'Future: the arcs will weld into new land'],
 traps: ['Here both slabs dip away from the sea under each arc — the opposite of the Philippines, where two slabs dip towards the islands.'],
 build(K) {
  const N = 220; const C = K.ribbon(N, {...OC, slab: true}), Mm = K.ribbon(N, {...OM, slab: true});
  const LA = K.ribbon(120, {front: '#3a4a5c', top: '#4d6a55'}), RA = K.ribbon(120, {front: '#3a4a5c', top: '#4d6a55'});
  K.astheno(-1.7); const W = K.water(200, -6.6, 6.6);
  const vL = K.volcano(1.2, 0.6, 0.2), vR = K.volcano(1.2, 0.6, -0.2); const aL = K.plume(30, vL), aR = K.plume(30, vR);
  const mag = K.magma(70, () => []); const Q = K.quakes(36);
  let path = [], xT = 1.9, xvL = -3, xvR = 3, P = 0;
  const arcTop = (x, xv, xT) => -0.85 + 0.25 * K.sm(Math.abs(xT), Math.abs(xT) + 0.8, Math.abs(x)) ;
  K.label('ms', 'Molucca Sea plate: inverted U', () => K.V(0, -1.6, ZD));
  K.label('sang', 'Sangihe arc (west)', () => K.V(xvL, 0.8, 0.2));
  K.label('halm', 'Halmahera arc (east)', () => K.V(xvR, 0.8, -0.2));
  K.label('mel', 'Mélange & ophiolite pushed up', t => t > 0.4 ? K.V(0, -0.85 + 1.15 * P + 0.25, 0) : null);
  K.label('q26', '2 Apr 2026 M7.4', t => t > 0.7 ? K.V(0.6, -0.9, 0) : null);
  return (t, time) => {
   P = t; xT = 2.1 - 1.05 * t;
   const right = slabPath({xFar: 0, xT, side: 1, y0: -1.0, dip: 48, R: 0.9, L: 3.0, n: 111});
   const left = right.map(([x, y]) => [-x, y]).reverse();
   path = left.concat(right.slice(1));
   const up = path.map(([x]) => Math.abs(x) < xT ? 1.15 * P * K.bell(x, 0, 0.75 + 0.3 * (1 - P)) : 0);
   C.set(path, up, 0.12); Mm.set(path, -0.12, 0.45);
   const sTop = x => yAt(path, x);
   xvL = -(xT + 1.15); xvR = xT + 1.15;
   const xl = lin(-6.6, -xT - 0.04, 120), xr = lin(xT + 0.04, 6.6, 120);
   const top = x => -0.8 + 0.06 * Math.sin(x * 4);
   LA.set(xl.map(x => [x, top(x)]), 0, xl.map(x => Math.max(0.03, Math.min(0.6, top(x) - (sTop(x) ?? -9) - 0.04))));
   RA.set(xr.map(x => [x, top(x)]), 0, xr.map(x => Math.max(0.03, Math.min(0.6, top(x) - (sTop(x) ?? -9) - 0.04))));
   W.fill(x => Math.max(Math.abs(x) < xT ? (sTop(x) ?? -9) + (1.15 * P * K.bell(x, 0, 0.75 + 0.3 * (1 - P))) : -9, Math.abs(x) >= xT ? top(x) : -9, sTop(x) ?? -9));
   vL.place(xvL, top(xvL)); vR.place(xvR, top(xvR)); aL.tick(time); aR.tick(time);
   const pp = [[xvL + 0.2, -2.2, xvL, 0.3, 0.2], [xvR - 0.2, -2.2, xvR, 0.3, -0.2]];
   for (let i = 0; i < mag.n; i++) { const pa = pp[i % 2]; const f = (time * 0.18 + i / mag.n) % 1; mag.p[i * 3] = pa[0] + (pa[2] - pa[0]) * f + Math.sin(i + f * 8) * 0.06; mag.p[i * 3 + 1] = pa[1] + (pa[3] - pa[1]) * f; mag.p[i * 3 + 2] = ZD + 0.05; }
   mag.upd();
   if (!Q.pts.length || Math.abs(Q._x - xT) > 0.05) { Q._x = xT; Q.pts = sampleSlab(C, 0.3, C.len - 0.3, 36, 0.1).filter(p => p[1] < -0.9).concat([[0.3, -0.95, 0], [-0.2, -1.1, 0.5]]); }
   Q.tick(time);
  };
 }},
/* ---- complex: Philippines ---- */
{id: 'philippines', grp: 'B', tab: 'Philippines: two-sided squeeze', title: 'Philippine Mobile Belt: subduction from both sides', sub: 'Manila Trench (west) and Philippine Trench (east)', dur: 30,
 globe: {tour: 'phil', step: 0},
 steps: [
  {at: 0, cap: 'West: South China Sea floor (Sunda plate) sinks east at the Manila Trench.', hot: ['man', 'luz']},
  {at: 0.25, cap: 'East: the Philippine Sea plate sinks west at the Philippine Trench (~10.5 km deep).', hot: ['phtr', 'east']},
  {at: 0.5, cap: 'The islands in between — the Philippine Mobile Belt — are squeezed from both sides and carry two volcanic arcs.', hot: ['luz', 'east', 'pmb']},
  {at: 0.75, cap: 'The sideways part of the squeeze is taken by the 1,200 km Philippine Fault, a strike-slip fault through the middle (1990 Luzon M7.7).', hot: ['phf']}],
 results: ['~7,600 islands built of volcanic arcs, ophiolites and accreted fragments', 'Western arc: Pinatubo; eastern arc: Mayon; also Taal, Kanlaon', 'Philippine Fault zone', 'High quake and tsunami risk on both coasts'],
 traps: ['In the Philippines both slabs dip towards the islands; in the Molucca Sea both dip away from the sea between the arcs.'],
 build(K) {
  const xT1 = -2.9, xT2 = 2.9;
  const pL = slabPath({xFar: -6.6, xT: xT1, side: 1, y0: -1.0, dip: 50, R: 1.0, L: 2.8, n: 150});
  const pR = slabPath({xFar: 6.6, xT: xT2, side: -1, y0: -1.0, dip: 40, R: 1.1, L: 1.6, n: 150});
  const L = oceanSlab(K, 150, pL, 0.12, 0.42), Rr = oceanSlab(K, 150, pR, 0.12, 0.42);
  K.astheno(-1.7);
  const sl = x => Math.max(yAt(pL, x) ?? -9, yAt(pR, x) ?? -9);
  let xv1 = xT1; for (const [x, y] of pL) if (y > -2.2) xv1 = x;
  let xv2 = xT2; for (let i = pR.length - 1; i >= 0; i--) if (pR[i][1] > -1.95) xv2 = pR[i][0];
  const top = x => -0.95 + 1.15 * K.sm(xT1, xT1 + 1.2, x) * K.sm(xT2, xT2 - 1.2, x) + 0.12 * Math.sin(x * 3.1) + 0.35 * K.bell(x, xv1, 0.4) + 0.35 * K.bell(x, xv2, 0.4);
  const xs = lin(xT1 + 0.04, xT2 - 0.04, 180); const B = K.ribbon(180, {front: '#6e6250', top: '#557a45', grad: ['#94785a', '#4a3f36', 0.5, -1.6]});
  B.set(xs.map(x => [x, top(x)]), 0, xs.map(x => Math.max(0.03, top(x) - Math.max(-1.55, sl(x) + 0.04))));
  const W = K.water(200, -6.6, 6.6); W.fill(x => Math.max(sl(x), x > xT1 && x < xT2 ? top(x) : -9));
  const v1 = K.volcano(0.5, 0.38, 0.3), v2 = K.volcano(0.55, 0.4, -0.3); v1.place(xv1, top(xv1)); v2.place(xv2, top(xv2));
  const a1 = K.plume(30, v1), a2 = K.plume(30, v2);
  const mag = K.magma(60, () => [[xv1 - 0.1, -2.2, xv1, top(xv1) + 0.4, 0.3], [xv2 + 0.1, -1.95, xv2, top(xv2) + 0.4, -0.3]]);
  const fx = (xv1 + xv2) / 2 - 0.1; K.plane(fx, -1.2, top(fx) + 0.05, '#4fe3a0');
  const fa = K.arrow('#4fe3a0', 0.9), fb = K.arrow('#4fe3a0', 0.9); fa.m.rotation.y = Math.PI / 2; fb.m.rotation.y = -Math.PI / 2;
  const R1 = K.riders(5, '#22313f', 0.17), R2 = K.riders(5, '#22313f', 0.17);
  const s1 = xT1 + 6.6, s2 = Rr.c.len - (6.6 - xT2);
  const Q = K.quakes(36); Q.pts = sampleSlab(L.c, s1 - 0.1, s1 + 3.2, 20, 0.08).concat(sampleSlab(Rr.c, 0.3, s2 + 0.1, 16, 0.08));
  const aW = K.arrow('#ffffff', 1.2), aE = K.arrow('#ffffff', 1.2); aW.set(-4.8, 0.25, 0.4, 0); aE.set(4.8, 0.25, 0.4, Math.PI);
  K.label('man', 'Manila Trench', () => K.V(xT1 + 0.05, -1.2, 0.3));
  K.label('phtr', 'Philippine Trench', () => K.V(xT2 - 0.05, -1.2, 0.3));
  K.label('luz', 'Luzon arc (Pinatubo)', () => K.V(xv1, top(xv1) + 0.75, 0.3));
  K.label('east', 'Eastern arc (Mayon)', () => K.V(xv2, top(xv2) + 0.8, -0.3));
  K.label('phf', 'Philippine Fault', () => K.V(fx, top(fx) + 0.45, -ZD));
  K.label('pmb', 'Philippine Mobile Belt', () => K.V(0, -0.9, ZD));
  K.label('scs', 'South China Sea (Sunda)', () => K.V(-5.0, -1.55, ZD));
  K.label('psp', 'Philippine Sea plate', () => K.V(5.0, -1.55, ZD));
  return (t, time) => {
   ridersOn(K, R1, L.c, 1.4, 0.2, time, 0.6, 0, s1 + 0.8, s => s > s1 + 0.3 ? Math.max(0, 1 - (s - s1 - 0.3) / 0.5) : 1);
   ridersOn(K, R2, Rr.c, 1.4, -0.2, time, 0.6, s2 - 0.8, Rr.c.len, s => s < s2 - 0.3 ? Math.max(0, 1 - (s2 - 0.3 - s) / 0.5) : 1);
   const k = (time * 0.5) % 1 * 0.3; fa.m.position.set(fx + 0.12, top(fx) + 0.1, -0.5 + k); fb.m.position.set(fx - 0.12, top(fx) + 0.1, 0.5 - k);
   mag.tick(time); a1.tick(time); a2.tick(time); Q.tick(time); aW.tick(time); aE.tick(time, -0.25);
  };
 }},
/* ---- complex: Japan ---- */
{id: 'japan', grp: 'B', tab: 'NE Japan & Sea of Japan', title: 'NE Japan: a trench, an arc and a back-arc sea', sub: 'Pacific plate under Okhotsk (North American) plate', dur: 30,
 globe: {tour: 'japan', step: 1},
 steps: [
  {at: 0, cap: 'The Pacific plate here is ~130 million years old: cold, heavy, and sinking at the Japan Trench at ~8–9 cm/yr.', hot: ['pac', 'jt']},
  {at: 0.22, cap: 'Locked patches of the megathrust store strain for centuries; on 11 March 2011 one broke in the M9.0 Tohoku quake and tsunami.', hot: ['meg']},
  {at: 0.45, cap: 'Above the slab at ~100 km depth sits Honshu’s volcanic front and its mountain backbone.', hot: ['arc']},
  {at: 0.66, cap: 'Behind the arc, the Sea of Japan is a back-arc basin: ~25–15 Ma stretching tore Japan off Asia and swung it out like a door.', hot: ['soj']},
  {at: 0.84, cap: 'Off SW Japan a second, younger plate — the Philippine Sea plate — dives under the Nankai Trough (not in this cut).', hot: ['nan']}],
 results: ['Island arc separated from the mainland by a back-arc sea', 'Japan Trench (~8 km) and the deep Pacific slab', 'Megathrust quakes and tsunamis: Tohoku 2011', 'Hot springs (onsen), geothermal energy, ~110 active volcanoes'],
 traps: ['The Sea of Japan is not a drowned rift of the Pacific; it opened behind the arc.', 'Japan has two subducting plates: Pacific (NE) and Philippine Sea (SW).'],
 build(K) {
  const xT = -3.9, path = slabPath({xFar: -6.6, xT, side: 1, y0: -1.0, dip: 27, R: 1.8, L: 7, n: 200});
  const S = oceanSlab(K, 200, path, 0.12, 0.62); K.astheno(-1.75);
  const st = x => yAt(path, x) ?? -9; let xv = xT; for (const [x, y] of path) if (y > -2.4) xv = x;
  const xH = xv + 0.9;
  const topH = x => { const u = x - xT; return -1.15 + 1.4 * K.sm(0, 1.8, u) + 0.5 * K.bell(x, xv, 0.55) - 1.0 * K.sm(xH - 0.2, xH + 0.4, x); };
  const xs = lin(xT + 0.04, xH + 0.5, 150); const H = K.ribbon(150, {...CC});
  H.set(xs.map(x => [x, topH(x)]), 0, xs.map(x => Math.max(0.03, Math.min(1.3, topH(x) - st(x) - 0.04))));
  const xb = lin(xH + 0.5, 3.7, 70); const BA = K.ribbon(70, {front: '#33475c', top: '#3f5a74'}); BA.set(xb.map(x => [x, -0.95 + 0.06 * Math.sin(x * 5)]), 0, xb.map(x => Math.min(0.5, (-0.95) - st(x) - 0.04)));
  const xa = lin(3.7, 6.6, 70); const AS = K.ribbon(70, CC); AS.set(xa.map(x => [x, -0.6 + 0.85 * K.sm(3.7, 4.4, x)]), 0, xa.map(x => Math.min(1.5, -0.6 + 0.85 * K.sm(3.7, 4.4, x) - st(x) - 0.04)));
  const W = K.water(200, -6.6, 6.6); W.fill(x => Math.max(st(x), x > xT && x < xH + 0.5 ? topH(x) : x >= xH + 0.5 && x < 3.7 ? -0.95 : x >= 3.7 ? -0.6 + 0.85 * K.sm(3.7, 4.4, x) : -9));
  const vol = K.volcano(0.55, 0.42, 0.2); vol.place(xv, topH(xv)); const ash = K.plume(30, vol);
  const mag = K.magma(50, () => [[xv - 0.2, -2.4, xv, topH(xv) + 0.4, 0.2]]);
  const R = K.riders(6, '#22313f', 0.18); const sT = xT + 6.6;
  const Q = K.quakes(40); Q.pts = sampleSlab(S.c, sT - 0.1, sT + 6.5, 40, 0.08);
  const a = K.arrow('#ffffff', 1.4); a.set(-5.4, 0.25, 0.4, 0);
  K.label('pac', 'Pacific plate (old, cold)', () => K.V(-5.6, -1.75, ZD));
  K.label('jt', 'Japan Trench', () => K.V(xT + 0.05, -1.3, 0.3));
  K.label('meg', 'Megathrust (Tohoku 2011)', () => { const p = S.c.at(sT + 1.0); return K.V(p.x, p.y, ZD); });
  K.label('arc', 'Honshu volcanic arc', () => K.V(xv, topH(xv) + 0.75, 0.2));
  K.label('soj', 'Sea of Japan (back-arc basin)', () => K.V(2.4, -0.4, 0));
  K.label('asia', 'Asia (Amur plate)', () => K.V(5.4, 0.5, 0));
  K.label('nan', 'Philippine Sea plate → Nankai Trough (further SW)', t => t > 0.8 ? K.V(-2.2, 1.1, -ZD) : null);
  return (t, time) => { ridersOn(K, R, S.c, 1.6, 0.22, time, 0.6, 0, sT + 1, s => s > sT + 0.4 ? Math.max(0, 1 - (s - sT - 0.4) / 0.6) : 1); mag.tick(time); ash.tick(time); Q.tick(time); a.tick(time); };
 }},
/* ---- complex: Banda arc collision ---- */
{id: 'banda', grp: 'B', tab: 'Banda arc & Timor', title: 'Arc–continent collision: how Timor rose', sub: 'Australian continental shelf meets the Banda arc', dur: 34,
 globe: {tour: 'indo', step: 5},
 steps: [
  {at: 0, cap: 'Ocean floor in front of Australia sinks under the Banda volcanic arc.', hot: ['oc', 'arc']},
  {at: 0.3, cap: 'The ocean is used up; Australia’s thick continental shelf reaches the trench. It is too light to sink far.', hot: ['shelf']},
  {at: 0.5, cap: 'The shelf jams against the arc. Sediment and slices of the arc are thrust up and stacked.', hot: ['tim']},
  {at: 0.7, cap: 'Timor rises out of the sea (raised coral terraces). Volcanoes in the arc right behind it fall silent — a volcanic gap (Alor–Wetar).', hot: ['tim', 'gap']}],
 results: ['Timor and nearby islands uplifted; raised coral reefs', 'Volcanic gap where collision chokes subduction', 'The Banda arc bends ~180° around the Banda Sea', 'Same process built Taiwan (Luzon arc vs China) and New Guinea'],
 traps: ['Timor is not a volcanic island; it is made of scraped-up and uplifted Australian-margin rocks.'],
 build(K) { return collision(K, true); }}
];

/* shared collision builder: arc=false → Himalaya, arc=true → Banda/Timor */
function collision(K, arc) {
  const N = 170;
  const lowerC = K.ribbon(N, arc ? {front: '#8b6a48', top: '#b9a77a', grad: ['#a07c55', '#5d4c3f', 0.2, -1.6]} : CC);
  const oc = oceanSlab(K, 150, slabPath({xFar: -4, xT: 0, side: 1, y0: -0.7}), 0.12, 0.5);
  const det = oceanSlab(K, 150, slabPath({xFar: -4, xT: 0, side: 1, y0: -0.7}), 0.12, 0.5);
  const up = K.ribbon(N, arc ? {front: '#3a4a5c', top: '#4d6a55'} : {...CC, fn: null});
  const fore = arc ? null : K.ribbon(80, {front: '#c9b37a', top: '#cdbb7c'});
  K.astheno(-1.75);
  const W = K.water(200, -6.6, 6.6);
  const vol = K.volcano(arc ? 1.25 : 0.5, arc ? 0.7 : 0.4, 0.25); const ash = K.plume(36, vol);
  const mag = K.magma(50, () => []);
  const Q = K.quakes(30);
  const a = K.arrow('#ffffff', 1.5);
  let st = () => -9, P = 0, xc = -4, topU = x => 0, xv = 2.2, k = 0;
  const yC = arc ? -0.25 : 0.22; // lower plate continental top
  if (arc) {
    K.label('oc', 'Ocean floor sinks', t => t < 0.35 ? K.V(-1.6, -0.9, ZD) : null);
    K.label('arc', 'Banda volcanic arc', () => K.V(xv, topU(xv) + 1.4, 0.25));
    K.label('shelf', 'Australian continental shelf', () => K.V(Math.min(xc - 1.4, -1.5), yC + 0.2, ZD));
    K.label('tim', 'Timor rises', t => t > 0.5 ? K.V(0.8, topU(0.8) + 0.3, 0) : null);
    K.label('gap', 'Volcanoes go quiet', t => t > 0.62 ? K.V(xv, topU(xv) + 1.4, -0.6) : null);
  } else {
    K.label('tethys', 'Tethys Ocean floor sinks', t => t < 0.38 ? K.V(-1.4, -0.9, ZD) : null);
    K.label('tharc', 'Trans-Himalayan arc', t => t < 0.5 ? K.V(xv, topU(xv) + 0.7, 0.25) : null);
    K.label('coll', 'Collision ~50 Ma', t => t > 0.3 && t < 0.55 ? K.V(0, 0.9, 0) : null);
    K.label('brk', 'Old slab breaks off', t => t > 0.45 && t < 0.8 ? K.V(1.6, -3.0, ZD) : null);
    K.label('under', 'India underthrusts', t => t > 0.5 ? K.V(1.4, -1.7, ZD) : null);
    K.label('him', 'Himalaya', t => t > 0.6 ? K.V(0.9, topU(0.9) + 0.15, 0) : null);
    K.label('tib', 'Tibetan Plateau', t => t > 0.62 ? K.V(3.6, topU(3.6) + 0.15, 0) : null);
    K.label('sut', 'Indus–Tsangpo Suture', t => t > 0.6 ? K.V(1.7, topU(1.7) - 0.3, ZD) : null);
    K.label('igp', 'Indo-Gangetic plain (foreland basin, UP)', t => t > 0.7 ? K.V(-1.6, 0.35, ZD) : null);
    K.label('ind', 'Indian plate', () => K.V(-5.0, 0.55, 0));
    K.label('eur', 'Eurasian plate', () => K.V(5.2, topU(5.2) + 0.2, 0));
  }
  return (t, time) => {
    P = t; const c1 = 0.42;
    xc = -4.4 + 4.0 * Math.min(t / c1, 1) + 1.0 * Math.max(0, (t - c1) / (1 - c1));
    k = K.sm(c1, 1, t);
    // ocean slab (attached) before collision
    const pre = t < c1;
    const path = slabPath({xFar: Math.min(xc, -0.05), xT: 0, side: 1, y0: arc ? -0.95 : -0.7, dip: arc ? 48 : 40, R: 1.1, L: 3.6, n: 150});
    if (pre) { oc.set(path); oc.c.show(true); oc.m.show(true); det.c.show(false); det.m.show(false); }
    else {
      oc.c.show(false); oc.m.show(false); det.c.show(true); det.m.show(true);
      const sink = 2.2 * K.sm(c1, 0.95, t), dx = 0.6 * K.sm(c1, 0.95, t);
      const base = slabPath({xFar: -0.05, xT: 0, side: 1, y0: arc ? -0.95 : -0.7, dip: arc ? 48 : 40, R: 1.1, L: 3.6, n: 150});
      det.set(base.filter((p, i) => i > 8).concat(Array(9).fill(base[base.length - 1])).map(([x, y]) => [x + dx + 0.4, y - sink - 0.5]));
    }
    // lower continental plate
    const tip = Math.min(xc, 0), ext = Math.max(0, xc);
    const pts = lin(-6.6, tip, 120).map(x => [x, yC]);
    if (ext > 0.02) { const ang = 0.24; for (let i = 1; i <= 49; i++) { const s = ext * i / 49 * 1.6; pts.push([s * Math.cos(ang), yC - 0.2 * K.sm(0, 0.6, s) - s * Math.sin(ang)]); } }
    else for (let i = 1; i <= 49; i++) pts.push([tip + 0.0001 * i, yC]);
    const rp = resample(pts, N);
    const flex = x => -(arc ? 0.1 : 0.38) * k * K.bell(x, -1.3, 1.0);
    const lt = rp.map(([x, y]) => [x, y + (x < 0 ? flex(x) : 0)]);
    lowerC.set(lt, 0, arc ? 0.85 : 1.1);
    st = x => Math.max(pre ? (yAt(path, x) ?? -9) : -9, yAt(lt, x) ?? -9);
    // upper plate
    if (arc) { xv = 2.4; topU = x => -0.85 + 1.75 * k * K.bell(x, 0.8, 0.6) + 0.04 * Math.sin(x * 5); }
    else { xv = 2.1; topU = x => 0.25 + k * (1.35 * K.bell(x, 0.95, 0.6) + 0.85 * K.sm(1.3, 2.0, x) * K.sm(6.2, 5.2, x)) + 0.05 * Math.sin(x * 6); }
    const xs = lin(0.04, 6.6, N);
    const thickBase = arc ? 0.55 : 1.4;
    up.set(xs.map(x => [x, topU(x)]), 0, xs.map(x => { const want = thickBase + (arc ? 0 : k * 0.9 * K.sm(0.5, 1.6, x)); const room = topU(x) - st(x) - 0.04; return Math.max(0.03, Math.min(want, room)); }));
    if (fore) { const fx = lin(-3.2, -0.05, 80); fore.show(k > 0.05); fore.set(fx.map(x => [x, yC + 0.02]), 0, fx.map(x => Math.max(0.005, -flex(x) + 0.0))); }
    W.fill(x => Math.max(st(x), x > 0 ? topU(x) : -9, x < 0 && !arc ? yC : -9), 0);
    W.show(true);
    vol.place(xv, topU(xv), t < c1 + 0.08 ? 1 : 1 - 0.35 * K.sm(c1, 1, t)); vol.set(t < c1 + 0.1);
    ash.tick(time);
    for (let i = 0; i < mag.n; i++) { if (!(t < c1 + 0.1)) { mag.p[i * 3 + 1] = -99; continue; } const f = (time * 0.18 + i / mag.n) % 1; mag.p[i * 3] = xv - 0.2 + 0.2 * f + Math.sin(i + f * 8) * 0.06; mag.p[i * 3 + 1] = -2.3 + (topU(xv) + 0.4 + 2.3) * f; mag.p[i * 3 + 2] = ZD + 0.05; }
    mag.upd();
    Q.pts = pre ? sampleSlab(oc.c, oc.c.len - 3.8, oc.c.len - 0.3, 30, 0.08) : Array.from({length: 30}, (_, i) => { const x = -0.2 + (i * 0.618 % 1) * (ext * 1.4 + 0.6); return [x, (yAt(lt, x) ?? yC) - 0.02, ((i * 0.37) % 1 - 0.5) * 2.4]; });
    Q.tick(time);
    a.set(-4.6, yC + 0.65, 0.6, 0); a.tick(time);
  };
}

import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {LineSegments2} from 'three/addons/lines/LineSegments2.js';
import {LineSegmentsGeometry} from 'three/addons/lines/LineSegmentsGeometry.js';
import {LineMaterial} from 'three/addons/lines/LineMaterial.js';

const D2R = Math.PI / 180;
export function xyz(lat, lon, r = 1) {
  const phi = (lon + 180) * D2R, th = (90 - lat) * D2R;
  return new THREE.Vector3(-Math.cos(phi) * Math.sin(th) * r, Math.cos(th) * r, Math.sin(phi) * Math.sin(th) * r);
}
export const CLS_COL = {OSR:'#ff6b5b',CRB:'#ff8a5b',SUB:'#ffd23f',OCB:'#c792ff',CCB:'#c792ff',OTF:'#4fe3a0',CTF:'#4fe3a0'};

const VS = `varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const FS = `uniform sampler2D day; uniform sampler2D ids; uniform sampler2D pal; uniform float fillAmt; uniform float hi; uniform float focus; uniform float time; uniform vec3 camPos;
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){
  vec3 base=texture2D(day,vUv).rgb;
  float id=floor(texture2D(ids,vUv).r*255.+.5)/4.;
  vec4 pc=texture2D(pal,vec2((id+.5)/64.,.5));
  vec3 col=mix(base,pc.rgb,fillAmt*.42);
  col*=mix(1.,.28+.72*pc.a,focus);
  float h=1.-step(.3,abs(id-hi));
  col=mix(col,col*1.25+vec3(.12,.1,.05),h*(.55+.45*sin(time*3.)));
  vec3 V=normalize(camPos-vW); vec3 L=normalize(normalize(camPos)+vec3(.5,.6,.2));
  float diff=clamp(dot(vN,L),0.,1.)*.7+.38;
  col*=diff;
  float rim=pow(1.-max(dot(vN,V),0.),3.);
  col+=rim*vec3(.3,.55,1.)*.55;
  gl_FragColor=vec4(col,1.);
}`;

export class Globe {
  constructor({canvas, labels, stage, data, tex, onPick, onHover}) {
    this.cv = canvas; this.lbEl = labels; this.stage = stage; this.data = data; this.onPick = onPick; this.onHover = onHover;
    const R = this.renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
    this.camera.position.copy(xyz(18, 70, 3.3));
    const C = this.controls = new OrbitControls(this.camera, canvas);
    C.enableDamping = true; C.dampingFactor = 0.08; C.enablePan = false; C.minDistance = 1.28; C.maxDistance = 6; C.rotateSpeed = 0.45; C.zoomSpeed = 0.7;
    C.autoRotate = true; C.autoRotateSpeed = 0.35;
    this.codes = data.codes;
    this.idx = Object.fromEntries(this.codes.map((c, i) => [c, i + 1]));
    // palette
    this.palData = new Uint8Array(64 * 4);
    this.palTex = new THREE.DataTexture(this.palData, 64, 1, THREE.RGBAFormat);
    this.palTex.magFilter = this.palTex.minFilter = THREE.NearestFilter;
    this.setPalette(data.colors, null);
    tex.ids.magFilter = tex.ids.minFilter = THREE.NearestFilter; tex.ids.generateMipmaps = false;
    tex.day.anisotropy = 4;
    this.uni = {day:{value:tex.day}, ids:{value:tex.ids}, pal:{value:this.palTex}, fillAmt:{value:1}, hi:{value:-9}, focus:{value:0}, time:{value:0}, camPos:{value:new THREE.Vector3()}};
    this.earth = new THREE.Mesh(new THREE.SphereGeometry(1, 160, 110), new THREE.ShaderMaterial({uniforms:this.uni, vertexShader:VS, fragmentShader:FS}));
    this.scene.add(this.earth);
    // atmosphere glow
    const atm = new THREE.Mesh(new THREE.SphereGeometry(1.06, 64, 48), new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec3 vN; varying vec3 vW; void main(){ vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
      fragmentShader: `uniform vec3 camPos; varying vec3 vN; varying vec3 vW; void main(){ vec3 V=normalize(camPos-vW); float a=pow(max(0.,.62+dot(vN,V)),3.2); gl_FragColor=vec4(.35,.65,1.,1.)*a*.9; }`,
      uniforms: {camPos: this.uni.camPos}}));
    this.scene.add(atm);
    // stars
    const sp = []; for (let i = 0; i < 1400; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(30 + Math.random() * 20); sp.push(v.x, v.y, v.z); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    this.scene.add(new THREE.Points(sg, new THREE.PointsMaterial({color: 0x9fc8ff, size: 0.06, transparent: true, opacity: 0.7})));
    // picking canvas
    const pc = document.createElement('canvas'); pc.width = 2048; pc.height = 1024;
    const pctx = pc.getContext('2d', {willReadFrequently: true}); pctx.imageSmoothingEnabled = false;
    pctx.drawImage(tex.idsImg, 0, 0, 2048, 1024);
    this.pick = pctx.getImageData(0, 0, 2048, 1024).data;
    this.buildBoundaries();
    this.buildTeeth();
    this.buildArrows();
    this.buildLabels();
    this.ray = new THREE.Raycaster();
    this.layers = {fill: true, bounds: true, arrows: true, names: true, feat: false, spin: true};
    this.tween = null; this.marks = null; this.hiLines = null; this.t = 0;
    this.bindPointer();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(stage);
    this.visible = true;
    new IntersectionObserver(e => { this.visible = e[0].isIntersecting; }).observe(stage);
    this.resize();
    this.clock = new THREE.Clock();
    const loop = () => { requestAnimationFrame(loop); if (this.visible) this.frame(); };
    loop();
  }
  setPalette(colors, focusSet) {
    const c = new THREE.Color();
    this.codes.forEach((code, i) => {
      const k = (i + 1) * 4;
      c.set(colors[code] || `hsl(${(i * 47) % 360},70%,62%)`);
      this.palData[k] = c.r * 255; this.palData[k + 1] = c.g * 255; this.palData[k + 2] = c.b * 255;
      this.palData[k + 3] = !focusSet || focusSet.has(code) ? 255 : 0;
    });
    this.palTex.needsUpdate = true;
  }
  resize() {
    const w = this.stage.clientWidth, h = this.stage.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; if (w > 900) this.camera.setViewOffset(w, h, w * 0.1, 0, w, h); else this.camera.clearViewOffset(); this.camera.updateProjectionMatrix();
    this.W = w; this.H = h;
    [this.bMat, this.hiMat].forEach(m => m && m.resolution.set(w, h));
  }
  segs(lines, r) {
    const pos = [], col = [], c = new THREE.Color();
    for (const L of lines) {
      c.set(CLS_COL[L.c]);
      for (let i = 1; i < L.p.length; i++) {
        const [x0, y0] = L.p[i - 1], [x1, y1] = L.p[i];
        if (Math.abs(x1 - x0) > 180) continue;
        const a = xyz(y0, x0, r), b = xyz(y1, x1, r);
        pos.push(a.x, a.y, a.z, b.x, b.y, b.z); col.push(c.r, c.g, c.b, c.r, c.g, c.b);
      }
    }
    const g = new LineSegmentsGeometry(); g.setPositions(pos); g.setColors(col); return g;
  }
  buildBoundaries() {
    this.bMat = new LineMaterial({linewidth: 2.2, vertexColors: true, worldUnits: false, transparent: true, opacity: 0.95});
    this.bounds = new LineSegments2(this.segs(this.data.lines, 1.0025), this.bMat);
    this.scene.add(this.bounds);
  }
  buildTeeth() {
    const pos = [];
    const sp = 0.95 * D2R; // spacing in radians
    for (const L of this.data.lines) {
      if (L.c !== 'SUB' || !L.s) continue;
      let acc = sp * 0.5;
      for (let i = 1; i < L.p.length; i++) {
        const [x0, y0] = L.p[i - 1], [x1, y1] = L.p[i];
        if (Math.abs(x1 - x0) > 180) continue;
        const a = xyz(y0, x0), b = xyz(y1, x1);
        const seg = a.angleTo(b); let d = acc;
        while (d < seg) {
          const p = a.clone().lerp(b, d / seg).normalize();
          const T = b.clone().sub(a).normalize();
          const S = p.clone().cross(T).normalize().multiplyScalar(L.s); // left of travel * side
          const w = 0.0042, h = 0.0085, r = 1.003;
          const v1 = p.clone().addScaledVector(T, -w).multiplyScalar(r), v2 = p.clone().addScaledVector(T, w).multiplyScalar(r), v3 = p.clone().addScaledVector(S, h).multiplyScalar(r);
          pos.push(v1.x, v1.y, v1.z, v2.x, v2.y, v2.z, v3.x, v3.y, v3.z);
          d += sp;
        }
        acc = d - seg;
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    this.teeth = new THREE.Mesh(g, new THREE.MeshBasicMaterial({color: 0xffd23f, side: THREE.DoubleSide}));
    this.scene.add(this.teeth);
  }
  buildArrows() {
    const sh = new THREE.BufferGeometry();
    sh.setAttribute('position', new THREE.Float32BufferAttribute([1, 0, 0, -0.7, 0.75, 0, -0.25, 0, 0, 1, 0, 0, -0.25, 0, 0, -0.7, -0.75, 0], 3));
    this.K = 4;
    const n = this.data.motion.length * this.K;
    this.arrows = new THREE.InstancedMesh(sh, new THREE.MeshBasicMaterial({color: 0xffffff, side: THREE.DoubleSide, transparent: true, opacity: 0.92, depthWrite: false}), n);
    this.arrows.frustumCulled = false;
    this.arrowDef = this.data.motion.map(([code, lat, lon, az, sp]) => {
      const P = xyz(lat, lon).normalize();
      const north = new THREE.Vector3(0, 1, 0).addScaledVector(P, -P.y).normalize();
      const east = north.clone().cross(P).normalize();
      const D = north.clone().multiplyScalar(Math.cos(az * D2R)).addScaledVector(east, Math.sin(az * D2R)).normalize();
      return {code, P, D, sp, len: (3 + sp * 1.4) * D2R};
    });
    this.scene.add(this.arrows);
    this._m = new THREE.Matrix4(); this._s = new THREE.Vector3();
  }
  updateArrows(t) {
    const m = this._m; let k = 0;
    const show = this.layers.arrows;
    for (const a of this.arrowDef) {
      for (let j = 0; j < this.K; j++) {
        const f = ((t * 0.08 * (0.6 + a.sp * 0.12)) + j / this.K) % 1;
        const s = f * a.len;
        const P = a.P.clone().multiplyScalar(Math.cos(s)).addScaledVector(a.D, Math.sin(s));
        const D = a.D.clone().multiplyScalar(Math.cos(s)).addScaledVector(a.P, -Math.sin(s));
        const Z = P.clone().normalize(), X = D.normalize(), Y = Z.clone().cross(X);
        const sc = show ? Math.sin(Math.PI * f) * (0.016 + a.sp * 0.0016) * (this.focusSet && !this.focusSet.has(a.code) ? 0.4 : 1) : 0;
        m.makeBasis(X, Y, Z).scale(this._s.set(sc, sc, sc)).setPosition(P.multiplyScalar(1.007));
        this.arrows.setMatrixAt(k++, m);
      }
    }
    this.arrows.instanceMatrix.needsUpdate = true;
  }
  buildLabels() {
    const el = this.lbEl; this.labels = [];
    const {plates, labelAt, majors, features, kind} = this.data;
    for (const code of this.codes) {
      const p = plates[code]; const at = labelAt[code] || [p.lat, p.lon];
      const d = document.createElement('div'); d.className = 'lb pl'; d.textContent = p.name;
      el.appendChild(d);
      this.labels.push({el: d, v: xyz(at[0], at[1], 1.01), type: 'plate', code, major: majors.includes(code)});
    }
    for (const f of features) {
      const d = document.createElement('div'); d.className = 'lb ft'; d.textContent = f[2]; d.style.setProperty('--c', kind[f[1]][1]);
      el.appendChild(d);
      this.labels.push({el: d, v: xyz(f[3], f[4], 1.01), type: 'feat', id: f[0], kind: f[1]});
    }
  }
  updateLabels() {
    const cam = this.camera.position, dist = cam.length();
    const v = new THREE.Vector3();
    for (const L of this.labels) {
      let show = false, on = false;
      if (L.type === 'plate') {
        show = this.layers.names && (L.major || dist < 2.3 || (this.focusSet && this.focusSet.has(L.code)));
        if (this.focusSet && !this.focusSet.has(L.code) && !L.major) show = show && dist < 1.8;
      } else {
        on = !!(this.marks && this.marks.has(L.id));
        show = on || (this.layers.feat && (dist < 2.6 || L.kind === 't' || L.kind === 'h'));
        if (this.marks && !on && this.layers.feat === false) show = false;
      }
      if (show) {
        const facing = L.v.dot(cam) / dist; // = cos angle * |v|
        if (facing < 1.02 / dist + 0.08) show = false;
      }
      if (!show) { if (L.vis !== false) { L.el.style.display = 'none'; L.vis = false; } continue; }
      v.copy(L.v).project(this.camera);
      const x = (v.x * 0.5 + 0.5) * this.W, y = (-v.y * 0.5 + 0.5) * this.H;
      if (L.vis !== true) { L.el.style.display = ''; L.vis = true; }
      L.el.style.left = x.toFixed(1) + 'px'; L.el.style.top = y.toFixed(1) + 'px';
      if (L.type === 'feat') { L.el.classList.toggle('on', on); L.el.classList.toggle('dim', !!this.marks && !on); }
      else L.el.classList.toggle('dim', !!this.focusSet && !this.focusSet.has(L.code));
    }
  }
  bindPointer() {
    let down = null;
    const cv = this.cv;
    cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; this.stopSpin(); });
    cv.addEventListener('pointerup', e => {
      if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) {
        const r = this.hit(e); if (r && this.onPick) this.onPick(r.code, r.lat, r.lon);
      }
      down = null;
    });
    let last = 0;
    cv.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now(); if (now - last < 60) return; last = now;
      const r = this.hit(e); cv.style.cursor = r ? 'pointer' : 'grab';
      if (this.onHover) this.onHover(r, e);
    });
    cv.addEventListener('pointerleave', () => this.onHover && this.onHover(null));
    cv.addEventListener('wheel', () => this.stopSpin(), {passive: true});
  }
  stopSpin() { this.controls.autoRotate = false; }
  hit(e) {
    const rect = this.cv.getBoundingClientRect();
    const p = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(p, this.camera);
    const h = this.ray.intersectObject(this.earth)[0];
    if (!h) return null;
    const u = h.uv.x, vv = h.uv.y;
    const px = Math.min(2047, Math.floor(u * 2048)), py = Math.min(1023, Math.floor((1 - vv) * 1024));
    const id = Math.round(this.pick[(py * 2048 + px) * 4] / 4);
    const code = this.codes[id - 1];
    const lat = 90 - (1 - vv) * 180, lon = u * 360 - 180;
    return code ? {code, lat, lon} : null;
  }
  setLayer(k, on) {
    this.layers[k] = on;
    if (k === 'fill') this.uni.fillAmt.value = on ? 1 : 0;
    if (k === 'bounds') { this.bounds.visible = on; this.teeth.visible = on; }
    if (k === 'spin') this.controls.autoRotate = on;
  }
  highlight(code) { this.uni.hi.value = code ? this.idx[code] : -9; this.hiPlate(code); }
  hiPlate(code, pairs) {
    if (this.hiLines) { this.scene.remove(this.hiLines); this.hiLines.geometry.dispose(); this.hiLines = null; }
    let lines = [];
    if (pairs && pairs.length) { const S = new Set(pairs); lines = this.data.lines.filter(L => S.has([L.a, L.b].sort().join('-'))); }
    else if (code) lines = this.data.lines.filter(L => L.a === code || L.b === code);
    if (!lines.length) return;
    if (!this.hiMat) { this.hiMat = new LineMaterial({linewidth: 5, vertexColors: true, worldUnits: false, transparent: true, opacity: 1}); this.hiMat.resolution.set(this.W, this.H); }
    this.hiLines = new LineSegments2(this.segs(lines, 1.0035), this.hiMat);
    this.scene.add(this.hiLines);
  }
  setFocus(codes) {
    this.focusSet = codes && codes.length ? new Set(codes) : null;
    this.uni.focus.value = this.focusSet ? 1 : 0;
    this.setPalette(this.data.colors, this.focusSet);
  }
  setMarks(ids) { this.marks = ids && ids.length ? new Set(ids) : null; }
  flyTo(lat, lon, d = 2, dur = 1.8) {
    this.stopSpin();
    const from = this.camera.position.clone();
    const to = xyz(lat, lon, 1);
    this.tween = {fromDir: from.clone().normalize(), toDir: to, d0: from.length(), d1: d, t0: this.t, dur};
  }
  frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05); this.t += dt;
    this.uni.time.value = this.t;
    if (this.tween) {
      const tw = this.tween; let k = (this.t - tw.t0) / tw.dur; if (k >= 1) { k = 1; this.tween = null; }
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      const ang = tw.fromDir.angleTo(tw.toDir);
      let dir;
      if (ang < 1e-4) dir = tw.toDir.clone();
      else { const s = Math.sin(ang); dir = tw.fromDir.clone().multiplyScalar(Math.sin((1 - e) * ang) / s).addScaledVector(tw.toDir, Math.sin(e * ang) / s); }
      const lift = Math.sin(Math.PI * e) * Math.min(1.2, ang * 0.7);
      const d = tw.d0 + (tw.d1 - tw.d0) * e + lift;
      this.camera.position.copy(dir.normalize().multiplyScalar(d));
      this.camera.lookAt(0, 0, 0);
    }
    this.controls.update();
    this.uni.camPos.value.copy(this.camera.position);
    this.updateArrows(this.t);
    if (this.hiLines) this.hiMat.opacity = 0.65 + 0.35 * Math.sin(this.t * 4);
    this.renderer.render(this.scene, this.camera);
    this.updateLabels();
    const far = this.camera.position.length() > 2.9; if (far !== this._far) { this._far = far; this.stage.classList.toggle('near', !far); }
  }
}

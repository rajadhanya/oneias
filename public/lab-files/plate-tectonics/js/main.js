import * as THREE from 'three';
import {Globe} from './globe.js';
import {Lab, SCENES} from './scenes.js';
import * as D from './data.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const strip = h => h.replace(/<[^>]+>/g, '');
const FT = Object.fromEntries(D.FEATURES.map(f => [f[0], f]));
const pairKey = (a, b) => [a, b].sort().join('-');
let PL = null, BL = null, globe = null, lab = null;

/* ---------- loading ---------- */
async function getJSON(u) { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); }
function loadImg(u) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = u; }); }

async function init() {
  const pct = $('#gpct');
  pct.textContent = '(plate data)';
  const [plates, bounds] = await Promise.all([getJSON('plates.json'), getJSON('boundaries.json')]);
  PL = plates; BL = bounds.lines;
  pct.textContent = '(satellite imagery)';
  const [dayImg, idImg] = await Promise.all([loadImg('earth.jpg'), loadImg('id.png')]);
  const day = new THREE.Texture(dayImg); day.needsUpdate = true;
  const ids = new THREE.Texture(idImg); ids.needsUpdate = true;
  globe = new Globe({canvas: $('#gcv'), labels: $('#glabels'), stage: $('#stage'),
    data: {codes: plates.codes, plates: plates.plates, lines: BL, colors: D.COLORS, labelAt: D.LABEL_AT, majors: D.MAJOR, features: D.FEATURES, kind: D.KIND, motion: D.MOTION},
    tex: {day, ids, idsImg: idImg}, onPick, onHover});
  $('#gload').remove();
  document.querySelectorAll('[data-layer]').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); globe.setLayer(b.dataset.layer, on);
  }));
  showPlate(null);
}

/* ---------- tooltip ---------- */
const tip = document.createElement('div');
tip.style.cssText = 'position:fixed;z-index:40;pointer-events:none;color:#fff;background:rgba(7,26,46,.92);border:1px solid #1f4468;border-radius:8px;padding:4px 9px;font-size:13px;display:none';
document.body.appendChild(tip);
function onHover(r, e) {
  if (!r || !e) { tip.style.display = 'none'; return; }
  tip.style.display = ''; tip.textContent = PL.plates[r.code].name + ' plate'; tip.style.left = e.clientX + 14 + 'px'; tip.style.top = e.clientY + 10 + 'px';
}

/* ---------- side tabs ---------- */
document.querySelectorAll('.tabs [role=tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
function setTab(t) {
  document.querySelectorAll('.tabs [role=tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
  ['info', 'tours', 'quiz'].forEach(k => $('#pane-' + k).hidden = k !== t);
  if (t !== 'tours') stopTour(true);
  if (t === 'quiz' && !quiz.mode) renderQuiz();
}

/* ---------- plate info ---------- */
const CLASSN = {div: 'Divergent', sub: 'Subduction', col: 'Collision', tra: 'Transform'};
function plateCat(c) { return D.MAJOR.includes(c) ? 'Major plate' : D.MINOR.includes(c) ? 'Minor plate' : 'Microplate'; }
function nbList(code) {
  const nb = PL.plates[code].nb;
  return Object.entries(nb).map(([o, cls]) => {
    const tot = Object.values(cls).reduce((a, b) => a + b, 0);
    const g = {}; for (const [k, v] of Object.entries(cls)) { const t = D.BCLASS[k][0]; g[t] = (g[t] || 0) + v; }
    return {o, tot, g};
  }).filter(x => x.tot > 40).sort((a, b) => b.tot - a.tot);
}
function onPick(code, lat, lon) {
  if (quiz.mode) return quizPick(code, lat, lon);
  if (tour) stopTour(true);
  setTab('info'); showPlate(code);
}
function showPlate(code) {
  const el = $('#pane-info');
  if (!code) {
    globe && (globe.highlight(null), globe.setFocus(null));
    el.innerHTML = `<h3>Pick a plate</h3><p class="mut">Click anywhere on the globe. You will see the plate’s type, motion, every neighbour it touches, the kind of boundary, and what that meeting built.</p>
    <h4>Start here</h4><div class="tour-list">${D.MAJOR.map(c => `<button data-p="${c}">${esc(PL.plates[c].name)}<small>${esc(D.PLATE_NOTES[c]?.t || '')} · ${esc(D.PLATE_NOTES[c]?.m || '')}</small></button>`).join('')}</div>
    <h4>Reading the map</h4><p style="font-size:14px">Yellow lines with teeth are subduction zones; the teeth sit on the plate that stays on top. Red lines are ridges and rifts; green lines are transforms; violet lines are collisions. White chevrons show which way each plate moves; longer and faster means quicker.</p>`;
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { showPlate(b.dataset.p); const a = D.LABEL_AT[b.dataset.p]; globe.flyTo(a[0], a[1], 2.6); });
    return;
  }
  const p = PL.plates[code], n = D.PLATE_NOTES[code] || {};
  globe.highlight(code); globe.setFocus(null);
  const nbs = nbList(code);
  el.innerHTML = `<h3>${esc(p.name)} plate</h3><div class="mut" style="font-size:14px">${plateCat(code)} · code ${code}</div>
   <dl class="facts"><dt>Type</dt><dd>${esc(n.t || 'Small plate')}</dd><dt>Area</dt><dd>${p.area >= 1 ? p.area.toFixed(1) + ' million km²' : Math.round(p.area * 1e6).toLocaleString('en-IN') + ' km²'} (in this model)</dd>${n.m ? `<dt>Moves</dt><dd>${esc(n.m)}</dd>` : ''}</dl>
   ${n.n ? `<p style="font-size:15px">${n.n}</p>` : ''}
   ${n.trap ? `<div class="result"><b>Exam trap:</b> ${esc(n.trap)}</div>` : ''}
   <h4>Meets ${nbs.length} plates — and what it built</h4>
   <ul class="nbl">${nbs.map(x => { const note = D.PAIR[pairKey(code, x.o)]; return `<li><b data-p="${x.o}">${esc(PL.plates[x.o].name)}</b> <span class="mut" style="font-size:12px">${Math.round(x.tot).toLocaleString('en-IN')} km</span><br>${Object.entries(x.g).sort((a, b) => b[1] - a[1]).map(([t, v]) => `<span class="tag t-${t}">${CLASSN[t]} ${Math.round(v)} km</span>`).join('')}${note ? `<div style="margin-top:4px">${esc(note)}</div>` : ''}</li>`; }).join('')}</ul>
   <div class="player"><button class="btn sm" id="flyP">Fly to it</button><button class="btn sm" id="clrP">Clear</button></div>`;
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => showPlate(b.dataset.p));
  $('#flyP').onclick = () => { const a = D.LABEL_AT[code] || [p.lat, p.lon]; globe.flyTo(a[0], a[1], p.area > 20 ? 2.6 : p.area > 2 ? 1.9 : 1.5); };
  $('#clrP').onclick = () => showPlate(null);
  el.scrollTop = 0;
}

/* ---------- tours ---------- */
let tour = null, tStep = 0, tTimer = null, tPlay = false, voice = false;
function renderTours() {
  const el = $('#pane-tours');
  el.innerHTML = `<p class="mut" style="margin-top:0">Each tour flies the camera through a region step by step, like a short film. Press <b>Play</b> to run it hands-free; turn on <b>Voice</b> to hear it narrated.</p>
  <div class="tour-list">${D.TOURS.map(t => `<button data-t="${t.id}">${esc(t.name)}<small>${esc(t.sub)}</small></button>`).join('')}</div>`;
  el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => startTour(b.dataset.t, 0, true));
}
export function startTour(id, step = 0, play = true) {
  tour = D.TOURS.find(t => t.id === id); if (!tour) return;
  setTab('tours'); tStep = step; tPlay = play; renderStep();
}
function stopTour(quiet) {
  clearTimeout(tTimer); tPlay = false;
  try { speechSynthesis.cancel(); } catch (e) {}
  if (tour && !quiet) renderTours();
  if (tour) { tour = null; globe && (globe.setFocus(null), globe.setMarks(null), globe.hiPlate(null)); }
}
function renderStep() {
  clearTimeout(tTimer);
  const s = tour.steps[tStep], el = $('#pane-tours');
  globe.highlight(null); globe.flyTo(s.lat, s.lon, s.d || 2, 2.2); globe.setFocus(s.f || null); globe.setMarks(s.m || []); globe.hiPlate(null, s.b || []);
  const sc = s.sec && SCENES.find(x => x.id === s.sec);
  el.innerHTML = `<button class="btn sm" id="tBack">← All tours</button>
   <h3 style="margin-top:12px">${esc(tour.name)}</h3>
   <div class="prog"><i style="width:${(tStep + 1) / tour.steps.length * 100}%"></i></div>
   <div class="mut" style="font-size:13px">Stop ${tStep + 1} of ${tour.steps.length}</div>
   <p class="steptxt">${s.x}</p>${s.r ? `<div class="result"><b>Result:</b> ${s.r}</div>` : ''}
   ${sc ? `<button class="btn sm" id="tSec">Open the 3D section: ${esc(sc.tab)} ↓</button>` : ''}
   <div class="player"><button class="btn sm" id="tPrev" ${tStep ? '' : 'disabled'}>Previous</button><button class="btn sm pri" id="tPlay">${tPlay ? 'Pause' : 'Play'}</button><button class="btn sm" id="tNext">${tStep < tour.steps.length - 1 ? 'Next' : 'Finish'}</button><button class="btn sm" id="tVoice" aria-pressed="${voice}">Voice ${voice ? 'on' : 'off'}</button></div>`;
  $('#tBack').onclick = () => stopTour(false);
  $('#tPrev').onclick = () => { tStep--; renderStep(); };
  $('#tNext').onclick = () => next();
  $('#tPlay').onclick = () => { tPlay = !tPlay; renderStep(); };
  $('#tVoice').onclick = () => { voice = !voice; if (!voice) try { speechSynthesis.cancel(); } catch (e) {} renderStep(); };
  if (sc) $('#tSec').onclick = () => { openScene(sc.id); $('#lab').scrollIntoView({behavior: 'smooth'}); };
  const text = strip(s.x + (s.r ? ' Result: ' + s.r : ''));
  let spoke = false;
  if (voice) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'en-IN'; u.rate = 1.02; u.onend = () => { if (tPlay) tTimer = setTimeout(next, 900); }; speechSynthesis.speak(u); spoke = true; } catch (e) {} }
  if (tPlay && !spoke) tTimer = setTimeout(next, Math.max(7000, text.split(' ').length * 330 + 2500));
}
function next() { if (!tour) return; if (tStep < tour.steps.length - 1) { tStep++; renderStep(); } else { tPlay = false; stopTour(false); } }

/* ---------- map practice ---------- */
const quiz = {mode: null, q: null, score: 0, n: 0};
const FIND = ['PA', 'NA', 'SA', 'EU', 'AF', 'AN', 'IN', 'AU', 'SO', 'NZ', 'CO', 'CA', 'AR', 'PS', 'JF', 'SC', 'SU', 'BU', 'OK', 'AM', 'YA', 'AT', 'AS', 'MA', 'TO', 'NH', 'MS', 'TI', 'RI'];
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
function renderQuiz() {
  const el = $('#pane-quiz');
  el.innerHTML = `<p class="mut" style="margin-top:0">Three Seterra-style drills on the live globe.</p>
  <div class="tour-list"><button data-q="find">Find the plate<small>We name it, you click it on the globe</small></button>
  <button data-q="bound">Name the boundary<small>A boundary flashes; say what type it is</small></button>
  <button data-q="built">What built this?<small>A landform is marked; pick the plate interaction</small></button></div>`;
  el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { quiz.mode = b.dataset.q; quiz.score = quiz.n = 0; nextQ(); });
}
function qShell(inner) {
  $('#pane-quiz').innerHTML = `<button class="btn sm" id="qBack">← Drills</button><div class="score" style="margin-top:8px">Score ${quiz.score} / ${quiz.n}</div><div class="qbox">${inner}</div><div class="player"><button class="btn sm pri" id="qNext" hidden>Next question</button></div>`;
  $('#qBack').onclick = () => { quiz.mode = null; globe.setFocus(null); globe.setMarks(null); globe.hiPlate(null); globe.highlight(null); renderQuiz(); };
  $('#qNext').onclick = nextQ;
}
function nextQ() {
  globe.highlight(null); globe.setFocus(null); globe.setMarks(null); globe.hiPlate(null);
  if (quiz.mode === 'find') {
    quiz.q = pick(FIND.filter(c => c !== quiz.q));
    globe.flyTo(10, (Math.random() * 360) - 180, 3.4);
    qShell(`<div class="q">Click the <b>${esc(PL.plates[quiz.q].name)}</b> plate</div><div class="fb" id="fb">Turn and zoom the globe, then click.</div>`);
  } else if (quiz.mode === 'bound') {
    const [pair, ans, where] = quiz.q = pick(D.BQUIZ.filter(x => x !== quiz.q));
    const L = BL.find(l => pairKey(l.a, l.b) === pair); const mid = L.p[Math.floor(L.p.length / 2)];
    globe.flyTo(mid[1], mid[0], 1.8); globe.hiPlate(null, [pair]);
    const [a, b] = pair.split('-');
    qShell(`<div class="q">The flashing boundary ${esc(where)} separates the ${esc(PL.plates[a].name)} and ${esc(PL.plates[b].name)} plates. What type is it (mainly)?</div>
     <div class="opts">${['div', 'sub', 'col', 'tra'].map(k => `<button data-a="${k}">${{div: 'Divergent (ridge or rift)', sub: 'Convergent: subduction', col: 'Convergent: collision', tra: 'Transform'}[k]}</button>`).join('')}</div><div class="fb" id="fb"></div>`);
    document.querySelectorAll('.opts [data-a]').forEach(b => b.onclick = () => answer(b, b.dataset.a === ans, `It is ${CLASSN[ans].toLowerCase()}. ${D.PAIR[pair] || ''}`, ans));
  } else {
    const [id, right, wrong] = quiz.q = pick(D.FQUIZ.filter(x => x !== quiz.q));
    const f = FT[id]; globe.flyTo(f[3], f[4], 1.7); globe.setMarks([id]);
    const opts = shuffle([right, ...wrong]);
    qShell(`<div class="q">What built <b>${esc(f[2])}</b>?</div><div class="opts">${opts.map(o => `<button data-a="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="fb" id="fb"></div>`);
    document.querySelectorAll('.opts [data-a]').forEach(b => b.onclick = () => answer(b, b.dataset.a === right, f[5] || right, right));
  }
}
function answer(btn, ok, why, rightKey) {
  if (quiz.done) return;
  quiz.n++; if (ok) quiz.score++;
  document.querySelectorAll('.opts button').forEach(b => { b.disabled = true; if (b.dataset.a === rightKey) b.classList.add('ok'); });
  if (!ok) btn.classList.add('no');
  const fb = $('#fb'); fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = (ok ? 'Correct. ' : 'Not quite. ') + why;
  $('.score').textContent = `Score ${quiz.score} / ${quiz.n}`; $('#qNext').hidden = false;
}
function quizPick(code) {
  if (quiz.mode !== 'find' || !$('#qNext') || !$('#qNext').hidden) return;
  const ok = code === quiz.q; quiz.n++; if (ok) quiz.score++;
  globe.highlight(quiz.q);
  const fb = $('#fb'); fb.className = 'fb ' + (ok ? 'ok' : 'no');
  fb.innerHTML = ok ? `Correct — ${esc(PL.plates[code].name)}.` : `That is the ${esc(PL.plates[code].name)} plate. The ${esc(PL.plates[quiz.q].name)} plate is now glowing.`;
  if (!ok) { const a = D.LABEL_AT[quiz.q]; globe.flyTo(a[0], a[1], 2.4); }
  $('.score').textContent = `Score ${quiz.score} / ${quiz.n}`; $('#qNext').hidden = false;
}

/* ---------- 3D lab ---------- */
let curScene = null;
function sceneTabs() {
  for (const g of ['A', 'B']) $('#tabs' + g).innerHTML = SCENES.filter(s => s.grp === g).map(s => `<button class="chip" data-s="${s.id}" aria-pressed="false">${esc(s.tab)}</button>`).join('');
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => openScene(b.dataset.s));
}
function openScene(id) {
  const s = SCENES.find(x => x.id === id); curScene = s;
  document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === id));
  $('#labText').innerHTML = `<h3>${esc(s.title)}</h3><div class="sub">${esc(s.sub)}</div>
   <ol id="labSteps">${s.steps.map((st, i) => `<li data-i="${i}">${esc(st.cap)}</li>`).join('')}</ol>
   <div class="box"><h4>What it builds</h4><ul>${s.results.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
   <div class="box trap"><h4>Exam traps</h4><ul>${s.traps.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>`;
  document.querySelectorAll('#labSteps li').forEach(li => li.onclick = () => { lab.seek(s.steps[+li.dataset.i].at + 0.001); });
  lab.load(s);
}
function initLab() {
  lab = new Lab($('#lcv'), $('#llabels'), $('#labStage'));
  lab.onPhase = i => { const s = curScene.steps[i]; $('#labCap').innerHTML = `<b>${i + 1}/${curScene.steps.length}</b> ${esc(s.cap)}`; document.querySelectorAll('#labSteps li').forEach((li, k) => li.classList.toggle('cur', k === i)); };
  const sl = $('#labT');
  lab.onTime = t => { if (!sl.dragging) sl.value = Math.round(t * 1000); };
  sl.addEventListener('pointerdown', () => sl.dragging = true); sl.addEventListener('pointerup', () => sl.dragging = false);
  sl.addEventListener('input', () => lab.seek(sl.value / 1000));
  $('#labPlay').onclick = () => { lab.playing = !lab.playing; $('#labPlay').textContent = lab.playing ? 'Pause' : 'Play'; };
  $('#labGlobe').onclick = () => {
    const g = curScene.globe; $('#globe').scrollIntoView({behavior: 'smooth'});
    if (!globe) return;
    if (g.tour) startTour(g.tour, g.step || 0, false);
    else { stopTour(true); globe.flyTo(g.lat, g.lon, g.d); globe.setFocus(g.f); globe.setMarks(g.m || null); }
  };
  sceneTabs(); openScene('oc');
}

/* ---------- zones ---------- */
const ZONES = [
 ['indo', 'Indonesia & the Sunda arc', 'Australia under Sunda; oblique off Sumatra, head-on off Java; Banda arc collision; Molucca double subduction.', 'Sumatra–Java volcanic arc, forearc islands, Timor, 17,000 islands', ['sumatra', 'banda', 'molucca']],
 ['phil', 'The Philippines', 'Squeezed between the Manila and Philippine trenches; Philippine Fault in between; Taiwan collision to the north.', '7,600 islands, two volcanic arcs, Taiwan', ['philippines']],
 ['japan', 'Japan', 'Four plates; Pacific and Philippine Sea plates sinking; back-arc Sea of Japan; trench–trench–trench junction.', 'Island arc, Sea of Japan, Tohoku 2011', ['japan', 'oo']],
 ['him', 'Himalaya, Burma & Andaman', 'India vs Eurasia; Burma plate; Sagaing Fault; Andaman outer arc and Barren Island; the UP foreland basin.', 'Himalaya, Tibet, Indo-Gangetic plain, Andaman & Nicobar', ['cc', 'sumatra']],
 ['med', 'Mediterranean & Middle East', 'Africa vs Europe; Hellenic and Calabrian arcs; Anatolia escaping west; Arabia: Red Sea, Dead Sea, Zagros, Makran.', 'Alps, Etna, Santorini, Zagros, Dead Sea', ['cc', 'tf']],
 ['afr', 'East Africa, Afar & Red Sea', 'A continent splitting: rift → young ocean → open ocean, over the Afar plume.', 'Rift valleys, rift lakes, Kilimanjaro, Red Sea', ['rift']],
 ['atl', 'Atlantic, Iceland & Scotia', 'Mid-Atlantic Ridge, Iceland’s plume, transform-offset ridge, Lesser Antilles and Scotia arcs.', 'Mid-ocean ridge, Iceland, Lesser Antilles', ['ridge', 'hs']],
 ['rof', 'Pacific Ring of Fire', 'A full circuit of the Circum-Pacific belt (Mains 2020).', 'Trenches, arcs, ~75% of volcanoes', ['oc', 'oo']],
 ['carib', 'Caribbean & Central America', 'Cocos subduction, Lesser Antilles, transforms north and south; Venezuela 2026 doublet; Panama isthmus.', 'Central American arc, Panama, Cayman Trough', ['tf']],
 ['nam', 'North America’s west coast', 'Cascadia, San Andreas, Gulf of California, Yellowstone.', 'Cascade volcanoes, San Andreas, Baja', ['tf', 'hs']],
 ['swp', 'Tonga, Vanuatu & New Zealand', 'Fastest convergence; subduction polarity flips; Alpine Fault.', 'Tonga Trench, Hunga Tonga, Southern Alps', ['oo']]
];
function renderZones() {
  $('#zgrid').innerHTML = ZONES.map(([id, n, d, r, sc]) => `<div class="zc"><h3>${esc(n)}</h3><p>${esc(d)}</p><div class="res"><b>Built:</b> ${esc(r)}</div>
   <div class="row"><button class="btn sm pri" data-z="${id}">Play 3D tour</button>${sc.map(s => `<button class="btn sm" data-zs="${s}">Section: ${esc(SCENES.find(x => x.id === s).tab)}</button>`).join('')}</div></div>`).join('');
  document.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { $('#globe').scrollIntoView({behavior: 'smooth'}); if (globe) startTour(b.dataset.z, 0, true); });
  document.querySelectorAll('[data-zs]').forEach(b => b.onclick = () => { openScene(b.dataset.zs); $('#lab').scrollIntoView({behavior: 'smooth'}); });
}

/* ---------- plate directory ---------- */
let pcat = 'all';
function renderPlates() {
  const q = $('#pq').value.trim().toLowerCase();
  const order = [...D.MAJOR, ...D.MINOR, ...PL.codes.filter(c => !D.MAJOR.includes(c) && !D.MINOR.includes(c))];
  const items = order.filter(c => {
    const cat = D.MAJOR.includes(c) ? 'major' : D.MINOR.includes(c) ? 'minor' : 'micro';
    if (pcat !== 'all' && cat !== pcat) return false;
    if (!q) return true;
    const n = D.PLATE_NOTES[c];
    const hay = (PL.plates[c].name + ' ' + (n ? strip(n.n) : '') + ' ' + Object.keys(PL.plates[c].nb).map(o => D.PAIR[pairKey(c, o)] || '').join(' ')).toLowerCase();
    return hay.includes(q);
  });
  $('#pgrid').innerHTML = items.map(c => {
    const p = PL.plates[c], n = D.PLATE_NOTES[c], nbs = nbList(c);
    return `<article class="pc" style="--c:${D.COLORS[c] || '#8fd3ff'}"><h3>${esc(p.name)} <small>${plateCat(c)} · ${p.area >= 1 ? p.area.toFixed(1) + ' M km²' : '<1 M km²'}</small></h3>
     ${n ? `<p>${n.n}</p>` : `<p class="mut">Small plate${nbs.length ? ' bordering ' + nbs.slice(0, 4).map(x => esc(PL.plates[x.o].name)).join(', ') : ''}.</p>`}
     <div class="nbs">${nbs.slice(0, 8).map(x => `${esc(PL.plates[x.o].name)} ${Object.keys(x.g).map(t => `<span class="tag t-${t}" title="${CLASSN[t]}">${CLASSN[t][0]}</span>`).join('')}`).join(' · ')}</div>
     <div style="margin-top:8px"><button class="btn sm" data-goto="${c}">Show on globe</button></div></article>`;
  }).join('') || '<p class="mut">No plate matches that search.</p>';
  document.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => { const c = b.dataset.goto, a = D.LABEL_AT[c] || [PL.plates[c].lat, PL.plates[c].lon]; $('#globe').scrollIntoView({behavior: 'smooth'}); stopTour(true); setTab('info'); showPlate(c); globe.flyTo(a[0], a[1], PL.plates[c].area > 20 ? 2.6 : 1.7); });
}
function initPlates() {
  $('#pcat').innerHTML = [['all', 'All 52'], ['major', 'Major'], ['minor', 'Minor'], ['micro', 'Micro']].map(([k, l]) => `<button class="chip" data-c="${k}" aria-pressed="${k === 'all'}">${l}</button>`).join('');
  document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { pcat = b.dataset.c; document.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x === b)); renderPlates(); });
  $('#pq').addEventListener('input', renderPlates);
  renderPlates();
}

/* ---------- practice & PYQs ---------- */
const L4 = ['a', 'b', 'c', 'd'];
function mcqCard(q, i, kind, meta) {
  return `<div class="mcq" data-k="${kind}" data-i="${i}"><div class="meta">${meta}</div><div class="qt">${esc(q.q)}</div>
   <div class="opts">${q.o.map((o, j) => `<button data-j="${j}">(${L4[j]}) ${esc(o)}</button>`).join('')}</div>
   <details><summary>Answer and explanation</summary><div class="exp"><b>Answer: (${L4[q.a]}) ${esc(q.o[q.a])}</b><p>${esc(q.e)}</p></div>${q.w ? `<div class="why"><b>Why UPSC asked it:</b> ${esc(q.w)}</div>` : ''}</details></div>`;
}
let pr = {s: 0, n: 0};
function bindMCQ(root, arr, onScore) {
  root.querySelectorAll('.mcq').forEach(card => {
    const q = arr[+card.dataset.i];
    card.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
      if (card.dataset.done) return; card.dataset.done = 1;
      const j = +b.dataset.j; card.querySelectorAll('.opts button').forEach(x => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add('ok'); });
      if (j !== q.a) b.classList.add('no');
      card.querySelector('details').open = true; onScore && onScore(j === q.a);
    });
  });
}
function initPractice() {
  $('#pracq').innerHTML = D.PRACTICE.map((q, i) => mcqCard(q, i, 'p', `Practice ${i + 1}`)).join('');
  const sc = () => $('#pscore').textContent = pr.n ? `You have ${pr.s} right out of ${pr.n}.` : '';
  bindMCQ($('#pracq'), D.PRACTICE, ok => { pr.n++; if (ok) pr.s++; sc(); });
}
function initPYQ() {
  const tabs = [['pre', `Prelims (${D.PYQ_PRE.length})`], ['mains', `Mains GS-I (${D.PYQ_MAINS.filter(q => !q.g).length})`], ['gs3', `Mains GS-III (${D.PYQ_MAINS.filter(q => q.g).length})`]];
  $('#pyqTabs').innerHTML = tabs.map(([k, l], i) => `<button class="chip" data-y="${k}" aria-pressed="${i === 0}">${l}</button>`).join('');
  const show = k => {
    document.querySelectorAll('[data-y]').forEach(b => b.setAttribute('aria-pressed', b.dataset.y === k));
    if (k === 'pre') { const arr = [...D.PYQ_PRE].sort((a, b) => b.y - a.y); $('#pyqList').innerHTML = arr.map((q, i) => mcqCard(q, i, 'y', `UPSC Prelims ${q.y} · Q${q.n}`)).join(''); bindMCQ($('#pyqList'), arr); }
    else {
      const arr = D.PYQ_MAINS.filter(q => k === 'gs3' ? q.g : !q.g).sort((a, b) => b.y - a.y);
      $('#pyqList').innerHTML = arr.map(q => `<div class="mcq"><div class="meta">UPSC Mains ${q.y} · ${q.g || 'GS-I'} Q${q.n}${q.m ? ` · ${q.m} marks` : ''}</div><div class="qt">${esc(q.q)}${q.q.endsWith('…') ? ' <span class="mut" style="font-size:13px">[verify wording]</span>' : ''}</div><details><summary>Model answer</summary><div class="ans">${q.a}</div></details></div>`).join('');
    }
  };
  document.querySelectorAll('[data-y]').forEach(b => b.onclick = () => show(b.dataset.y));
  show('pre');
}

/* ---------- boot ---------- */
renderTours();
renderZones();
initPractice();
initPYQ();
try { initLab(); } catch (e) { console.error(e); $('#labCap').textContent = 'The 3D section could not start on this device (WebGL is needed).'; }
init().then(initPlates).catch(e => { console.error(e); const g = $('#gload'); if (g) g.textContent = 'The globe could not load: ' + e.message; });

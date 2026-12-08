// @ts-nocheck
'use client';
// South America map practice (Seterra-style). Data: public/data/maps/south-america.json
// PYQ wording is read from public/data/upsc-prelims.json by year + question number, never retyped here.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { Flashcard, ProgressPanel, loadStore, saveStore, addRun } from './parts';

const C = { first: '#2448C8', late: '#8FA6E8', missed: '#9AA4B5', reveal: '#E8A33D', wrong: '#7C4DDB' };
const card = { background: '#FFFFFF', border: '1px solid #E2E6EF', borderRadius: 18 };
const tab = (on) => ({ borderRadius: 10, padding: '10px 14px', minHeight: 44, fontSize: 14, background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF'), fontWeight: on ? 600 : 400 });
const head = { fontFamily: "'Space Grotesk', Inter, sans-serif" };
const L = ['a', 'b', 'c', 'd'];
const VB0 = { x: 0, y: -10, w: 600, h: 820 };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

export default function SouthAmericaMapPage() {
  const [data, setData] = useState(null);
  const [pyqBank, setPyqBank] = useState(null);
  const [deckK, setDeckK] = useState('lakes');
  const [mode, setMode] = useState('pin');
  const [g, setG] = useState(null); // game state
  const [vb, setVb] = useState(VB0);
  const [fact, setFact] = useState(null);
  const [msg, setMsg] = useState('');
  const [secs, setSecs] = useState(0);
  const boxRef = useRef(null);
  const drag = useRef(null);
  const pending = useRef(null);
  const [store, setStore] = useState({ runs: [], places: {} });
  useEffect(() => { setStore(loadStore()); }, []);
  const record = (run, res) => setStore((s) => { const n = addRun(s, run, res); saveStore(n); return n; });

  useEffect(() => {
    fetch('/data/maps/south-america.json').then((r) => r.json()).then((d) => {
      d.byId = Object.fromEntries(d.items.map((o) => [o.id, o]));
      const mix = d.decks.find((x) => x.k === 'mix');
      if (mix) mix.items = [...new Set(d.decks.filter((x) => x.items && x.k !== 'mix').flatMap((x) => x.items))];
      setData(d);
    });
  }, []);
  const deck = data ? data.decks.find((x) => x.k === deckK) : null;
  const isPyq = deck && deck.kind === 'pyq';
  const isCty = deck && deck.kind === 'cty';
  useEffect(() => { if (isPyq && !pyqBank) fetch('/data/upsc-prelims.json').then((r) => r.json()).then((d) => setPyqBank(d.q)); }, [isPyq]);

  const pool = useMemo(() => {
    if (!deck || isPyq) return [];
    if (isCty) return data.geo.countries.map((c) => ({ id: c.id, n: data.countries[c.id].n }));
    return deck.items.map((i) => data.byId[i]);
  }, [data, deckK]);
  const nameOf = (id) => (data.countries[id] && isCty ? data.countries[id].n : data.byId[id]?.n);

  const pyqs = useMemo(() => {
    if (!data || !pyqBank) return [];
    return data.pyq.map((p) => ({ ...p, src: pyqBank.find((q) => +q.year === p.year && +q.q === p.q) })).filter((p) => p.src);
  }, [data, pyqBank]);

  function start(only) {
    setVb(VB0); setFact(null); setMsg(''); setSecs(0);
    if (!deck) return;
    if (isPyq) { setG({ order: shuffle(pyqs.map((_, i) => i)), i: 0, ok: 0, pick: null }); return; }
    if (mode === 'learn') { setG(null); return; }
    const ids = only || pool.map((o) => o.id);
    const q = shuffle(ids);
    setG({ q, i: 0, tries: 0, res: {}, wrong: null, reveal: false, missed: [], opts: mode === 'name' ? makeOpts(q[0]) : null, retry: !!only });
  }
  function makeOpts(id) { return shuffle([id, ...shuffle(pool.map((o) => o.id).filter((x) => x !== id)).slice(0, 3)]); }
  useEffect(() => { const only = pending.current; pending.current = null; start(only || undefined); }, [deckK, mode, data, pyqs.length]);
  const running = !!(g && ((g.q && g.i < g.q.length) || (g.order && g.i < g.order.length)));
  useEffect(() => { if (!running) return; const t = setInterval(() => setSecs((x) => x + 1), 1000); return () => clearInterval(t); }, [running]);

  const target = g && g.q ? g.q[g.i] : null;
  function answer(id) {
    if (!g || !target) return;
    if (id === target) {
      const r = g.reveal ? 'missed' : g.tries === 0 ? 'first' : 'late';
      const i = g.i + 1;
      setFact(target);
      setMsg(r === 'first' ? 'Correct.' : r === 'late' ? 'Got it.' : 'Noted. It is in your missed list for a replay.');
      const res = { ...g.res, [target]: r };
      if (i >= g.q.length) {
        const v = Object.values(res), first = v.filter((x) => x === 'first').length, late = v.filter((x) => x === 'late').length;
        const missed = r === 'missed' ? [...g.missed, target] : g.missed;
        record({ t: Date.now(), deck: deckK, mode, n: g.q.length, first, late, miss: missed.length, missed, secs, pct: Math.round((first / g.q.length) * 100), retry: g.retry }, res);
      }
      setG({ ...g, res, missed: r === 'missed' ? [...g.missed, target] : g.missed, i, tries: 0, wrong: null, tried: [], reveal: false, opts: mode === 'name' && i < g.q.length ? makeOpts(g.q[i]) : null });
    } else if (!g.reveal) {
      const tries = g.tries + 1;
      setMsg(!id ? 'No place there. Click nearer a pin.' : tries >= 3 ? 'It is highlighted in amber. ' + (mode === 'pin' ? 'Click it to continue.' : 'Pick it to continue.') : 'That is ' + nameOf(id) + '. Try again (' + (3 - tries) + ' left).');
      if (id) setG({ ...g, tries, wrong: id, tried: [...(g.tried || []), id], reveal: tries >= 3 });
    }
  }

  // ---- map interaction: pan, zoom, click ----
  function toSvg(e) {
    const r = boxRef.current.getBoundingClientRect();
    const k = Math.max(vb.w / r.width, vb.h / r.height);
    const ox = (r.width - vb.w / k) / 2, oy = (r.height - vb.h / k) / 2;
    return [vb.x + (e.clientX - r.left - ox) * k, vb.y + (e.clientY - r.top - oy) * k, k];
  }
  function zoom(f, cx, cy) {
    setVb((v) => { const nw = Math.min(700, Math.max(60, v.w * f)); const k = nw / v.w; cx = cx ?? v.x + v.w / 2; cy = cy ?? v.y + v.h / 2; return { x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k, w: nw, h: v.h * k }; });
  }
  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const onWheel = (e) => { e.preventDefault(); const [x, y] = toSvg(e); zoom(e.deltaY < 0 ? 0.8 : 1.25, x, y); };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  });
  function pick(e) {
    if (isCty) { const t = document.elementFromPoint(e.clientX, e.clientY); return t && t.dataset && t.dataset.cty ? t.dataset.cty : null; }
    const [x, y, k] = toSvg(e);
    let best = 1e9, id = null;
    for (const o of pool) { const d = Math.hypot(o.xy[0] - x, o.xy[1] - y); if (d < best) { best = d; id = o.id; } }
    return best < 22 * k ? id : null;
  }
  const onDown = (e) => { if (e.target.closest('button')) return; drag.current = { x: e.clientX, y: e.clientY, vb, moved: false }; };
  const onMove = (e) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.hypot(dx, dy) > 6) d.moved = true;
    if (d.moved) { const [, , k] = toSvg(e); setVb({ ...d.vb, x: d.vb.x - dx * k, y: d.vb.y - dy * k }); }
  };
  const onUp = (e) => {
    const d = drag.current; drag.current = null; if (!d || d.moved || isPyq) return;
    const id = pick(e);
    if (mode === 'learn') { if (id) setFact(id); return; }
    if (mode === 'pin') answer(id);
  };

  if (!data) return <Shell><div style={{ ...card, padding: 24 }}>Loading the map…</div></Shell>;

  const s = Math.max(0.35, Math.min(1.2, vb.w / 600));
  const fillFor = (id) => {
    if (g && g.res && g.res[id]) return C[g.res[id]];
    if (g && g.reveal && id === target) return C.reveal;
    if (g && g.wrong === id) return C.wrong;
    if (mode === 'name' && id === target) return '#2448C8';
    if (mode === 'learn' && fact === id) return '#2448C8';
    return null;
  };
  const pyqHot = isPyq && g && g.pick != null ? (pyqs[g.order[g.i]]?.m || []) : [];
  const showNames = mode === 'learn' || (g && g.q && g.i >= g.q.length);
  const done = g && g.q && g.i >= g.q.length;
  const first = g && g.res ? Object.values(g.res).filter((r) => r === 'first').length : 0;
  const answered = g && g.res ? Object.keys(g.res).length : 0;
  const pct = answered ? Math.round((first / answered) * 100) + '%' : '—';

  return (
    <Shell>
      <div style={{ fontSize: 14, color: '#5F6A7D' }}><a href="/prelims/map-practice">Map Practice</a> · World</div>
      <h1 style={{ margin: '6px 0 0', ...head, fontSize: 34, letterSpacing: '-0.02em' }}>South America — find it on the map</h1>
      <p style={{ margin: '6px 0 0', color: '#556175', maxWidth: 720 }}>Lakes, peaks and volcanoes, highlands, volcanoes in the news and the UPSC PYQs on this region. Every answer opens a card with the facts and the exam trap.</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 18 }}>
        {[...new Set(data.decks.map((d) => d.u))].map((u) => (
          <div key={u} style={{ ...card, borderRadius: 14, padding: '10px 12px', flex: '1 1 200px' }}>
            <div style={{ fontSize: 11, letterSpacing: '0.1em', fontWeight: 700, color: '#2448C8', marginBottom: 6 }}>{u.toUpperCase()}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {data.decks.filter((d) => d.u === u).map((d) => <button key={d.k} onClick={() => { setDeckK(d.k); if (d.kind === 'pyq') setMode('quiz'); else if (mode === 'quiz') setMode('pin'); }} style={tab(d.k === deckK)}>{d.n}</button>)}
            </div>
          </div>
        ))}
      </div>
      {!isPyq ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 14, color: '#556175' }}>Mode</span>
          {[['pin', 'Pin it'], ['name', 'Name it'], ['learn', 'Learn']].map(([k, n]) => <button key={k} onClick={() => setMode(k)} style={tab(mode === k)}>{n}</button>)}
        </div>
      ) : null}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 18, alignItems: 'flex-start' }}>
        <div style={{ flex: '1.3 1 420px', minWidth: 0 }}>
          <div ref={boxRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={() => (drag.current = null)}
            style={{ position: 'relative', background: '#E8EEFD', border: '1px solid #E2E6EF', borderRadius: 20, overflow: 'hidden', aspectRatio: '3 / 4', maxHeight: '82vh', touchAction: 'none', userSelect: 'none' }}>
            <div style={{ position: 'absolute', right: 10, top: 10, display: 'flex', flexDirection: 'column', gap: 6, zIndex: 2 }}>
              <button aria-label="Zoom in" onClick={() => zoom(0.6)} style={zbtn}>+</button>
              <button aria-label="Zoom out" onClick={() => zoom(1 / 0.6)} style={zbtn}>−</button>
              <button aria-label="Reset view" onClick={() => setVb(VB0)} style={{ ...zbtn, fontSize: 12 }}>Reset</button>
            </div>
            <svg viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} role="img" aria-label="Map of South America for practice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: 'crosshair' }}>
              {data.geo.ctx.map((d, i) => <path key={i} d={d} fill="#F1F3F8" />)}
              {data.geo.countries.map((c) => {
                const f = isCty ? fillFor(c.id) : null;
                return <path key={c.id} d={c.d} data-cty={c.id} fill={f || '#FFFFFF'} stroke="#B8C3D9" strokeWidth={0.8} vectorEffect="non-scaling-stroke" className={isCty && mode !== 'name' ? 'mq' : ''} />;
              })}
              {[[data.geo.eq, 'Equator'], [data.geo.tc, 'Tropic of Capricorn']].map(([y, n]) => (
                <g key={n}><line x1={-200} x2={800} y1={y} y2={y} stroke="#556175" strokeDasharray="4 4" strokeWidth={1} vectorEffect="non-scaling-stroke" opacity={0.5} />
                  <text x={vb.x + 6 * s} y={y - 4 * s} fontSize={12 * s} fill="#556175">{n}</text></g>
              ))}
              {isCty && showNames ? data.geo.countries.map((c) => <text key={c.id} x={(c.l || c.c)[0]} y={(c.l || c.c)[1]} fontSize={12 * s} fontWeight={600} fill="#0F1B2D" textAnchor="middle" style={{ pointerEvents: 'none' }}>{data.countries[c.id].n}</text>) : null}
              {!isCty && !isPyq ? pool.map((o) => {
                const f = fillFor(o.id);
                const r = (o.reg ? 9 : 5.5) * s * 1.4 * ((mode === 'name' && o.id === target) || (g && g.reveal && o.id === target) ? 1.6 : 1);
                return <circle key={o.id} cx={o.xy[0]} cy={o.xy[1]} r={r} fill={f || (o.reg ? 'rgba(255,255,255,.5)' : '#FFFFFF')} stroke="#2448C8" strokeWidth={2} strokeDasharray={o.reg ? '3 2' : undefined} vectorEffect="non-scaling-stroke" />;
              }) : null}
              {!isCty && !isPyq ? pool.filter((o) => showNames || (g && g.res && g.res[o.id])).map((o) => (
                <text key={'t' + o.id} x={o.xy[0] + 8 * s} y={o.xy[1] + 4 * s} fontSize={12 * s} fontWeight={600} fill="#0F1B2D" stroke="#FFFFFF" strokeWidth={3 * s} paintOrder="stroke" style={{ pointerEvents: 'none' }}>{o.n}</text>
              )) : null}
              {pyqHot.map((id) => { const o = data.byId[id]; return <g key={id}><circle cx={o.xy[0]} cy={o.xy[1]} r={8} fill="#2448C8" stroke="#FFFFFF" strokeWidth={2} /><text x={o.xy[0] + 11} y={o.xy[1] + 4} fontSize={12} fontWeight={600} fill="#0F1B2D" stroke="#FFFFFF" strokeWidth={3} paintOrder="stroke">{o.n}</text></g>; })}
            </svg>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 12, color: '#3D4A5F', marginTop: 8 }}>
            {[['First try', C.first], ['After a wrong click', C.late], ['Shown after 3 misses', C.reveal], ['Missed', C.missed]].map(([n, c]) => <span key={n} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: c }} />{n}</span>)}
            <span>Scroll or +/− to zoom, drag to pan. Dashed rings are regions.</span>
          </div>
        </div>

        <div style={{ flex: '1 1 300px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {isPyq ? <PyqPanel pyqs={pyqs} g={g} setG={setG} setFact={setFact} start={start} onDone={(ok, n) => record({ t: Date.now(), deck: 'pyq', mode: 'quiz', n, first: ok, late: 0, miss: n - ok, missed: [], secs, pct: Math.round((ok / n) * 100) }, {})} /> : mode === 'learn' ? (
            <div style={{ background: '#2448C8', color: '#FFFFFF', borderRadius: 18, padding: 22 }}>
              <div style={{ fontSize: 12, letterSpacing: '0.08em', fontWeight: 600, opacity: 0.85 }}>LEARN</div>
              <div style={{ ...head, fontSize: 26, fontWeight: 700, marginTop: 6 }}>Tap any {isCty ? 'country' : 'pin'} to read its card</div>
              <div style={{ fontSize: 14, marginTop: 8, opacity: 0.9 }}>Then switch to Pin it to test yourself.</div>
            </div>
          ) : g && g.q && !done && (mode === 'pin' || g.opts) ? (
            <div style={{ background: '#2448C8', color: '#FFFFFF', borderRadius: 18, padding: 22 }}>
              <div style={{ fontSize: 12, letterSpacing: '0.08em', fontWeight: 600, opacity: 0.85 }}>{mode === 'pin' ? 'CLICK ON' : 'WHAT IS HIGHLIGHTED?'} · {g.i + 1} OF {g.q.length}</div>
              {mode === 'pin' ? <div style={{ ...head, fontSize: 30, fontWeight: 700, marginTop: 6, lineHeight: 1.15 }}>{nameOf(target)}</div> : (
                <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
                  {g.opts.map((id) => {
                    const wrong = g.wrong === id || (g.tried || []).includes(id);
                    const rev = g.reveal && id === target;
                    return <button key={id} onClick={() => answer(id)} style={{ textAlign: 'left', minHeight: 44, borderRadius: 10, padding: '10px 12px', fontSize: 15, border: '1px solid #FFFFFF', background: rev ? '#E8A33D' : '#FFFFFF', color: wrong ? '#7C4DDB' : '#0F1B2D', textDecoration: wrong && !rev ? 'line-through' : 'none' }}>{nameOf(id)}</button>;
                  })}
                </div>
              )}
              <div style={{ fontSize: 14, marginTop: 10, opacity: 0.92, minHeight: 20 }}>{msg}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
                <button onClick={() => { setG({ ...g, tries: 3, reveal: true }); setMsg('It is highlighted in amber. ' + (mode === 'pin' ? 'Click it to continue.' : 'Pick it to continue.')); }} style={ghost}>Show me</button>
                <button onClick={() => start()} style={ghost}>Restart</button>
              </div>
            </div>
          ) : g && g.q && done ? (
            <div style={{ background: '#2448C8', color: '#FFFFFF', borderRadius: 18, padding: 22 }}>
              <div style={{ fontSize: 12, letterSpacing: '0.08em', fontWeight: 600, opacity: 0.85 }}>ROUND COMPLETE · {fmt(secs)}</div>
              <div style={{ ...head, fontSize: 44, fontWeight: 700, marginTop: 4 }}>{pct}</div>
              <div style={{ fontSize: 14, opacity: 0.9 }}>{first} of {g.q.length} on the first try</div>
              {g.missed.length ? <div style={{ fontSize: 14, marginTop: 8 }}>Missed: {g.missed.map(nameOf).join(', ')}</div> : null}
              <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
                {g.missed.length ? <button onClick={() => start(g.missed)} style={{ ...ghost, background: '#FFFFFF', color: '#2448C8' }}>Replay missed</button> : null}
                <button onClick={() => start()} style={ghost}>Play again</button>
              </div>
            </div>
          ) : null}
          {!isPyq && mode !== 'learn' && g && g.q ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
              {[['Score', pct], ['Done', g.i + ' / ' + g.q.length], ['Time', fmt(secs)]].map(([n, v]) => <div key={n} style={{ ...card, borderRadius: 14, padding: 12 }}><div style={{ fontSize: 12, color: '#5F6A7D' }}>{n}</div><div style={{ ...head, fontSize: 22, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{v}</div></div>)}
            </div>
          ) : null}
          {!isPyq && mode !== 'learn' && g && g.q ? (
            <div style={{ fontSize: 13, color: '#3D4A5F', display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <span><b style={{ color: '#2448C8' }}>{first}</b> first try</span>
              <span><b style={{ color: '#1B379C' }}>{Object.values(g.res).filter((r) => r === 'late').length}</b> after a wrong click</span>
              <span><b style={{ color: '#556175' }}>{g.missed.length}</b> missed</span>
            </div>
          ) : null}
          <div id="flashcard"><Flashcard key={fact || 'none'} data={data} id={fact} /></div>
        </div>
      </div>

      <ProgressPanel store={store} deck={deck} items={isPyq ? null : pool} nameOf={nameOf}
        onPick={(id) => { setFact(id); setTimeout(() => document.getElementById('flashcard')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); }}
        onDrill={(ids) => { if (mode === 'learn') { pending.current = ids; setMode('pin'); } else start(ids); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        onReset={() => { const e = { runs: [], places: {} }; saveStore(e); setStore(e); }} />

      <FactTable data={data} deck={deck} pool={pool} pyqs={pyqs} isCty={isCty} isPyq={isPyq} />
    </Shell>
  );
}

const zbtn = { width: 44, height: 44, borderRadius: 10, border: '1px solid #CBD2DF', background: '#FFFFFF', color: '#0F1B2D', fontSize: 20 };
const ghost = { minHeight: 44, borderRadius: 10, padding: '10px 14px', fontSize: 14, fontWeight: 600, background: 'transparent', color: '#FFFFFF', border: '1px solid rgba(255,255,255,.7)' };

function PyqPanel({ pyqs, g, setG, setFact, start, onDone }) {
  if (!pyqs.length || !g || !g.order) return <div style={{ ...card, padding: 20 }}>Loading the questions…</div>;
  if (g.i >= g.order.length) return (
    <div style={{ background: '#2448C8', color: '#FFFFFF', borderRadius: 18, padding: 22 }}>
      <div style={{ fontSize: 12, letterSpacing: '0.08em', fontWeight: 600, opacity: 0.85 }}>PYQ ROUND COMPLETE</div>
      <div style={{ ...head, fontSize: 44, fontWeight: 700 }}>{g.ok} / {g.order.length}</div>
      <button onClick={() => start()} style={{ ...ghost, marginTop: 12 }}>Play again</button>
    </div>
  );
  const p = pyqs[g.order[g.i]], q = p.src, ans = L.indexOf(q.ans);
  return (
    <div style={{ ...card, padding: 20 }}>
      <div style={{ fontSize: 13, color: '#556175' }}>UPSC Prelims {p.year} · Q{p.q} · {g.i + 1} of {g.order.length} · {g.ok} right</div>
      <div style={{ marginTop: 8, fontSize: 15, lineHeight: 1.55, whiteSpace: 'pre-line', fontWeight: 500 }}>{q.text}</div>
      <div style={{ display: 'grid', gap: 8, marginTop: 12 }}>
        {q.opts.map((o, i) => {
          const picked = g.pick != null;
          const right = picked && i === ans, wrong = picked && i === g.pick && i !== ans;
          return <button key={i} onClick={() => { if (picked) return; setG({ ...g, pick: i, ok: g.ok + (i === ans ? 1 : 0) }); if (p.m[0]) setFact(p.m[0]); }}
            style={{ textAlign: 'left', minHeight: 44, borderRadius: 10, padding: '10px 12px', fontSize: 15, background: right ? '#E8EEFD' : wrong ? '#F1EBFE' : '#FFFFFF', color: right ? '#1B379C' : wrong ? '#5B2DB0' : '#0F1B2D', border: '1px solid ' + (right ? '#2448C8' : wrong ? '#7C4DDB' : '#CBD2DF'), textDecoration: wrong ? 'line-through' : 'none', fontWeight: right ? 600 : 400 }}>({L[i]}) {o}</button>;
        })}
      </div>
      {g.pick != null ? (
        <div style={{ marginTop: 12, fontSize: 14, lineHeight: 1.55 }}>
          <b>{g.pick === ans ? 'Right.' : 'Answer (' + q.ans + ').'}</b> {p.e}
          <div><button onClick={() => { if (g.i + 1 >= g.order.length) onDone(g.ok, g.order.length); setG({ ...g, i: g.i + 1, pick: null }); setFact(null); }} style={{ ...tab(true), marginTop: 12 }}>Next question</button></div>
        </div>
      ) : null}
    </div>
  );
}

function FactTable({ data, deck, pool, pyqs, isCty, isPyq }) {
  if (!deck) return null;
  const th = { textAlign: 'left', padding: 8, color: '#556175', fontWeight: 600, borderBottom: '1px solid #E2E6EF', fontSize: 13 };
  const td = { padding: 8, borderBottom: '1px solid #E2E6EF', verticalAlign: 'top', fontSize: 14 };
  let headRow, rows;
  if (isPyq) {
    headRow = ['Year', 'Question', 'Answer', 'Why'];
    rows = pyqs.map((p) => [`UPSC ${p.year} Q${p.q}`, p.src.text, '(' + p.src.ans + ') ' + p.src.opts[L.indexOf(p.src.ans)], p.e]);
  } else if (isCty) {
    headRow = ['Country', 'Capital', 'Key facts'];
    rows = data.geo.countries.map((c) => data.countries[c.id]).sort((a, b) => a.n.localeCompare(b.n)).map((c) => [c.n, c.cap, c.f.join(' · ')]);
  } else {
    headRow = ['Place', 'Where', 'Type', 'Key facts', 'Exam trap'];
    rows = pool.slice().sort((a, b) => a.xy[1] - b.xy[1]).map((o) => [o.n + (o.tag ? ' · ' + o.tag : ''), o.w, o.ty, o.f.join(' · '), o.t || '']);
  }
  return (
    <section style={{ marginTop: 28 }}>
      <h2 style={{ margin: 0, fontSize: 24 }}>Fact table — {deck.n}</h2>
      {deck.k === 'news' ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
          {[['Northern Volcanic Zone', 'Colombia, Ecuador: Puracé, Ruiz, Reventador, Cotopaxi, Tungurahua, Sangay'], ['Central Volcanic Zone', 'S Peru, N Chile: Sabancaya, Ubinas, Misti, Lascar, Llullaillaco, Ojos del Salado'], ['Southern Volcanic Zone', 'Central Chile–Argentina: Planchón-Peteroa, Longaví, Chillán, Villarrica'], ['Type trap', 'All Andean ones are subduction (Nazca Plate). Fernandina (Galápagos) is a hotspot. Gaps between zones are flat-slab, with no volcanoes.']].map(([h, b]) => (
            <div key={h} style={{ ...card, borderRadius: 14, padding: 14, flex: '1 1 220px', fontSize: 14 }}><b>{h}</b><br />{b}</div>
          ))}
        </div>
      ) : null}
      <div style={{ ...card, marginTop: 12, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
          <thead><tr>{headRow.map((h) => <th key={h} style={th}>{h}</th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{ ...td, fontWeight: j === 0 ? 600 : 400, whiteSpace: j === 1 && isPyq ? 'pre-line' : 'normal' }}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p style={{ fontSize: 12, color: '#5F6A7D' }}>Volcano news as of early December 2026 — alert levels change fast, so re-check before the exam. PYQ wording is read from the UPSC Prelims depth map. World map outline: Natural Earth (not used for India boundaries).</p>
    </section>
  );
}

function Shell({ children }) {
  return (
    <div style={{ background: '#F6F7FB', color: '#0F1B2D', fontFamily: 'Inter,system-ui,sans-serif', minHeight: '100vh', display: 'flex', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 240px', maxWidth: '100%' }}><Sidebar active="World Maps" /></div>
      <main style={{ flex: '999 1 560px', minWidth: 0, padding: '32px clamp(16px, 4vw, 40px)', boxSizing: 'border-box' }}>{children}</main>
    </div>
  );
}

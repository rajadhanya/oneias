// @ts-nocheck
'use client';
// Flashcard (picture + locator map, tap to flip) and round-history helpers for the South America map game.
import React, { useState } from 'react';

const card = { background: '#FFFFFF', border: '1px solid #E2E6EF', borderRadius: 18 };
const head = { fontFamily: "'Space Grotesk', Inter, sans-serif" };

// ---------- which picture to draw ----------
export function kindOf(o) {
  const t = (o.ty || '').toLowerCase();
  if (t === 'capital') return 'capital';
  if (/tepui/.test(t)) return 'tepui';
  if (/waterfall/.test(t)) return 'falls';
  if (/volcan/.test(t) && !/origin/.test(t)) return 'volcano';
  if (/peak|granite/.test(t)) return 'peak';
  if (/salt flat|salt-flat|salar|salt lake/.test(t)) return 'salt';
  if (/reservoir/.test(t)) return 'dam';
  if (/lagoon|lake|bay/.test(t)) return 'lake';
  if (/plateau|escarpment/.test(t)) return 'plateau';
  if (/desert/.test(t)) return 'desert';
  if (/grassland/.test(t)) return 'grass';
  if (/forest/.test(t)) return 'forest';
  if (/wetland/.test(t)) return 'wetland';
  if (/current/.test(t)) return 'current';
  if (/estuary/.test(t)) return 'estuary';
  return 'peak';
}
const KIND_LABEL = { capital: 'Capital city', tepui: 'Table mountain', falls: 'Waterfall', volcano: 'Volcano', peak: 'Mountain peak', salt: 'Salt flat / salt lake', dam: 'Reservoir behind a dam', lake: 'Lake / lagoon', plateau: 'Plateau / highland', desert: 'Desert', grass: 'Grassland', forest: 'Forest', wetland: 'Wetland', current: 'Ocean current', estuary: 'Estuary' };

const SKY = '#EEF2FB', ROCK = '#556175', ROCK2 = '#8792A6', WATER = '#8FA6E8', DEEP = '#2448C8', SNOW = '#FFFFFF', LAND = '#D9DEE8', SAND = '#E7DFC9', VEG = '#9FB08A', VEG2 = '#6F8A6A';
function Scene({ kind }) {
  const s = {
    volcano: <>
      <circle cx="150" cy="22" r="10" fill="#CBD2DF" /><circle cx="164" cy="14" r="13" fill="#DDE2EC" /><circle cx="140" cy="10" r="8" fill="#DDE2EC" />
      <polygon points="30,130 108,44 132,44 210,130" fill={ROCK} /><polygon points="96,58 108,44 132,44 144,58 132,64 120,56 108,64" fill={SNOW} />
      <rect x="0" y="126" width="240" height="14" fill={ROCK2} />
    </>,
    peak: <>
      <polygon points="0,130 70,50 140,130" fill={ROCK2} /><polygon points="60,130 150,28 240,130" fill={ROCK} />
      <polygon points="130,50 150,28 170,50 158,46 150,54 142,46" fill={SNOW} /><polygon points="58,62 70,50 82,62 70,58" fill={SNOW} />
      <rect x="0" y="126" width="240" height="14" fill={LAND} />
    </>,
    tepui: <>
      <path d="M40,130 L62,52 L178,52 L200,130 Z" fill={ROCK} /><rect x="62" y="46" width="116" height="10" rx="3" fill={VEG2} />
      <ellipse cx="190" cy="40" rx="30" ry="8" fill="#FFFFFF" opacity=".9" /><rect x="0" y="126" width="240" height="14" fill={VEG} />
    </>,
    falls: <>
      <path d="M30,130 L52,40 L188,40 L210,130 Z" fill={ROCK} /><rect x="52" y="34" width="136" height="9" rx="3" fill={VEG2} />
      <rect x="112" y="40" width="10" height="84" fill={SNOW} opacity=".95" /><ellipse cx="117" cy="126" rx="34" ry="7" fill={WATER} />
      <rect x="0" y="130" width="240" height="10" fill={VEG} />
    </>,
    lake: <>
      <polygon points="0,90 50,50 100,90" fill={ROCK2} /><polygon points="120,92 180,40 240,92" fill={ROCK} /><polygon points="166,52 180,40 194,52 180,48" fill={SNOW} />
      <rect x="0" y="88" width="240" height="52" fill={LAND} /><ellipse cx="120" cy="112" rx="96" ry="20" fill={WATER} />
      <path d="M70,110 h22 M130,116 h28 M104,104 h16" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </>,
    dam: <>
      <rect x="0" y="70" width="240" height="70" fill={LAND} /><rect x="0" y="78" width="130" height="40" fill={WATER} />
      <polygon points="128,64 146,64 158,124 120,124" fill="#9AA4B5" /><rect x="158" y="112" width="82" height="10" fill={WATER} />
      <path d="M150,96 q8,10 14,18" stroke="#FFFFFF" strokeWidth="3" fill="none" />
    </>,
    salt: <>
      <polygon points="0,84 60,44 120,84" fill={ROCK2} /><polygon points="110,84 180,36 240,84" fill={ROCK} />
      <rect x="0" y="82" width="240" height="58" fill="#F7F8FB" />
      <path d="M10,100 l30,-6 l28,10 l34,-8 l30,8 l36,-6 l30,8 l32,-6 M20,124 l26,-10 l30,8 l40,-10 l30,10 l36,-10 l30,8" stroke="#CBD2DF" strokeWidth="1.5" fill="none" />
    </>,
    plateau: <>
      <rect x="0" y="118" width="240" height="22" fill={VEG} /><path d="M10,120 L40,62 L200,62 L230,120 Z" fill={ROCK2} />
      <rect x="40" y="56" width="160" height="10" rx="3" fill={VEG2} /><path d="M30,90 h180 M20,105 h200" stroke={ROCK} strokeWidth="2" opacity=".5" />
    </>,
    desert: <>
      <circle cx="190" cy="30" r="14" fill="#F3E2B3" /><path d="M0,100 Q60,70 120,100 T240,96 V140 H0 Z" fill={SAND} />
      <path d="M0,120 Q70,96 140,120 T240,118 V140 H0 Z" fill="#D9CDAE" />
    </>,
    grass: <>
      <path d="M0,96 Q80,80 160,96 T240,92 V140 H0 Z" fill={VEG} /><path d="M0,116 Q90,104 180,118 T240,112 V140 H0 Z" fill={VEG2} />
      {[30, 70, 110, 150, 190].map((x) => <path key={x} d={`M${x},100 l-4,-12 M${x},100 l0,-14 M${x},100 l4,-12`} stroke={VEG2} strokeWidth="2" />)}
    </>,
    forest: <>
      <rect x="0" y="110" width="240" height="30" fill={VEG2} />
      {[20, 56, 92, 128, 164, 200, 38, 110, 182].map((x, i) => <g key={i}><rect x={x - 3} y={i > 5 ? 96 : 90} width="6" height="24" fill="#6B5A44" /><circle cx={x} cy={i > 5 ? 92 : 80} r={i > 5 ? 16 : 20} fill={i % 2 ? VEG2 : '#5C7A5E'} /></g>)}
    </>,
    wetland: <>
      <rect x="0" y="80" width="240" height="60" fill={VEG} /><ellipse cx="70" cy="108" rx="50" ry="12" fill={WATER} /><ellipse cx="172" cy="122" rx="56" ry="11" fill={WATER} />
      {[24, 130, 210, 112].map((x) => <path key={x} d={`M${x},104 v-20 M${x + 5},104 v-14 M${x - 5},104 v-16`} stroke={VEG2} strokeWidth="2" />)}
    </>,
    current: <>
      <rect x="0" y="40" width="240" height="100" fill={WATER} /><rect x="0" y="0" width="240" height="40" fill={SKY} />
      {[60, 90, 120].map((y, i) => <path key={y} d={`M${20 + i * 10},${y} h160 l-12,-8 m12,8 l-12,8`} stroke={DEEP} strokeWidth="4" fill="none" strokeLinecap="round" />)}
      <path d="M0,40 Q30,34 60,40 T120,40 T180,40 T240,40" stroke="#FFFFFF" strokeWidth="2" fill="none" />
    </>,
    estuary: <>
      <rect x="0" y="0" width="240" height="140" fill={LAND} /><path d="M0,60 Q60,64 110,50 Q170,40 240,10 V140 Q170,120 110,100 Q60,90 0,80 Z" fill={WATER} />
      <rect x="200" y="0" width="40" height="140" fill={WATER} />
    </>,
    capital: <>
      <rect x="0" y="118" width="240" height="22" fill={LAND} />
      {[[24, 70], [58, 50], [92, 86], [126, 40], [160, 64], [194, 80]].map(([x, h], i) => <rect key={i} x={x} y={118 - h} width="28" height={h} fill={i % 2 ? ROCK : ROCK2} />)}
      <path d="M126,78 q14,-26 28,0 Z" fill="#CBD2DF" />
    </>,
  };
  return (
    <svg viewBox="0 0 240 140" role="img" aria-label={KIND_LABEL[kind]} style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 12, background: SKY }}>
      {s[kind]}
    </svg>
  );
}

function Locator({ data, xy, cty }) {
  return (
    <svg viewBox="60 -10 500 800" role="img" aria-label="Where it is in South America" style={{ width: '100%', height: '100%', maxHeight: 170, display: 'block', background: '#E8EEFD', borderRadius: 12 }}>
      {data.geo.countries.map((c) => <path key={c.id} d={c.d} fill={cty === c.id ? '#2448C8' : '#FFFFFF'} stroke="#CBD2DF" strokeWidth="1.5" />)}
      {xy ? <><circle cx={xy[0]} cy={xy[1]} r="26" fill="#2448C8" opacity=".18" /><circle cx={xy[0]} cy={xy[1]} r="11" fill="#2448C8" stroke="#FFFFFF" strokeWidth="4" /></> : null}
    </svg>
  );
}

// ---------- flashcard ----------
export function Flashcard({ data, id }) {
  const [flip, setFlip] = useState(false);
  if (!id) return <div style={{ ...card, padding: 18, color: '#556175', fontSize: 14 }}>After each answer a flashcard opens here: a picture of the place and where it is. Tap it to flip to the explanation.</div>;
  const c = data.countries[id] && !data.byId[id] ? data.countries[id] : null;
  const o = c ? null : data.byId[id];
  const name = c ? c.n : o.n;
  const sub = c ? 'Capital: ' + c.cap : o.w + ' · ' + o.ty;
  const facts = c ? c.f : o.f;
  const kind = c ? null : kindOf(o);
  const face = { gridArea: '1 / 1', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', ...card, padding: 16, minWidth: 0 };
  return (
    <button onClick={() => setFlip(!flip)} aria-label={flip ? 'Show the picture side' : 'Show the explanation'} style={{ all: 'unset', cursor: 'pointer', display: 'block', perspective: 1200, width: '100%' }}>
      <div style={{ display: 'grid', transition: 'transform .5s', transformStyle: 'preserve-3d', transform: flip ? 'rotateY(180deg)' : 'none' }}>
        <div style={face}>
          <div style={{ display: 'grid', gridTemplateColumns: c ? '1fr' : 'minmax(0,1.6fr) minmax(0,1fr)', gap: 10, alignItems: 'stretch' }}>
            {kind ? <Scene kind={kind} /> : null}
            <div style={{ height: c ? 200 : 'auto' }}><Locator data={data} xy={o ? o.xy : null} cty={c ? id : null} /></div>
          </div>
          <div style={{ fontSize: 12, color: '#2448C8', fontWeight: 600, marginTop: 10, letterSpacing: '0.06em' }}>{(c ? 'COUNTRY' : KIND_LABEL[kind].toUpperCase())}{o && o.tag ? ' · ' + o.tag.toUpperCase() : ''}</div>
          <h3 style={{ ...head, margin: '2px 0 0', fontSize: 24, color: '#0F1B2D' }}>{name}</h3>
          <div style={{ color: '#556175', fontSize: 14 }}>{sub}</div>
          <div style={{ fontSize: 14, marginTop: 8, color: '#0F1B2D' }}>{facts[0]}</div>
          <div style={{ fontSize: 13, color: '#2448C8', marginTop: 10, fontWeight: 600 }}>Tap to see the full explanation</div>
        </div>
        <div style={{ ...face, transform: 'rotateY(180deg)' }}>
          <div style={{ fontSize: 12, color: '#2448C8', fontWeight: 600, letterSpacing: '0.06em' }}>EXPLANATION</div>
          <h3 style={{ ...head, margin: '2px 0 0', fontSize: 22, color: '#0F1B2D' }}>{name}</h3>
          <div style={{ color: '#556175', fontSize: 14, margin: '2px 0 8px' }}>{c ? 'Capital: ' + c.cap + ' · ' + c.lang + (c.terr ? ' · ' + c.terr : '') : sub}</div>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14, lineHeight: 1.55, color: '#0F1B2D' }}>{facts.map((x, i) => <li key={i}>{x}</li>)}</ul>
          {o && o.t ? <div style={{ marginTop: 10, background: '#F1EBFE', color: '#5B2DB0', borderRadius: 10, padding: '8px 12px', fontSize: 14 }}><b>Exam trap:</b> {o.t}</div> : null}
          <div style={{ fontSize: 13, color: '#2448C8', marginTop: 10, fontWeight: 600 }}>Tap to flip back</div>
        </div>
      </div>
    </button>
  );
}

// ---------- round history (this browser only) ----------
const KEY = 'oneias:map:south-america:v1';
export function loadStore() {
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.runs) return s; } catch (e) {}
  return { runs: [], places: {} };
}
export function saveStore(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
export function addRun(store, run, res) {
  const places = { ...store.places };
  for (const [id, r] of Object.entries(res || {})) {
    const p = { ...(places[id] || { seen: 0, first: 0, late: 0, miss: 0 }) };
    p.seen++; if (r === 'first') p.first++; else if (r === 'late') p.late++; else p.miss++;
    places[id] = p;
  }
  return { runs: [...store.runs, run].slice(-300), places };
}

const fmt = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
const when = (t) => { const d = new Date(t); return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }); };
const MODE = { pin: 'Pin it', name: 'Name it', quiz: 'PYQ quiz' };

export function ProgressPanel({ store, deck, items, nameOf, onPick, onDrill, onReset }) {
  const [sure, setSure] = useState(false);
  const runs = store.runs.filter((r) => r.deck === deck.k);
  const box = { ...card, padding: 18 };
  if (!runs.length) return (
    <section style={{ marginTop: 28 }}>
      <h2 style={{ margin: 0, fontSize: 24 }}>Your progress — {deck.n}</h2>
      <div style={{ ...box, marginTop: 12, color: '#556175', fontSize: 14 }}>No rounds yet. Finish one round of {deck.n} and your score, time and missed places are saved here.</div>
    </section>
  );
  const best = Math.max(...runs.map((r) => r.pct)), last = runs[runs.length - 1], prev = runs[runs.length - 2];
  const avgT = Math.round(runs.reduce((a, r) => a + r.secs, 0) / runs.length);
  const recent = runs.slice(-12);
  const stats = items ? items.map((o) => ({ o, p: store.places[o.id] })) : [];
  const rate = (p) => (p && p.seen ? p.first / p.seen : null);
  const weak = stats.filter((x) => x.p && x.p.seen && rate(x.p) < 1).sort((a, b) => rate(a.p) - rate(b.p)).slice(0, 6);
  const shade = (r) => r == null ? ['#EEF1F7', '#556175'] : r >= 0.8 ? ['#2448C8', '#FFFFFF'] : r >= 0.5 ? ['#C9D6FA', '#1B379C'] : ['#F1EBFE', '#5B2DB0'];
  const kpi = (label, value, note) => <div style={{ ...card, borderRadius: 14, padding: 12, flex: '1 1 130px' }}><div style={{ fontSize: 12, color: '#5F6A7D' }}>{label}</div><div style={{ ...head, fontSize: 24, fontWeight: 700 }}>{value}</div>{note ? <div style={{ fontSize: 12, color: '#556175' }}>{note}</div> : null}</div>;
  const diff = prev ? last.pct - prev.pct : null;
  return (
    <section style={{ marginTop: 28 }}>
      <h2 style={{ margin: 0, fontSize: 24 }}>Your progress — {deck.n}</h2>
      <p style={{ margin: '4px 0 0', color: '#556175', fontSize: 14 }}>Saved in this browser only, so it shows on this device. Score = places found on the first try.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
        {kpi('Rounds played', runs.length)}
        {kpi('Last round', last.pct + '%', diff == null ? 'first round' : (diff >= 0 ? '+' : '−') + Math.abs(diff) + ' points vs the round before')}
        {kpi('Best', best + '%')}
        {kpi('Average time', fmt(avgT))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 14 }}>
        <div style={{ ...box, flex: '1.2 1 320px', minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 15 }}>Score in your last {recent.length} rounds</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 140, marginTop: 12, borderBottom: '1px solid #E2E6EF' }}>
            {recent.map((r, i) => (
              <div key={i} title={when(r.t) + ' · ' + r.pct + '%'} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%' }}>
                <div style={{ fontSize: 11, color: '#3D4A5F', marginBottom: 2 }}>{r.pct}</div>
                <div style={{ width: '100%', maxWidth: 34, height: Math.max(3, r.pct) + '%', background: i === recent.length - 1 ? '#2448C8' : '#8FA6E8', borderRadius: '6px 6px 0 0' }} />
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, color: '#5F6A7D', marginTop: 6 }}>Oldest on the left, latest in dark blue.</div>
        </div>
        {items ? (
          <div style={{ ...box, flex: '1 1 280px', minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Needs work</div>
            {weak.length ? <>
              <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 14, lineHeight: 1.7 }}>{weak.map(({ o, p }) => <li key={o.id}><button onClick={() => onPick(o.id)} style={{ all: 'unset', cursor: 'pointer', color: '#2448C8', fontWeight: 600 }}>{o.n}</button> — first try {p.first} of {p.seen}</li>)}</ul>
              <button onClick={() => onDrill(weak.map((x) => x.o.id))} style={{ marginTop: 12, minHeight: 44, borderRadius: 10, padding: '10px 14px', fontSize: 14, fontWeight: 600, background: '#2448C8', color: '#FFFFFF', border: 0 }}>Practise these {weak.length}</button>
            </> : <div style={{ fontSize: 14, color: '#556175', marginTop: 8 }}>Every place you have played so far was found on the first try.</div>}
          </div>
        ) : null}
      </div>

      {items ? (
        <div style={{ ...box, marginTop: 14 }}>
          <div style={{ fontWeight: 600, fontSize: 15 }}>Every place — first-try record</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
            {stats.map(({ o, p }) => { const [bg, fg] = shade(rate(p)); return <button key={o.id} onClick={() => onPick(o.id)} style={{ minHeight: 44, borderRadius: 10, padding: '8px 12px', fontSize: 13, background: bg, color: fg, border: '1px solid ' + (bg === '#EEF1F7' ? '#E2E6EF' : bg) }}>{o.n}<span style={{ display: 'block', fontSize: 11, opacity: 0.85 }}>{p ? p.first + ' / ' + p.seen + ' first try' : 'not played'}</span></button>; })}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 12, color: '#3D4A5F', marginTop: 10 }}>
            {[['#2448C8', '80% or more'], ['#C9D6FA', '50–79%'], ['#F1EBFE', 'under 50%'], ['#EEF1F7', 'not played']].map(([c, n]) => <span key={n} style={{ display: 'flex', gap: 6, alignItems: 'center' }}><span style={{ width: 12, height: 12, borderRadius: 3, background: c, border: '1px solid #E2E6EF' }} />{n}</span>)}
          </div>
        </div>
      ) : null}

      <div style={{ ...card, marginTop: 14, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 620, fontSize: 14 }}>
          <thead><tr>{['When', 'Mode', 'Score', 'First try', 'After a wrong click', 'Missed', 'Time'].map((h) => <th key={h} style={{ textAlign: 'left', padding: 8, color: '#556175', fontWeight: 600, borderBottom: '1px solid #E2E6EF', fontSize: 13 }}>{h}</th>)}</tr></thead>
          <tbody>{runs.slice().reverse().slice(0, 30).map((r, i) => (
            <tr key={i}>
              <td style={td}>{when(r.t)}{r.retry ? ' · replay' : ''}</td><td style={td}>{MODE[r.mode] || r.mode}</td><td style={{ ...td, fontWeight: 600 }}>{r.pct}%</td>
              <td style={td}>{r.first} / {r.n}</td><td style={td}>{r.late}</td>
              <td style={td}>{r.missed && r.missed.length ? r.missed.map(nameOf).join(', ') : r.miss || '—'}</td><td style={{ ...td, fontVariantNumeric: 'tabular-nums' }}>{fmt(r.secs)}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <div style={{ marginTop: 10 }}>
        {sure ? <span style={{ fontSize: 14 }}>Delete all saved rounds for every deck? <button onClick={() => { onReset(); setSure(false); }} style={smallBtn}>Yes, delete</button> <button onClick={() => setSure(false)} style={smallBtn}>Keep them</button></span>
          : <button onClick={() => setSure(true)} style={smallBtn}>Clear my history</button>}
      </div>
    </section>
  );
}
const td = { padding: 8, borderBottom: '1px solid #E2E6EF', verticalAlign: 'top' };
const smallBtn = { minHeight: 44, borderRadius: 10, padding: '8px 12px', fontSize: 13, background: '#FFFFFF', color: '#3D4A5F', border: '1px solid #CBD2DF', marginLeft: 4 };

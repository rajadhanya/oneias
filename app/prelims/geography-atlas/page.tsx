// @ts-nocheck
'use client';
// Geography Revision Atlas: overview page. The Atlas itself is a standalone page in public/lab-files/geography-atlas/.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const ATLAS = '/lab-files/geography-atlas/index.html';
const TOTAL = 47;
// [anchor class no., lecture label, title] — titles exactly as on the Atlas sheets
const LECTURES = [
  [2, '02', 'Earth: Shape, Coordinates, Motions & Seasons'],
  [3, '03', 'Seasons & Time Zones'],
  [4, '04', 'Date Line, DST, Milankovitch & the Universe'],
  [5, '05', 'Galaxies, Stars & their Life Cycle'],
  [6, '06', 'Pole Star, Solar System Origin & the Sun'],
  [7, '07', 'Sunspots, Solar Cycle, Terrestrial vs Jovian & Inner Planets'],
  [8, '08', 'Outer Planets, Dwarf Planets, Moon (Tilt, Phases, Eclipses) & Small Bodies'],
  [9, '09', 'Comets, Eclipses, Origin & Evolution of Earth, Crust'],
  [10, '10 · 1/3', "Geological Timescale, Mass Extinctions & Earth's Interior"],
  [10, '10 · 2/3', 'Rocks, Minerals & the Rock Cycle'],
  [10, '10 · 3/3', 'Geomorphic Processes, Folding, Faulting & Mountains'],
  [11, '11', 'Isostasy, Continental Drift & Seafloor Spreading'],
  [12, '12', 'Plate Tectonics: Plates, Motion, Divergent & Convergent Boundaries'],
  [19, '19', 'Arid & Glacial Topography, Atmosphere Composition'],
  [20, '20', 'Atmosphere Layers, Insolation, Greenhouse Effect & Heat Transfer'],
];
const UNITS = [
  ['Earth & the Universe', [2, 3, 4, 5, 6, 7, 8, 9]],
  ['Geomorphology', [10, 11, 12, 19]],
  ['Climatology', [20]],
];
const done = new Set(LECTURES.map((l) => l[0]));

const card = { background: '#FFFFFF', border: '1px solid #E2E6EF', borderRadius: '18px', padding: '20px' };
const h2 = { margin: 0, fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: '20px' };

export default function GeographyAtlasPage() {
  return (
    <div style={{ background: '#F6F7FB', color: '#0F1B2D', fontFamily: 'Inter,system-ui,sans-serif', minHeight: '100vh', display: 'flex', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 240px', maxWidth: '100%' }}><Sidebar active="Geography Atlas" /></div>
      <main style={{ flex: '999 1 560px', minWidth: 0, padding: '32px clamp(16px, 4vw, 40px)', boxSizing: 'border-box', maxWidth: '1240px' }}>
        <div style={{ fontSize: '14px', color: '#5F6A7D' }}>Notes · Geography · UPSC &amp; UPPCS</div>
        <h1 style={{ margin: '6px 0 0', fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: '34px', letterSpacing: '-0.02em' }}>Geography Revision Atlas</h1>
        <p style={{ margin: '10px 0 0', fontSize: '15px', lineHeight: 1.6, color: '#556175', maxWidth: '760px' }}>
          One page per lecture: key points, value additions, hand-drawable diagrams, comparison tables, exam traps and a memory map.
          Built for fast revision, with a recall mode that hides the facts until you tap them.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
          <a href={ATLAS} style={{ background: '#2448C8', color: '#FFFFFF', borderRadius: '12px', padding: '12px 20px', fontWeight: 600, fontSize: '15px', minHeight: '44px', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center' }}>Open the Atlas</a>
          <a href="/prelims/plate-tectonics" style={{ background: '#FFFFFF', color: '#2448C8', border: '1px solid #CBD2DF', borderRadius: '12px', padding: '12px 20px', fontWeight: 600, fontSize: '15px', minHeight: '44px', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center' }}>Plate Tectonics Lab</a>
          <a href="/pyq-maps" style={{ background: '#FFFFFF', color: '#2448C8', border: '1px solid #CBD2DF', borderRadius: '12px', padding: '12px 20px', fontWeight: 600, fontSize: '15px', minHeight: '44px', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center' }}>Geography PYQs</a>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '28px' }}>
          {[[LECTURES.length + ' sheets', 'written so far'], [done.size + ' / ' + TOTAL, 'lectures covered'], ['1 page', 'per lecture, ~45 in all']].map(([a, b]) => (
            <div key={b} style={{ ...card, flex: '1 1 180px' }}>
              <div style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: '26px', fontWeight: 700 }}>{a}</div>
              <div style={{ fontSize: '14px', color: '#556175', marginTop: '2px' }}>{b}</div>
            </div>
          ))}
        </div>

        <section style={{ ...card, marginTop: '20px' }}>
          <h2 style={h2}>Lectures</h2>
          <div style={{ fontSize: '13px', color: '#556175', marginTop: '4px' }}>Tap a lecture to open its page in the Atlas.</div>
          {UNITS.map(([unit, nums]) => (
            <div key={unit} style={{ marginTop: '18px' }}>
              <div style={{ fontSize: '12px', letterSpacing: '0.1em', fontWeight: 700, color: '#2448C8' }}>{unit.toUpperCase()}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '10px', marginTop: '8px' }}>
                {LECTURES.filter((l) => nums.includes(l[0])).map(([n, label, title]) => (
                  <a key={label} href={ATLAS + '#c' + n} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '12px 14px', minHeight: '44px', borderRadius: '12px', background: '#F6F7FB', border: '1px solid #E2E6EF', color: '#0F1B2D', textDecoration: 'none' }}>
                    <span style={{ flex: '0 0 auto', fontFamily: "'IBM Plex Mono', monospace", fontSize: '12px', color: '#2448C8', paddingTop: '2px', minWidth: '58px' }}>L{label}</span>
                    <span style={{ fontSize: '14px', lineHeight: 1.45 }}>{title}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section style={{ ...card, marginTop: '20px' }}>
          <h2 style={h2}>All {TOTAL} lectures</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(44px, 1fr))', gap: '6px', marginTop: '12px' }}>
            {Array.from({ length: TOTAL }, (_, i) => i + 1).map((n) => done.has(n) ? (
              <a key={n} href={ATLAS + '#c' + n} aria-label={'Lecture ' + n} style={{ height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px', background: '#2448C8', color: '#FFFFFF', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>{n}</a>
            ) : (
              <span key={n} aria-label={'Lecture ' + n + ', coming soon'} style={{ height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '10px', border: '1px dashed #CBD2DF', color: '#5F6A7D', fontSize: '14px', boxSizing: 'border-box' }}>{n}</span>
            ))}
          </div>
          <div style={{ fontSize: '13px', color: '#556175', marginTop: '10px' }}>Filled = written · dashed = coming soon. New lectures land here as they are finished.</div>
        </section>
      </main>
    </div>
  );
}

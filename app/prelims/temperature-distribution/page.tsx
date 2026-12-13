// @ts-nocheck
'use client';
// Video lesson: Distribution of Temperature (Geography · Climatology). Video in /public/videos.
import React, { useRef, useState } from 'react';
import Sidebar from '@/components/Sidebar';

const VIDEO = '/videos/distribution-of-temperature.mp4';
const POSTER = '/videos/distribution-of-temperature.jpg';
const card = { background: '#FFFFFF', border: '1px solid #E2E6EF', borderRadius: 18 };
const H = { fontFamily: "'Space Grotesk', Inter, sans-serif" };
const L = ['a', 'b', 'c', 'd'];

const CHAPTERS = [
  [7, '01', 'Isotherms'], [19, '02', 'Thermal equator'], [32, '03', 'Parallel to latitudes'], [41, '04', 'Poleward decrease'],
  [50, '05', 'Seasonal migration'], [67, '06', 'Greater shift: land and NH'], [81, '07', 'Bending in January'], [96, '08', 'Bending in July'],
  [109, '09', 'Southern Hemisphere'], [120, '10', 'Annual range of temperature'], [136, '11', 'Warm currents'], [150, '12', 'Cold currents'],
  [164, '', 'Recap'], [179, '', 'Exam traps'], [190, '', 'PYQs with answers']
];

const POINTS = [
  ['Isotherms', 'Lines joining places having equal temperature (NCERT XI, Fundamentals of Physical Geography, Ch. 8). Temperatures are reduced to sea level first.'],
  ['Thermal equator', 'Line joining places with the highest mean temperature along each meridian; lies mostly north of 0° and migrates with the overhead sun.'],
  ['Parallel to latitudes', 'Isotherms broadly run east–west because latitude controls insolation.'],
  ['Poleward decrease', 'Isotherm values generally decrease from the equator to the poles; equatorial oceans stay above about 27°C.'],
  ['Seasonal migration', 'Isotherms shift northward from January to July and southward from July to January.'],
  ['Greater shift', 'Larger in the Northern Hemisphere (≈39% land vs ≈19%) and over land than over oceans.'],
  ['January bending', 'Northern Hemisphere: poleward (north) over oceans, equatorward (south) over continents — ocean warmer than land.'],
  ['July bending', 'Northern Hemisphere: equatorward (south) over oceans, poleward (north) over continents — land hotter than ocean.'],
  ['Southern Hemisphere', 'Seasonal variation less marked; isotherms nearly parallel.'],
  ['Annual range', 'Increases away from the equator and inland: over 60°C in NE Eurasia, about 3°C between 20°S and 15°N. UP: Lucknow ≈15°C (Jan) to 34°C (Jun) vs Mumbai ≈24°C to 30°C.'],
  ['Warm currents', 'Bend isotherms poleward — Gulf Stream and North Atlantic Drift, Kuroshio.'],
  ['Cold currents', 'Bend isotherms equatorward — Peru (Humboldt), Benguela, California, Canary, Labrador.']
];

const FIXES = [
  ['They shift southward from January to July', 'They shift southward from July to January'],
  ['Isotherms bend northward over the ocean during winter', 'Add: in the Northern Hemisphere (January) — and southward over the continents'],
  ['Cold current causes isotherms to bend over equator', 'Cold current bends isotherms towards the equator (equatorward)']
];

const PYQS = [
  { exam: 'UPSC', y: 2024, q: 4, text: 'Which of the following is/are correct inference/inferences from isothermal maps in the month of January?\n1. The isotherms deviate to the north over the ocean and to the south over the continent.\n2. The presence of cold ocean currents, Gulf Stream and North Atlantic Drift make the North Atlantic Ocean colder and the isotherms bend towards the north.\nSelect the answer using the code given below :',
    o: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'], a: 0, why: 'Statement 1 is NCERT’s own line. Statement 2 is wrong: the Gulf Stream and North Atlantic Drift are warm currents that make the North Atlantic warmer, which is why isotherms bend north.' },
  { exam: 'UPSC', y: 2025, q: 27, text: 'Consider the following statements :\nStatement I: In January, in the Northern Hemisphere, the isotherms bend equatorward while crossing the landmasses, and poleward while crossing the oceans.\nStatement II: In January, the air over the oceans is warmer than that over the landmasses in the Northern Hemisphere.\nWhich one of the following is correct in respect of the above statements?',
    o: ['Both Statement I and Statement II are correct and Statement II explains Statement I', 'Both Statement I and Statement II are correct but Statement II does not explain Statement I', 'Statement I is correct but Statement II is not correct', 'Statement I is not correct but Statement II is correct'], a: 0, why: 'Oceans keep their heat (higher specific heat), so in the northern winter they are warmer than land; isotherms loop poleward over oceans, equatorward over land.' },
  { exam: 'UPSC', y: 2013, q: 43, text: 'The annual range of temperature in the interior of the continents is high as compared to coastal areas. What is/are the reason/reasons?\n1. Thermal difference between land and water\n2. Variation in altitude between continents and oceans\n3. Presence of strong winds in the interior\n4. Heavy rains in the interior as compared to coasts\nSelect the correct answer using the codes given below.',
    o: ['1 only', '1 and 2 only', '2 and 3 only', '1, 2, 3 and 4'], a: 0, why: 'Continentality: land heats and cools fast while the sea moderates coasts. Altitude, winds and rain are not the reason.' },
  { exam: 'UPSC', y: 2023, q: 64, text: 'Consider the following statements:\nStatement-I: The temperature contrast between continents and oceans is greater during summer than in winter.\nStatement-II: The specific heat of water is more than that of land surface.\nWhich one of the following is correct in respect of the above statements?',
    o: ['Both Statement-I and Statement-II are correct and Statement-II is the correct explanation for Statement-I', 'Both Statement-I and Statement-II are correct and Statement-II is not the correct explanation for Statement-I', 'Statement-I is correct but Statement-II is incorrect', 'Statement-I is incorrect but Statement-II is correct'], a: 3, why: 'Statement-II is true. Statement-I is marked incorrect in the key: the land–ocean contrast is greater in winter, when continental interiors freeze while oceans stay mild.' },
  { exam: 'UPPCS', y: 2022, q: 22, verify: true, text: 'Assertion–Reason on Agra and Darjeeling: same latitude, but January temperature about 16°C at Agra and about 4°C at Darjeeling; Reason: temperature falls with height. [verify wording]',
    o: ['A is false, but R is true', 'A is true, but R is false', 'Both A and R are true, but R is not the correct explanation of A', 'Both A and R are true, and R is the correct explanation of A'], a: 3, why: 'Same latitude, so altitude decides: Darjeeling is about 2,000 m higher. Normal lapse rate ≈ 6.5°C per 1,000 m.', url: 'https://theexampillar.com/ukgk/uppsc-pre-exam-paper-i-general-studies-12-june-2022-answer-key/2/' }
];

function Pyq({ p }) {
  const [show, setShow] = useState(false);
  const upsc = p.exam === 'UPSC';
  return (
    <div style={{ ...card, padding: 20 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <span style={{ background: upsc ? '#E8EEFD' : '#F1EBFE', color: upsc ? '#1B379C' : '#5B2DB0', fontSize: 12, fontWeight: 700, padding: '4px 10px', borderRadius: 999 }}>{p.exam} Prelims {p.y} · Q{p.q}</span>
        <span style={{ fontSize: 12, color: '#556175' }}>{upsc ? 'Marks +2 / −0.66' : 'Marks +1.33 / −0.44'}</span>
        {p.verify && <span style={{ fontSize: 12, fontWeight: 600, color: '#5B2DB0' }}>Summary — verify wording at <a href={p.url} target="_blank" rel="noopener" style={{ color: '#2448C8' }}>source</a></span>}
      </div>
      <p style={{ whiteSpace: 'pre-line', fontSize: 15, lineHeight: 1.6, margin: '12px 0 0' }}>{p.text}</p>
      <div style={{ display: 'grid', gap: 6, marginTop: 10 }}>
        {p.o.map((o, i) => {
          const ans = show && i === p.a;
          return <div key={i} style={{ fontSize: 14, padding: '8px 12px', borderRadius: 10, border: '1px solid ' + (ans ? '#E8A33D' : '#E2E6EF'), background: ans ? '#FDF3E2' : '#F6F7FB', fontWeight: ans ? 600 : 400 }}>({L[i]}) {o}</div>;
        })}
      </div>
      {show ? <p style={{ fontSize: 14, lineHeight: 1.6, color: '#3D4A5F', margin: '12px 0 0' }}><b style={{ color: '#9A6514' }}>Answer ({L[p.a]}).</b> {p.why}</p>
        : <button onClick={() => setShow(true)} style={{ marginTop: 12, minHeight: 44, padding: '0 16px', borderRadius: 10, border: '1px solid #CBD2DF', background: '#FFFFFF', color: '#2448C8', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>Reveal answer</button>}
    </div>
  );
}

export default function TemperatureDistributionPage() {
  const vid = useRef(null);
  const seek = (t) => { const v = vid.current; if (!v) return; v.currentTime = t; v.play(); v.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  return (
    <div style={{ background: '#F6F7FB', color: '#0F1B2D', fontFamily: 'Inter,system-ui,sans-serif', minHeight: '100vh', display: 'flex', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 240px', maxWidth: '100%' }}><Sidebar active="Temperature" /></div>
      <main style={{ flex: '999 1 560px', minWidth: 0, padding: '32px clamp(16px,4vw,40px)', boxSizing: 'border-box', maxWidth: 1240 }}>
        <div style={{ fontSize: 14, color: '#5F6A7D' }}>Video lessons · Geography · Climatology</div>
        <h1 style={{ ...H, margin: '6px 0 0', fontSize: 34, letterSpacing: '-0.02em' }}>Distribution of Temperature</h1>
        <p style={{ margin: '10px 0 0', fontSize: 15, lineHeight: 1.6, color: '#556175', maxWidth: 780 }}>A 5-minute 3D lesson: isotherms, the thermal equator, seasonal shift, January and July bending, annual range and ocean currents — then UPSC and UPPCS Prelims PYQs with answers.</p>

        <div style={{ marginTop: 20, borderRadius: 18, overflow: 'hidden', border: '1px solid #E2E6EF', background: '#071A2E' }}>
          <video ref={vid} src={VIDEO} poster={POSTER} controls preload="metadata" playsInline style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9' }} />
        </div>

        <h2 style={{ ...H, margin: '28px 0 0', fontSize: 22 }}>Chapters</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {CHAPTERS.map(([t, n, label]) => (
            <button key={t} onClick={() => seek(t)} style={{ minHeight: 44, padding: '0 14px', borderRadius: 10, border: '1px solid #CBD2DF', background: '#FFFFFF', color: '#0F1B2D', fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontWeight: 700, color: '#2448C8' }}>{n || '·'}</span>{label}
              <span style={{ fontSize: 12, color: '#5F6A7D' }}>{Math.floor(t / 60)}:{String(t % 60).padStart(2, '0')}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 24 }}>
          <div style={{ ...card, flex: '2 1 420px', padding: 22 }}>
            <div style={{ fontSize: 12, letterSpacing: '0.08em', color: '#5F6A7D', fontWeight: 600 }}>THE 12 POINTS</div>
            <ol style={{ margin: '12px 0 0', paddingLeft: 22, display: 'grid', gap: 8 }}>
              {POINTS.map(([k, d]) => <li key={k} style={{ fontSize: 14, lineHeight: 1.55 }}><b>{k}:</b> <span style={{ color: '#3D4A5F' }}>{d}</span></li>)}
            </ol>
          </div>
          <div style={{ ...card, flex: '1 1 300px', padding: 22, alignSelf: 'flex-start' }}>
            <div style={{ fontSize: 12, letterSpacing: '0.08em', color: '#5B2DB0', fontWeight: 600 }}>CORRECTIONS TO THE NOTES</div>
            <div style={{ display: 'grid', gap: 12, marginTop: 12 }}>
              {FIXES.map(([was, now]) => (
                <div key={was} style={{ background: '#F1EBFE', borderRadius: 12, padding: '10px 12px' }}>
                  <div style={{ fontSize: 13, color: '#6B5E8A', textDecoration: 'line-through', textDecorationColor: '#7C4DDB' }}>{was}</div>
                  <div style={{ fontSize: 14, color: '#1B379C', fontWeight: 600, marginTop: 4 }}>{now}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h2 style={{ ...H, margin: '28px 0 0', fontSize: 22 }}>PYQs on this topic</h2>
        <p style={{ fontSize: 14, color: '#556175', margin: '6px 0 0' }}>UPSC questions in official wording from the PYQ depth maps. UPPCS asked no direct isotherm question in 2018–25; the closest is below.</p>
        <div style={{ display: 'grid', gap: 14, marginTop: 14 }}>{PYQS.map((p) => <Pyq key={p.exam + p.y + p.q} p={p} />)}</div>

        <p style={{ fontSize: 12.5, color: '#5F6A7D', margin: '24px 0 0', maxWidth: 780, lineHeight: 1.6 }}>Globe colours and isotherms in the video are a schematic teaching model of the January and July pattern (after NCERT XI, Ch. 8), not measured data.</p>
      </main>
    </div>
  );
}

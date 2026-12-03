// @ts-nocheck
'use client';
// PYQ Depth Maps — real data from Raja's depth-map artifacts (public/data/*.json).
import React, { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/Sidebar';

const FILES = {
  'UPSC|Prelims': '/data/upsc-prelims.json',
  'UPPCS|Prelims': '/data/uppcs-prelims.json',
  'UPSC|Mains': '/data/upsc-mains.json',
  'UPPCS|Mains': '/data/uppcs-mains.json',
};
const WT = { N: ['News', '#E8EEFD', '#1B379C'], L: ['Likely news', '#F1EBFE', '#5B2DB0'], S: ['Static', '#EEF1F7', '#3D4A5F'] };
const shade = ['#EEF1F7', '#C9D6FA', '#7E9AF0', '#2448C8'];
const card = { background: '#FFFFFF', border: '1px solid #E2E6EF', borderRadius: 18 };
const tab = (on) => ({ borderRadius: 10, padding: '9px 14px', fontSize: 14, background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF'), fontWeight: on ? 600 : 400 });
const chip = (bg, fg) => ({ background: bg, color: fg, fontSize: 12, fontWeight: 600, padding: '3px 9px', borderRadius: 999 });
const L = ['a', 'b', 'c', 'd'];

function useData(exam, stage) {
  const [cache, setCache] = useState({});
  const key = exam + '|' + stage;
  useEffect(() => {
    if (cache[key]) return;
    fetch(FILES[key]).then((r) => r.json()).then((d) => setCache((c) => ({ ...c, [key]: d })));
  }, [key]);
  return cache[key];
}

// Normalise every map into: lines [{id, group, name, text, verdict, prepare, extra}] and questions [{lineId, year, ...}]
function normalise(d, stage, paper) {
  if (!d) return null;
  if (stage === 'Prelims') {
    const headName = Object.fromEntries(d.heads);
    const lines = d.lines.map((l) => ({
      id: l.head + '-' + l.sub, group: headName[l.head], name: l.name, verdict: l.verdict, prepare: l.prepare || [], pat: l.pat,
    }));
    const qs = d.q.map((q) => ({ ...q, lineId: q.head + '-' + q.sub }));
    return { lines, qs, findings: d.findings, rbl: d.rbl || [], groups: d.heads.map((h) => h[1]) };
  }
  const p = d.papers.find((x) => x.paper === paper);
  const lines = p.lines.map((l) => ({ id: l.code, group: l.sec, name: l.code + ' · ' + l.text, verdict: l.verdict, prepare: l.prepare || [], gaps: l.gaps || [] }));
  const qs = p.q.map((q) => ({ ...q, lineId: q.line }));
  return { lines, qs, findings: p.findings, rbl: [], groups: [...new Set(p.lines.map((l) => l.sec))] };
}

function Question({ q, stage, exam, showAns }) {
  const [open, setOpen] = useState(false);
  const reveal = open || showAns;
  const why = stage === 'Mains' ? (q.why || 'S|').split('|') : null;
  return (
    <div style={{ background: '#F6F7FB', border: '1px solid #E2E6EF', borderRadius: 12, padding: '14px 16px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', fontSize: 12, color: '#5F6A7D' }}>
        <span style={{ fontWeight: 700, color: '#0F1B2D' }}>{exam} {q.year}</span>
        <span>Q{q.q}{q.marks ? ' · ' + q.marks + ' marks' : ''}</span>
        {stage === 'Prelims' && q.wt && <span style={chip(WT[q.wt][1], WT[q.wt][2])}>{WT[q.wt][0]}</span>}
        {why && <span style={chip(why[0] === 'E' ? '#E8EEFD' : '#EEF1F7', why[0] === 'E' ? '#1B379C' : '#3D4A5F')}>{why[0] === 'E' ? 'News' : 'Static'}</span>}
        {q.up ? <span style={chip('#F1EBFE', '#5B2DB0')}>UP-specific</span> : null}
        {q.flag ? <span style={chip('#F1EBFE', '#5B2DB0')}>Key disputed — check</span> : null}
        {q.vp ? <span style={chip('#F1EBFE', '#5B2DB0')}>Wording summarised — verify</span> : null}
        {q.sub && stage === 'Mains' && <span>{q.sub}</span>}
      </div>
      <div style={{ fontSize: 15, lineHeight: 1.6, marginTop: 8, whiteSpace: 'pre-line', fontWeight: 500 }}>{q.text || q.topic}</div>
      {q.opts && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 6, marginTop: 10, fontSize: 14 }}>
          {q.opts.map((o, i) => (
            <div key={i} style={{ padding: '6px 10px', borderRadius: 8, background: reveal && q.ans === L[i] ? '#E8EEFD' : '#FFFFFF', border: '1px solid ' + (reveal && q.ans === L[i] ? '#2448C8' : '#E2E6EF'), fontWeight: reveal && q.ans === L[i] ? 600 : 400 }}>
              ({L[i]}) {o}
            </div>
          ))}
        </div>
      )}
      {stage === 'Prelims' && (
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', fontSize: 13 }}>
          {!showAns && <button onClick={() => setOpen(!open)} style={{ background: 'transparent', border: 0, color: '#2448C8', padding: 0, fontSize: 13, fontWeight: 600 }}>{open ? 'Hide answer' : 'Show answer'}</button>}
          {reveal && !q.opts && <span><b>Answer {q.ans ? '(' + q.ans + ')' : ''}</b> · {q.fact}</span>}
          {reveal && q.opts && q.ans && <span><b>Answer ({q.ans})</b></span>}
          {q.url && <a href={q.url} target="_blank" rel="noreferrer">Full question ↗</a>}
        </div>
      )}
      {stage === 'Prelims' && reveal && q.why && <div style={{ marginTop: 8, fontSize: 13, color: '#3D4A5F', lineHeight: 1.55 }}><b style={{ color: '#1B379C' }}>Why asked · </b>{q.why}</div>}
      {why && why[1] && <div style={{ marginTop: 8, fontSize: 13, color: '#3D4A5F', lineHeight: 1.55 }}><b style={{ color: '#1B379C' }}>Why asked · </b>{why[1]}</div>}
    </div>
  );
}

export default function PyqMapsPage() {
  const [exam, setExam] = useState('UPSC');
  const [stage, setStage] = useState('Prelims');
  const [paper, setPaper] = useState('GS-II');
  const [group, setGroup] = useState('All');
  const [open, setOpen] = useState({});
  const [search, setSearch] = useState('');
  const [showAns, setShowAns] = useState(false);
  useEffect(() => {
    const st = new URLSearchParams(window.location.search).get('stage');
    if (st === 'Mains') setStage('Mains');
  }, []);
  const raw = useData(exam, stage);
  const m = useMemo(() => normalise(raw, stage, paper), [raw, stage, paper]);

  const years = useMemo(() => (m ? [...new Set(m.qs.map((q) => q.year))].sort() : []), [m]);
  const term = search.trim().toLowerCase();
  const qsFiltered = m ? m.qs.filter((q) => !term || ((q.text || '') + ' ' + q.topic + ' ' + (q.fact || '') + ' ' + q.year).toLowerCase().includes(term)) : [];
  const lines = m ? m.lines.filter((l) => group === 'All' || l.group === group) : [];

  return (
    <div style={{ background: '#F6F7FB', color: '#0F1B2D', minHeight: '100vh', display: 'flex', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 240px', maxWidth: '100%' }}><Sidebar active={stage === 'Mains' ? 'Mains PYQs' : 'Prelims PYQs'} /></div>
      <main style={{ flex: '999 1 560px', minWidth: 0, padding: '32px 40px', boxSizing: 'border-box' }}>
        <div style={{ fontSize: 14, color: '#5F6A7D' }}>PYQ Depth Maps</div>
        <h1 style={{ margin: '6px 0 0', fontSize: 34, letterSpacing: '-0.02em' }}>What the exam has asked, topic by topic</h1>
        <p style={{ margin: '10px 0 0', fontSize: 15, color: '#556175', maxWidth: 760 }}>
          Every question mapped to its syllabus line, with the exact wording, the answer, and why it was asked.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 22, alignItems: 'flex-end' }}>
          <div><div style={{ fontSize: 12, color: '#5F6A7D', marginBottom: 8 }}>Exam</div><div style={{ display: 'flex', gap: 8 }}>
            {['UPSC', 'UPPCS'].map((e) => <button key={e} onClick={() => { setExam(e); setGroup('All'); setOpen({}); }} style={tab(exam === e)}>{e}</button>)}</div></div>
          <div><div style={{ fontSize: 12, color: '#5F6A7D', marginBottom: 8 }}>Stage</div><div style={{ display: 'flex', gap: 8 }}>
            {['Prelims', 'Mains'].map((e) => <button key={e} onClick={() => { setStage(e); setGroup('All'); setOpen({}); }} style={tab(stage === e)}>{e}</button>)}</div></div>
          {stage === 'Mains' && <div><div style={{ fontSize: 12, color: '#5F6A7D', marginBottom: 8 }}>Paper</div><div style={{ display: 'flex', gap: 8 }}>
            {['GS-I', 'GS-II'].map((e) => <button key={e} onClick={() => { setPaper(e); setGroup('All'); setOpen({}); }} style={tab(paper === e)}>{e}</button>)}</div></div>}
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#FFFFFF', border: '1px solid #CBD2DF', borderRadius: 10, padding: '9px 12px', minWidth: 240, flex: '1 1 240px', maxWidth: 380 }}>
            <span style={{ fontSize: 13, color: '#5F6A7D' }}>Search</span>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="e.g. Governor, monsoon, 2024" aria-label="Search questions" style={{ border: 0, outline: 0, font: 'inherit', fontSize: 14, flex: 1, background: 'transparent' }} />
          </label>
        </div>

        {!m && <div style={{ ...card, padding: 28, marginTop: 20, color: '#556175' }}>Loading the {exam} {stage} map…</div>}

        {m && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 20 }}>
              <div style={{ ...card, padding: '16px 18px', flex: '0 1 200px' }}>
                <div style={{ fontSize: 12, color: '#5F6A7D' }}>Questions mapped</div>
                <div style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: 30, fontWeight: 700 }}>{m.qs.length.toLocaleString('en-IN')}</div>
                <div style={{ fontSize: 12, color: '#556175' }}>{years[0]}–{years[years.length - 1]} · {years.length} papers</div>
              </div>
              {m.findings.slice(0, 3).map((f, i) => (
                <div key={i} style={{ ...card, padding: '16px 18px', flex: '1 1 260px' }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{Array.isArray(f) ? f[0] : f}</div>
                  {Array.isArray(f) && <div style={{ fontSize: 13, color: '#556175', marginTop: 4, lineHeight: 1.5 }}>{f[1]}</div>}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 18, alignItems: 'center' }}>
              {['All', ...m.groups].map((g) => <button key={g} onClick={() => setGroup(g)} style={{ ...tab(group === g), padding: '7px 12px', fontSize: 13 }}>{g}</button>)}
              {stage === 'Prelims' && (
                <label style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, color: '#3D4A5F' }}>
                  <input type="checkbox" checked={showAns} onChange={() => setShowAns(!showAns)} style={{ width: 18, height: 18, accentColor: '#2448C8' }} /> Show all answers
                </label>
              )}
            </div>

            <div style={{ ...card, marginTop: 14, overflowX: 'auto' }}>
              <div style={{ minWidth: 900 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '300px 60px 1fr', gap: 12, padding: '12px 20px', borderBottom: '1px solid #E2E6EF', fontSize: 12, color: '#5F6A7D', alignItems: 'end' }}>
                  <span style={{ letterSpacing: '0.06em' }}>SYLLABUS LINE</span><span>Qs</span>
                  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))`, gap: 4, textAlign: 'center' }}>{years.map((y) => <span key={y}>'{String(y).slice(2)}</span>)}</div>
                </div>
                {lines.map((l) => {
                  const lq = qsFiltered.filter((q) => q.lineId === l.id).sort((a, b) => b.year - a.year || a.q - b.q);
                  if (term && !lq.length) return null;
                  const isOpen = !!open[l.id] || (term && lq.length > 0 && lq.length <= 12);
                  return (
                    <div key={l.id} style={{ borderBottom: '1px solid #E2E6EF' }}>
                      <button onClick={() => setOpen({ ...open, [l.id]: !open[l.id] })} aria-expanded={isOpen} style={{ width: '100%', display: 'grid', gridTemplateColumns: '300px 60px 1fr', gap: 12, alignItems: 'center', padding: '12px 20px', background: 'transparent', border: 0, textAlign: 'left', color: '#0F1B2D', fontSize: 14 }}>
                        <span><span style={{ fontWeight: 600 }}>{isOpen ? '▾' : '▸'} {l.name.length > 70 ? l.name.slice(0, 70) + '…' : l.name}</span><br /><span style={{ fontSize: 12, color: '#5F6A7D' }}>{l.group}</span></span>
                        <span style={{ fontWeight: 700, color: '#2448C8' }}>{lq.length}</span>
                        <span style={{ display: 'grid', gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))`, gap: 4 }}>
                          {years.map((y) => {
                            const n = lq.filter((q) => q.year === y).length;
                            return <span key={y} style={{ height: 26, borderRadius: 5, background: shade[Math.min(3, n)], color: n >= 2 ? '#FFFFFF' : '#1B379C', fontSize: 11, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n || ''}</span>;
                          })}
                        </span>
                      </button>
                      {isOpen && (
                        <div style={{ padding: '0 20px 20px 34px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                          {l.verdict && <div style={{ background: '#E8EEFD', borderRadius: 12, padding: '12px 14px', fontSize: 14, lineHeight: 1.55, color: '#1B379C' }}><b>Verdict · </b>{l.verdict}</div>}
                          {l.prepare.length > 0 && (
                            <div style={{ fontSize: 14, lineHeight: 1.6, color: '#3D4A5F' }}>
                              <div style={{ fontSize: 12, letterSpacing: '0.06em', color: '#5F6A7D', fontWeight: 600 }}>PREPARE</div>
                              <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>{l.prepare.map((p, i) => <li key={i}>{p}</li>)}</ul>
                            </div>
                          )}
                          {l.pat && (
                            <div style={{ fontSize: 14, lineHeight: 1.6, color: '#3D4A5F', background: '#F6F7FB', borderRadius: 12, padding: '12px 14px' }}>
                              <div style={{ fontSize: 12, letterSpacing: '0.06em', color: '#5F6A7D', fontWeight: 600 }}>READING BETWEEN THE LINES</div>
                              <div style={{ marginTop: 4 }}>{l.pat.why}</div>
                              {l.pat.read && <div style={{ marginTop: 4 }}><b>How to use news · </b>{l.pat.read}</div>}
                            </div>
                          )}
                          {l.gaps && l.gaps.length > 0 && <div style={{ fontSize: 13, color: '#556175' }}><b>Never asked yet · </b>{l.gaps.join(' · ')}</div>}
                          {lq.map((q) => <Question key={q.year + '-' + q.q} q={q} stage={stage} exam={exam} showAns={showAns} />)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            {exam === 'UPPCS' && stage === 'Prelims' && (
              <div style={{ fontSize: 12, color: '#5F6A7D', marginTop: 10 }}>UPPCS Prelims shows the topic, answer and the fact tested; tap "Full question" for the original paper. 2025 answers are matched by topic (different booklet series).</div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

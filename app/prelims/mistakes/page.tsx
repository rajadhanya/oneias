// @ts-nocheck
'use client';
// Prelims Mistake Book. Filled by the Test Centre (localStorage key below): every wrong answer becomes an entry,
// a later correct answer marks it fixed. Reasons can be changed and a note added per entry.
import React, { useEffect, useMemo, useState } from 'react';
import Sidebar from '@/components/Sidebar';

const MSTORE = 'oneias.prelimsMistakes.v1';
const L = ['a', 'b', 'c', 'd'];
const TYPES = [
  ['R1 wrong · concept gap', '#5B2DB0', '#F1EBFE'],
  ['Absolute-word trap', '#1B379C', '#E8EEFD'],
  ['Misread statement', '#1B379C', '#E8EEFD'],
  ['R2 elimination failed', '#3D4A5F', '#EEF1F7'],
  ['R3 guess lost', '#3D4A5F', '#EEF1F7'],
  ['Silly · marked wrong option', '#3D4A5F', '#EEF1F7'],
];
const WT = { N: 'News-triggered', L: 'Likely / recurring', S: 'Static' };
const read = () => { try { return JSON.parse(localStorage.getItem(MSTORE) || '{}'); } catch (_) { return {}; } };
const write = (m) => { try { localStorage.setItem(MSTORE, JSON.stringify(m)); } catch (_) {} };
const short = (subject) => (subject || '').replace(' & Governance', '').replace('Indian & World ', '').replace(', Ecology & Climate Change', '').replace(' & International Affairs', '').replace(' & Social Development', '').replace(', Art & Culture', '').replace('General ', '');
const btn = (on) => ({ minHeight: '44px', borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF') });
const card = { background: '#FFFFFF', border: '1px solid #E2E6EF', borderRadius: '18px', padding: '22px' };

export default function PrelimsMistakesPage() {
  const [book, setBook] = useState({});
  const [ready, setReady] = useState(false);
  const [type, setType] = useState(null);
  const [subject, setSubject] = useState('All');
  const [show, setShow] = useState('open'); // open | fixed
  useEffect(() => { setBook(read()); setReady(true); }, []);

  const update = (id, patch) => {
    const next = { ...book, [id]: { ...book[id], ...patch } };
    setBook(next); write(next);
  };

  const all = useMemo(() => Object.values(book).sort((a, b) => b.lastAt - a.lastAt), [book]);
  const open = all.filter((e) => !e.fixedAt);
  const fixed = all.filter((e) => e.fixedAt);
  const base = show === 'open' ? open : fixed;
  const counts = TYPES.map((_, i) => open.filter((e) => e.type === i).length);
  const max = Math.max(...counts, 1);
  const subjects = ['All', ...Array.from(new Set(all.map((e) => e.subject)))];
  const list = base.filter((e) => (type === null || e.type === type) && (subject === 'All' || e.subject === subject));
  const marksLost = open.length * (2 / 3);
  const repeat = open.filter((e) => e.times > 1).length;

  // Reading of the pattern, from real numbers only
  const reading = [];
  if (open.length) {
    const top = counts.indexOf(Math.max(...counts));
    if (counts[0]) reading.push(<p key="r1" style={{ margin: '10px 0 0' }}><b>{counts[0]}</b> wrong <b>R1</b> {counts[0] === 1 ? 'answer' : 'answers'}: you were sure and still lost marks. These are facts learned wrongly. Fix them first.</p>);
    if (top !== 0 && counts[top]) reading.push(<p key="top" style={{ margin: '10px 0 0' }}>Most of your open mistakes are <b>{TYPES[top][0]}</b> ({counts[top]} of {open.length}).</p>);
    if (repeat) reading.push(<p key="rep" style={{ margin: '10px 0 0' }}><b>{repeat}</b> {repeat === 1 ? 'question was' : 'questions were'} got wrong more than once. Retest them before anything else.</p>);
    const bySub = {};
    open.forEach((e) => { bySub[e.subject] = (bySub[e.subject] || 0) + 1; });
    const ws = Object.entries(bySub).sort((a, b) => b[1] - a[1])[0];
    if (ws) reading.push(<p key="sub" style={{ margin: '10px 0 0' }}>Weakest subject right now: <b>{ws[0]}</b> ({ws[1]} open).</p>);
  }

  return (
    <div style={{ background: '#F6F7FB', color: '#0F1B2D', fontFamily: 'Inter,system-ui,sans-serif', minHeight: '100vh', display: 'flex', flexWrap: 'wrap' }}>
      <div style={{ flex: '1 1 240px', maxWidth: '100%' }}><Sidebar active="Prelims Mistakes" /></div>
      <main style={{ flex: '999 1 560px', minWidth: 0, padding: '32px clamp(16px, 4vw, 40px)', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#5F6A7D' }}>Prelims · Mistake Book</div>
            <h1 style={{ margin: '6px 0 0', fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: '34px', letterSpacing: '-0.02em' }}>Every wrong tick, and why it happened</h1>
            <p style={{ margin: '8px 0 0', fontSize: '15px', color: '#556175', maxWidth: '680px' }}>Filled automatically from your Test Centre papers. A question leaves this list when you answer it correctly in a later test. Saved in this browser. Kept separate from the Mains Error Book.</p>
          </div>
          <a href="/prelims/test-centre?mode=mistakes" style={{ background: '#2448C8', color: '#FFFFFF', fontWeight: 600, fontSize: '14px', padding: '12px 16px', borderRadius: '10px', minHeight: '44px', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center' }}>Retest my mistakes{open.length ? ' · ' + Math.min(open.length, 100) : ''}</a>
        </div>

        {ready && !all.length ? (
          <div style={{ ...card, marginTop: '24px', textAlign: 'center', padding: '40px 24px' }}>
            <div style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: '20px', fontWeight: 600 }}>No mistakes yet</div>
            <p style={{ margin: '8px auto 0', fontSize: '15px', color: '#556175', maxWidth: '520px', lineHeight: 1.6 }}>Take a year-wise or subject-wise paper in the Test Centre. Every wrong answer lands here with your R1/R2/R3 tag, the correct option and why UPSC asked it.</p>
            <a href="/prelims/test-centre" style={{ display: 'inline-flex', alignItems: 'center', minHeight: '44px', marginTop: '18px', background: '#2448C8', color: '#FFFFFF', fontWeight: 600, fontSize: '15px', padding: '12px 20px', borderRadius: '12px' }}>Open the Test Centre</a>
          </div>
        ) : null}

        {all.length ? (<>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '24px' }}>
            {[[open.length, 'open mistakes'], ['−' + marksLost.toFixed(2), 'marks these cost you (UPSC −0.66 each)'], [fixed.length, 'fixed in a later test'], [repeat, 'wrong more than once']].map(([a, b]) => (
              <div key={b} style={{ ...card, flex: '1 1 160px', padding: '18px 20px' }}>
                <div style={{ fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: '26px', fontWeight: 700 }}>{a}</div>
                <div style={{ fontSize: '13px', color: '#556175', marginTop: '2px' }}>{b}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
            <div style={{ ...card, flex: '2 1 460px', minWidth: 0 }}>
              <div style={{ fontSize: '12px', letterSpacing: '0.06em', color: '#5F6A7D', fontWeight: 600 }}>WHY YOU LOST MARKS · OPEN MISTAKES</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '14px' }}>
                {TYPES.map(([label], i) => (
                  <button key={label} onClick={() => setType(type === i ? null : i)} style={{ display: 'flex', alignItems: 'center', gap: '12px', minHeight: '44px', background: type === i ? '#F6F7FB' : 'transparent', border: 0, borderRadius: '8px', padding: '4px 6px', color: '#0F1B2D', flexWrap: 'wrap' }}>
                    <span style={{ width: '190px', textAlign: 'left', fontSize: '14px' }}>{label}</span>
                    <span style={{ flex: '1 1 120px', height: '10px', background: '#EEF1F7', borderRadius: '99px', overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', borderRadius: '99px', background: i === 0 ? '#7C4DDB' : i < 3 ? '#2448C8' : '#9AA4B5', width: (counts[i] / max) * 100 + '%' }} /></span>
                    <span style={{ width: '28px', textAlign: 'right', fontSize: '14px', fontWeight: 600 }}>{counts[i]}</span>
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '12px', color: '#5F6A7D', marginTop: '10px' }}>Tap a row to filter. The reason starts from your tag (R1 → concept gap, R2 → elimination failed, R3 → guess lost); change it on any entry.</div>
            </div>
            <div style={{ flex: '1 1 280px', minWidth: 0, background: '#E8EEFD', borderRadius: '18px', padding: '22px', fontSize: '14px', lineHeight: 1.6, color: '#1B379C' }}>
              <div style={{ fontSize: '12px', letterSpacing: '0.06em', fontWeight: 600 }}>YOUR PATTERN</div>
              {reading.length ? reading : <p style={{ margin: '10px 0 0' }}>Nothing open. Every mistake so far has been fixed in a later test.</p>}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '20px', alignItems: 'center' }}>
            <button onClick={() => setShow('open')} style={btn(show === 'open')}>Open · {open.length}</button>
            <button onClick={() => setShow('fixed')} style={btn(show === 'fixed')}>Fixed · {fixed.length}</button>
            <span style={{ width: '1px', height: '28px', background: '#E2E6EF', margin: '0 4px' }} />
            {subjects.map((x) => <button key={x} onClick={() => setSubject(x)} style={btn(subject === x)}>{x === 'All' ? 'All subjects' : short(x)}</button>)}
            <span style={{ marginLeft: 'auto', fontSize: '14px', color: '#556175' }}>{list.length} {list.length === 1 ? 'mistake' : 'mistakes'}{type !== null ? ' · ' + TYPES[type][0] : ''}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}>
            {list.map((e) => (
              <div key={e.id} style={{ background: '#FFFFFF', border: '1px solid #E2E6EF', borderRadius: '16px', padding: '18px 20px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', fontSize: '12px' }}>
                  <span style={{ background: TYPES[e.type][2], color: TYPES[e.type][1], padding: '4px 9px', borderRadius: '999px', fontWeight: 600 }}>{TYPES[e.type][0]}</span>
                  <span style={{ background: '#EEF1F7', color: '#3D4A5F', padding: '4px 9px', borderRadius: '999px', fontWeight: 600 }}>R{e.tag}</span>
                  {e.times > 1 ? <span style={{ background: '#F1EBFE', color: '#5B2DB0', padding: '4px 9px', borderRadius: '999px', fontWeight: 600 }}>wrong {e.times}×</span> : null}
                  {e.fixedAt ? <span style={{ background: '#E8EEFD', color: '#1B379C', padding: '4px 9px', borderRadius: '999px', fontWeight: 600 }}>fixed {new Date(e.fixedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span> : null}
                  <span style={{ color: '#5F6A7D' }}>{e.exam} {e.year} Q{e.num} · {short(e.subject)} → {e.sub}</span>
                  <span style={{ marginLeft: 'auto', color: '#5F6A7D' }}>−0.66 marks</span>
                </div>
                <p style={{ margin: '10px 0 0', fontSize: '15px', lineHeight: 1.55, fontWeight: 500, whiteSpace: 'pre-line' }}>{e.q}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', marginTop: '8px', fontSize: '14px' }}>
                  <span style={{ color: '#556175' }}>You: <span style={{ textDecoration: 'line-through' }}>({L[e.yours]}) {e.opts[e.yours]}</span></span>
                  <span>Correct: <span style={{ color: '#2448C8', fontWeight: 600 }}>({L[e.ans]}) {e.opts[e.ans]}</span></span>
                </div>
                {e.why ? (
                  <div style={{ marginTop: '12px', background: '#F6F7FB', borderRadius: '10px', padding: '10px 12px', fontSize: '13px', lineHeight: 1.55 }}>
                    <span style={{ fontWeight: 600, color: '#1B379C' }}>Why UPSC asked this{e.wt && WT[e.wt] ? ' · ' + WT[e.wt] : ''} · </span>{e.why}
                  </div>
                ) : null}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '12px', alignItems: 'stretch' }}>
                  <label style={{ flex: '0 1 240px', fontSize: '13px', color: '#556175', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    Why I got it wrong
                    <select value={e.type} onChange={(ev) => update(e.id, { type: +ev.target.value, typeSetByYou: true })} style={{ minHeight: '44px', borderRadius: '10px', border: '1px solid #CBD2DF', padding: '0 10px', fontSize: '14px', background: '#FFFFFF', color: '#0F1B2D' }}>
                      {TYPES.map(([label], i) => <option key={label} value={i}>{label}</option>)}
                    </select>
                  </label>
                  <label style={{ flex: '1 1 260px', fontSize: '13px', color: '#556175', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    Fact to fix · my note
                    <textarea defaultValue={e.note || ''} onBlur={(ev) => update(e.id, { note: ev.target.value })} rows={2} placeholder="The correct fact in your words, with its Article / Act" style={{ minHeight: '44px', borderRadius: '10px', border: '1px solid #CBD2DF', padding: '10px', fontSize: '14px', fontFamily: 'inherit', resize: 'vertical', color: '#0F1B2D' }} />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </>) : null}
      </main>
    </div>
  );
}

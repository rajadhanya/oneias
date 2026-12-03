// @ts-nocheck
'use client';
// Generated from design/PrelimsMistakes.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const TYPES = [
  ['R1 wrong · concept gap', '#5B2DB0', '#F1EBFE'],
  ['Absolute-word trap', '#1B379C', '#E8EEFD'],
  ['Misread statement', '#1B379C', '#E8EEFD'],
  ['R2 elimination failed', '#3D4A5F', '#EEF1F7'],
  ['R3 guess lost', '#3D4A5F', '#EEF1F7'],
  ['Silly · marked wrong option', '#3D4A5F', '#EEF1F7'],
];
const E = [
  { type: 0, tag: 'R1', subject: 'Polity', src: 'UPSC 2020 paper · Q', q: 'Under the Indian Constitution, concentration of wealth violates', yours: '(a) the Right to Equality', correct: '(b) the Directive Principles of State Policy', fact: 'Art. 39(c) — economic system must not concentrate wealth. DPSP, not FR.', trap: '"Equality" sounds right; the Article sits in Part IV.' },
  { type: 1, tag: 'R2', subject: 'Polity', src: 'Statement Drill', q: '"The President can dissolve both Houses of Parliament."', yours: 'True', correct: 'False', fact: 'Rajya Sabha is a permanent House; only Lok Sabha is dissolved (Art. 85).', trap: '"both" — an absolute word hiding the exception.' },
  { type: 2, tag: 'R1', subject: 'Polity', src: 'UPSC 2017 paper · Q', q: 'Which one of the following objectives is not embodied in the Preamble to the Constitution of India?', yours: '(c) Liberty of expression', correct: '(b) Economic liberty', fact: 'Preamble: liberty of thought, expression, belief, faith, worship. "Economic" appears only under Justice.', trap: '"not embodied" — read the negative; you answered the opposite question.' },
  { type: 3, tag: 'R2', subject: 'Geography', src: 'UPSC 2014 paper · Q', q: 'Which of the following phenomena might have influenced the evolution of organisms? 1. Continental drift 2. Glacial cycles', yours: '(a) 1 only', correct: '(c) Both 1 and 2', fact: 'Glacial cycles drove extinctions, migration and speciation too.', trap: 'You eliminated 2 by assuming "glacial = climate only".' },
  { type: 4, tag: 'R3', subject: 'Int. Relations', src: 'UPSC 2016 paper · Q', q: 'Which of the following is not a member of "Gulf Cooperation Council"?', yours: '(c) Oman', correct: '(a) Iran', fact: 'GCC: Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, Oman.', trap: 'Pure guess — learn the 6 as a static list.' },
  { type: 1, tag: 'R2', subject: 'Polity', src: 'Statement Drill', q: '"Fundamental Duties were added by the 44th Amendment."', yours: 'True', correct: 'False', fact: '42nd Amendment (1976) added Part IV-A; 86th added the 11th duty (2002).', trap: 'Confusable pair: 42nd vs 44th.' },
];
class Logic extends React.Component {
  constructor(p) { super(p); this.state = { type: null, subject: 'All' }; }
  renderVals() {
    const s = this.state;
    const counts = TYPES.map((_, i) => E.filter((e) => e.type === i).length);
    const max = Math.max(...counts, 1);
    const list = E.filter((e) => (s.type === null || e.type === s.type) && (s.subject === 'All' || e.subject === s.subject));
    const tab = (on) => ({ borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF') });
    return {
      typeBars: TYPES.map(([label, fg], i) => ({
        label, n: counts[i],
        pick: () => this.setState({ type: s.type === i ? null : i }),
        rowStyle: { display: 'flex', alignItems: 'center', gap: '12px', background: s.type === i ? '#F6F7FB' : 'transparent', border: 0, borderRadius: '8px', padding: '4px 6px', color: '#0F1B2D' },
        bar: { display: 'block', height: '100%', borderRadius: '99px', background: i === 0 ? '#7C4DDB' : i < 3 ? '#2448C8' : '#9AA4B5', width: (counts[i] / max) * 100 + '%' },
      })),
      subjTabs: ['All', 'Polity', 'Geography', 'Int. Relations'].map((x) => ({ label: x, pick: () => this.setState({ subject: x }), style: tab(s.subject === x) })),
      countText: list.length + ' mistakes' + (s.type !== null ? ' · ' + TYPES[s.type][0] : ''),
      entries: list.map((e) => ({
        ...e, type: TYPES[e.type][0],
        typeStyle: { background: TYPES[e.type][2], color: TYPES[e.type][1], padding: '4px 9px', borderRadius: '999px', fontWeight: 600 },
        cost: e.src === 'Statement Drill' ? 'drill' : '−0.66 marks',
      })),
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Prelims Mistakes" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "16px"}}>
<div>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Prelims · Mistake Book</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Every wrong tick, and why it happened</h1>
<p style={{"margin": "8px 0 0", "fontSize": "15px", "color": "#556175", "maxWidth": "680px"}}>Filled automatically from your tests and drills. Kept separate from the Mains Error Book.</p>
</div>
<div style={{"display": "flex", "gap": "10px"}}>
<a href="/revision" style={{"background": "#FFFFFF", "border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Send to Revision</a>
<a href="/prelims/test-centre" style={{"background": "#2448C8", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Retest my mistakes</a>
</div>
</div>


<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "24px"}}>
<div style={{"flex": "2 1 460px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>WHY YOU LOST MARKS</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "14px"}}>
{(v.typeBars || []).map((b, index) => (<React.Fragment key={index}>
<button onClick={b.pick} style={b.rowStyle}>
<span style={{"width": "190px", "textAlign": "left", "fontSize": "14px"}}>{b.label}</span>
<span style={{"flex": "1", "height": "10px", "background": "#EEF1F7", "borderRadius": "99px", "overflow": "hidden"}}><span style={b.bar}></span></span>
<span style={{"width": "28px", "textAlign": "right", "fontSize": "14px", "fontWeight": "600"}}>{b.n}</span>
</button>
</React.Fragment>))}
</div>
<div style={{"fontSize": "12px", "color": "#5F6A7D", "marginTop": "10px"}}>Tap a row to filter. Sample entries shown.</div>
</div>
<div style={{"flex": "1 1 280px", "minWidth": "0", "background": "#E8EEFD", "borderRadius": "18px", "padding": "22px", "fontSize": "14px", "lineHeight": "1.6", "color": "#1B379C"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "fontWeight": "600"}}>THIS WEEK'S READING</div>
<p style={{"margin": "10px 0 0"}}>Wrong <b>R1</b> answers are the most expensive: you were sure and still lost 0.66. They point to facts you've learned wrongly — fix these first.</p>
<p style={{"margin": "10px 0 0"}}>Your <b>absolute-word</b> traps ("only", "all", "never") repeat. Underline them before marking T/F.</p>
</div>
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "20px", "alignItems": "center"}}>
{(v.subjTabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}
<span style={{"marginLeft": "auto", "fontSize": "14px", "color": "#556175"}}>{v.countText}</span>
</div>

<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "14px"}}>
{(v.entries || []).map((e, index) => (<React.Fragment key={index}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "padding": "18px 20px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "alignItems": "center", "fontSize": "12px"}}>
<span style={e.typeStyle}>{e.type}</span>
<span style={{"background": "#EEF1F7", "color": "#3D4A5F", "padding": "4px 9px", "borderRadius": "999px", "fontWeight": "600"}}>{e.tag}</span>
<span style={{"color": "#5F6A7D"}}>{e.src}</span>
<span style={{"marginLeft": "auto", "color": "#5F6A7D"}}>{e.cost}</span>
</div>
<p style={{"margin": "10px 0 0", "fontSize": "15px", "lineHeight": "1.55", "fontWeight": "500"}}>{e.q}</p>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "18px", "marginTop": "8px", "fontSize": "14px"}}>
<span style={{"color": "#556175"}}>You: <span style={{"textDecoration": "line-through"}}>{e.yours}</span></span>
<span>Correct: <span style={{"color": "#2448C8", "fontWeight": "600"}}>{e.correct}</span></span>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px", "marginTop": "12px"}}>
<div style={{"flex": "1 1 240px", "background": "#F6F7FB", "borderRadius": "10px", "padding": "10px 12px", "fontSize": "13px", "lineHeight": "1.5"}}><span style={{"fontWeight": "600", "color": "#1B379C"}}>Fact to fix · </span>{e.fact}</div>
<div style={{"flex": "1 1 240px", "background": "#F6F7FB", "borderRadius": "10px", "padding": "10px 12px", "fontSize": "13px", "lineHeight": "1.5"}}><span style={{"fontWeight": "600", "color": "#5B2DB0"}}>The trap · </span>{e.trap}</div>
</div>
</div>
</React.Fragment>))}
</div>
</main>
</div>
  );
};

export default function PrelimsMistakesPage(props) {
  return <Logic {...props} />;
}

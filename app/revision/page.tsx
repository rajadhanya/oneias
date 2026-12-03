// @ts-nocheck
'use client';
// Generated from design/Revision.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const CARDS = [
  { kind: 'Wrong R1', tag: 'Polity · DPSP · UPSC Prelims 2020', front: 'Concentration of wealth violates which part of the Constitution?', back: 'Directive Principles of State Policy — Art. 39(c).', origin: 'From your test: marked R1 (100% sure) but answered "Right to Equality".' },
  { kind: 'Error Book', tag: 'GS-II · Polity · Governor', front: 'Which two commissions’ recommendations must a Governor answer cite?', back: 'Sarkaria Commission (1988) and Punchhi Commission (2010).', origin: 'Missed in Attempt 1 of "Governor: link or lever".' },
  { kind: 'Flashcard', tag: 'Polity · Preamble', front: 'Which liberties does the Preamble secure?', back: 'Liberty of thought, expression, belief, faith and worship. "Economic" appears only under Justice.', origin: 'From your Polity foundation notes.' },
  { kind: 'Flashcard', tag: 'Polity · Fundamental Rights', front: 'Abolition of untouchability — which Article, and which group of rights?', back: 'Art. 17, under the Right to Equality (Arts. 14–18).', origin: 'From your Polity foundation notes.' },
  { kind: 'Error Book', tag: 'GS-I · Geography · Earthquakes', front: 'What must an "explain why" Geography answer on Himalayan earthquakes include?', back: 'A labelled diagram of plate convergence with MCT/MBT thrust faults.', origin: 'Missed in Attempt 1 · decoding rule.' },
  { kind: 'Flashcard', tag: 'IR · Groupings', front: 'Name the six members of the Gulf Cooperation Council.', back: 'Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, Oman.', origin: 'Static list (P-L2).' },
];
const KIND = { 'Wrong R1': ['#F1EBFE', '#5B2DB0'], 'Error Book': ['#E8EEFD', '#1B379C'], Flashcard: ['#EEF1F7', '#3D4A5F'] };

class Logic extends React.Component {
  constructor(p) { super(p); this.state = { filter: 'All', pos: 0, back: false, graded: 0 }; }
  renderVals() {
    const s = this.state;
    const deck = CARDS.filter((c) => s.filter === 'All' || c.kind === s.filter);
    const c = deck[s.pos];
    const grade = () => this.setState({ pos: s.pos + 1, back: false, graded: s.graded + 1 });
    const tab = (on) => ({ borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF') });
    const w = [['Today', 6], ['Fri', 4], ['Sat', 9], ['Sun', 3], ['Mon', 7], ['Tue', 5], ['Wed', 8]];
    return {
      hasCard: !!c, noCard: !c, showBack: !!c && s.back, hideBack: !!c && !s.back,
      queueText: c ? 'Card ' + (s.pos + 1) + ' of ' + deck.length + ' due today' : '',
      doneText: s.graded + ' cards reviewed. Next batch tomorrow.',
      card: c ? { ...c, kindStyle: { background: KIND[c.kind][0], color: KIND[c.kind][1], fontWeight: 600, padding: '4px 10px', borderRadius: '999px' } } : {},
      reveal: () => this.setState({ back: true }),
      reset: () => this.setState({ pos: 0, back: false, graded: 0 }),
      grades: [['Again', 'tomorrow'], ['Hard', '3 days'], ['Good', '1 week'], ['Easy', '3 weeks']].map(([label, next], i) => ({
        label, next, pick: grade,
        style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', padding: '12px 6px', borderRadius: '12px', background: i === 2 ? '#2448C8' : '#FFFFFF', color: i === 2 ? '#FFFFFF' : '#0F1B2D', border: '1px solid ' + (i === 2 ? '#2448C8' : '#CBD2DF') },
      })),
      filters: ['All', 'Error Book', 'Wrong R1', 'Flashcard'].map((f) => ({ label: f, pick: () => this.setState({ filter: f, pos: 0, back: false }), style: tab(s.filter === f) })),
      week: w.map(([d, n]) => ({ d, n, style: { width: '100%', maxWidth: '26px', borderRadius: '6px 6px 0 0', background: d === 'Today' ? '#2448C8' : '#C9D6FA', height: n * 8 + 'px' } })),
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Revision" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Revision engine</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Your mistakes come back before the exam does</h1>
<p style={{"margin": "10px 0 0", "fontSize": "15px", "color": "#556175", "maxWidth": "720px"}}>Error Book misses, wrong R1 answers and your notes' flashcards return on a spaced schedule — 1 day, 3 days, a week, three weeks — until they stick.</p>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "24px", "alignItems": "flex-start"}}>

<div style={{"flex": "2 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "10px"}}>
<div style={{"display": "flex", "gap": "8px"}}>{(v.filters || []).map((f, index) => (<React.Fragment key={index}><button onClick={f.pick} style={f.style}>{f.label}</button></React.Fragment>))}</div>
<span style={{"fontSize": "14px", "color": "#556175"}}>{v.queueText}</span>
</div>

{(v.hasCard) ? (<>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "20px", "padding": "30px", "minHeight": "300px", "display": "flex", "flexDirection": "column"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px", "fontSize": "13px", "color": "#5F6A7D"}}><span style={v.card.kindStyle}>{v.card.kind}</span><span>{v.card.tag}</span></div>
<p style={{"margin": "20px 0 0", "fontSize": "21px", "lineHeight": "1.5", "fontWeight": "500"}}>{v.card.front}</p>
{(v.showBack) ? (<>
<div style={{"marginTop": "20px", "paddingTop": "20px", "borderTop": "1px solid #E2E6EF"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#2448C8", "fontWeight": "600"}}>ANSWER</div>
<p style={{"margin": "8px 0 0", "fontSize": "17px", "lineHeight": "1.6", "color": "#0F1B2D"}}>{v.card.back}</p>
<div style={{"marginTop": "10px", "fontSize": "13px", "color": "#556175"}}>{v.card.origin}</div>
</div>
</>) : null}
<div style={{"marginTop": "auto", "paddingTop": "24px"}}>
{(v.hideBack) ? (<>
<button onClick={v.reveal} style={{"width": "100%", "background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "16px", "padding": "15px", "borderRadius": "12px"}}>Show answer</button>
</>) : null}
{(v.showBack) ? (<>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(4, minmax(0, 1fr))", "gap": "10px"}}>
{(v.grades || []).map((g, index) => (<React.Fragment key={index}>
<button onClick={g.pick} style={g.style}><span style={{"fontWeight": "600"}}>{g.label}</span><span style={{"fontSize": "12px", "opacity": "0.8"}}>{g.next}</span></button>
</React.Fragment>))}
</div>
</>) : null}
</div>
</div>
</>) : null}
{(v.noCard) ? (<>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "20px", "padding": "48px", "textAlign": "center"}}>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px", "fontWeight": "700"}}>Today's revision is done</div>
<div style={{"fontSize": "15px", "color": "#556175", "marginTop": "8px"}}>{v.doneText}</div>
<button onClick={v.reset} style={{"marginTop": "20px", "background": "#FFFFFF", "border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Start again</button>
</div>
</>) : null}
</div>

<div style={{"flex": "1 1 300px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>DUE NEXT 7 DAYS</div>
<div style={{"display": "flex", "alignItems": "flex-end", "justifyContent": "space-between", "gap": "8px", "height": "110px", "marginTop": "14px"}}>
{(v.week || []).map((w, index) => (<React.Fragment key={index}>
<div style={{"flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "4px"}}><span style={{"fontSize": "11px", "color": "#3D4A5F"}}>{w.n}</span><div style={w.style}></div><span style={{"fontSize": "11px", "color": "#5F6A7D"}}>{w.d}</span></div>
</React.Fragment>))}
</div>
<div style={{"fontSize": "12px", "color": "#5F6A7D", "marginTop": "8px"}}>Sample schedule</div>
</div>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>WHERE CARDS COME FROM</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "14px", "fontSize": "14px"}}>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span>Error Book misses</span><span style={{"fontWeight": "600"}}>auto</span></div>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span>Wrong R1 answers in tests</span><span style={{"fontWeight": "600"}}>auto</span></div>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span>Flashcards from your notes</span><span style={{"fontWeight": "600"}}>manual</span></div>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span>Static lists (P-L2)</span><span style={{"fontWeight": "600"}}>manual</span></div>
</div>
</div>
<div style={{"background": "#E8EEFD", "borderRadius": "18px", "padding": "22px", "fontSize": "14px", "lineHeight": "1.6", "color": "#1B379C"}}>
<div style={{"fontWeight": "600"}}>How grading works</div>
Again → tomorrow · Hard → 3 days · Good → 1 week · Easy → 3 weeks. A card you get right four times in a row retires.
</div>
</div>
</div>
</main>
</div>
  );
};

export default function RevisionPage(props) {
  return <Logic {...props} />;
}

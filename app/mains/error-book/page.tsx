// @ts-nocheck
'use client';
// Generated from design/ErrorBook.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const BOOK = [
  { id: 'gov', paper: 'GS-II', topic: 'POLITY → GOVERNOR', short: 'Governor: link or lever of the Union?', tag: 'Sample question · GS-II · Polity', marks: '15 marks · 250 words', text: 'Discuss the role of the Governor in India’s federal structure. Is the office a link between the Union and the State, or a lever of the Union?',
    demands: [['Art. 153–162 position', 1], ['Discretionary powers', 1], ['Art. 356 reports', 1], ['Sarkaria & Punchhi', 1], ['SC case on assent delay', 0], ['Way forward', 1]],
    attempts: [
      { label: 'Attempt 1', score: '6.5/15', date: '[date]', hand: ['Governor = constitutional head of state (Art 153).', 'Appointed by President, holds office during', 'pleasure. Acts on CoM advice except discretion...', 'Misuse: Art 356, delay in bills.'], note: 'No commission reports cited', missed: 'Sarkaria & Punchhi recommendations; a recent SC judgment; weak conclusion.' },
      { label: 'Attempt 2', score: '9/15', date: '[date]', hand: ['Intro: Governor as "agent of Centre" debate.', 'Link: Art 167, reports, constitutional head.', 'Lever: Art 356, Art 200 delays — Sarkaria,', 'Punchhi: fixed tenure, impeachment-like removal.'], note: 'Add the SC ruling on assent timelines', missed: 'A recent SC case on bill assent.' },
    ], rule: '"Link or lever" asks for both sides — give equal space to each before judging.' },
  { id: 'ad', paper: 'GS-II', topic: 'POLITY → TENTH SCHEDULE', short: 'Anti-defection law: has it met its aim?', tag: 'Sample question · GS-II · Polity', marks: '15 marks · 250 words', text: 'Has the Tenth Schedule succeeded in curbing political defections? Suggest reforms.',
    demands: [['52nd & 91st Amendments', 1], ['Speaker as tribunal', 1], ['Kihoto Hollohan', 1], ['Recent case', 0], ['Reforms', 1]],
    attempts: [{ label: 'Attempt 1', score: '7/15', date: '[date]', hand: ['52nd Amendment 1985 → Tenth Schedule.', 'Grounds: voluntarily giving up membership...', 'Speaker decides — Kihoto Hollohan 1992.', 'Merger exception 2/3.'], note: 'No recent case cited', missed: 'A recent Supreme Court case; Law Commission / EC suggestions.' }],
    rule: '"Has it succeeded" needs evidence both ways, then a verdict.' },
  { id: 'eq', paper: 'GS-I', topic: 'GEOGRAPHY → EARTHQUAKES', short: 'Why is the Himalayan region earthquake-prone?', tag: 'Sample question · GS-I · Geography', marks: '10 marks · 150 words', text: 'Explain why the Himalayan region is highly prone to earthquakes.',
    demands: [['Plate convergence', 1], ['MBT / MCT faults', 1], ['Diagram', 0], ['Example quake', 1]],
    attempts: [{ label: 'Attempt 1', score: '5/10', date: '[date]', hand: ['Indian plate moving north into Eurasian plate.', 'Stress builds along thrust faults — MCT, MBT.', 'Young fold mountains, still rising.', 'Eg. Nepal 2015.'], note: 'Draw the plate boundary diagram', missed: 'Diagram of convergence and thrust faults.' }],
    rule: 'Geography "explain why" → a labelled diagram is expected.' },
];

class Logic extends React.Component {
  constructor(p) { super(p); this.state = { paper: 'All', sel: 'gov' }; }
  renderVals() {
    const s = this.state;
    const list = BOOK.filter((b) => s.paper === 'All' || b.paper === s.paper);
    const q = BOOK.find((b) => b.id === s.sel) || BOOK[0];
    const groups = [];
    list.forEach((b) => {
      let g = groups.find((x) => x.topic === b.topic);
      if (!g) { g = { topic: b.topic, items: [] }; groups.push(g); }
      const on = b.id === q.id;
      g.items.push({
        short: b.short, meta: b.attempts.length + (b.attempts.length === 1 ? ' attempt · ' : ' attempts · ') + b.attempts[b.attempts.length - 1].score,
        pick: () => this.setState({ sel: b.id }),
        style: { width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left', padding: '12px', borderRadius: '12px', border: '1px solid ' + (on ? '#2448C8' : 'transparent'), background: on ? '#E8EEFD' : 'transparent', color: '#0F1B2D', marginBottom: '4px' },
      });
    });
    const tab = (on) => ({ borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF') });
    const max = parseFloat(q.marks);
    return {
      groups,
      paperTabs: ['All', 'GS-I', 'GS-II', 'GS-III', 'GS-IV'].map((p) => ({ label: p, pick: () => this.setState({ paper: p }), style: tab(s.paper === p) })),
      q: {
        tag: q.tag, marks: q.marks, text: q.text, rule: q.rule,
        demands: q.demands.map(([label, ok]) => ({ label, mark: ok ? '✓' : '○', style: { fontSize: '13px', padding: '7px 11px', borderRadius: '999px', background: ok ? '#E8EEFD' : '#FFFFFF', color: ok ? '#1B379C' : '#556175', border: '1px solid ' + (ok ? '#2448C8' : '#CBD2DF') } })),
        attempts: q.attempts.map((a) => ({ label: a.label, score: a.score, date: a.date, note: a.note, missed: a.missed, hand1: a.hand[0], hand2: a.hand[1], hand3: a.hand[2], hand4: a.hand[3] })),
        bars: q.attempts.map((a, i) => ({ label: 'A' + (i + 1), score: a.score.split('/')[0], style: { width: '40px', borderRadius: '8px 8px 0 0', background: i === q.attempts.length - 1 ? '#2448C8' : '#C9D6FA', height: Math.round((parseFloat(a.score) / max) * 80) + 'px' } })),
      },
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Error Book" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "16px"}}>
<div>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Mains Error Book</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Every attempt, every miss, filed by topic</h1>
</div>
<div style={{"display": "flex", "gap": "8px"}}>{(v.paperTabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}</div>
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "24px", "alignItems": "flex-start"}}>


<div style={{"flex": "1 1 280px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "16px"}}>
{(v.groups || []).map((g, index) => (<React.Fragment key={index}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600", "padding": "10px 8px 6px"}}>{g.topic}</div>
{(g.items || []).map((it, index) => (<React.Fragment key={index}>
<button onClick={it.pick} style={it.style}>
<span style={{"fontSize": "14px", "lineHeight": "1.4"}}>{it.short}</span>
<span style={{"fontSize": "12px", "color": "#5F6A7D", "marginTop": "4px"}}>{it.meta}</span>
</button>
</React.Fragment>))}
</React.Fragment>))}
</div>


<div style={{"flex": "3 1 560px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px", "fontSize": "13px", "color": "#5F6A7D"}}><span>{v.q.tag}</span><span>{v.q.marks}</span></div>
<p style={{"margin": "10px 0 0", "fontSize": "18px", "lineHeight": "1.55", "fontWeight": "500"}}>{v.q.text}</p>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600", "marginTop": "18px"}}>DEMAND CHECKLIST</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "10px"}}>
{(v.q.demands || []).map((d, index) => (<React.Fragment key={index}><span style={d.style}>{d.mark} {d.label}</span></React.Fragment>))}
</div>
<div style={{"fontSize": "13px", "color": "#556175", "marginTop": "10px"}}>Ticks show demands met in your latest attempt.</div>
</div>


<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px"}}>
{(v.q.attempts || []).map((a, index) => (<React.Fragment key={index}>
<div style={{"flex": "1 1 300px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "20px"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "baseline"}}>
<span style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "600"}}>{a.label}</span>
<span style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "26px", "fontWeight": "700", "color": "#2448C8"}}>{a.score}</span>
</div>
<div style={{"fontSize": "12px", "color": "#5F6A7D", "marginTop": "2px"}}>{a.date}</div>
<div style={{"position": "relative", "marginTop": "14px", "height": "220px", "borderRadius": "12px", "background": "#FBFBF7", "border": "1px solid #E2E6EF", "overflow": "hidden", "padding": "16px", "boxSizing": "border-box", "fontFamily": "Caveat,cursive", "fontSize": "19px", "lineHeight": "1.45", "color": "#2B3245"}}>
<div>{a.hand1}</div><div>{a.hand2}</div><div>{a.hand3}</div><div>{a.hand4}</div>
<div style={{"position": "absolute", "right": "12px", "top": "14px", "maxWidth": "46%", "background": "#E8EEFD", "border": "1px solid #2448C8", "borderRadius": "8px", "padding": "6px 8px", "fontFamily": "Inter,sans-serif", "fontSize": "12px", "lineHeight": "1.4", "color": "#1B379C"}}>{a.note}</div>
<div style={{"position": "absolute", "left": "0", "right": "0", "bottom": "0", "padding": "6px 12px", "background": "rgba(255,255,255,0.9)", "fontFamily": "Inter,sans-serif", "fontSize": "11px", "color": "#5F6A7D"}}>Photo of handwritten answer · marked</div>
</div>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600", "marginTop": "14px"}}>MISSED</div>
<div style={{"fontSize": "14px", "lineHeight": "1.55", "color": "#3D4A5F", "marginTop": "4px"}}>{a.missed}</div>
</div>
</React.Fragment>))}
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px"}}>
<div style={{"flex": "2 1 360px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>IMPROVEMENT ACROSS ATTEMPTS</div>
<div style={{"display": "flex", "alignItems": "flex-end", "gap": "18px", "height": "120px", "marginTop": "14px"}}>
{(v.q.bars || []).map((b, index) => (<React.Fragment key={index}>
<div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "6px", "width": "64px"}}><span style={{"fontSize": "13px", "fontWeight": "600"}}>{b.score}</span><div style={b.style}></div><span style={{"fontSize": "12px", "color": "#5F6A7D"}}>{b.label}</span></div>
</React.Fragment>))}
</div>
</div>
<div style={{"flex": "1 1 240px", "background": "#E8EEFD", "borderRadius": "18px", "padding": "22px", "display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "14px"}}>
<div><div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#1B379C", "fontWeight": "600"}}>DECODING RULE LEARNED</div><p style={{"margin": "8px 0 0", "fontSize": "14px", "lineHeight": "1.55", "color": "#1B379C"}}>{v.q.rule}</p></div>
<a href="/mains/answer-lab" style={{"background": "#2448C8", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px", "textAlign": "center"}}>Reattempt now</a>
</div>
</div>
</div>
</div>
</main>
</div>
  );
};

export default function ErrorBookPage(props) {
  return <Logic {...props} />;
}

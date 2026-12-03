// @ts-nocheck
'use client';
// Generated from design/PYQMaps.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const TOPICS = {
  Polity: ['Preamble & salient features', 'Fundamental Rights', 'DPSP & Fundamental Duties', 'Parliament & State legislature', 'President, Governor & executive', 'Judiciary', 'Federalism & Centre–State', 'Local government', 'Constitutional & statutory bodies', 'Amendments & basic structure'],
  Geography: ['Geomorphology', 'Climatology', 'Oceanography', 'Biogeography', 'Indian physiography', 'Agriculture & resources', 'Mapping'],
  Economy: ['Money & banking', 'Fiscal policy & budget', 'External sector', 'Agriculture economy', 'Infrastructure'],
  History: ['Ancient', 'Medieval', 'Modern & freedom struggle', 'Art & culture'],
  Environment: ['Ecology basics', 'Biodiversity & protected areas', 'Climate change', 'Pollution & conventions'],
  'UP Special': ['UP geography', 'UP history & culture', 'UP economy & schemes'],
};
const REAL = {
  'Preamble & salient features': [{ tag: 'UPSC Prelims 2017', text: 'Which one of the following objectives is not embodied in the Preamble to the Constitution of India?', status: 'Attempted · correct' }],
  'Fundamental Rights': [{ tag: 'UPSC Prelims 2020', text: 'Which one of the following categories of Fundamental Rights incorporates protection against untouchability as a form of discrimination?', status: 'Not attempted' }],
  'DPSP & Fundamental Duties': [
    { tag: 'UPSC Prelims 2020', text: 'Under the Indian Constitution, concentration of wealth violates', status: 'Attempted · correct' },
    { tag: 'UPSC Prelims 2015', text: 'The ideal of "Welfare State" in the Indian Constitution is enshrined in its', status: 'Not attempted' },
  ],
};
const YEARS = [];
for (let y = 2013; y <= 2025; y++) YEARS.push(y);
const shade = ['#EEF1F7', '#C9D6FA', '#7E9AF0', '#2448C8'];
const tab = (on) => ({ borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF'), fontWeight: on ? 600 : 400 });

class Logic extends React.Component {
  constructor(p) { super(p); this.state = { exam: 'Both', stage: 'Prelims', subject: 'Polity', open: { 'DPSP & Fundamental Duties': true } }; }
  renderVals() {
    const s = this.state;
    const seed = (s.stage === 'Prelims' ? 3 : 7) + (s.exam === 'UPPCS' ? 5 : 0);
    const rows = TOPICS[s.subject].map((topic, ti) => {
      const cells = YEARS.map((y, yi) => {
        const n = ((ti * 7 + yi * 3 + seed) * (ti + 2)) % 5 === 0 ? 0 : ((ti + yi + seed) % 4);
        return { n: n || '', style: { height: '26px', borderRadius: '5px', background: shade[Math.min(3, n)], color: n >= 2 ? '#FFFFFF' : '#1B379C', fontSize: '11px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' } };
      });
      const total = cells.reduce((a, c) => a + (c.n || 0), 0);
      const open = !!s.open[topic];
      const qs = REAL[topic] && s.stage === 'Prelims' && s.exam !== 'UPPCS' ? REAL[topic] : [{ tag: (s.exam === 'UPPCS' ? 'UPPCS ' : 'UPSC ') + s.stage + ' [year]', text: '[Exact question wording from your depth map]', status: '—' }];
      return {
        topic, cells, open, qs, chev: open ? '▾' : '▸',
        upsc: s.exam === 'UPPCS' ? '—' : total,
        uppcs: s.exam === 'UPSC' ? '—' : Math.round(total * 0.8),
        toggle: () => this.setState({ open: { ...s.open, [topic]: !open } }),
      };
    });
    return {
      years: YEARS.map((y) => "'" + String(y).slice(2)),
      rows,
      examTabs: ['Both', 'UPSC', 'UPPCS'].map((e) => ({ label: e, pick: () => this.setState({ exam: e }), style: tab(s.exam === e) })),
      stageTabs: ['Prelims', 'Mains'].map((e) => ({ label: e, pick: () => this.setState({ stage: e }), style: tab(s.stage === e) })),
      subjTabs: Object.keys(TOPICS).map((e) => ({ label: e, pick: () => this.setState({ subject: e, open: {} }), style: tab(s.subject === e) })),
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Prelims PYQs" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>PYQ Depth Maps</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>What the exam has asked, topic by topic</h1>
<p style={{"margin": "10px 0 0", "fontSize": "15px", "color": "#556175", "maxWidth": "720px"}}>Every UPSC and UPPCS PYQ mapped to its syllabus topic. Darker cells mean more questions that year. Open a topic to see the exact questions, topper copies and your attempts.</p>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "24px", "alignItems": "flex-end"}}>
<div><div style={{"fontSize": "12px", "color": "#5F6A7D", "marginBottom": "8px"}}>Exam</div><div style={{"display": "flex", "gap": "8px"}}>{(v.examTabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}</div></div>
<div><div style={{"fontSize": "12px", "color": "#5F6A7D", "marginBottom": "8px"}}>Stage</div><div style={{"display": "flex", "gap": "8px"}}>{(v.stageTabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}</div></div>
<div><div style={{"fontSize": "12px", "color": "#5F6A7D", "marginBottom": "8px"}}>Subject</div><div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>{(v.subjTabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}</div></div>
</div>

<div style={{"marginTop": "16px", "padding": "10px 14px", "background": "#E8EEFD", "borderRadius": "10px", "fontSize": "13px", "color": "#1B379C"}}>Demo pattern shown. Real counts and exact questions load from your depth maps.</div>

<div style={{"marginTop": "16px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "overflowX": "auto"}}>
<div style={{"minWidth": "900px"}}>
<div style={{"display": "grid", "gridTemplateColumns": "220px 70px 70px 1fr", "gap": "12px", "padding": "14px 20px", "borderBottom": "1px solid #E2E6EF", "fontSize": "12px", "color": "#5F6A7D", "alignItems": "end"}}>
<span style={{"letterSpacing": "0.06em"}}>TOPIC</span><span>UPSC</span><span>UPPCS</span>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(13, minmax(0, 1fr))", "gap": "4px", "textAlign": "center"}}>{(v.years || []).map((y, index) => (<React.Fragment key={index}><span>{y}</span></React.Fragment>))}</div>
</div>
{(v.rows || []).map((r, index) => (<React.Fragment key={index}>
<div style={{"borderBottom": "1px solid #E2E6EF"}}>
<button onClick={r.toggle} aria-expanded={r.open} style={{"width": "100%", "display": "grid", "gridTemplateColumns": "220px 70px 70px 1fr", "gap": "12px", "alignItems": "center", "padding": "12px 20px", "background": "transparent", "border": "0", "textAlign": "left", "color": "#0F1B2D", "fontSize": "14px"}}>
<span style={{"fontWeight": "500"}}>{r.chev} {r.topic}</span>
<span style={{"fontWeight": "600", "color": "#2448C8"}}>{r.upsc}</span>
<span style={{"fontWeight": "600", "color": "#3D4A5F"}}>{r.uppcs}</span>
<span style={{"display": "grid", "gridTemplateColumns": "repeat(13, minmax(0, 1fr))", "gap": "4px"}}>{(r.cells || []).map((c, index) => (<React.Fragment key={index}><span style={c.style}>{c.n}</span></React.Fragment>))}</span>
</button>
{(r.open) ? (<>
<div style={{"padding": "4px 20px 20px 44px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
{(r.qs || []).map((q, index) => (<React.Fragment key={index}>
<div style={{"background": "#F6F7FB", "border": "1px solid #E2E6EF", "borderRadius": "12px", "padding": "14px 16px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px", "fontSize": "12px", "color": "#5F6A7D"}}><span>{q.tag}</span><span>{q.status}</span></div>
<div style={{"fontSize": "14px", "lineHeight": "1.55", "marginTop": "6px"}}>{q.text}</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "14px", "marginTop": "10px", "fontSize": "13px"}}><a href="/prelims/test-centre">Practise</a><a href="/mains/answer-lab">Model answer</a><a href="#">Topper copy</a><a href="/mains/error-book">My attempts</a></div>
</div>
</React.Fragment>))}
</div>
</>) : null}
</div>
</React.Fragment>))}
</div>
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "20px"}}>
<div style={{"flex": "1 1 300px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>UPSC ↔ UPPCS OVERLAP</div>
<p style={{"margin": "10px 0 0", "fontSize": "14px", "lineHeight": "1.6", "color": "#3D4A5F"}}>Topics asked in both exams are marked, so one preparation covers two papers. UPPCS-only areas (UP Special) sit in their own section.</p>
</div>
<div style={{"flex": "1 1 300px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>LEGEND</div>
<div style={{"display": "flex", "gap": "6px", "alignItems": "center", "marginTop": "12px", "fontSize": "13px", "color": "#3D4A5F"}}>
<span style={{"width": "22px", "height": "22px", "borderRadius": "5px", "background": "#EEF1F7"}}></span>0
<span style={{"width": "22px", "height": "22px", "borderRadius": "5px", "background": "#C9D6FA", "marginLeft": "8px"}}></span>1
<span style={{"width": "22px", "height": "22px", "borderRadius": "5px", "background": "#7E9AF0", "marginLeft": "8px"}}></span>2
<span style={{"width": "22px", "height": "22px", "borderRadius": "5px", "background": "#2448C8", "marginLeft": "8px"}}></span>3+ questions
</div>
</div>
</div>
</main>
</div>
  );
};

export default function PyqMapsPage(props) {
  return <Logic {...props} />;
}

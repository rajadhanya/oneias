// @ts-nocheck
'use client';
// Generated from design/Progress.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

class Logic extends React.Component {
  renderVals() {
    const hours = [['Mon', 10.5], ['Tue', 9.2], ['Wed', 10.1], ['Thu', 7.8], ['Fri', 10.4], ['Sat', 11], ['Sun', 8.5]];
    const days = hours.map(([day, h]) => ({ day, h: h + 'h', style: { width: '100%', maxWidth: '48px', borderRadius: '8px 8px 0 0', background: h >= 10 ? '#2448C8' : '#C9D6FA', height: Math.round((h / 12) * 200) + 'px' } }));
    const cal = [];
    for (let i = 0; i < 1; i++) cal.push({ n: '', style: { height: '30px' } });
    for (let d = 1; d <= 31; d++) {
      const past = d <= 3;
      const hit = past && d !== 2;
      cal.push({ n: d, style: { height: '30px', borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: past ? 600 : 400, background: !past ? '#F6F7FB' : hit ? '#2448C8' : '#C9D6FA', color: hit ? '#FFFFFF' : past ? '#1B379C' : '#5F6A7D' } });
    }
    const st = { done: ['✓', '#2448C8', '#FFFFFF'], doing: ['…', '#C9D6FA', '#1B379C'], todo: ['', '#EEF1F7', '#5F6A7D'] };
    const row = (name, arr) => ({ name, cells: arr.map((k) => ({ t: st[k][0], style: { height: '34px', borderRadius: '8px', background: st[k][1], color: st[k][2], display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 } })) });
    return {
      days, cal,
      kpis: [
        { label: 'This week', value: '67.5h', note: 'sample · target 70h' },
        { label: 'Streak', value: '[n] days', note: '10h days in a row' },
        { label: 'Answers written', value: '[n]', note: 'this month' },
        { label: 'Prelims accuracy', value: '[n]%', note: 'last 3 tests' },
      ],
      levels: [
        row('Polity', ['done', 'done', 'done', 'doing', 'doing', 'todo', 'todo']),
        row('Geography', ['done', 'doing', 'doing', 'todo', 'doing', 'todo', 'todo']),
        row('Economy', ['todo', 'todo', 'todo', 'todo', 'todo', 'todo', 'todo']),
        row('History', ['todo', 'todo', 'todo', 'todo', 'todo', 'todo', 'todo']),
        row('Ethics', ['todo', 'todo', 'todo', 'todo', 'todo', 'todo', 'todo']),
      ],
      tests: [
        { name: 'UPSC 2020 paper', score: '[score]', r1: '[%]', r2: '[%]', r3: '[%]' },
        { name: 'UPPCS Polity full test', score: '[score]', r1: '[%]', r2: '[%]', r3: '[%]' },
        { name: 'Geography subject test', score: '[score]', r1: '[%]', r2: '[%]', r3: '[%]' },
      ],
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Progress" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Progress · Study Clock & Level Log</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Raja's preparation, week by week</h1>
<div style={{"fontSize": "13px", "color": "#5F6A7D", "marginTop": "6px"}}>Sample week shown — fills from your Study Clock.</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "marginTop": "22px"}}>
{(v.kpis || []).map((k, index) => (<React.Fragment key={index}>
<div style={{"flex": "1 1 180px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "padding": "18px 20px"}}>
<div style={{"fontSize": "13px", "color": "#5F6A7D"}}>{k.label}</div>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "30px", "fontWeight": "700", "marginTop": "4px"}}>{k.value}</div>
<div style={{"fontSize": "12px", "color": "#556175", "marginTop": "2px"}}>{k.note}</div>
</div>
</React.Fragment>))}
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "20px"}}>
<div style={{"flex": "2 1 440px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}><span>HOURS THIS WEEK</span><span>— 10h target</span></div>
<div style={{"position": "relative", "display": "flex", "alignItems": "flex-end", "justifyContent": "space-between", "gap": "10px", "height": "200px", "marginTop": "18px", "borderBottom": "1px solid #E2E6EF"}}>
<div style={{"position": "absolute", "left": "0", "right": "0", "bottom": "166px", "borderTop": "1px dashed #9AA4B5"}}></div>
{(v.days || []).map((d, index) => (<React.Fragment key={index}>
<div style={{"flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "flex-end", "gap": "6px", "height": "100%"}}>
<span style={{"fontSize": "12px", "color": "#3D4A5F"}}>{d.h}</span>
<div style={d.style}></div>
</div>
</React.Fragment>))}
</div>
<div style={{"display": "flex", "justifyContent": "space-between", "gap": "10px", "marginTop": "8px"}}>{(v.days || []).map((d, index) => (<React.Fragment key={index}><span style={{"flex": "1", "textAlign": "center", "fontSize": "12px", "color": "#5F6A7D"}}>{d.day}</span></React.Fragment>))}</div>
</div>

<div style={{"flex": "1 1 300px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>DECEMBER STREAK</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(7, minmax(0, 1fr))", "gap": "6px", "marginTop": "14px"}}>
{(v.cal || []).map((c, index) => (<React.Fragment key={index}><div style={c.style}>{c.n}</div></React.Fragment>))}
</div>
<div style={{"display": "flex", "gap": "14px", "marginTop": "12px", "fontSize": "12px", "color": "#556175"}}>
<span style={{"display": "flex", "gap": "6px", "alignItems": "center"}}><span style={{"width": "12px", "height": "12px", "borderRadius": "3px", "background": "#2448C8"}}></span>10h+</span>
<span style={{"display": "flex", "gap": "6px", "alignItems": "center"}}><span style={{"width": "12px", "height": "12px", "borderRadius": "3px", "background": "#C9D6FA"}}></span>below target</span>
</div>
</div>
</div>

<div style={{"marginTop": "20px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px", "overflowX": "auto"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>LEVEL LOG · L0 → L6</div>
<div style={{"minWidth": "760px", "marginTop": "14px"}}>
<div style={{"display": "grid", "gridTemplateColumns": "160px repeat(7, minmax(0, 1fr))", "gap": "6px", "fontSize": "12px", "color": "#5F6A7D", "textAlign": "center"}}>
<span style={{"textAlign": "left"}}>Subject</span><span>L0 Basics</span><span>L1 Foundation</span><span>P-L1 MCQ notes</span><span>P-L2 Lists + CA</span><span>M-L1 Themes</span><span>M-L2 Toppers</span><span>M-L3 Value add</span>
</div>
{(v.levels || []).map((l, index) => (<React.Fragment key={index}>
<div style={{"display": "grid", "gridTemplateColumns": "160px repeat(7, minmax(0, 1fr))", "gap": "6px", "marginTop": "6px", "alignItems": "center"}}>
<span style={{"fontSize": "14px", "fontWeight": "500"}}>{l.name}</span>
{(l.cells || []).map((c, index) => (<React.Fragment key={index}><div style={c.style}>{c.t}</div></React.Fragment>))}
</div>
</React.Fragment>))}
</div>
</div>

<div style={{"marginTop": "20px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>PRELIMS TESTS · R1 / R2 / R3 ACCURACY</span><a href="/prelims/test-centre" style={{"fontSize": "13px"}}>Take a test</a></div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "marginTop": "14px", "fontSize": "14px"}}>
{(v.tests || []).map((t, index) => (<React.Fragment key={index}>
<div style={{"display": "grid", "gridTemplateColumns": "2fr 1fr 1fr 1fr 1fr", "gap": "10px", "padding": "10px 0", "borderBottom": "1px solid #E2E6EF"}}>
<span>{t.name}</span><span style={{"fontWeight": "600"}}>{t.score}</span><span style={{"color": "#556175"}}>R1 {t.r1}</span><span style={{"color": "#556175"}}>R2 {t.r2}</span><span style={{"color": "#556175"}}>R3 {t.r3}</span>
</div>
</React.Fragment>))}
</div>
</div>
</main>
</div>
  );
};

export default function ProgressPage(props) {
  return <Logic {...props} />;
}

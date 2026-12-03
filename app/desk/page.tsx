// @ts-nocheck
'use client';
// Generated from design/Dashboard.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

class Logic extends React.Component {
  constructor(p) {
    super(p);
    this.state = { secs: 4 * 3600 + 25 * 60, running: false, done: { 'Foundation notes': true } };
  }
  componentWillUnmount() { clearInterval(this.t); }
  toggleClock() {
    if (this.state.running) { clearInterval(this.t); this.setState({ running: false }); }
    else { this.t = setInterval(() => this.setState({ secs: this.state.secs + 1 }), 1000); this.setState({ running: true }); }
  }
  renderVals() {
    const s = this.state;
    const names = ['Foundation notes', 'Prelims notes', 'Mains theme notes', 'PYQ answer', 'Print'];
    const steps = names.map((label) => {
      const on = !!s.done[label];
      return {
        label, mark: on ? '✓' : '○',
        toggle: () => this.setState({ done: { ...s.done, [label]: !on } }),
        style: { borderRadius: '10px', padding: '10px 14px', fontSize: '14px', background: on ? '#E8EEFD' : '#FFFFFF', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF'), color: on ? '#2448C8' : '#3D4A5F', fontWeight: on ? 600 : 400 },
      };
    });
    const done = names.filter((n) => s.done[n]).length;
    const pad = (n) => String(n).padStart(2, '0');
    const levels = [
      ['Polity', 3, 'Jatin Gupta + Laxmikanth · foundation done'],
      ['Geography', 1, 'Rajesh Govindraj + G.C. Leong · in progress'],
      ['Economy', 0, 'Mrunal · not started'],
      ['History', 0, 'Not started'],
      ['Ethics', 0, 'Not started'],
    ].map(([name, lv, source]) => ({ name, source, level: 'L' + lv + ' / L6', bar: { height: '100%', borderRadius: '99px', background: '#2448C8', width: Math.max(2, (lv / 6) * 100) + '%' } }));
    return {
      steps, levels,
      doneText: done + ' of 5 done today',
      clock: pad(Math.floor(s.secs / 3600)) + ':' + pad(Math.floor((s.secs % 3600) / 60)) + ':' + pad(s.secs % 60),
      clockLabel: s.running ? 'Pause' : 'Start session',
      toggleClock: () => this.toggleClock(),
      barStyle: { height: '100%', background: '#2448C8', borderRadius: '99px', width: Math.min(100, (s.secs / 36000) * 100) + '%' },
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Today" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "16px"}}>
<div>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Thursday · My desk</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Good afternoon, Raja</h1>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "12px"}}>
<span style={{"background": "#E8EEFD", "color": "#2448C8", "fontSize": "13px", "fontWeight": "600", "padding": "6px 12px", "borderRadius": "999px"}}>UPPCS 2027 · [days] days</span>
<span style={{"background": "#E8EEFD", "color": "#2448C8", "fontSize": "13px", "fontWeight": "600", "padding": "6px 12px", "borderRadius": "999px"}}>UPSC CSE 2028 · [days] days</span>
<span style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "color": "#3D4A5F", "fontSize": "13px", "padding": "6px 12px", "borderRadius": "999px"}}>Following Ekansh Dhul's L0–L6 method</span>
</div>
</div>
<div style={{"display": "flex", "gap": "10px"}}>
<a href="/mains/answer-lab" style={{"background": "#FFFFFF", "border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Upload answer</a>
<a href="/prelims/test-centre" style={{"background": "#2448C8", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Start a test</a>
</div>
</div>


<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "28px"}}>
<div style={{"flex": "2 1 420px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#2448C8", "fontWeight": "600"}}>TODAY'S DAILY PACK</div>
<h2 style={{"margin": "10px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px"}}>Geography · Fold Mountains & Plate Tectonics</h2>
<div style={{"fontSize": "14px", "color": "#556175", "marginTop": "6px"}}>Rajesh Govindraj · Lecture [n] of 47 · G.C. Leong ch. [n]</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px", "marginTop": "18px"}}>
{(v.steps || []).map((s, index) => (<React.Fragment key={index}>
<button onClick={s.toggle} style={s.style}>{s.mark} {s.label}</button>
</React.Fragment>))}
</div>
<div style={{"marginTop": "18px", "fontSize": "14px", "color": "#556175"}}>{v.doneText}</div>
</div>

<div style={{"flex": "1 1 280px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px", "display": "flex", "flexDirection": "column"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>STUDY CLOCK</div>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "48px", "fontWeight": "700", "marginTop": "10px", "fontVariantNumeric": "tabular-nums"}}>{v.clock}</div>
<div style={{"fontSize": "14px", "color": "#556175", "marginTop": "4px"}}>Target 10h today · classes ~4h</div>
<div style={{"height": "8px", "background": "#E2E6EF", "borderRadius": "99px", "marginTop": "16px", "overflow": "hidden"}}><div style={v.barStyle}></div></div>
<button onClick={v.toggleClock} style={{"marginTop": "20px", "background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "15px", "padding": "13px", "borderRadius": "10px"}}>{v.clockLabel}</button>
</div>
</div>


<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "20px"}}>
<div style={{"flex": "1 1 320px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>LEVEL LOG</span><a href="/progress" style={{"fontSize": "13px"}}>Details</a></div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "14px", "marginTop": "16px"}}>
{(v.levels || []).map((l, index) => (<React.Fragment key={index}>
<div>
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "14px"}}><span>{l.name}</span><span style={{"color": "#556175"}}>{l.level}</span></div>
<div style={{"fontSize": "12px", "color": "#5F6A7D", "marginTop": "2px"}}>{l.source}</div>
<div style={{"height": "6px", "background": "#E2E6EF", "borderRadius": "99px", "marginTop": "6px", "overflow": "hidden"}}><div style={l.bar}></div></div>
</div>
</React.Fragment>))}
</div>
</div>

<div style={{"flex": "1 1 320px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>ERROR BOOK · DUE FOR REATTEMPT</span><a href="/mains/error-book" style={{"fontSize": "13px"}}>Open</a></div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "marginTop": "16px"}}>
<a href="/mains/error-book" style={{"display": "block", "background": "#EEF1F7", "borderRadius": "12px", "padding": "13px 15px", "color": "#0F1B2D"}}><div style={{"fontSize": "14px", "fontWeight": "500"}}>GS-II · Polity → Governor</div><div style={{"fontSize": "13px", "color": "#556175", "marginTop": "3px"}}>2 attempts · 6.5 → 9/15 · missed commission reports</div></a>
<a href="/mains/error-book" style={{"display": "block", "background": "#EEF1F7", "borderRadius": "12px", "padding": "13px 15px", "color": "#0F1B2D"}}><div style={{"fontSize": "14px", "fontWeight": "500"}}>GS-II · Polity → Anti-defection law</div><div style={{"fontSize": "13px", "color": "#556175", "marginTop": "3px"}}>1 attempt · 7/15 · no recent case cited</div></a>
<a href="/mains/error-book" style={{"display": "block", "background": "#EEF1F7", "borderRadius": "12px", "padding": "13px 15px", "color": "#0F1B2D"}}><div style={{"fontSize": "14px", "fontWeight": "500"}}>GS-I · Geography → Earthquakes</div><div style={{"fontSize": "13px", "color": "#556175", "marginTop": "3px"}}>1 attempt · 5/10 · diagram missing</div></a>
</div>
</div>

<div style={{"flex": "1 1 320px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>TODAY'S TOPIC IN PYQs</span><a href="/pyq-maps" style={{"fontSize": "13px"}}>Depth map</a></div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "16px", "fontSize": "14px"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "borderBottom": "1px solid #E2E6EF", "paddingBottom": "10px"}}><span>UPSC Mains GS-I</span><span style={{"color": "#2448C8", "fontWeight": "600"}}>[n] Qs</span></div>
<div style={{"display": "flex", "justifyContent": "space-between", "borderBottom": "1px solid #E2E6EF", "paddingBottom": "10px"}}><span>UPSC Prelims</span><span style={{"color": "#2448C8", "fontWeight": "600"}}>[n] Qs</span></div>
<div style={{"display": "flex", "justifyContent": "space-between", "borderBottom": "1px solid #E2E6EF", "paddingBottom": "10px"}}><span>UPPCS Mains</span><span style={{"color": "#2448C8", "fontWeight": "600"}}>[n] Qs</span></div>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span>UPPCS Prelims</span><span style={{"color": "#2448C8", "fontWeight": "600"}}>[n] Qs</span></div>
</div>
<div style={{"marginTop": "16px", "padding": "12px 14px", "background": "#E8EEFD", "borderRadius": "12px", "fontSize": "13px", "color": "#1B379C"}}>Sunday: compare with Ekansh Dhul, Aditya Srivastava & Shruti Sharma copies</div>
</div>
</div>
</main>
</div>
  );
};

export default function DeskPage(props) {
  return <Logic {...props} />;
}

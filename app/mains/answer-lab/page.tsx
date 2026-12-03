// @ts-nocheck
'use client';
// Generated from design/AnswerLab.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

class Logic extends React.Component {
  constructor(p) { super(p); this.state = { left: 420, running: false, done: true }; }
  componentWillUnmount() { clearInterval(this.t); }
  renderVals() {
    const s = this.state;
    const parts = [['Introduction', 1, 1.5], ['Body · content', 2.5, 4], ['Diagram', 0, 1.5], ['Examples', 1, 1], ['Conclusion', 1, 2]].map(([name, got, of]) => ({
      name, score: got + ' / ' + of, bar: { height: '100%', borderRadius: '99px', background: '#2448C8', width: Math.max(2, (got / of) * 100) + '%' },
    }));
    const pad = (n) => String(n).padStart(2, '0');
    return {
      parts,
      timer: pad(Math.floor(s.left / 60)) + ':' + pad(s.left % 60),
      timerLabel: s.running ? 'Pause' : 'Start 7-min timer',
      toggleTimer: () => {
        if (s.running) { clearInterval(this.t); this.setState({ running: false }); }
        else { this.t = setInterval(() => { const l = this.state.left - 1; if (l <= 0) { clearInterval(this.t); this.setState({ left: 0, running: false }); } else this.setState({ left: l }); }, 1000); this.setState({ running: true }); }
      },
      done: s.done, waiting: !s.done,
      evalLabel: s.done ? 'Upload another answer' : 'Evaluate my answer',
      evaluate: () => this.setState({ done: !s.done }),
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Answer Lab" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Answer Lab · Daily Mains practice</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Write by hand. Get it marked like an examiner.</h1>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "24px", "alignItems": "flex-start"}}>


<div style={{"flex": "1 1 380px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "13px", "color": "#5F6A7D"}}><span>Today's question · GS-I · Geography</span><span>10 marks · 150 words</span></div>
<p style={{"margin": "10px 0 0", "fontSize": "17px", "lineHeight": "1.55", "fontWeight": "500"}}>Explain why the Himalayan region is highly prone to earthquakes.</p>
<div style={{"fontSize": "12px", "color": "#5F6A7D", "marginTop": "6px"}}>Sample question · linked to today's topic</div>
<div style={{"display": "flex", "alignItems": "center", "gap": "14px", "marginTop": "18px", "padding": "14px", "background": "#EEF1F7", "borderRadius": "12px"}}>
<span style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "28px", "fontWeight": "700", "fontVariantNumeric": "tabular-nums"}}>{v.timer}</span>
<button onClick={v.toggleTimer} style={{"background": "#FFFFFF", "border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "14px", "padding": "10px 14px", "borderRadius": "10px"}}>{v.timerLabel}</button>
<span style={{"fontSize": "13px", "color": "#556175"}}>7 min for 10 marks</span>
</div>
</div>

<div style={{"background": "#FFFFFF", "border": "2px dashed #CBD2DF", "borderRadius": "18px", "padding": "28px", "textAlign": "center"}}>
<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2448C8" strokeWidth="1.8" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3v12H4z" /><circle cx="12" cy="13" r="4" /></svg>
<div style={{"fontSize": "16px", "fontWeight": "600", "marginTop": "10px"}}>Upload photos of your answer</div>
<div style={{"fontSize": "14px", "color": "#556175", "marginTop": "4px"}}>Both pages, clear light. JPG or PDF.</div>
<button onClick={v.evaluate} style={{"marginTop": "16px", "background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "15px", "padding": "13px 20px", "borderRadius": "10px"}}>{v.evalLabel}</button>
</div>
</div>


<div style={{"flex": "1.3 1 440px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
{(v.waiting) ? (<>
<div style={{"padding": "60px 10px", "textAlign": "center", "color": "#556175", "fontSize": "15px", "lineHeight": "1.6"}}>Your evaluation appears here — demand checklist, marks for each part, what you missed and a model skeleton.</div>
</>) : null}
{(v.done) ? (<>
<div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}>
<span style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>EVALUATION</span>
<span style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "32px", "fontWeight": "700", "color": "#2448C8"}}>5.5<span style={{"fontSize": "16px", "color": "#5F6A7D"}}>/10</span></span>
</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "marginTop": "16px"}}>
{(v.parts || []).map((p, index) => (<React.Fragment key={index}>
<div>
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "14px"}}><span>{p.name}</span><span style={{"color": "#556175"}}>{p.score}</span></div>
<div style={{"height": "6px", "background": "#E2E6EF", "borderRadius": "99px", "marginTop": "6px", "overflow": "hidden"}}><div style={p.bar}></div></div>
</div>
</React.Fragment>))}
</div>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600", "marginTop": "22px"}}>DEMANDS</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "10px"}}>
<span style={{"fontSize": "13px", "padding": "7px 11px", "borderRadius": "999px", "background": "#E8EEFD", "color": "#1B379C", "border": "1px solid #2448C8"}}>✓ Plate convergence</span>
<span style={{"fontSize": "13px", "padding": "7px 11px", "borderRadius": "999px", "background": "#E8EEFD", "color": "#1B379C", "border": "1px solid #2448C8"}}>✓ Thrust faults</span>
<span style={{"fontSize": "13px", "padding": "7px 11px", "borderRadius": "999px", "background": "#FFFFFF", "color": "#556175", "border": "1px solid #CBD2DF"}}>○ Labelled diagram</span>
<span style={{"fontSize": "13px", "padding": "7px 11px", "borderRadius": "999px", "background": "#E8EEFD", "color": "#1B379C", "border": "1px solid #2448C8"}}>✓ Example</span>
<span style={{"fontSize": "13px", "padding": "7px 11px", "borderRadius": "999px", "background": "#FFFFFF", "color": "#556175", "border": "1px solid #CBD2DF"}}>○ Way forward</span>
</div>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600", "marginTop": "22px"}}>MODEL SKELETON</div>
<ol style={{"margin": "8px 0 0", "paddingLeft": "20px", "fontSize": "14px", "lineHeight": "1.7", "color": "#3D4A5F"}}>
<li>Intro: Himalayas — young fold mountains at a convergent boundary.</li>
<li>Body: plate collision, stress on MCT/MBT/HFT, seismic zones IV–V.</li>
<li>Diagram: Indian plate under Eurasian plate with faults.</li>
<li>Conclusion: building codes, early warning, NDMA guidelines.</li>
</ol>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px", "marginTop": "20px"}}>
<a href="/mains/error-book" style={{"background": "#2448C8", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Saved to Error Book</a>
<a href="#" style={{"border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>See topper's copy</a>
</div>
</>) : null}
</div>
</div>
</main>
</div>
  );
};

export default function AnswerLabPage(props) {
  return <Logic {...props} />;
}

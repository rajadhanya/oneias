// @ts-nocheck
'use client';
// Generated from design/Decoder.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const Q = [
  { label: 'UPSC 2016 · Preamble', meta: 'UPSC Mains 2016 · GS-II · 12.5 marks', text: "Discuss each adjective attached to the word 'Republic' in the 'Preamble'. Are they defendable in the present circumstances?",
    keys: ['discuss', 'each', 'adjective', 'republic', 'preamble', 'defendable', 'present', 'circumstances'], directive: 'Discuss', dirOk: 1,
    dirOpts: ['Only define each term', 'Cover each part from different angles, then give your view', 'Argue only in favour', 'List facts without a view'],
    twistOpts: ['It is a plain "explain the Preamble" question', 'Part 2 asks for a verdict on each adjective — is it still defensible today?', 'It asks for the history of the Constituent Assembly'], twistOk: 1,
    demand: 'Explain Sovereign, Socialist, Secular, Democratic as qualifiers of Republic — then judge each one’s defensibility today with evidence.',
    heads: [['Intro · Preamble + Republic', 10], ['Each adjective: meaning + origin', 40], ['Defensible today? evidence per adjective', 40], ['Verdict', 10]],
    verdict: 'Each adjective has been tested by practice, yet remains defensible as long as courts and citizens keep reading it as an ideal, not a description.' },
  { label: 'UPSC 2020 · PIL', meta: 'UPSC Mains 2020 · GS-II · 15 marks', text: 'Judicial Legislation is antithetical to the doctrine of separation of powers as envisaged in the Indian Constitution. In this context justify the filing of large number of public interest petitions praying for guidelines to executive authorities.',
    keys: ['judicial', 'legislation', 'antithetical', 'separation', 'powers', 'envisaged', 'context', 'justify', 'large', 'number', 'guidelines', 'executive'], directive: 'Justify', dirOk: 2,
    dirOpts: ['Describe PIL in general', 'Give both sides equally with no stand', 'Give reasons in favour of the claim, while addressing the objection', 'List landmark cases only'],
    twistOpts: ['Just explain separation of powers', 'Accept the premise as partly true, then defend guideline-seeking PILs anyway', 'Argue that PILs should be banned'], twistOk: 1,
    demand: 'Concede that judicial legislation strains separation of powers, then justify why citizens still seek guidelines via PIL — executive inaction, Arts. 32/142, filling legal vacuums.',
    heads: [['SoP in India: functional, not rigid', 15], ['Why guideline PILs look like legislation', 25], ['Justification with cases', 40], ['Limits + way forward', 10], ['Verdict', 10]],
    verdict: 'Such PILs are a response to executive silence, not a rival to Parliament — justified as stop-gaps that should end once the legislature acts.' },
];
const norm = (w) => w.toLowerCase().replace(/[^a-z]/g, '');
class Logic extends React.Component {
  constructor(p) { super(p); this.state = { qi: 0, circled: {}, dir: null, twist: null, shown: false }; }
  renderVals() {
    const s = this.state; const q = Q[s.qi];
    const opt = (on, ok) => ({ textAlign: 'left', fontSize: '14px', padding: '12px 14px', borderRadius: '10px', background: s.shown && ok ? '#E8EEFD' : on ? '#F1EBFE' : '#FFFFFF', border: '1px solid ' + (s.shown && ok ? '#2448C8' : on ? '#7C4DDB' : '#CBD2DF'), color: '#0F1B2D' });
    const words = q.text.split(' ');
    const tokens = words.map((t, i) => {
      const on = !!s.circled[i]; const key = q.keys.includes(norm(t));
      return {
        t, tap: () => this.setState({ circled: { ...s.circled, [i]: !on } }),
        style: { font: 'inherit', background: s.shown && key && !on ? '#E8EEFD' : 'transparent', border: on ? '2px solid #7C4DDB' : '2px solid transparent', borderRadius: '999px', padding: '0 4px', margin: '0', color: '#0F1B2D', cursor: 'pointer' },
      };
    });
    const hits = words.filter((t, i) => s.circled[i] && q.keys.includes(norm(t))).length;
    const extra = words.filter((t, i) => s.circled[i] && !q.keys.includes(norm(t))).length;
    const pts = Math.round((hits / q.keys.length) * 50 + (s.dir === q.dirOk ? 25 : 0) + (s.twist === q.twistOk ? 25 : 0));
    const tab = (on) => ({ borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF') });
    return {
      meta: q.meta, directive: q.directive, demand: q.demand, verdictLine: q.verdict,
      tokens,
      circleText: s.shown ? hits + ' of ' + q.keys.length + ' key words circled' + (extra ? ' · ' + extra + ' extra' : '') + '. Blue = words you missed.' : 'Circled: ' + Object.values(s.circled).filter(Boolean).length + ' words',
      dirOpts: q.dirOpts.map((label, i) => ({ label, pick: () => this.setState({ dir: i }), style: opt(s.dir === i, i === q.dirOk) })),
      twistOpts: q.twistOpts.map((label, i) => ({ label, pick: () => this.setState({ twist: i }), style: opt(s.twist === i, i === q.twistOk) })),
      reveal: () => this.setState({ shown: true }),
      shown: s.shown, notShown: !s.shown,
      decodeScore: pts + ' / 100',
      heads: q.heads.map(([name, w]) => ({ name, w, bar: { height: '100%', background: '#2448C8', borderRadius: '99px', width: w * 2.5 + '%' } })),
      qTabs: Q.map((x, i) => ({ label: x.label, pick: () => this.setState({ qi: i, circled: {}, dir: null, twist: null, shown: false }), style: tab(s.qi === i) })),
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Question Decoder" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "16px"}}>
<div>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Mains · Question Decoder</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Decode before you write</h1>
<p style={{"margin": "8px 0 0", "fontSize": "15px", "color": "#556175", "maxWidth": "700px"}}>UPSC questions test a claim, not just a topic. Circle the words, name the directive, find the twist — then compare with the model decode.</p>
</div>
<div style={{"display": "flex", "gap": "8px"}}>{(v.qTabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}</div>
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "24px", "alignItems": "flex-start"}}>
<div style={{"flex": "2 1 520px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>

<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "20px", "padding": "26px"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "13px", "color": "#5F6A7D"}}><span>{v.meta}</span><span>Step 1 · tap the words you'd circle</span></div>
<p style={{"margin": "16px 0 0", "fontSize": "21px", "lineHeight": "1.7", "fontWeight": "500"}}>
{(v.tokens || []).map((w, index) => (<React.Fragment key={index}><button onClick={w.tap} style={w.style}>{w.t}</button> </React.Fragment>))}
</p>
<div style={{"fontSize": "13px", "color": "#556175", "marginTop": "12px"}}>{v.circleText}</div>
</div>

<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "20px", "padding": "22px"}}>
<div style={{"fontSize": "13px", "color": "#5F6A7D"}}>Step 2 · what does the directive <b style={{"color": "#0F1B2D"}}>{v.directive}</b> ask for?</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px", "marginTop": "12px"}}>
{(v.dirOpts || []).map((o, index) => (<React.Fragment key={index}><button onClick={o.pick} style={o.style}>{o.label}</button></React.Fragment>))}
</div>
</div>

<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "20px", "padding": "22px"}}>
<div style={{"fontSize": "13px", "color": "#5F6A7D"}}>Step 3 · what is the twist?</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px", "marginTop": "12px"}}>
{(v.twistOpts || []).map((o, index) => (<React.Fragment key={index}><button onClick={o.pick} style={o.style}>{o.label}</button></React.Fragment>))}
</div>
<button onClick={v.reveal} style={{"marginTop": "16px", "background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "15px", "padding": "13px 20px", "borderRadius": "10px"}}>Show model decode</button>
</div>
</div>

<div style={{"flex": "1 1 320px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
{(v.shown) ? (<>
<div style={{"background": "#FFFFFF", "border": "2px solid #2448C8", "borderRadius": "20px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#2448C8", "fontWeight": "600"}}>MODEL DECODE</div>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "28px", "fontWeight": "700", "marginTop": "6px"}}>{v.decodeScore}</div>
<div style={{"fontSize": "13px", "color": "#556175"}}>your decode vs the model</div>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600", "marginTop": "16px"}}>DEMAND IN ONE LINE</div>
<p style={{"margin": "6px 0 0", "fontSize": "14px", "lineHeight": "1.6"}}>{v.demand}</p>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600", "marginTop": "16px"}}>HEADINGS & WEIGHT</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px", "marginTop": "8px"}}>
{(v.heads || []).map((h, index) => (<React.Fragment key={index}>
<div><div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "13px"}}><span>{h.name}</span><span style={{"color": "#556175"}}>{h.w}%</span></div>
<div style={{"height": "6px", "background": "#E2E6EF", "borderRadius": "99px", "marginTop": "4px", "overflow": "hidden"}}><div style={h.bar}></div></div></div>
</React.Fragment>))}
</div>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600", "marginTop": "16px"}}>VERDICT LINE</div>
<p style={{"margin": "6px 0 0", "fontSize": "14px", "lineHeight": "1.6", "fontStyle": "italic"}}>{v.verdictLine}</p>
<a href="/mains/answer-lab" style={{"display": "block", "marginTop": "16px", "background": "#2448C8", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "14px", "padding": "12px", "borderRadius": "10px", "textAlign": "center"}}>Now write it in Answer Lab</a>
</div>
</>) : null}
{(v.notShown) ? (<>
<div style={{"background": "#FFFFFF", "border": "1px dashed #CBD2DF", "borderRadius": "20px", "padding": "28px", "fontSize": "14px", "lineHeight": "1.6", "color": "#556175"}}>Finish the three steps, then compare with the model decode: demand, headings with weight, and the verdict line.</div>
</>) : null}
<div style={{"background": "#E8EEFD", "borderRadius": "16px", "padding": "18px", "fontSize": "13px", "lineHeight": "1.7", "color": "#1B379C"}}>
<div style={{"fontWeight": "600", "fontSize": "14px"}}>Directive → weight</div>
Explain · how/why, 80% body<br />Discuss · both sides, then view<br />Examine · dig into parts, 60/40<br />Critically examine · for 40 / against 40 / verdict 20<br />Justify · reasons for the claim, limits last<br />Comment · your stand, backed by evidence
</div>
</div>
</div>
<div style={{"fontSize": "12px", "color": "#5F6A7D", "marginTop": "14px"}}>Question wording to be checked against your Mains depth map before launch.</div>
</main>
</div>
  );
};

export default function DecoderPage(props) {
  return <Logic {...props} />;
}

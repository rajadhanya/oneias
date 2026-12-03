// @ts-nocheck
'use client';
// Generated from design/Community.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

class Logic extends React.Component {
  constructor(p) { super(p); this.state = { tab: 'Answers' }; }
  renderVals() {
    const s = this.state;
    const all = {
      Answers: [
        { initial: 'A', name: '[Aspirant name]', meta: 'UPPCS 2027 · 2h ago', kind: 'Answer', body: 'Fold mountains form where plates converge — ocean–continent (Andes) and continent–continent (Himalayas)… [photo of answer]', stats: '3 reviews · avg 6/10', action: 'Review this answer' },
        { initial: 'S', name: '[Aspirant name]', meta: 'CSE 2027 · 3h ago', kind: 'Answer', body: 'Intro with a world map sketch marking Rockies, Andes, Alps, Himalayas… [photo of answer]', stats: '1 review', action: 'Review this answer' },
      ],
      Reviews: [
        { initial: 'M', name: '[Aspirant name]', meta: 'reviewed your answer · 1h ago', kind: 'Review', body: 'Good structure. Add a diagram of plate convergence and one line on geosynclines.', stats: '6/10 given', action: 'Reply' },
      ],
      'Prep logs': [
        { initial: 'R', name: 'Raja', meta: 'Founder · today', kind: 'Prep log', body: 'Day log: Geography lecture done, daily pack printed, one GS-I answer written and logged in the Error Book.', stats: '[n] likes', action: 'Cheer' },
      ],
    };
    return {
      posts: all[s.tab],
      tabs: Object.keys(all).map((t) => ({ label: t, pick: () => this.setState({ tab: t }), style: { borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: s.tab === t ? '#2448C8' : '#FFFFFF', color: s.tab === t ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (s.tab === t ? '#2448C8' : '#CBD2DF') } })),
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Community" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Community</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Write daily. Review each other. Stay honest.</h1>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "24px", "alignItems": "flex-start"}}>
<div style={{"flex": "2 1 480px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>

<div style={{"background": "#2448C8", "color": "#FFFFFF", "borderRadius": "18px", "padding": "26px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "fontWeight": "600", "opacity": "0.85"}}>DAILY MAINS CHALLENGE · GS-I</div>
<p style={{"margin": "10px 0 0", "fontSize": "19px", "lineHeight": "1.5", "fontWeight": "500"}}>Why are the world's fold mountain systems located along the margins of continents?</p>
<div style={{"fontSize": "13px", "opacity": "0.85", "marginTop": "6px"}}>10 marks · 150 words · closes at midnight</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px", "marginTop": "18px"}}>
<a href="/mains/answer-lab" style={{"background": "#FFFFFF", "color": "#2448C8", "fontWeight": "600", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Write my answer</a>
<a href="#feed" style={{"border": "1px solid rgba(255,255,255,0.6)", "color": "#FFFFFF", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Read answers</a>
</div>
</div>

<div id="feed" style={{"display": "flex", "gap": "8px"}}>{(v.tabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}</div>

{(v.posts || []).map((p, index) => (<React.Fragment key={index}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "20px"}}>
<div style={{"display": "flex", "gap": "12px", "alignItems": "center"}}>
<div style={{"width": "38px", "height": "38px", "borderRadius": "50%", "background": "#E8EEFD", "color": "#2448C8", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"}}>{p.initial}</div>
<div><div style={{"fontSize": "14px", "fontWeight": "600"}}>{p.name}</div><div style={{"fontSize": "12px", "color": "#5F6A7D"}}>{p.meta}</div></div>
<span style={{"marginLeft": "auto", "fontSize": "12px", "background": "#EEF1F7", "color": "#3D4A5F", "padding": "5px 10px", "borderRadius": "999px"}}>{p.kind}</span>
</div>
<p style={{"margin": "12px 0 0", "fontSize": "15px", "lineHeight": "1.6", "color": "#3D4A5F"}}>{p.body}</p>
<div style={{"display": "flex", "gap": "18px", "marginTop": "12px", "fontSize": "13px", "color": "#556175"}}><span>{p.stats}</span><a href="#">{p.action}</a></div>
</div>
</React.Fragment>))}
</div>

<div style={{"flex": "1 1 280px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"display": "flex", "gap": "12px", "alignItems": "center"}}>
<div style={{"width": "48px", "height": "48px", "borderRadius": "50%", "background": "#E8EEFD", "color": "#2448C8", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "700", "fontSize": "20px"}}>R</div>
<div><div style={{"fontWeight": "600"}}>Raja's prep log</div><div style={{"fontSize": "12px", "color": "#5F6A7D"}}>Built in public · daily</div></div>
</div>
<div style={{"fontSize": "14px", "lineHeight": "1.6", "color": "#3D4A5F", "marginTop": "12px"}}>Today: Geography — fold mountains. [n]h studied, 1 answer written, Polity revision done.</div>
<a href="/progress" style={{"display": "inline-block", "marginTop": "12px", "fontSize": "13px"}}>See my week →</a>
</div>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>STREAK BOARD · THIS WEEK</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "14px", "fontSize": "14px"}}>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span>1 · [Aspirant]</span><span style={{"color": "#2448C8", "fontWeight": "600"}}>7/7 days</span></div>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span>2 · [Aspirant]</span><span style={{"color": "#2448C8", "fontWeight": "600"}}>7/7 days</span></div>
<div style={{"display": "flex", "justifyContent": "space-between"}}><span>3 · [Aspirant]</span><span style={{"color": "#2448C8", "fontWeight": "600"}}>6/7 days</span></div>
<div style={{"display": "flex", "justifyContent": "space-between", "paddingTop": "10px", "borderTop": "1px solid #E2E6EF"}}><span style={{"fontWeight": "600"}}>You</span><span style={{"fontWeight": "600"}}>[n]/7 days</span></div>
</div>
</div>
<div style={{"background": "#E8EEFD", "borderRadius": "18px", "padding": "22px", "fontSize": "14px", "lineHeight": "1.6", "color": "#1B379C"}}>
<div style={{"fontWeight": "600"}}>Review 2, get yours reviewed</div>
Review two answers today and yours goes to the top of the queue.
</div>
</div>
</div>
</main>
</div>
  );
};

export default function CommunityPage(props) {
  return <Logic {...props} />;
}

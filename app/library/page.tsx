// @ts-nocheck
'use client';
// Generated from design/Library.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const LIB = {
  Polity: { sources: 'Jatin Gupta lectures · Laxmikanth · Bare Act · PYQ depth map', topics: ['Preamble', 'Fundamental Rights', 'DPSP', 'Governor', 'Parliament', 'Anti-defection law'] },
  Geography: { sources: 'Rajesh Govindraj lectures · G.C. Leong · NCERTs · Atlas', topics: ['Geomorphology', 'Fold mountains', 'Earthquakes', 'Climatology', 'Oceanography'] },
  Economy: { sources: 'Mrunal lectures · Economic Survey · Budget', topics: ['Money & banking', 'Fiscal policy'] },
  'UP Special': { sources: 'UP GK · UP Budget & Economic Survey', topics: ['UP geography', 'UP schemes'] },
};
class Logic extends React.Component {
  constructor(p) { super(p); this.state = { subject: 'Polity', topic: 'Governor' }; }
  renderVals() {
    const s = this.state;
    const L = LIB[s.subject];
    const topic = L.topics.includes(s.topic) ? s.topic : L.topics[0];
    const tab = (on) => ({ borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF') });
    return {
      topic, sources: L.sources,
      subjTabs: Object.keys(LIB).map((k) => ({ label: k, pick: () => this.setState({ subject: k, topic: LIB[k].topics[0] }), style: tab(s.subject === k) })),
      topics: L.topics.map((t) => ({
        name: t, meta: '3 notes · 2 copies', pick: () => this.setState({ topic: t }),
        style: { width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px', textAlign: 'left', padding: '12px', borderRadius: '12px', fontSize: '14px', border: '1px solid ' + (t === topic ? '#2448C8' : 'transparent'), background: t === topic ? '#E8EEFD' : 'transparent', color: '#0F1B2D', marginBottom: '4px' },
      })),
      pack: [
        { name: 'Foundation notes', meta: 'Your wording + add-ons · [n] pages' },
        { name: 'Prelims notes (P-L1)', meta: 'MCQ facts & traps · [n] pages' },
        { name: 'Mains theme notes', meta: 'M-L1 + M-L3 · PYQ weightage · [n] pages' },
      ],
      toppers: [
        { initial: 'E', name: 'Ekansh Dhul', q: '[Question on ' + topic + ' from their copy]' },
        { initial: 'A', name: 'Aditya Srivastava', q: '[Question on ' + topic + ' from their copy]' },
        { initial: 'S', name: 'Shruti Sharma', q: '[Question on ' + topic + ' from their copy]' },
      ],
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Library" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "16px"}}>
<div>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Notes & Topper Library</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Every topic's notes and topper copies, in one shelf</h1>
</div>
<label style={{"display": "flex", "alignItems": "center", "gap": "8px", "background": "#FFFFFF", "border": "1px solid #CBD2DF", "borderRadius": "10px", "padding": "10px 14px", "minWidth": "260px"}}>
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F6A7D" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
<input type="search" placeholder="Search a topic, e.g. Governor" aria-label="Search topics" style={{"border": "0", "outline": "0", "font": "inherit", "fontSize": "14px", "flex": "1", "background": "transparent", "color": "#0F1B2D"}} />
</label>
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "22px"}}>{(v.subjTabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "20px", "alignItems": "flex-start"}}>
<div style={{"flex": "1 1 260px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "12px"}}>
{(v.topics || []).map((t, index) => (<React.Fragment key={index}>
<button onClick={t.pick} style={t.style}><span>{t.name}</span><span style={{"fontSize": "12px", "color": "#5F6A7D"}}>{t.meta}</span></button>
</React.Fragment>))}
</div>

<div style={{"flex": "3 1 560px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "20px"}}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "alignItems": "center"}}>
<div><div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#2448C8", "fontWeight": "600"}}>DAILY PACK</div><div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "22px", "fontWeight": "600", "marginTop": "4px"}}>{v.topic}</div></div>
<button style={{"background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Print all three</button>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "14px", "marginTop": "18px"}}>
{(v.pack || []).map((p, index) => (<React.Fragment key={index}>
<div style={{"flex": "1 1 200px", "border": "1px solid #E2E6EF", "borderRadius": "14px", "overflow": "hidden"}}>
<div style={{"height": "120px", "background": "#F6F7FB", "padding": "14px", "boxSizing": "border-box", "display": "flex", "flexDirection": "column", "gap": "7px"}}>
<div style={{"height": "8px", "width": "60%", "background": "#C9D6FA", "borderRadius": "4px"}}></div>
<div style={{"height": "6px", "width": "90%", "background": "#E2E6EF", "borderRadius": "3px"}}></div>
<div style={{"height": "6px", "width": "80%", "background": "#E2E6EF", "borderRadius": "3px"}}></div>
<div style={{"height": "6px", "width": "85%", "background": "#E2E6EF", "borderRadius": "3px"}}></div>
<div style={{"height": "6px", "width": "50%", "background": "#E2E6EF", "borderRadius": "3px"}}></div>
</div>
<div style={{"padding": "12px 14px"}}>
<div style={{"fontSize": "14px", "fontWeight": "600"}}>{p.name}</div>
<div style={{"fontSize": "12px", "color": "#5F6A7D", "marginTop": "2px"}}>{p.meta}</div>
<div style={{"display": "flex", "gap": "14px", "marginTop": "10px", "fontSize": "13px"}}><a href="#">Open</a><a href="#">PDF</a></div>
</div>
</div>
</React.Fragment>))}
</div>
</div>

<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "24px"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center"}}><span style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>TOPPER COPIES ON THIS TOPIC</span><span style={{"fontSize": "12px", "color": "#5F6A7D"}}>Source: uprank.study</span></div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "14px"}}>
{(v.toppers || []).map((c, index) => (<React.Fragment key={index}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "14px", "alignItems": "center", "padding": "14px", "border": "1px solid #E2E6EF", "borderRadius": "14px"}}>
<div style={{"width": "44px", "height": "44px", "borderRadius": "50%", "background": "#E8EEFD", "color": "#2448C8", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"}}>{c.initial}</div>
<div style={{"flex": "1 1 220px", "minWidth": "0"}}><div style={{"fontSize": "14px", "fontWeight": "600"}}>{c.name}</div><div style={{"fontSize": "13px", "color": "#556175", "marginTop": "2px"}}>{c.q}</div></div>
<div style={{"display": "flex", "gap": "14px", "fontSize": "13px"}}><a href="#">View copy</a><a href="#">My analysis</a></div>
</div>
</React.Fragment>))}
</div>
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px"}}>
<div style={{"flex": "1 1 260px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>SOURCES FOR THIS TOPIC</div>
<div style={{"fontSize": "14px", "lineHeight": "1.8", "color": "#3D4A5F", "marginTop": "8px"}}>{v.sources}</div>
</div>
<div style={{"flex": "1 1 260px", "background": "#E8EEFD", "borderRadius": "18px", "padding": "22px", "fontSize": "14px", "lineHeight": "1.6", "color": "#1B379C"}}>
<div style={{"fontWeight": "600"}}>Linked everywhere</div>
Open from the PYQ map, the Error Book or today's daily pack — every topic leads back to this shelf.
<div style={{"display": "flex", "gap": "14px", "marginTop": "10px"}}><a href="/pyq-maps">PYQ map</a><a href="/mains/error-book">Error Book</a></div>
</div>
</div>
</div>
</div>
</main>
</div>
  );
};

export default function LibraryPage(props) {
  return <Logic {...props} />;
}

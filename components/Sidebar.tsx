// @ts-nocheck
'use client';
// Generated from design/Sidebar.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';

const NAV = [
  { title: 'My desk', items: [['Today', '/desk', ''], ['Progress', '/progress', '']] },
  { title: 'Prelims', items: [['Prelims PYQs', '/pyq-maps', 'depth maps'], ['Test Centre', '/prelims/test-centre', 'CBT · R1/R2/R3'], ['Statement Drill', '/prelims/drill', 'true / false'], ['Prelims Mistakes', '/prelims/mistakes', 'mistake book'], ['Map Practice', '/prelims/map-practice', ''], ['Plate Tectonics', '/prelims/plate-tectonics', '3D lab'], ['Temperature', '/prelims/temperature-distribution', 'video lesson']] },
  { title: 'Mains', items: [['Mains PYQs', '/pyq-maps?stage=Mains', 'depth maps'], ['Answer Lab', '/mains/answer-lab', 'write + evaluate'], ['Question Decoder', '/mains/decoder', 'decode drills'], ['Error Book', '/mains/error-book', 'attempts']] },
  { title: 'Revise & connect', items: [['Revision', '/revision', ''], ['Library', '/library', ''], ['Community', '/community', '']] },
];
class Logic extends React.Component {
  renderVals() {
    const active = this.props.active ?? 'Today';
    return {
      sections: NAV.map((sec, i) => ({
        title: sec.title.toUpperCase(),
        headStyle: { fontSize: '11px', letterSpacing: '0.1em', fontWeight: 700, color: sec.title === 'Prelims' || sec.title === 'Mains' ? '#2448C8' : '#5F6A7D', padding: (i === 0 ? '4px' : '16px') + ' 12px 6px' },
        items: sec.items.map(([label, href, hint]) => ({
          label, href, hint,
          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', textDecoration: 'none', borderRadius: '10px', padding: '10px 12px', fontSize: '15px', background: active === label ? '#E8EEFD' : 'transparent', color: active === label ? '#2448C8' : '#3D4A5F', fontWeight: active === label ? 600 : 400 },
        })),
      })),
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<nav aria-label="Main" style={{"width": "100%", "boxSizing": "border-box", "minHeight": "100%", "background": "#FFFFFF", "borderRight": "1px solid #E2E6EF", "padding": "22px 14px", "display": "flex", "flexDirection": "column", "fontFamily": "Inter,system-ui,sans-serif", "color": "#0F1B2D"}}>
<a href="/" style={{"display": "flex", "alignItems": "center", "gap": "10px", "color": "#0F1B2D", "textDecoration": "none", "padding": "0 10px 16px"}}>
<span style={{"width": "30px", "height": "30px", "borderRadius": "8px", "background": "#2448C8", "color": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "700", "fontSize": "16px"}}>1</span>
<span style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "700", "fontSize": "19px"}}>OneIAS</span>
</a>
{(v.sections || []).map((sec, index) => (<React.Fragment key={index}>
<div style={sec.headStyle}>{sec.title}</div>
{(sec.items || []).map((it, index) => (<React.Fragment key={index}>
<a href={it.href} style={it.style}><span>{it.label}</span><span style={{"fontSize": "11px", "color": "#5F6A7D"}}>{it.hint}</span></a>
</React.Fragment>))}
</React.Fragment>))}
<div style={{"marginTop": "18px", "padding": "12px", "border": "1px solid #E2E6EF", "borderRadius": "14px", "display": "flex", "gap": "12px", "alignItems": "center"}}>
<div style={{"width": "38px", "height": "38px", "borderRadius": "50%", "background": "#E8EEFD", "color": "#2448C8", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "700", "flex": "0 0 auto"}}>R</div>
<div style={{"fontSize": "13px", "lineHeight": "1.4"}}><div style={{"fontWeight": "600"}}>Raja</div><div style={{"color": "#5F6A7D"}}>UPPCS 2027 · CSE 2028</div></div>
</div>
</nav>
  );
};

export default function Sidebar(props) {
  return <Logic {...props} />;
}

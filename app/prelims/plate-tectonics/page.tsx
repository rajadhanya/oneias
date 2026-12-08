// @ts-nocheck
'use client';
// Generated from design/PlateLab.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const LAB = '/lab-files/plate-tectonics/index.html';
const LISTS = {
  'Boundary types': [
    ['Divergent: ocean ridge', 'New crust, magnetic stripes, Mid-Atlantic Ridge, Iceland'],
    ['Divergent: continental rift', 'Rift valley → Red Sea → new ocean; East Africa'],
    ['Ocean–continent subduction', 'Trench, Andes fold mountains, volcanic arc, Benioff zone'],
    ['Ocean–ocean subduction', 'Island arcs, deepest trenches, back-arc basins'],
    ['Continent–continent collision', 'Himalaya, Tibet, Indo-Gangetic plain (UP)'],
    ['Transform fault', 'Elastic rebound: San Andreas, Türkiye 2023, Myanmar 2025'],
    ['Hotspot (mantle plume)', 'Hawaii chain, Réunion plume and the Deccan Traps']
  ],
  'Complex zones': [
    ['Sumatra & Andaman arc', 'Oblique subduction, forearc islands, Barren Island, Sumatran Fault'],
    ['Molucca Sea', 'One plate sinking on both sides; 2026 M7.4'],
    ['Philippines', 'Manila and Philippine trenches; Philippine Fault'],
    ['NE Japan & Sea of Japan', 'Japan Trench, volcanic arc, back-arc sea'],
    ['Banda arc & Timor', 'Arc–continent collision lifts Timor']
  ],
  'Guided tours': [
    ['World tour: the major plates', 'Nine stops'],
    ['Indonesia and the Sunda arc', 'Why 17,000 islands'],
    ['The Philippines', 'Squeezed from both sides'],
    ['Japan: four plates meet', 'Trenches, triple junction, back-arc'],
    ['Himalaya, Burma and Andaman', 'With the UP foreland basin'],
    ['Mediterranean and Middle East', 'Alps, Hellenic arc, Anatolia, Zagros'],
    ['East Africa, Afar and the Red Sea', 'A rift becoming an ocean'],
    ['Atlantic: ridges, Iceland and arcs', 'Mid-Atlantic Ridge to Scotia'],
    ['Pacific Ring of Fire', 'Circum-Pacific belt (Mains 2020)'],
    ['Caribbean and Central America', 'Venezuela 2026, Panama isthmus'],
    ['North America’s west coast', 'Cascadia, San Andreas, Yellowstone'],
    ['Tonga, Vanuatu and New Zealand', 'Polarity flip, fastest convergence']
  ]
};
const ANCHOR = {'Boundary types': '#lab', 'Complex zones': '#zones', 'Guided tours': '#globe'};
const tab = (on) => ({ borderRadius: '10px', padding: '9px 14px', fontSize: '14px', background: on ? '#2448C8' : '#FFFFFF', color: on ? '#FFFFFF' : '#3D4A5F', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF'), fontWeight: on ? 600 : 400 });
class Logic extends React.Component {
  constructor(p) { super(p); this.state = { list: 'Complex zones' }; }
  renderVals() {
    const s = this.state;
    return {
      lab: LAB, labTours: LAB + '#globe', labPyq: LAB + '#pyq',
      stats: [
        { n: '52', l: 'plates on the globe' }, { n: '12', l: 'animated 3D sections' }, { n: '11', l: 'guided 3D tours' },
        { n: '3', l: 'map drills' }, { n: '24', l: 'PYQs with answers' }, { n: '12', l: 'practice questions' }
      ],
      cards: [
        { t: 'The globe', d: 'Click any plate: its neighbours, boundary types and lengths, and what each meeting built.', go: 'Open the globe', href: LAB + '#globe', img: '/lab-files/plate-tectonics/shots/globe.jpg', alt: 'Tectonic globe' },
        { t: '3D sections', d: 'Cut-away blocks for each boundary type and complex zone. Drag to turn, scrub through time.', go: 'Open the sections', href: LAB + '#lab', img: '/lab-files/plate-tectonics/shots/andes.jpg', alt: 'Ocean–continent subduction cut-away' },
        { t: 'Complex-zone tours', d: 'Fly-through films with optional voice: Indonesia, Philippines, Japan, Himalaya and more.', go: 'Play a tour', href: LAB + '#zones', img: '/lab-files/plate-tectonics/shots/tour.jpg', alt: 'Tour over the Molucca Sea' },
        { t: 'Molucca Sea section', d: 'The plate that sinks on both sides at once, and the arcs it pushes together.', go: 'Watch it', href: LAB + '#lab', img: '/lab-files/plate-tectonics/shots/molucca.jpg', alt: 'Molucca Sea double subduction cut-away' },
        { t: 'Himalaya collision', d: 'Tethys closes, India underthrusts, the Himalaya and the Indo-Gangetic plain form.', go: 'Watch it', href: LAB + '#lab', img: '/lab-files/plate-tectonics/shots/himalaya.jpg', alt: 'Himalaya collision cut-away' },
        { t: 'Practice & PYQs', d: 'Map drills on the globe, concept MCQs, UPSC Prelims and Mains PYQs with model answers.', go: 'Start practising', href: LAB + '#practice', img: '/lab-files/plate-tectonics/shots/tour.jpg', alt: 'Map practice on the globe' }
      ],
      tabs: Object.keys(LISTS).map((k) => ({ label: k, pick: () => this.setState({ list: k }), style: tab(s.list === k) })),
      items: LISTS[s.list].map(([n, b]) => ({ n, b, href: LAB + ANCHOR[s.list] })),
      mains: [
        { y: '2025', q: 'How continents and ocean basins change shape and size due to tectonics' },
        { y: '2025', q: 'Tsunamis: how and where they form, with examples' },
        { y: '2020', q: 'Geophysical characteristics of the Circum-Pacific zone' },
        { y: '2018', q: 'Mantle plume and its role in plate tectonics' },
        { y: '2014', q: 'Formation of the Indonesian and Philippine archipelagos' },
        { y: '2014', q: 'Fold mountains on continental margins; link with quakes and volcanoes' },
        { y: '2013', q: 'Continental drift and its evidence' }
      ]
    };
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Plate Tectonics" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box", "maxWidth": "1240px"}}>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Labs · Geography · Geomorphology</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>Plate Tectonics Lab</h1>
<p style={{"margin": "10px 0 0", "fontSize": "15px", "lineHeight": "1.6", "color": "#556175", "maxWidth": "760px"}}>A 3D globe of all 52 plates with every boundary, animated cut-away sections of each boundary type, guided fly-through tours of the complex zones (Indonesia, Philippines, Molucca Sea, Japan, Himalaya), map drills and PYQs with model answers.</p>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px", "marginTop": "20px"}}>
<a href={v.lab} style={{"background": "#2448C8", "color": "#FFFFFF", "borderRadius": "12px", "padding": "12px 20px", "fontWeight": "600", "fontSize": "15px"}}>Open the 3D lab</a>
<a href={v.labTours} style={{"background": "#FFFFFF", "color": "#2448C8", "border": "1px solid #CBD2DF", "borderRadius": "12px", "padding": "12px 20px", "fontWeight": "600", "fontSize": "15px"}}>Play a 3D tour</a>
<a href={v.labPyq} style={{"background": "#FFFFFF", "color": "#2448C8", "border": "1px solid #CBD2DF", "borderRadius": "12px", "padding": "12px 20px", "fontWeight": "600", "fontSize": "15px"}}>PYQs on this topic</a>
</div>

<a href={v.lab} style={{"display": "block", "marginTop": "24px", "borderRadius": "18px", "overflow": "hidden", "border": "1px solid #E2E6EF", "background": "#071A2E"}}>
<img src="/lab-files/plate-tectonics/shots/globe.jpg" alt="3D globe showing plates coloured by plate, with boundary lines and moving plate arrows" style={{"display": "block", "width": "100%", "height": "auto"}} />
</a>

<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(150px,1fr))", "gap": "12px", "marginTop": "16px"}}>
{(v.stats || []).map((s, index) => (<React.Fragment key={index}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "14px", "padding": "14px 16px"}}>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "26px", "fontWeight": "700", "color": "#2448C8"}}>{s.n}</div>
<div style={{"fontSize": "13px", "color": "#556175", "marginTop": "2px"}}>{s.l}</div>
</div>
</React.Fragment>))}
</div>

<h2 style={{"margin": "36px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px"}}>What’s inside</h2>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(300px,1fr))", "gap": "16px", "marginTop": "14px"}}>
{(v.cards || []).map((c, index) => (<React.Fragment key={index}>
<a href={c.href} style={{"display": "flex", "flexDirection": "column", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "overflow": "hidden", "color": "#0F1B2D"}}>
<img src={c.img} alt={c.alt} style={{"display": "block", "width": "100%", "height": "190px", "objectFit": "cover", "background": "#0B2440"}} />
<div style={{"padding": "16px 18px"}}>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "600", "fontSize": "18px"}}>{c.t}</div>
<div style={{"fontSize": "14px", "lineHeight": "1.55", "color": "#556175", "marginTop": "6px"}}>{c.d}</div>
<div style={{"fontSize": "14px", "fontWeight": "600", "color": "#2448C8", "marginTop": "10px"}}>{c.go} →</div>
</div>
</a>
</React.Fragment>))}
</div>

<div style={{"marginTop": "28px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "alignItems": "center"}}>
<h2 style={{"margin": "0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "22px"}}>Pick what to study</h2>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>{(v.tabs || []).map((t, index) => (<React.Fragment key={index}><button onClick={t.pick} style={t.style}>{t.label}</button></React.Fragment>))}</div>
</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit,minmax(260px,1fr))", "gap": "10px", "marginTop": "16px"}}>
{(v.items || []).map((it, index) => (<React.Fragment key={index}>
<a href={it.href} style={{"display": "block", "background": "#F6F7FB", "border": "1px solid #E2E6EF", "borderRadius": "12px", "padding": "12px 14px", "color": "#0F1B2D"}}>
<div style={{"fontWeight": "600", "fontSize": "15px"}}>{it.n}</div>
<div style={{"fontSize": "13px", "lineHeight": "1.5", "color": "#556175", "marginTop": "4px"}}>{it.b}</div>
</a>
</React.Fragment>))}
</div>
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "marginTop": "20px"}}>
<div style={{"flex": "1 1 340px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>ASKED IN UPSC MAINS</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "8px", "marginTop": "12px"}}>
{(v.mains || []).map((m, index) => (<React.Fragment key={index}>
<a href={v.labPyq} style={{"display": "flex", "gap": "12px", "fontSize": "14px", "lineHeight": "1.5", "color": "#0F1B2D"}}><span style={{"fontWeight": "600", "color": "#2448C8", "flex": "0 0 44px"}}>{m.y}</span><span>{m.q}</span></a>
</React.Fragment>))}
</div>
</div>
<div style={{"flex": "1 1 300px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "22px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.08em", "color": "#5F6A7D", "fontWeight": "600"}}>LINKED IN ONEIAS</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "marginTop": "12px", "fontSize": "14px"}}>
<a href="/pyq-maps">Geomorphology in the PYQ Depth Maps</a>
<a href="/prelims/map-practice">Map Practice: trenches, volcanoes, plates</a>
<a href="/prelims/test-centre">Test Centre: Geography full test</a>
<a href="/mains/error-book">Error Book: GS-I Geography attempts</a>
<a href="/revision">Revision engine: plate tectonics cards</a>
</div>
</div>
</div>
</main>
</div>
  );
};

export default function PlateTectonicsPage(props) {
  return <Logic {...props} />;
}

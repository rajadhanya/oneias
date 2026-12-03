// @ts-nocheck
'use client';
// Generated from design/Drill.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';
import Sidebar from '@/components/Sidebar';

const S = [
  { t: 'The President can dissolve both Houses of Parliament.', a: false, trap: ['both'], type: 'Absolute word', topic: 'Parliament', why: 'Rajya Sabha is a permanent House (Art. 83(1)). The President dissolves only the Lok Sabha (Art. 85).' },
  { t: 'A Money Bill can be introduced only in the Lok Sabha.', a: true, trap: ['only'], type: '"Only" that is true', topic: 'Parliament', why: 'Art. 109(1): a Money Bill shall not be introduced in the Council of States. "Only" is correct here — not every absolute word is a trap.' },
  { t: 'Directive Principles of State Policy are enforceable by courts.', a: false, trap: ['enforceable'], type: 'Core concept', topic: 'DPSP', why: 'Art. 37: DPSPs are not enforceable by any court, though fundamental in governance.' },
  { t: 'Fundamental Duties were added by the 44th Amendment.', a: false, trap: ['44th'], type: 'Confusable pair', topic: 'Fundamental Duties', why: 'Added by the 42nd Amendment (1976) as Part IV-A. The 44th (1978) is the one that undid Emergency excesses.' },
  { t: 'Article 17 abolishes untouchability and forbids its practice in any form.', a: true, trap: ['any', 'form.'], type: 'Exact wording', topic: 'Fundamental Rights', why: 'Art. 17 text: untouchability is abolished and its practice in any form is forbidden.' },
  { t: 'The Chief Election Commissioner can be removed by the President on the advice of the Prime Minister.', a: false, trap: ['advice'], type: 'Procedure', topic: 'Constitutional bodies', why: 'Art. 324(5): the CEC is removed only like a Supreme Court judge — by Parliament’s special majority process.' },
  { t: 'A joint sitting of Parliament can be called to pass a Constitution Amendment Bill.', a: false, trap: ['Constitution', 'Amendment'], type: 'Exception', topic: 'Parliament', why: 'Joint sittings (Art. 108) do not apply to Money Bills or Constitution Amendment Bills (Art. 368 needs each House separately).' },
  { t: 'The Preamble secures economic liberty to all its citizens.', a: false, trap: ['economic', 'liberty'], type: 'Word swap', topic: 'Preamble', why: 'The Preamble secures economic justice; liberty is of thought, expression, belief, faith and worship.' },
];
class Logic extends React.Component {
  constructor(p) { super(p); this.state = { i: 0, pick: null, right: 0, wrong: 0, streak: 0 }; }
  answer(v) {
    const s = this.state; const ok = v === S[s.i].a;
    this.setState({ pick: v, right: s.right + (ok ? 1 : 0), wrong: s.wrong + (ok ? 0 : 1), streak: ok ? s.streak + 1 : 0 });
  }
  renderVals() {
    const s = this.state;
    const cur = S[s.i];
    const done = s.i >= S.length;
    const answered = s.pick !== null;
    const v = { playing: !done, finished: done, right: s.right, wrong: s.wrong, streak: s.streak };
    if (!done) {
      const ok = answered && s.pick === cur.a;
      v.counter = 'Statement ' + (s.i + 1) + ' of ' + S.length;
      v.topic = 'Polity · ' + cur.topic;
      v.words = cur.t.split(' ').map((w) => {
        const hit = answered && cur.trap.includes(w);
        return { t: w, style: hit ? { background: '#F1EBFE', color: '#5B2DB0', borderBottom: '3px solid #7C4DDB', padding: '0 3px', borderRadius: '4px' } : {} };
      });
      v.asking = !answered; v.answered = answered;
      v.sayTrue = () => this.answer(true);
      v.sayFalse = () => this.answer(false);
      v.verdict = ok ? 'Correct — it’s ' + (cur.a ? 'True' : 'False') + '.' : 'Not quite — it’s ' + (cur.a ? 'True' : 'False') + '.';
      v.why = cur.why; v.trapType = cur.type;
      v.logged = ok ? 'nice' : 'added to your Prelims Mistake Book';
      v.verdictStyle = { marginTop: '24px', borderRadius: '14px', padding: '16px 18px', background: ok ? '#E8EEFD' : '#F1EBFE', color: ok ? '#1B379C' : '#5B2DB0' };
      v.next = () => this.setState({ i: s.i + 1, pick: null });
    }
    v.scoreText = s.right + ' / ' + S.length;
    v.finishText = s.wrong ? s.wrong + ' statements went to your Mistake Book.' : 'Clean sheet.';
    v.restart = () => this.setState({ i: 0, pick: null, right: 0, wrong: 0, streak: 0 });
    return v;
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh", "display": "flex", "flexWrap": "wrap"}}>
<div style={{"flex": "1 1 240px", "maxWidth": "100%"}}><Sidebar active="Statement Drill" /></div>

<main style={{"flex": "999 1 560px", "minWidth": "0", "padding": "32px 40px", "boxSizing": "border-box"}}>
<div style={{"fontSize": "14px", "color": "#5F6A7D"}}>Prelims · Statement Drill</div>
<h1 style={{"margin": "6px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "34px", "letterSpacing": "-0.02em"}}>True or false — at statement level</h1>
<p style={{"margin": "8px 0 0", "fontSize": "15px", "color": "#556175", "maxWidth": "700px"}}>"How many of the above are correct" questions can't be eliminated — you must judge every statement. Train exactly that, with the trap word shown after each answer.</p>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "20px", "marginTop": "24px", "alignItems": "flex-start"}}>
<div style={{"flex": "2 1 480px", "minWidth": "0"}}>
{(v.playing) ? (<>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "20px", "padding": "30px"}}>
<div style={{"display": "flex", "justifyContent": "space-between", "fontSize": "13px", "color": "#5F6A7D"}}><span>{v.counter}</span><span>{v.topic}</span></div>
<p style={{"margin": "22px 0 0", "fontSize": "23px", "lineHeight": "1.5", "fontWeight": "500"}}>
{(v.words || []).map((w, index) => (<React.Fragment key={index}><span style={w.style}>{w.t}</span> </React.Fragment>))}
</p>
{(v.asking) ? (<>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "12px", "marginTop": "28px"}}>
<button onClick={v.sayTrue} style={{"background": "#FFFFFF", "border": "2px solid #2448C8", "color": "#2448C8", "fontWeight": "700", "fontSize": "18px", "padding": "18px", "borderRadius": "14px"}}>True</button>
<button onClick={v.sayFalse} style={{"background": "#FFFFFF", "border": "2px solid #5B2DB0", "color": "#5B2DB0", "fontWeight": "700", "fontSize": "18px", "padding": "18px", "borderRadius": "14px"}}>False</button>
</div>
</>) : null}
{(v.answered) ? (<>
<div style={v.verdictStyle}>
<div style={{"fontWeight": "700", "fontSize": "16px"}}>{v.verdict}</div>
<div style={{"fontSize": "15px", "lineHeight": "1.6", "marginTop": "6px"}}>{v.why}</div>
<div style={{"fontSize": "13px", "marginTop": "8px", "opacity": "0.9"}}>Trap type: {v.trapType} · {v.logged}</div>
</div>
<button onClick={v.next} style={{"marginTop": "16px", "width": "100%", "background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "16px", "padding": "15px", "borderRadius": "12px"}}>Next statement</button>
</>) : null}
</div>
</>) : null}
{(v.finished) ? (<>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "20px", "padding": "40px", "textAlign": "center"}}>
<div style={{"fontSize": "13px", "letterSpacing": "0.08em", "color": "#2448C8", "fontWeight": "600"}}>DRILL COMPLETE</div>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "56px", "fontWeight": "700", "marginTop": "6px"}}>{v.scoreText}</div>
<div style={{"fontSize": "15px", "color": "#556175"}}>{v.finishText}</div>
<div style={{"display": "flex", "gap": "10px", "justifyContent": "center", "marginTop": "20px"}}>
<button onClick={v.restart} style={{"background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "14px", "padding": "12px 18px", "borderRadius": "10px"}}>New set</button>
<a href="/prelims/mistakes" style={{"border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "14px", "padding": "12px 18px", "borderRadius": "10px"}}>See mistakes</a>
</div>
</div>
</>) : null}
</div>

<div style={{"flex": "1 1 280px", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "16px"}}>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(3, minmax(0, 1fr))", "gap": "12px"}}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "14px", "padding": "14px"}}><div style={{"fontSize": "12px", "color": "#5F6A7D"}}>Correct</div><div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px", "fontWeight": "700"}}>{v.right}</div></div>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "14px", "padding": "14px"}}><div style={{"fontSize": "12px", "color": "#5F6A7D"}}>Streak</div><div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px", "fontWeight": "700"}}>{v.streak}</div></div>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "14px", "padding": "14px"}}><div style={{"fontSize": "12px", "color": "#5F6A7D"}}>Wrong</div><div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px", "fontWeight": "700"}}>{v.wrong}</div></div>
</div>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "padding": "18px"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "fontWeight": "600"}}>CHOOSE A SET</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "8px", "marginTop": "12px"}}>
<span style={{"background": "#2448C8", "color": "#FFFFFF", "fontSize": "13px", "padding": "8px 12px", "borderRadius": "10px"}}>Polity · mixed</span>
<span style={{"background": "#FFFFFF", "border": "1px solid #CBD2DF", "color": "#3D4A5F", "fontSize": "13px", "padding": "8px 12px", "borderRadius": "10px"}}>Confusable pairs</span>
<span style={{"background": "#FFFFFF", "border": "1px solid #CBD2DF", "color": "#3D4A5F", "fontSize": "13px", "padding": "8px 12px", "borderRadius": "10px"}}>Bodies: who / how many / how long</span>
<span style={{"background": "#FFFFFF", "border": "1px solid #CBD2DF", "color": "#3D4A5F", "fontSize": "13px", "padding": "8px 12px", "borderRadius": "10px"}}>Geography</span>
<span style={{"background": "#FFFFFF", "border": "1px solid #CBD2DF", "color": "#3D4A5F", "fontSize": "13px", "padding": "8px 12px", "borderRadius": "10px"}}>My mistakes</span>
</div>
</div>
<div style={{"background": "#E8EEFD", "borderRadius": "16px", "padding": "18px", "fontSize": "14px", "lineHeight": "1.6", "color": "#1B379C"}}>
<div style={{"fontWeight": "600"}}>Exam-hall habits</div>
Rewrite negatives as positives · Mark each statement T/F before picking an option · Treat "only", "all", "never", "both" as suspects.
</div>
</div>
</div>
</main>
</div>
  );
};

export default function DrillPage(props) {
  return <Logic {...props} />;
}

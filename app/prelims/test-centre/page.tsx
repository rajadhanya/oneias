// @ts-nocheck
'use client';
// Generated from design/Tests.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';

const BANK = [
  { id: 1, exam: 'UPSC', year: 2017, subject: 'Polity', sub: 'Political theory', q: 'Which one of the following statements is correct?', opts: ['Rights are claims of the State against the citizens.', 'Rights are privileges which are incorporated in the Constitution of a State.', 'Rights are claims of the citizens against the State.', 'Rights are privileges of a few citizens against the many.'], ans: 2, exp: 'Rights are claims an individual makes against the State, which the State recognises and enforces. They are not privileges, and they do not run from the State to the citizen.' },
  { id: 2, exam: 'UPSC', year: 2017, subject: 'Polity', sub: 'Preamble', q: 'Which one of the following objectives is not embodied in the Preamble to the Constitution of India?', opts: ['Liberty of thought', 'Economic liberty', 'Liberty of expression', 'Liberty of belief'], ans: 1, exp: 'The Preamble secures liberty of thought, expression, belief, faith and worship. "Economic" appears only under Justice (social, economic and political), not under Liberty.' },
  { id: 3, exam: 'UPSC', year: 2020, subject: 'Polity', sub: 'DPSP', q: 'Under the Indian Constitution, concentration of wealth violates', opts: ['the Right to Equality', 'the Directive Principles of State Policy', 'the Right to Freedom', 'the Concept of Welfare'], ans: 1, exp: 'Art. 39(c) directs the State to ensure that the economic system does not result in concentration of wealth and means of production to the common detriment.' },
  { id: 4, exam: 'UPSC', year: 2015, subject: 'Polity', sub: 'DPSP', q: 'The ideal of "Welfare State" in the Indian Constitution is enshrined in its', opts: ['Preamble', 'Directive Principles of State Policy', 'Fundamental Rights', 'Seventh Schedule'], ans: 1, exp: 'DPSPs (Part IV) lay down the socio-economic goals the State must pursue — together they set out the ideal of a welfare state.' },
  { id: 5, exam: 'UPSC', year: 2018, subject: 'Polity', sub: 'Political theory', q: 'Which one of the following reflects the most appropriate relationship between law and liberty?', opts: ['If there are more laws, there is less liberty.', 'If there are no laws, there is no liberty.', 'If there is liberty, laws have to be made by the people.', 'If laws are changed too often, liberty is in danger.'], ans: 1, exp: 'Liberty exists only within law — laws restrain others from interfering with you. Locke: "where there is no law, there is no freedom."' },
  { id: 6, exam: 'UPSC', year: 2020, subject: 'Polity', sub: 'Fundamental Rights', q: 'Which one of the following categories of Fundamental Rights incorporates protection against untouchability as a form of discrimination?', opts: ['Right against Exploitation', 'Right to Freedom', 'Right to Constitutional Remedies', 'Right to Equality'], ans: 3, exp: 'Art. 17 (abolition of untouchability) falls within the Right to Equality group, Arts. 14–18.' },
  { id: 7, exam: 'UPSC', year: 2013, subject: 'Geography', sub: 'Biogeography', q: 'Which of the following is/are unique characteristic/characteristics of equatorial forests?\n1. Presence of tall, closely set trees with crowns forming a continuous canopy\n2. Coexistence of a large number of species\n3. Presence of numerous varieties of epiphytes\nSelect the correct answer using the codes given below.', opts: ['1 only', '2 and 3 only', '1 and 3 only', '1, 2 and 3'], ans: 3, exp: 'Equatorial rainforests have a continuous multi-layered canopy, the highest species diversity, and abundant epiphytes (orchids, ferns) growing on trees.' },
  { id: 8, exam: 'UPSC', year: 2014, subject: 'Geography', sub: 'Geomorphology', q: 'Which of the following phenomena might have influenced the evolution of organisms?\n1. Continental drift\n2. Glacial cycles\nSelect the correct answer using the code given below.', opts: ['1 only', '2 only', 'Both 1 and 2', 'Neither 1 nor 2'], ans: 2, exp: 'Continental drift isolated populations (e.g. marsupials of Australia); glacial cycles caused extinctions, migrations and speciation.' },
  { id: 9, exam: 'UPSC', year: 2016, subject: 'Int. Relations', sub: 'Groupings', q: 'Which of the following is not a member of "Gulf Cooperation Council"?', opts: ['Iran', 'Saudi Arabia', 'Oman', 'Kuwait'], ans: 0, exp: 'GCC members: Saudi Arabia, UAE, Qatar, Kuwait, Bahrain and Oman. Iran is not a member.' },
];
const MARK = { UPSC: { plus: 2, minus: 2 / 3, label: '+2 / −0.66 per question', paper: '100 questions · 200 marks' }, UPPCS: { plus: 4 / 3, minus: 4 / 9, label: '+1.33 / −0.44 per question', paper: '150 questions · 200 marks' } };
const L = ['a', 'b', 'c', 'd'];
const TAGS = [{ code: 'R1', label: '100% sure' }, { code: 'R2', label: 'Elimination' }, { code: 'R3', label: 'Pure guess' }];
const DURATION = 2 * 60 * 60;
const pill = (on) => ({ borderRadius: '10px', padding: '11px 16px', fontSize: '14px', background: on ? '#E8EEFD' : '#EEF1F7', border: on ? '1px solid #2448C8' : '1px solid #CBD2DF', color: on ? '#2448C8' : '#3D4A5F' });
const fmt = (n) => (Math.round(n * 100) / 100).toFixed(2);
const pad = (n) => String(n).padStart(2, '0');
const hms = (t) => Math.floor(t / 3600) + ':' + pad(Math.floor((t % 3600) / 60)) + ':' + pad(t % 60);
// palette status colours (told apart by lightness and shape, not hue alone)
const ST = {
  notVisited: { bg: '#EEF1F7', border: '#CBD2DF', fg: '#556175', label: 'Not visited' },
  notAnswered: { bg: '#F6F7FB', border: '#3D4A5F', fg: '#0F1B2D', label: 'Not answered' },
  answered: { bg: '#2448C8', border: '#2448C8', fg: '#FFFFFF', label: 'Answered' },
  marked: { bg: '#F1EBFE', border: '#7C4DDB', fg: '#5B2DB0', label: 'Marked for review' },
  answeredMarked: { bg: '#7C4DDB', border: '#2448C8', fg: '#FFFFFF', label: 'Answered & marked' },
};

class Logic extends React.Component {
  constructor(p) {
    super(p);
    this.state = { screen: 'setup', mode: 'year', year: 2020, exam: 'UPSC', subject: 'All', agreed: false, ids: [], cur: 0, resp: {}, draft: { opt: null, tag: null }, visited: {}, marked: {}, left: DURATION, warn: false, confirming: false };
  }
  componentWillUnmount() { clearInterval(this.t); }
  pool() {
    const s = this.state;
    return BANK.filter((q) => q.exam === s.exam && (s.mode === 'year' ? q.year === s.year : (s.subject === 'All' || q.subject === s.subject)));
  }
  start() {
    const ids = this.pool().map((q) => q.id);
    clearInterval(this.t);
    this.t = setInterval(() => {
      const left = this.state.left - 1;
      if (left <= 0) this.submit(); else this.setState({ left });
    }, 1000);
    this.setState({ screen: 'test', ids, cur: 0, resp: {}, draft: { opt: null, tag: null }, visited: { [ids[0]]: true }, marked: {}, left: DURATION, warn: false, confirming: false });
  }
  goTo(i, extra) {
    const s = this.state;
    const ex = extra || {};
    const resp = ex.resp || s.resp;
    const id = s.ids[i];
    const r = resp[id];
    this.setState({ ...ex, cur: i, draft: r ? { ...r } : { opt: null, tag: null }, visited: { ...s.visited, [id]: true }, warn: false });
  }
  commit(mark) {
    const s = this.state;
    const id = s.ids[s.cur];
    const d = s.draft;
    if (d.opt !== null && d.tag === null) { this.setState({ warn: true }); return; }
    const resp = { ...s.resp };
    if (d.opt !== null) resp[id] = { opt: d.opt, tag: d.tag }; else delete resp[id];
    const marked = { ...s.marked, [id]: mark ? true : (mark === false ? false : s.marked[id]) };
    const next = Math.min(s.cur + 1, s.ids.length - 1);
    this.goTo(next, { resp, marked });
  }
  submit() {
    clearInterval(this.t);
    this.setState({ screen: 'result', confirming: false });
  }
  renderVals() {
    const s = this.state;
    const pool = this.pool();
    const m = MARK[s.exam];
    const v = { isSetup: s.screen === 'setup', isTest: s.screen === 'test', isResult: s.screen === 'result' };
    v.headerInfo = s.exam + ' Prelims · GS Paper I · ' + (s.mode === 'year' ? s.year + ' paper' : (s.subject === 'All' ? 'All subjects' : s.subject));
    v.isYearMode = s.mode === 'year';
    v.isSubjectMode = s.mode === 'subject';
    v.modeOpts = [['year', 'Year-wise paper'], ['subject', 'Subject-wise']].map(([k, label]) => ({ label, pick: () => this.setState({ mode: k }), style: pill(s.mode === k) }));
    v.yearExamLabel = s.exam + ' Prelims GS Paper I, ' + MARK[s.exam].paper;
    const YEARS = [];
    for (let y = 2025; y >= 2013; y--) YEARS.push(y);
    v.yearOpts = YEARS.map((y) => {
      const n = BANK.filter((q) => q.exam === s.exam && q.year === y).length;
      const on = s.year === y;
      return {
        year: y, count: n ? n + (n === 1 ? ' Q' : ' Qs') + ' in demo' : 'from depth map',
        pick: () => this.setState({ year: y }),
        style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', padding: '12px 6px', borderRadius: '12px', background: on ? '#E8EEFD' : '#EEF1F7', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF'), color: on ? '#2448C8' : n ? '#0F1B2D' : '#5F6A7D' },
      };
    });

    // ---- setup
    v.examOpts = ['UPSC', 'UPPCS'].map((e) => ({ label: e + ' Prelims', pick: () => this.setState({ exam: e, subject: 'All' }), style: pill(s.exam === e) }));
    v.subjOpts = ['All', 'Polity', 'Geography', 'Int. Relations'].map((x) => ({ label: x, pick: () => this.setState({ subject: x }), style: pill(s.subject === x) }));
    v.paperLine = 'Real paper: ' + m.paper + '. Marking: ' + m.label + '. Unanswered questions carry no penalty.';
    v.agreed = s.agreed;
    v.toggleAgree = () => this.setState({ agreed: !s.agreed });
    v.cannotStart = !s.agreed || pool.length === 0;
    v.setupNote = pool.length ? (s.mode === 'year' ? s.exam + ' ' + s.year + ' · ' : '') + 'Prototype bank: ' + pool.length + ' PYQs' : 'This paper will load from your ' + s.exam + ' Prelims depth maps — not in this prototype yet.';
    v.start = () => this.start();

    // ---- test
    if (v.isTest) {
      const id = s.ids[s.cur];
      const q = BANK.find((x) => x.id === id);
      v.timeLeft = hms(s.left);
      v.timerStyle = { fontFamily: "'Space Grotesk', Inter, sans-serif", fontSize: '20px', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: s.left < 600 ? '#2448C8' : '#0F1B2D' };
      v.qNumber = 'Question ' + (s.cur + 1) + ' of ' + s.ids.length;
      v.qTag = q.subject + ' → ' + q.sub + ' · ' + q.exam + ' ' + q.year;
      v.qText = q.q;
      v.opts = q.opts.map((t, i) => {
        const on = s.draft.opt === i;
        return {
          letter: '(' + L[i] + ')', text: t,
          pick: () => this.setState({ draft: { ...s.draft, opt: i }, warn: false }),
          style: { display: 'flex', gap: '12px', alignItems: 'flex-start', textAlign: 'left', fontSize: '16px', lineHeight: '1.5', padding: '14px 18px', borderRadius: '12px', background: on ? '#E8EEFD' : '#EEF1F7', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF'), color: '#0F1B2D' },
          radio: { flex: '0 0 auto', width: '18px', height: '18px', marginTop: '2px', borderRadius: '50%', boxSizing: 'border-box', border: on ? '6px solid #2448C8' : '2px solid #9AA4B5' },
        };
      });
      v.tagOpts = TAGS.map((t, i) => {
        const on = s.draft.tag === i + 1;
        return { code: t.code, label: t.label, pick: () => this.setState({ draft: { ...s.draft, tag: i + 1 }, warn: false }), style: pill(on) };
      });
      v.showTagWarn = s.warn;
      v.saveNext = () => this.commit(null);
      v.markNext = () => this.commit(true);
      v.clear = () => {
        const resp = { ...s.resp }; delete resp[id];
        this.setState({ resp, draft: { opt: null, tag: null }, marked: { ...s.marked, [id]: false }, warn: false });
      };
      v.prev = () => this.goTo(Math.max(0, s.cur - 1));
      v.isFirst = s.cur === 0;

      const statusOf = (qid) => {
        const a = !!s.resp[qid], mk = !!s.marked[qid];
        if (a && mk) return 'answeredMarked';
        if (mk) return 'marked';
        if (a) return 'answered';
        if (s.visited[qid]) return 'notAnswered';
        return 'notVisited';
      };
      const counts = {};
      v.palette = s.ids.map((qid, i) => {
        const st = statusOf(qid); counts[st] = (counts[st] || 0) + 1;
        const c = ST[st]; const r = s.resp[qid];
        return {
          num: i + 1, tag: r ? 'R' + r.tag : '', aria: 'Question ' + (i + 1) + ', ' + c.label,
          go: () => this.goTo(i),
          style: { height: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1px', borderRadius: st === 'marked' || st === 'answeredMarked' ? '50%' : '10px', background: c.bg, color: c.fg, border: (i === s.cur ? '3px' : '2px') + ' solid ' + (i === s.cur ? '#0F1B2D' : c.border) },
        };
      });
      v.legend = Object.keys(ST).map((k) => ({
        label: ST[k].label, count: counts[k] || 0,
        swatch: { minWidth: '26px', height: '26px', borderRadius: k === 'marked' || k === 'answeredMarked' ? '50%' : '7px', background: ST[k].bg, color: ST[k].fg, border: '2px solid ' + ST[k].border, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '11px', boxSizing: 'border-box' },
      }));
      const tc = [0, 0, 0];
      Object.values(s.resp).forEach((r) => tc[r.tag - 1]++);
      v.tagCounts = TAGS.map((t, i) => ({ n: tc[i], label: t.code + ' · ' + t.label }));
      v.askSubmit = () => this.setState({ confirming: true });
      v.confirming = s.confirming;
      v.cancelSubmit = () => this.setState({ confirming: false });
      v.submit = () => this.submit();
      const answered = Object.keys(s.resp).length;
      v.summary = [
        { label: 'Total questions', value: s.ids.length },
        { label: 'Answered', value: answered },
        { label: 'Not answered', value: s.ids.length - answered },
        { label: 'Marked for review', value: Object.values(s.marked).filter(Boolean).length },
        { label: 'R1 · R2 · R3', value: tc.join(' · ') },
        { label: 'Time left', value: hms(s.left) },
      ];
    }

    // ---- result
    if (v.isResult) {
      let net = 0, att = 0, cor = 0;
      const rs = [0, 1, 2].map(() => ({ att: 0, c: 0, w: 0 }));
      const topics = {};
      pool.forEach((q) => {
        const a = s.resp[q.id];
        const key = q.subject + '|' + q.sub;
        const T = topics[key] = topics[key] || { subject: q.subject, sub: q.sub, c: 0, n: 0, tg: [0, 0, 0] };
        T.n++;
        if (!a) return;
        att++; T.tg[a.tag - 1]++;
        const R = rs[a.tag - 1]; R.att++;
        if (a.opt === q.ans) { R.c++; cor++; T.c++; net += m.plus; } else { R.w++; net -= m.minus; }
      });
      v.topStats = [
        { label: 'Net score', value: fmt(net), note: 'out of ' + fmt(pool.length * m.plus) + ' · ' + m.label },
        { label: 'Accuracy', value: att ? Math.round((cor / att) * 100) + '%' : '—', note: att + ' attempted · ' + (pool.length - att) + ' left blank' },
        { label: 'Time taken', value: hms(DURATION - s.left), note: 'of 2:00:00' },
      ];
      v.roundStats = rs.map((R, i) => {
        const rn = R.c * m.plus - R.w * m.minus;
        const acc = R.att ? R.c / R.att : null;
        let verdict;
        if (!R.att) verdict = 'You tagged no answers ' + TAGS[i].code + '.';
        else if (i === 0) verdict = acc === 1 ? 'Every "100% sure" answer was right — your certainty can be trusted.' : 'Some "100% sure" answers were wrong. These are concept gaps, not bad luck — revise them first.';
        else verdict = acc > 0.25 ? 'Above the 25% break-even — these attempts are adding marks. Keep taking them.' : 'Below the 25% break-even — these attempts are costing marks. Take fewer of them.';
        return { name: TAGS[i].code + ' · ' + TAGS[i].label, att: R.att, cw: R.c + ' · ' + R.w, acc: acc === null ? '—' : Math.round(acc * 100) + '%', net: (rn >= 0 ? '+' : '') + fmt(rn), verdict };
      });
      v.topicRows = Object.values(topics).sort((a, b) => a.c / a.n - b.c / b.n).map((t) => {
        const p = t.c / t.n;
        const st = p >= 0.75 ? 'Strong' : p >= 0.4 ? 'Okay' : 'Weak';
        return {
          subject: t.subject, sub: t.sub, score: t.c + ' / ' + t.n, tags: t.tg.join(' · '), status: st,
          bar: { height: '100%', borderRadius: '99px', width: Math.max(3, p * 100) + '%', background: st === 'Strong' ? '#2448C8' : st === 'Okay' ? '#8FA6E8' : '#9AA4B5' },
          statusStyle: { fontWeight: 600, color: st === 'Strong' ? '#2448C8' : st === 'Okay' ? '#3550B5' : '#3D4A5F' },
        };
      });
      v.keyRows = pool.map((q) => {
        const a = s.resp[q.id];
        const ok = a && a.opt === q.ans;
        return {
          tag: q.exam + ' ' + q.year + ' · ' + q.subject + ' → ' + q.sub + (a ? ' · tagged R' + a.tag : ''),
          result: !a ? 'Not attempted' : ok ? 'Correct' : 'Wrong',
          resultStyle: { fontWeight: 600, color: !a ? '#5F6A7D' : ok ? '#2448C8' : '#3D4A5F' },
          q: q.q, yours: a ? '(' + L[a.opt] + ')' : '—', correct: '(' + L[q.ans] + ') ' + q.opts[q.ans], exp: q.exp,
        };
      });
      v.retry = () => this.setState({ screen: 'setup', agreed: false, resp: {}, marked: {}, visited: {}, left: DURATION });
    }
    return v;
  }
}

Logic.prototype.render = function () {
  const v = this.renderVals();
  return (
<div style={{"background": "#F6F7FB", "color": "#0F1B2D", "fontFamily": "Inter,system-ui,sans-serif", "minHeight": "100vh"}}>


<header style={{"borderBottom": "1px solid #E2E6EF", "background": "#FFFFFF"}}>
<div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "14px 24px", "display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "alignItems": "center", "gap": "12px"}}>
<a href="/desk" style={{"display": "flex", "alignItems": "center", "gap": "10px", "color": "#0F1B2D"}}>
<span style={{"width": "30px", "height": "30px", "borderRadius": "8px", "background": "#2448C8", "color": "#FFFFFF", "display": "flex", "alignItems": "center", "justifyContent": "center", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "700"}}>1</span>
<span style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "700", "fontSize": "19px"}}>OneIAS</span>
<span style={{"color": "#5F6A7D", "fontSize": "15px"}}>/ {v.headerInfo}</span>
</a>
{(v.isTest) ? (<>
<div style={{"display": "flex", "alignItems": "center", "gap": "12px", "background": "#EEF1F7", "border": "1px solid #CBD2DF", "borderRadius": "10px", "padding": "8px 14px"}}>
<span style={{"fontSize": "13px", "color": "#556175"}}>Time left</span>
<span style={v.timerStyle}>{v.timeLeft}</span>
</div>
</>) : null}
</div>
</header>


{(v.isSetup) ? (<>
<div style={{"maxWidth": "1000px", "margin": "0 auto", "padding": "40px 24px 80px"}}>
<div style={{"fontSize": "13px", "letterSpacing": "0.1em", "color": "#2448C8", "fontWeight": "600"}}>FREE · FULL-LENGTH PRELIMS PYQ TEST · CBT MODE</div>
<h1 style={{"margin": "12px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "40px", "lineHeight": "1.1", "letterSpacing": "-0.02em"}}>General Studies Paper I · 2 hours</h1>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "24px", "marginTop": "28px"}}>
<div>
<div style={{"fontSize": "13px", "color": "#5F6A7D", "marginBottom": "10px"}}>Test type</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
{(v.modeOpts || []).map((o, index) => (<React.Fragment key={index}><button onClick={o.pick} style={o.style}>{o.label}</button></React.Fragment>))}
</div>
</div>
<div>
<div style={{"fontSize": "13px", "color": "#5F6A7D", "marginBottom": "10px"}}>Exam</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
{(v.examOpts || []).map((o, index) => (<React.Fragment key={index}><button onClick={o.pick} style={o.style}>{o.label}</button></React.Fragment>))}
</div>
</div>
{(v.isSubjectMode) ? (<>
<div>
<div style={{"fontSize": "13px", "color": "#5F6A7D", "marginBottom": "10px"}}>Subject</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
{(v.subjOpts || []).map((o, index) => (<React.Fragment key={index}><button onClick={o.pick} style={o.style}>{o.label}</button></React.Fragment>))}
</div>
</div>
</>) : null}
</div>
{(v.isYearMode) ? (<>
<div style={{"marginTop": "24px"}}>
<div style={{"fontSize": "13px", "color": "#5F6A7D", "marginBottom": "10px"}}>Year · {v.yearExamLabel}</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(7, minmax(0, 1fr))", "gap": "10px"}}>
{(v.yearOpts || []).map((y, index) => (<React.Fragment key={index}>
<button onClick={y.pick} style={y.style}><span style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "17px", "fontWeight": "600"}}>{y.year}</span><span style={{"fontSize": "11px", "opacity": "0.8"}}>{y.count}</span></button>
</React.Fragment>))}
</div>
</div>
</>) : null}

<div style={{"marginTop": "28px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "padding": "26px 28px"}}>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "19px", "fontWeight": "600"}}>Instructions</div>
<ol style={{"margin": "14px 0 0", "paddingLeft": "20px", "fontSize": "15px", "lineHeight": "1.8", "color": "#3D4A5F"}}>
<li>{v.paperLine}</li>
<li>The clock runs for 2 hours. The test submits on its own when time runs out.</li>
<li>Move freely between questions from the palette on the right, just like the real CBT.</li>
<li>With every answer, tag <span style={{"color": "#0F1B2D", "fontWeight": "600"}}>how you got it</span>: <span style={{"color": "#2448C8"}}>R1 · 100% sure</span>, <span style={{"color": "#2448C8"}}>R2 · elimination</span> or <span style={{"color": "#2448C8"}}>R3 · pure guess</span>. An answer can't be saved without its tag.</li>
<li>Mark for Review if you want to come back. Answered + marked questions are still evaluated.</li>
<li>After submitting, you get your score, accuracy for each tag, and your strong and weak subtopics.</li>
</ol>
<label style={{"display": "flex", "gap": "10px", "alignItems": "center", "marginTop": "20px", "fontSize": "15px", "cursor": "pointer"}}>
<input type="checkbox" checked={v.agreed} onChange={v.toggleAgree} style={{"width": "18px", "height": "18px", "accentColor": "#2448C8"}} />
I have read the instructions and am ready to begin.
</label>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "alignItems": "center", "marginTop": "24px"}}>
<button onClick={v.start} disabled={v.cannotStart} style={{"background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "16px", "padding": "15px 26px", "borderRadius": "12px"}}>Start test · 2:00:00</button>
<span style={{"fontSize": "14px", "color": "#556175"}}>{v.setupNote}</span>
</div>
</div>
</>) : null}


{(v.isTest) ? (<>
<div style={{"maxWidth": "1320px", "margin": "0 auto", "padding": "24px", "display": "flex", "flexWrap": "wrap", "gap": "24px", "alignItems": "flex-start"}}>


<main style={{"flex": "999 1 560px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "10px", "padding": "18px 26px", "borderBottom": "1px solid #E2E6EF"}}>
<span style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "600", "fontSize": "17px"}}>{v.qNumber}</span>
<span style={{"fontSize": "13px", "color": "#5F6A7D"}}>{v.qTag}</span>
</div>
<div style={{"padding": "26px"}}>
<p style={{"margin": "0", "fontSize": "18px", "lineHeight": "1.65", "fontWeight": "500", "whiteSpace": "pre-line"}}>{v.qText}</p>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "24px"}}>
{(v.opts || []).map((o, index) => (<React.Fragment key={index}>
<button onClick={o.pick} style={o.style}><span style={o.radio}></span><span style={{"color": "#5F6A7D", "fontWeight": "600", "minWidth": "26px"}}>{o.letter}</span><span>{o.text}</span></button>
</React.Fragment>))}
</div>

<div style={{"marginTop": "26px", "padding": "18px", "background": "#EEF1F7", "borderRadius": "14px"}}>
<div style={{"fontSize": "13px", "color": "#556175", "marginBottom": "12px"}}>How did you arrive at this answer?</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
{(v.tagOpts || []).map((t, index) => (<React.Fragment key={index}>
<button onClick={t.pick} style={t.style}><span style={{"fontWeight": "700"}}>{t.code}</span> · {t.label}</button>
</React.Fragment>))}
</div>
{(v.showTagWarn) ? (<>
<div style={{"marginTop": "12px", "fontSize": "13px", "color": "#2448C8"}}>Pick R1, R2 or R3 to save this answer.</div>
</>) : null}
</div>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "12px", "padding": "18px 26px", "borderTop": "1px solid #E2E6EF"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
<button onClick={v.markNext} style={{"background": "transparent", "border": "1px solid #7C4DDB", "color": "#5B2DB0", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Mark for Review & Next</button>
<button onClick={v.clear} style={{"background": "transparent", "border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Clear Response</button>
</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
<button onClick={v.prev} disabled={v.isFirst} style={{"background": "transparent", "border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "14px", "padding": "12px 16px", "borderRadius": "10px"}}>Previous</button>
<button onClick={v.saveNext} style={{"background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "14px", "padding": "12px 18px", "borderRadius": "10px"}}>Save & Next</button>
</div>
</div>
</main>


<aside style={{"flex": "1 1 300px", "minWidth": "0", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "18px", "padding": "20px"}}>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "600"}}>Question Palette</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(5, minmax(0, 1fr))", "gap": "8px", "marginTop": "14px"}}>
{(v.palette || []).map((p, index) => (<React.Fragment key={index}>
<button onClick={p.go} aria-label={p.aria} style={p.style}><span style={{"fontSize": "14px", "fontWeight": "600"}}>{p.num}</span><span style={{"fontSize": "10px", "opacity": "0.85"}}>{p.tag}</span></button>
</React.Fragment>))}
</div>
<div style={{"display": "grid", "gridTemplateColumns": "repeat(2, minmax(0, 1fr))", "gap": "10px", "marginTop": "20px", "fontSize": "12px", "color": "#3D4A5F"}}>
{(v.legend || []).map((l, index) => (<React.Fragment key={index}>
<div style={{"display": "flex", "gap": "8px", "alignItems": "center"}}><span style={l.swatch}>{l.count}</span>{l.label}</div>
</React.Fragment>))}
</div>
<div style={{"marginTop": "20px", "paddingTop": "16px", "borderTop": "1px solid #E2E6EF"}}>
<div style={{"fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D"}}>YOUR TAGS SO FAR</div>
<div style={{"display": "flex", "justifyContent": "space-between", "marginTop": "10px", "fontSize": "14px"}}>
{(v.tagCounts || []).map((t, index) => (<React.Fragment key={index}>
<div style={{"textAlign": "center"}}><div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "22px", "fontWeight": "700", "color": "#2448C8"}}>{t.n}</div><div style={{"fontSize": "12px", "color": "#556175"}}>{t.label}</div></div>
</React.Fragment>))}
</div>
</div>
<button onClick={v.askSubmit} style={{"width": "100%", "marginTop": "20px", "background": "#0F1B2D", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "15px", "padding": "13px", "borderRadius": "10px"}}>Submit test</button>
</aside>
</div>


{(v.confirming) ? (<>
<div style={{"position": "fixed", "inset": "0", "background": "rgba(15,27,45,0.45)", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "24px", "zIndex": "10"}}>
<div role="dialog" aria-label="Submit test" style={{"width": "100%", "maxWidth": "460px", "background": "#FFFFFF", "border": "1px solid #CBD2DF", "borderRadius": "18px", "padding": "28px"}}>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "22px", "fontWeight": "600"}}>Submit your test?</div>
<div style={{"display": "flex", "flexDirection": "column", "gap": "10px", "marginTop": "18px", "fontSize": "15px"}}>
{(v.summary || []).map((r, index) => (<React.Fragment key={index}>
<div style={{"display": "flex", "justifyContent": "space-between", "color": "#3D4A5F"}}><span>{r.label}</span><span style={{"color": "#0F1B2D", "fontWeight": "600"}}>{r.value}</span></div>
</React.Fragment>))}
</div>
<div style={{"display": "flex", "gap": "10px", "justifyContent": "flex-end", "marginTop": "24px"}}>
<button onClick={v.cancelSubmit} style={{"background": "transparent", "border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "15px", "padding": "12px 18px", "borderRadius": "10px"}}>Back to test</button>
<button onClick={v.submit} style={{"background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "15px", "padding": "12px 18px", "borderRadius": "10px"}}>Yes, submit</button>
</div>
</div>
</div>
</>) : null}
</>) : null}


{(v.isResult) ? (<>
<div style={{"maxWidth": "1100px", "margin": "0 auto", "padding": "40px 24px 80px"}}>
<div style={{"fontSize": "13px", "letterSpacing": "0.1em", "color": "#2448C8", "fontWeight": "600"}}>YOUR ANALYSIS</div>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "marginTop": "16px"}}>
{(v.topStats || []).map((s, index) => (<React.Fragment key={index}>
<div style={{"flex": "1 1 220px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "padding": "22px"}}>
<div style={{"fontSize": "13px", "color": "#5F6A7D"}}>{s.label}</div>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "36px", "fontWeight": "700", "color": "#2448C8", "marginTop": "6px"}}>{s.value}</div>
<div style={{"fontSize": "13px", "color": "#556175", "marginTop": "4px"}}>{s.note}</div>
</div>
</React.Fragment>))}
</div>

<h2 style={{"margin": "40px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px"}}>By how you answered</h2>
<div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "marginTop": "16px"}}>
{(v.roundStats || []).map((r, index) => (<React.Fragment key={index}>
<div style={{"flex": "1 1 300px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "padding": "22px"}}>
<div style={{"fontFamily": "'Space Grotesk', Inter, sans-serif", "fontWeight": "600", "color": "#2448C8"}}>{r.name}</div>
<div style={{"display": "flex", "justifyContent": "space-between", "marginTop": "14px", "fontSize": "14px", "color": "#556175"}}><span>Attempted</span><span style={{"color": "#0F1B2D"}}>{r.att}</span></div>
<div style={{"display": "flex", "justifyContent": "space-between", "marginTop": "8px", "fontSize": "14px", "color": "#556175"}}><span>Correct · Wrong</span><span style={{"color": "#0F1B2D"}}>{r.cw}</span></div>
<div style={{"display": "flex", "justifyContent": "space-between", "marginTop": "8px", "fontSize": "14px", "color": "#556175"}}><span>Accuracy</span><span style={{"color": "#0F1B2D"}}>{r.acc}</span></div>
<div style={{"display": "flex", "justifyContent": "space-between", "marginTop": "8px", "fontSize": "14px", "color": "#556175"}}><span>Marks earned</span><span style={{"color": "#0F1B2D", "fontWeight": "600"}}>{r.net}</span></div>
<p style={{"margin": "14px 0 0", "paddingTop": "12px", "borderTop": "1px solid #E2E6EF", "fontSize": "13px", "lineHeight": "1.55", "color": "#3D4A5F"}}>{r.verdict}</p>
</div>
</React.Fragment>))}
</div>

<h2 style={{"margin": "40px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px"}}>Strengths & weaknesses · subject → subtopic</h2>
<div style={{"marginTop": "16px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "overflowX": "auto"}}>
<div style={{"minWidth": "720px"}}>
<div style={{"display": "grid", "gridTemplateColumns": "2fr 1fr 1.2fr 2fr 1fr", "gap": "12px", "padding": "14px 22px", "fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "borderBottom": "1px solid #E2E6EF"}}>
<span>SUBJECT · SUBTOPIC</span><span>SCORE</span><span>R1 · R2 · R3</span><span>ACCURACY</span><span>STATUS</span>
</div>
{(v.topicRows || []).map((t, index) => (<React.Fragment key={index}>
<div style={{"display": "grid", "gridTemplateColumns": "2fr 1fr 1.2fr 2fr 1fr", "gap": "12px", "alignItems": "center", "padding": "14px 22px", "borderBottom": "1px solid #E2E6EF", "fontSize": "14px"}}>
<span><span style={{"color": "#5F6A7D"}}>{t.subject} · </span>{t.sub}</span>
<span>{t.score}</span>
<span style={{"color": "#556175"}}>{t.tags}</span>
<div style={{"height": "8px", "background": "#E2E6EF", "borderRadius": "99px", "overflow": "hidden"}}><div style={t.bar}></div></div>
<span style={t.statusStyle}>{t.status}</span>
</div>
</React.Fragment>))}
</div>
</div>

<h2 style={{"margin": "40px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px"}}>Answer key with explanations</h2>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "16px"}}>
{(v.keyRows || []).map((k, index) => (<React.Fragment key={index}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "14px", "padding": "20px 22px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px", "fontSize": "13px", "color": "#5F6A7D"}}><span>{k.tag}</span><span style={k.resultStyle}>{k.result}</span></div>
<p style={{"margin": "10px 0 0", "fontSize": "15px", "lineHeight": "1.55", "fontWeight": "500", "whiteSpace": "pre-line"}}>{k.q}</p>
<div style={{"marginTop": "10px", "fontSize": "14px", "color": "#3D4A5F"}}>Your answer: {k.yours} · Correct: <span style={{"color": "#2448C8", "fontWeight": "600"}}>{k.correct}</span></div>
<p style={{"margin": "8px 0 0", "fontSize": "14px", "lineHeight": "1.6", "color": "#556175"}}>{k.exp}</p>
</div>
</React.Fragment>))}
</div>

<div style={{"display": "flex", "flexWrap": "wrap", "gap": "12px", "marginTop": "32px"}}>
<button onClick={v.retry} style={{"background": "#2448C8", "border": "0", "color": "#FFFFFF", "fontWeight": "600", "fontSize": "15px", "padding": "14px 22px", "borderRadius": "10px"}}>Take another test</button>
<a href="/desk" style={{"border": "1px solid #CBD2DF", "color": "#0F1B2D", "fontSize": "15px", "padding": "14px 22px", "borderRadius": "10px"}}>Back to my desk</a>
</div>
</div>
</>) : null}

</div>
  );
};

export default function TestCentrePage(props) {
  return <Logic {...props} />;
}

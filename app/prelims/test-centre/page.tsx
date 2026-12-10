// @ts-nocheck
'use client';
// Generated from design/Tests.dc.html by scripts/dc2tsx.py. Edit freely; regenerate only if you redesign.
import React from 'react';

// Real UPSC Prelims GS-I papers from the depth map (public/data/upsc-prelims.json), loaded on mount.
let BANK = [];
let SUBJECTS = [];
const UPPCS_YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
function loadBank() {
  return fetch('/data/upsc-prelims.json').then((r) => r.json()).then((d) => {
    const head = Object.fromEntries(d.heads);
    BANK = d.q.filter((q) => q.text && q.opts && q.ans).map((q) => ({
      id: q.year * 1000 + q.q, exam: 'UPSC', year: q.year, num: q.q,
      subject: head[q.head], sub: (d.subn[q.head] || {})[q.sub] || q.topic,
      q: q.text, opts: q.opts, ans: L.indexOf(q.ans), exp: q.why || '', wt: q.wt,
    }));
    SUBJECTS = d.heads.map((h) => h[1]).filter((n) => BANK.some((q) => q.subject === n));
  });
}
const MARK = { UPSC: { plus: 2, minus: 2 / 3, label: '+2 / −0.66 per question', paper: '100 questions · 200 marks' }, UPPCS: { plus: 4 / 3, minus: 4 / 9, label: '+1.33 / −0.44 per question', paper: '150 questions · 200 marks' } };
const L = ['a', 'b', 'c', 'd'];
const TAGS = [{ code: 'R1', label: '100% sure' }, { code: 'R2', label: 'Elimination' }, { code: 'R3', label: 'Pure guess' }];
const DURATION = 2 * 60 * 60;
const SET_SIZE = 100;
const WT_LABEL = { N: 'News-triggered', L: 'Likely / recurring', S: 'Static' };
// Saved attempts live in this browser only (localStorage), newest first.
const STORE = 'oneias.testAttempts.v1';
const readAttempts = () => { try { return JSON.parse(localStorage.getItem(STORE) || '[]'); } catch (_) { return []; } };
const writeAttempts = (a) => { try { localStorage.setItem(STORE, JSON.stringify(a.slice(0, 200))); } catch (_) {} };
// Prelims Mistake Book (read by /prelims/mistakes): one entry per wrong question, keyed by question id.
const MSTORE = 'oneias.prelimsMistakes.v1';
const readMistakes = () => { try { return JSON.parse(localStorage.getItem(MSTORE) || '{}'); } catch (_) { return {}; } };
const writeMistakes = (m) => { try { localStorage.setItem(MSTORE, JSON.stringify(m)); } catch (_) {} };
const DEFAULT_TYPE = { 1: 0, 2: 3, 3: 4 }; // R1 wrong → concept gap, R2 → elimination failed, R3 → guess lost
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
    this.state = { screen: 'setup', mode: 'year', year: 2026, loaded: false, exam: 'UPSC', subject: 'All', set: 1, attempts: [], saved: null, agreed: false, ids: [], cur: 0, resp: {}, draft: { opt: null, tag: null }, visited: {}, marked: {}, left: DURATION, warn: false, confirming: false };
  }
  componentDidMount() {
    let mode = this.state.mode;
    try { if (new URLSearchParams(window.location.search).get('mode') === 'mistakes') mode = 'mistakes'; } catch (_) {}
    this.setState({ attempts: readAttempts(), mistakes: readMistakes(), mode });
    loadBank().then(() => this.setState({ loaded: true }));
  }
  componentWillUnmount() { clearInterval(this.t); }
  pool() {
    const s = this.state;
    if (s.mode === 'mistakes') {
      const open = s.mistakes || {};
      return BANK.filter((q) => open[q.id] && !open[q.id].fixedAt).sort((a, b) => b.year - a.year || a.num - b.num).slice(0, SET_SIZE);
    }
    const list = BANK.filter((q) => q.exam === s.exam && (s.mode === 'year' ? q.year === s.year : (s.subject === 'All' || q.subject === s.subject)));
    if (s.mode === 'year') return list.sort((a, b) => a.num - b.num);
    // subject-wise: newest first, split into sets of 100 (Set 1 = latest 100)
    return this.subjectAll().slice((s.set - 1) * SET_SIZE, s.set * SET_SIZE);
  }
  subjectAll() {
    const s = this.state;
    return BANK.filter((q) => q.exam === s.exam && (s.subject === 'All' || q.subject === s.subject)).sort((a, b) => b.year - a.year || a.num - b.num);
  }
  testKey() {
    const s = this.state;
    if (s.mode === 'mistakes') return 'UPSC|mistakes';
    return s.exam + '|' + (s.mode === 'year' ? 'year|' + s.year : 'subject|' + s.subject + '|' + s.set);
  }
  testLabel() {
    const s = this.state;
    if (s.mode === 'mistakes') return 'UPSC · Retest of my open mistakes';
    if (s.mode === 'year') return s.exam + ' Prelims ' + s.year + ' paper';
    const all = this.subjectAll();
    const part = all.slice((s.set - 1) * SET_SIZE, s.set * SET_SIZE);
    const yrs = part.length ? ' (' + part[part.length - 1].year + '–' + part[0].year + ')' : '';
    return s.exam + ' · ' + (s.subject === 'All' ? 'All subjects' : s.subject) + ' · Set ' + s.set + yrs;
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
    const s = this.state;
    const m = MARK[s.exam];
    const pool = this.pool();
    let net = 0, att = 0, cor = 0;
    const rs = [0, 1, 2].map(() => ({ att: 0, c: 0 }));
    pool.forEach((q) => {
      const a = s.resp[q.id]; if (!a) return;
      att++; rs[a.tag - 1].att++;
      if (a.opt === q.ans) { cor++; rs[a.tag - 1].c++; net += m.plus; } else net -= m.minus;
    });
    const rec = {
      key: this.testKey(), label: this.testLabel(), at: Date.now(), n: pool.length,
      net: Math.round(net * 100) / 100, max: Math.round(pool.length * m.plus * 100) / 100,
      att, cor, time: DURATION - s.left, rounds: rs,
    };
    const attempts = [rec, ...readAttempts()];
    writeAttempts(attempts);
    // Mistake Book: add every wrong answer; a later correct answer marks it fixed.
    const mk = readMistakes();
    const now = Date.now();
    pool.forEach((q) => {
      const a = s.resp[q.id]; if (!a) return;
      const e = mk[q.id];
      if (a.opt === q.ans) { if (e && !e.fixedAt) e.fixedAt = now; return; }
      mk[q.id] = {
        id: q.id, exam: q.exam, year: q.year, num: q.num, subject: q.subject, sub: q.sub, q: q.q, opts: q.opts, ans: q.ans, why: q.exp, wt: q.wt,
        yours: a.opt, tag: a.tag, type: e && e.typeSetByYou ? e.type : DEFAULT_TYPE[a.tag], typeSetByYou: !!(e && e.typeSetByYou),
        note: e ? e.note || '' : '', times: (e ? e.times : 0) + 1, firstAt: e ? e.firstAt : now, lastAt: now, fixedAt: null, from: rec.label,
      };
    });
    writeMistakes(mk);
    this.setState({ screen: 'result', confirming: false, attempts, saved: rec, mistakes: mk });
  }
  renderVals() {
    const s = this.state;
    const pool = this.pool();
    const m = MARK[s.exam];
    const v = { isSetup: s.screen === 'setup', isTest: s.screen === 'test', isResult: s.screen === 'result' };
    v.headerInfo = s.mode === 'mistakes' ? 'UPSC Prelims · Mistake retest' : s.exam + ' Prelims · GS Paper I · ' + (s.mode === 'year' ? s.year + ' paper' : (s.subject === 'All' ? 'All subjects' : s.subject));
    v.isYearMode = s.mode === 'year';
    v.isSubjectMode = s.mode === 'subject';
    const openMistakes = Object.values(s.mistakes || {}).filter((e) => !e.fixedAt).length;
    v.modeOpts = [['year', 'Year-wise paper'], ['subject', 'Subject-wise'], ['mistakes', 'My mistakes · ' + openMistakes]].map(([k, label]) => ({ label, pick: () => this.setState(k === 'mistakes' ? { mode: k, exam: 'UPSC' } : { mode: k }), style: pill(s.mode === k) }));
    v.isMistakeMode = s.mode === 'mistakes';
    v.yearExamLabel = s.exam + ' Prelims GS Paper I, ' + MARK[s.exam].paper;
    const YEARS = [];
    for (let y = s.exam === 'UPSC' ? 2026 : 2025; y >= (s.exam === 'UPSC' ? 2013 : 2018); y--) YEARS.push(y);
    v.yearOpts = YEARS.map((y) => {
      const n = BANK.filter((q) => q.exam === s.exam && q.year === y).length;
      const on = s.year === y;
      return {
        year: y, count: n ? n + ' Qs' : (s.exam === 'UPPCS' ? 'answers only' : (s.loaded ? '—' : 'loading')),
        pick: () => this.setState({ year: y }),
        style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', padding: '12px 6px', borderRadius: '12px', background: on ? '#E8EEFD' : '#EEF1F7', border: '1px solid ' + (on ? '#2448C8' : '#CBD2DF'), color: on ? '#2448C8' : n ? '#0F1B2D' : '#5F6A7D' },
      };
    });

    // ---- setup
    v.examOpts = ['UPSC', 'UPPCS'].map((e) => ({ label: e + ' Prelims', pick: () => this.setState({ exam: e, subject: 'All', year: e === 'UPSC' ? 2026 : 2025 }), style: pill(s.exam === e) }));
    v.subjOpts = ['All', ...SUBJECTS].map((x) => ({ label: x, pick: () => this.setState({ subject: x, set: 1 }), style: pill(s.subject === x) }));
    const subjTotal = this.subjectAll().length;
    const nSets = Math.ceil(subjTotal / SET_SIZE);
    v.subjTotalLine = s.loaded && v.isSubjectMode ? subjTotal + ' questions with full text in this subject · ' + nSets + (nSets === 1 ? ' set' : ' sets') + ' of up to ' + SET_SIZE + ', newest first' : '';
    v.setOpts = Array.from({ length: nSets }, (_, i) => i + 1).map((k) => {
      const part = this.subjectAll().slice((k - 1) * SET_SIZE, k * SET_SIZE);
      return { label: 'Set ' + k + ' · ' + part[part.length - 1].year + '–' + part[0].year + ' · ' + part.length + ' Qs', pick: () => this.setState({ set: k }), style: pill(s.set === k) };
    });
    v.hasSets = v.isSubjectMode && nSets > 1;
    const fmtDate = (t) => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const rAcc = (r) => (r.att ? Math.round((r.c / r.att) * 100) + '%' : '—');
    v.pastRows = (s.attempts || []).slice(0, 12).map((a) => ({
      label: a.label, date: fmtDate(a.at), score: fmt(a.net) + ' / ' + fmt(a.max),
      acc: a.att ? Math.round((a.cor / a.att) * 100) + '%' : '—', rounds: a.rounds.map(rAcc).join(' · '),
      again: () => { const [exam, mode, a1, a2] = a.key.split('|'); this.setState(mode === 'year' ? { exam, mode, year: +a1 } : { exam, mode, subject: a1, set: +a2 || 1 }); window.scrollTo(0, 0); },
    }));
    v.hasPast = v.pastRows.length > 0;
    v.thisPast = (s.attempts || []).filter((a) => a.key === this.testKey()).length;
    v.paperLine = (s.mode === 'year' ? 'Real paper: ' + m.paper : 'This set: ' + pool.length + ' questions · ' + fmt(pool.length * m.plus) + ' marks') + '. Marking: ' + m.label + '. Unanswered questions carry no penalty.';
    v.agreed = s.agreed;
    v.toggleAgree = () => this.setState({ agreed: !s.agreed });
    v.cannotStart = !s.agreed || pool.length === 0;
    v.setupNote = !s.loaded ? 'Loading real PYQ papers…' : (s.mode === 'mistakes' && !pool.length) ? 'No open mistakes yet. Take a paper; every wrong answer lands in your Prelims Mistake Book and can be retested here.' : pool.length ? this.testLabel() + ' · ' + pool.length + ' real PYQs with official options' + (v.thisPast ? ' · you have taken this test ' + v.thisPast + (v.thisPast === 1 ? ' time' : ' times') : '') + (s.mode === 'year' && pool.length < 100 ? ' (' + (100 - pool.length) + ' questions without text in the map are skipped)' : '') : (s.exam === 'UPPCS' ? 'UPPCS CBT needs the four options of each question — your UPPCS map has answers and facts only. Add the papers to unlock it.' : 'No questions for this choice.');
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
          tag: q.exam + ' ' + q.year + ' Q' + q.num + ' · ' + q.subject + ' → ' + q.sub + (a ? ' · tagged R' + a.tag : ''),
          result: !a ? 'Not attempted' : ok ? 'Correct' : 'Wrong',
          resultStyle: { fontWeight: 600, color: !a ? '#5F6A7D' : ok ? '#2448C8' : '#3D4A5F' },
          q: q.q, yours: a ? '(' + L[a.opt] + ')' : '—', correct: '(' + L[q.ans] + ') ' + q.opts[q.ans], exp: q.exp, wt: WT_LABEL[q.wt] || '',
        };
      });
      v.retry = () => this.setState({ screen: 'setup', agreed: false, resp: {}, marked: {}, visited: {}, left: DURATION, saved: null });
      const prev = s.saved ? (s.attempts || []).filter((a) => a.key === s.saved.key && a.at < s.saved.at)[0] : null;
      v.hasPrev = !!prev;
      if (prev) {
        const cur = s.saved;
        const acc = (a) => (a.att ? Math.round((a.cor / a.att) * 100) : 0);
        const ra = (r) => (r.att ? Math.round((r.c / r.att) * 100) + '%' : '—');
        const d = (x) => (x > 0 ? '+' : '') + x;
        v.prevLine = 'Compared with your attempt on ' + new Date(prev.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
        v.compareRows = [
          { label: 'Net score', was: fmt(prev.net), now: fmt(cur.net), change: d(Math.round((cur.net - prev.net) * 100) / 100) },
          { label: 'Accuracy', was: acc(prev) + '%', now: acc(cur) + '%', change: d(acc(cur) - acc(prev)) + ' pts' },
          { label: 'Attempted', was: prev.att, now: cur.att, change: d(cur.att - prev.att) },
          ...TAGS.map((t, i) => ({ label: t.code + ' accuracy', was: ra(prev.rounds[i]), now: ra(cur.rounds[i]), change: '' })),
        ];
      }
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
{(v.isSubjectMode && v.subjTotalLine) ? (<>
<div style={{"marginTop": "24px"}}>
<div style={{"fontSize": "13px", "color": "#5F6A7D", "marginBottom": "10px"}}>{v.subjTotalLine}</div>
{(v.hasSets) ? (<div style={{"display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
{(v.setOpts || []).map((o, index) => (<React.Fragment key={index}><button onClick={o.pick} style={o.style}>{o.label}</button></React.Fragment>))}
</div>) : null}
</div>
</>) : null}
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
{(v.hasPast) ? (<>
<h2 style={{"margin": "40px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "22px"}}>Your past attempts</h2>
<div style={{"fontSize": "13px", "color": "#5F6A7D", "marginTop": "4px"}}>Saved in this browser only. Accuracy by tag: R1 · R2 · R3.</div>
<div style={{"marginTop": "14px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "overflowX": "auto"}}>
<div style={{"minWidth": "720px"}}>
<div style={{"display": "grid", "gridTemplateColumns": "2.4fr 1fr 1.1fr 0.8fr 1.4fr 1fr", "gap": "12px", "padding": "14px 22px", "fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "borderBottom": "1px solid #E2E6EF"}}>
<span>TEST</span><span>DATE</span><span>SCORE</span><span>ACCURACY</span><span>R1 · R2 · R3</span><span></span>
</div>
{(v.pastRows || []).map((r, index) => (<React.Fragment key={index}>
<div style={{"display": "grid", "gridTemplateColumns": "2.4fr 1fr 1.1fr 0.8fr 1.4fr 1fr", "gap": "12px", "alignItems": "center", "padding": "10px 22px", "borderBottom": "1px solid #E2E6EF", "fontSize": "14px"}}>
<span>{r.label}</span><span style={{"color": "#556175"}}>{r.date}</span><span style={{"fontWeight": "600"}}>{r.score}</span><span>{r.acc}</span><span style={{"color": "#556175"}}>{r.rounds}</span>
<button onClick={r.again} style={{"minHeight": "44px", "background": "#EEF1F7", "border": "1px solid #CBD2DF", "color": "#2448C8", "borderRadius": "10px", "fontSize": "14px", "fontWeight": "600"}}>Retake</button>
</div>
</React.Fragment>))}
</div>
</div>
</>) : null}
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

{(v.hasPrev) ? (<>
<h2 style={{"margin": "40px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px"}}>Progress on this test</h2>
<div style={{"fontSize": "13px", "color": "#5F6A7D", "marginTop": "4px"}}>{v.prevLine}</div>
<div style={{"marginTop": "14px", "background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "16px", "overflowX": "auto"}}>
<div style={{"minWidth": "480px"}}>
<div style={{"display": "grid", "gridTemplateColumns": "1.6fr 1fr 1fr 1fr", "gap": "12px", "padding": "12px 22px", "fontSize": "12px", "letterSpacing": "0.06em", "color": "#5F6A7D", "borderBottom": "1px solid #E2E6EF"}}><span></span><span>LAST TIME</span><span>NOW</span><span>CHANGE</span></div>
{(v.compareRows || []).map((r, index) => (<React.Fragment key={index}>
<div style={{"display": "grid", "gridTemplateColumns": "1.6fr 1fr 1fr 1fr", "gap": "12px", "padding": "10px 22px", "borderBottom": "1px solid #E2E6EF", "fontSize": "14px"}}><span>{r.label}</span><span style={{"color": "#556175"}}>{r.was}</span><span style={{"fontWeight": "600"}}>{r.now}</span><span style={{"color": "#2448C8"}}>{r.change}</span></div>
</React.Fragment>))}
</div>
</div>
</>) : null}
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

<h2 style={{"margin": "40px 0 0", "fontFamily": "'Space Grotesk', Inter, sans-serif", "fontSize": "24px"}}>Answer key · why each question was asked</h2>
<div style={{"display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "16px"}}>
{(v.keyRows || []).map((k, index) => (<React.Fragment key={index}>
<div style={{"background": "#FFFFFF", "border": "1px solid #E2E6EF", "borderRadius": "14px", "padding": "20px 22px"}}>
<div style={{"display": "flex", "flexWrap": "wrap", "justifyContent": "space-between", "gap": "8px", "fontSize": "13px", "color": "#5F6A7D"}}><span>{k.tag}</span><span style={k.resultStyle}>{k.result}</span></div>
<p style={{"margin": "10px 0 0", "fontSize": "15px", "lineHeight": "1.55", "fontWeight": "500", "whiteSpace": "pre-line"}}>{k.q}</p>
<div style={{"marginTop": "10px", "fontSize": "14px", "color": "#3D4A5F"}}>Your answer: {k.yours} · Correct: <span style={{"color": "#2448C8", "fontWeight": "600"}}>{k.correct}</span></div>
{(k.exp) ? (<p style={{"margin": "10px 0 0", "padding": "10px 12px", "background": "#F6F7FB", "borderRadius": "10px", "fontSize": "14px", "lineHeight": "1.6", "color": "#3D4A5F"}}><b style={{"color": "#1B379C"}}>Why UPSC asked this{k.wt ? ' · ' + k.wt : ''} · </b>{k.exp}</p>) : null}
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

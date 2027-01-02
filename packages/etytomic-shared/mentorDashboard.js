import {createGrowthPlanPanel, createDemoGrowthPlans} from './growthPlans.js';
import { mentorQuestions } from './mentorQuestions.js';
export { mentorQuestions };
export function verifiedAnswerSnapshot(answers, row) {
  if (!answers || !row) throw Error('Individual answers are unavailable for this assessment.');
  const groups = {
    spirit: [],
    soul: [],
    body: []
  };
  const clean = {};
  for (const q of mentorQuestions) {
    const value = answers[q.id];
    if (!Number.isInteger(value) || value < 1 || value > 10) throw Error('All 44 original answers are required.');
    clean[q.id] = value;
    groups[q.key].push(q.reverseScored ? 11 - value : value);
  }
  const actual = {};
  for (const key of Object.keys(groups)) actual[key] = groups[key].reduce((a, b) => a + b, 0) / groups[key].length;
  actual.total = .5 * actual.spirit + .3 * actual.soul + .2 * actual.body;
  actual.resistance = 10 - actual.total;
  const snapshot = row.score_snapshot || row.scoreSnapshot || row;
  for (const key of Object.keys(actual)) if (typeof snapshot[key] !== 'number' || Math.abs(snapshot[key] - actual[key]) > .0001) throw Error('These answers do not match the selected assessment.');
  return clean;
}
export function trendFor(shares) {
  const rows = [...shares].sort((a, b) => Date.parse(a.assessed_at) - Date.parse(b.assessed_at));
  if (rows.length < 2) return null;
  return rows.at(-1).score_snapshot.total - rows[0].score_snapshot.total;
}
export function assessmentComparison(shares,selectedId){
 const ordered=[...shares].sort((a,b)=>Date.parse(b.assessed_at)-Date.parse(a.assessed_at));
 const index=ordered.findIndex(row=>row.id===selectedId);
 const current=ordered[index],previous=ordered[index+1];
 if(index<0||!previous)return null;
 const delta={};
 for(const key of ['total','resistance','spirit','soul','body']){
  const now=current.score_snapshot[key],before=previous.score_snapshot[key];
  if(Number.isFinite(now)&&Number.isFinite(before))delta[key]=now-before;
 }
 return {previous,delta};
}
export function createMentorDashboardClient(client, {
  enabled = false
} = {}) {
  async function rpc(action, args = {}) {
    if (!enabled || !client) throw Error('Linked mentorship is not connected in this preview.');
    const {
      data,
      error
    } = await client.rpc('mentorship_dashboard', {
      action,
      payload: args
    });
    if (error) throw Error('Mentorship request could not be completed. Check your access and try again.');
    return data;
  }
  return {
    load: () => rpc('load'),
    invite: (email, label) => rpc('invite', {
      email: email.trim().toLowerCase(),
      label: label.trim()
    }),
    accept: id => rpc('accept', {
      connection_id: id.trim()
    }),
    revoke: id => rpc('revoke', {
      connection_id: id
    }),
    remove: (connectionId, shareId) => rpc('remove', {
      connection_id: connectionId,
      share_id: shareId
    }),
    feedback: (connectionId, shareId, body) => rpc('feedback', {
      connection_id: connectionId,
      share_id: shareId,
      body: body.trim()
    }),
    share: ({
      connectionId,
      row,
      consent,
      includeAnswers = false,
      answerConsent = false,
      answers
    }) => {
      if (!consent) throw Error('Review and consent to share this assessment first.');
      if (includeAnswers && !answerConsent) throw Error('Separately consent to sharing individual answers.');
      const clean = includeAnswers ? verifiedAnswerSnapshot(answers, row) : null;
      return rpc('share', {
        connection_id: connectionId,
        result_id: row.id,
        consent: true,
        include_answers: includeAnswers,
        answer_consent: answerConsent,
        answers: clean
      });
    }
  };
}
const snapshot = score => ({
  schemaVersion: 1,
  total: score,
  resistance: 10 - score,
  spirit: score,
  soul: score,
  body: score,
  subScores: Object.fromEntries([...new Set(mentorQuestions.map(q => q.theme))].map(name => [name, score]))
});
export function createDemoDashboard() {
  const first = Object.fromEntries(mentorQuestions.map(q => [q.id, 6])),
    groups = {
      spirit: [],
      soul: [],
      body: []
    };
  for (const q of mentorQuestions) groups[q.key].push(q.reverseScored ? 5 : 6);
  const scores = Object.fromEntries(Object.entries(groups).map(([k, v]) => [k, v.reduce((a, b) => a + b) / v.length]));
  scores.total = .5 * scores.spirit + .3 * scores.soul + .2 * scores.body;
  scores.resistance = 10 - scores.total;
  scores.subScores = Object.fromEntries([...new Set(mentorQuestions.map(q=>q.theme))].map(theme=>{
    const qs=mentorQuestions.filter(q=>q.theme===theme);
    return [theme,qs.reduce((sum,q)=>sum+(q.reverseScored?11-first[q.id]:first[q.id]),0)/qs.length];
  }));
  const data = {
    user_id: 'demo-mentor',
    connections: [{
      id: 'demo-alex',
      owner_id: 'demo-alex-owner',
      mentor_id: 'demo-mentor',
      label: 'Alex · sample',
      mentor_email: 'mentor@example.test',
      status: 'accepted',
      created_at: '2026-12-01T12:00:00Z'
    }, {
      id: 'demo-jordan',
      owner_id: 'demo-jordan-owner',
      mentor_id: 'demo-mentor',
      label: 'Jordan · sample',
      mentor_email: 'mentor@example.test',
      status: 'accepted',
      created_at: '2026-12-01T12:00:00Z'
    }, {
      id: 'demo-own',
      owner_id: 'demo-mentor',
      mentor_id: 'demo-guide',
      label: 'Your sample journey',
      mentor_email: 'guide@example.test',
      status: 'accepted',
      created_at: '2026-12-01T12:00:00Z'
    }],
    shares: [{
      id: 'demo-share-1',
      connection_id: 'demo-alex',
      assessed_at: '2026-11-29T12:00:00Z',
      score_snapshot: snapshot(5.4),
      answers: null
    }, {
      id: 'demo-share-2',
      connection_id: 'demo-alex',
      assessed_at: '2026-12-29T12:00:00Z',
      score_snapshot: {
        ...snapshot(scores.total),
        ...scores
      },
      answers: first
    }, {
      id: 'demo-share-3',
      connection_id: 'demo-jordan',
      assessed_at: '2026-12-27T12:00:00Z',
      score_snapshot: snapshot(7.2),
      answers: null
    }],
    feedback: [],
    growthPlans: createDemoGrowthPlans()
  };
  return {
    data,
    rows: [{
      id: 'demo-result',
      created_at: '2026-12-29T12:00:00Z',
      score_snapshot: {
        ...snapshot(scores.total),
        ...scores
      }
    }],
    answers: first
  };
}
export function createMentorDashboard(React) {
  const e = React.createElement;
  const GrowthPlanPanel = createGrowthPlanPanel(React);
  return function MentorDashboard({
    client,
    user,
    premium,
    enabled = false,
    growthPlansEnabled = false,
    rows = [],
    deviceAnswers,
    deviceResultId,
    report,
    onAuth
  }) {
    const [demo, setDemo] = React.useState(false),
      [data, setData] = React.useState(null),
      [active, setActive] = React.useState(''),
      [view, setView] = React.useState('people'),
      [email, setEmail] = React.useState(''),
      [label, setLabel] = React.useState(''),
      [code, setCode] = React.useState(''),
      [resultId, setResultId] = React.useState(''),
      [consent, setConsent] = React.useState(false),
      [answerConsent, setAnswerConsent] = React.useState(false),
      [includeAnswers, setIncludeAnswers] = React.useState(false),
      [body, setBody] = React.useState(''),
      [busy, setBusy] = React.useState(false),
      [notice, setNotice] = React.useState('');
    const sample = React.useRef(null),
      generation = React.useRef(0);
    const api = React.useMemo(() => createMentorDashboardClient(client, {
      enabled
    }), [client, enabled]);
    React.useEffect(() => {
      const token = ++generation.current;
      setData(null);
      setBusy(false);
      setDemo(false);
      setActive('');
      setView(premium?'sharing':'people');
      setBody('');
      setConsent(false);
      setAnswerConsent(false);
      setIncludeAnswers(false);
      setNotice('');
      if (enabled && user) api.load().then(next => {
        if (token === generation.current) setData(next);
      }).catch(err => {
        if (token === generation.current) setNotice(err.message);
      });
      return () => {
        generation.current++;
      };
    }, [api, user?.id,premium]);
    React.useEffect(() => {
      if (demo || !enabled || !user) return;
      let live = true;
      async function refresh() {
        try {
          const next = await api.load();
          if (live) setData(next);
        } catch {
          if (live) {
            setData(null);
            setNotice('Access could not be verified. Shared information has been cleared; refresh to retry.');
          }
        }
      }
      const timer = setInterval(refresh, 30000);
      const visible = () => {
        if (document.visibilityState === 'visible') void refresh();
      };
      document.addEventListener('visibilitychange', visible);
      return () => {
        live = false;
        clearInterval(timer);
        document.removeEventListener('visibilitychange', visible);
      };
    }, [api, enabled, user?.id, demo]);
    const ownId = data?.user_id,
      connections = data?.connections || [],
      shares = data?.shares || [],
      feedback = data?.feedback || [];
    const own = connections.filter(c => c.owner_id === ownId),
      people = connections.filter(c => c.mentor_id === ownId && c.status === 'accepted');
    const current = connections.find(c => c.id === active),
      currentShares = shares.filter(s => s.connection_id === active).sort((a, b) => Date.parse(b.assessed_at) - Date.parse(a.assessed_at));
    const [shareIndex, setShareIndex] = React.useState(0);
    const selected = currentShares[shareIndex] || currentShares[0];
    const comparison=selected?assessmentComparison(currentShares,selected.id):null;
    const available = demo ? sample.current.rows : rows;
    const row = available.find(r => r.id === resultId) || available[0];
    const raw = demo ? sample.current.answers : row?.id === deviceResultId ? deviceAnswers : null;
    let answerReady = false;
    try {
      if (row) {
        verifiedAnswerSnapshot(raw, row);
        answerReady = true;
      }
    } catch {}
    const button = (text, onClick, disabled = false, pressed) => e('button', {
      type: 'button',
      className: 'md-button',
      onClick,
      disabled: busy || disabled,
      'aria-pressed': pressed
    }, text);
    async function run(work) {
      if (busy) return;
      const token = generation.current;
      setBusy(true);
      setNotice('');
      try {
        await work();
        if (!demo) {
          const next = await api.load();
          if (token === generation.current) setData(next);
        }
        if (token === generation.current) {
          setConsent(false);
          setAnswerConsent(false);
          setIncludeAnswers(false);
          setBody('');
          setNotice(demo ? 'Sample updated on this screen only.' : 'Mentorship updated.');
        }
      } catch (err) {
        if (token === generation.current) setNotice(err.message);
      } finally {
        if (token === generation.current) setBusy(false);
      }
    }
    function preview() {
      sample.current = createDemoDashboard();
      setData(structuredClone(sample.current.data));
      setDemo(true);
      setView('people');
      setActive('');
      setNotice('Fictional sample data. Nothing is sent, saved to an account, or shared.');
    }
    function choose(id) {
      setActive(id);
      setShareIndex(0);
      setBody('');
      setConsent(false);
      setAnswerConsent(false);
      setIncludeAnswers(false);
    }
    function editDemo(fn) {
      setData(previous => {
        const next = structuredClone(previous);
        fn(next);
        return next;
      });
    }
    function growthPlan(connection) {
      if (!demo && !growthPlansEnabled) return null;
      return e(GrowthPlanPanel, {key:connection.id, client, enabled:growthPlansEnabled, connection, userId:ownId, premium, demo,
        demoStore:data?.growthPlans, onDemoChange:next=>editDemo(d=>{d.growthPlans=next;})});
    }
    function summary(s) {
      return e('div', {
        className: 'md-scores'
      }, ...['total', 'resistance', 'spirit', 'soul', 'body'].map(k => e('div', {
        key: k
      }, e('span', null, k === 'total' ? 'Alignment' : k[0].toUpperCase() + k.slice(1)), e('strong', null, Number(s[k]).toFixed(1)), e('small', null, ' / 10'))));
    }
    return e('section', {
      className: 'mentor-dashboard',
      'aria-label': 'Linked mentorship dashboard'
    }, e('div', {
      className: 'md-intro'
    }, e('p', {
      className: 'eyebrow'
    }, 'Clarity • Alignment • Growth'), e('h2', null, 'Your mentorship workspace'), e('p', null, 'Shared results, reflection and next steps, rooted in Christ.')), e('details',{className:'md-overview'},e('summary',null,'What you can do together'),e('div',{className:'md-value-grid'},
 e('article',null,e('span',{className:'md-value-number','aria-hidden':true},'01'),e('h3',null,'See the journey'),e('p',null,'Compare selected assessments over time, including alignment, resistance and category patterns.')),
 e('article',null,e('span',{className:'md-value-number','aria-hidden':true},'02'),e('h3',null,'Understand the context'),e('p',null,'Use Scripture-based guidance and, with separate permission, the responses behind a selected assessment.')),
 e('article',null,e('span',{className:'md-value-number','aria-hidden':true},'03'),e('h3',null,'Agree on a next step'),e('p',null,'Choose a shared growth plan and follow up together. Return to shared encouragement and agreed next steps. Mentors can support several people from one workspace.'))
 )), (!enabled || demo) && e('p', {
      className: 'md-status',
      role: 'status'
    }, demo ? 'SAMPLE DASHBOARD · Fictional people and results · Changes are temporary.' : 'Linked mentorship is in development. Explore a fictional dashboard; your real account and answers are not used.'), !demo && e('div', null, button('Explore sample mentor dashboard', preview), !user && onAuth && button('Log in', onAuth)), enabled && user && !data && e('p', null, 'Loading your connections…'), data && e(React.Fragment, null, e('nav', {
      className: 'md-tabs',
      'aria-label': 'Mentorship views'
    }, !demo && button('Refresh access', () => void run(() => Promise.resolve())), button('People I mentor', () => {
      setView('people');
      choose('');
    },false,view==='people'), button('My sharing', () => {
      setView('sharing');
      choose('');
    },false,view==='sharing'), button('Accept invitation', () => {
      setView('invite');
      choose('');
    },false,view==='invite'), demo && button('Close sample', () => {
      setDemo(false);
      setView(premium?'sharing':'people');
      setData(null);
      if (enabled && user) void run(() => Promise.resolve());
    })), view === 'invite' && e('form', {
      onSubmit: event => {
        event.preventDefault();
        void run(async () => {
          if (demo) throw Error('Sample mode does not accept real invitations.');
          await api.accept(code);
        });
      }
    }, e('h3', null, 'Accept a mentorship invitation'), e('p', null, 'Log in with the verified email address the person invited. A connection ID alone never grants access. Invitations expire after seven days.'), e('label', null, 'Invitation connection ID', e('input', {
      value: code,
      onChange: event => setCode(event.target.value),
      required: true,
      maxLength: 36
    })), e('button', {
      className: 'md-button',
      disabled: busy || demo
    }, 'Accept invitation')), view === 'people' && e('div', {
      className: 'md-layout'
    }, e('aside', {
      'aria-label': 'People you mentor'
    }, e('h3', null, 'People I mentor'), people.length === 0 && e('p', null, 'Accepted invitations will appear here. You cannot search for or add people’s private accounts.'), ...people.map(c => {
      const list = shares.filter(s => s.connection_id === c.id).sort((a, b) => Date.parse(b.assessed_at) - Date.parse(a.assessed_at));
      const delta = trendFor(list);
      return e('button', {
        type: 'button',
        key: c.id,
        className: 'md-person',
        onClick: () => choose(c.id),
        'aria-pressed': active === c.id
      }, e('strong', null, c.label), e('span', null, list.length ? `Alignment ${Number(list[0].score_snapshot.total).toFixed(1)} / 10` : 'No assessments shared'), list.length > 0 && e('small', null, new Date(list[0].assessed_at).toLocaleDateString()), e('small', null, delta === null ? 'More shared assessments needed for a comparison' : `${delta >= 0 ? '+' : ''}${delta.toFixed(1)} since earliest shared assessment`));
    })), e('div', null, current && current.mentor_id === ownId ? e(React.Fragment, null, e('h3', null, current.label), button('Leave mentorship connection', () => void run(async () => {
      if (demo) editDemo(d => {
        d.connections.find(c => c.id === current.id).status = 'revoked';
        d.shares = d.shares.filter(x => x.connection_id !== current.id);
        const planIds=new Set(d.growthPlans.plans.filter(p=>p.connection_id===current.id).map(p=>p.id));
        d.growthPlans.plans=d.growthPlans.plans.filter(p=>!planIds.has(p.id));
        d.growthPlans.updates=d.growthPlans.updates.filter(u=>!planIds.has(u.plan_id));
      });else await api.revoke(current.id);
    })), e('p', null, 'Only deliberately shared assessments appear here. A numerical change is a conversation prompt, not proof of improvement or a diagnosis.'), growthPlan(current), selected ? e(React.Fragment, null, e('label', null, 'Shared assessment', e('select', {
      value: selected.id,
      onChange: event => {
        setShareIndex(currentShares.findIndex(s => s.id === event.target.value));
        setBody('');
      }
    }, ...currentShares.map(s => e('option', {
      key: s.id,
      value: s.id
    }, new Date(s.assessed_at).toLocaleDateString())))), summary(selected.score_snapshot), e('section',{className:'md-history','aria-label':'Shared assessment history'},e('h4',null,'Shared assessment history'),e('p',null,'Only assessments this person deliberately shared are shown.'),e('div',{className:'md-history-list'},...currentShares.map((item,index)=>e('button',{key:item.id,type:'button','aria-pressed':item.id===selected.id,onClick:()=>{setShareIndex(index);setBody('');}},e('span',null,new Date(item.assessed_at).toLocaleDateString()),e('strong',null,Number(item.score_snapshot.total).toFixed(1)+' / 10')))),comparison?e('p',{className:'md-comparison'},`Alignment ${comparison.delta.total>=0?'+':''}${comparison.delta.total.toFixed(1)} and resistance ${comparison.delta.resistance>=0?'+':''}${comparison.delta.resistance.toFixed(1)} compared with ${new Date(comparison.previous.assessed_at).toLocaleDateString()}. Changes are conversation prompts, not judgments of spiritual worth.`):e('p',{className:'md-fine'},'Share another assessment when ready to see changes over time.')), e('section', {className:'md-categories','aria-label':'Shared category overview'}, e('h4',null,'Category overview'), ...[...new Set(mentorQuestions.map(q=>q.theme))].filter(theme=>Number.isFinite(selected.score_snapshot.subScores?.[theme])).map(theme=>e('div',{key:theme},e('span',null,theme),e('progress',{max:10,value:selected.score_snapshot.subScores[theme],'aria-label':theme}),e('strong',null,selected.score_snapshot.subScores[theme].toFixed(1))))), e('details', {
      open: true
    }, e('summary', null, 'Alignment insights & conversation guide'), e('pre', {
      className: 'md-report'
    }, report ? report({
      id: selected.id,
      created_at: selected.assessed_at,
      score_snapshot: selected.score_snapshot
    }) : 'Guidance unavailable.')), e('details', {
      key: selected.id
    }, e('summary', null, selected.answers ? 'Individual responses · shared with permission' : 'Individual responses · not shared'), selected.answers ? e('div', {
      className: 'md-answers'
    }, ...mentorQuestions.map(q => e('article', {
      key: q.id
    }, e('small', null, `${q.domain} · ${q.theme}`), e('p', null, q.question), e('strong', null, `${selected.answers[q.id]} / 10`), q.reverseScored && e('small', null, 'Original response shown. This item is reverse-scored in the assessment.')))) : e('p', null, 'Scores do not reveal exact answers. Ask the person whether they would like to share them. Older answers may be unavailable.')), e('section', null, e('h4', null, 'Encouragement & agreed next steps'), e('p', null, 'These notes are visible to the person and mentor. They are not private mentor notes.'), ...feedback.filter(n => n.share_id === selected.id).map(n => e('blockquote', {
      key: n.id
    }, n.body)), e('form', {
      onSubmit: event => {
        event.preventDefault();
        void run(async () => {
          if (demo) editDemo(d => d.feedback.push({
            id: crypto.randomUUID(),
            share_id: selected.id,
            body: body.trim()
          }));else await api.feedback(current.id, selected.id, body);
        });
      }
    }, e('label', null, 'Shared encouragement or next step', e('textarea', {
      value: body,
      onChange: event => setBody(event.target.value),
      required: true,
      maxLength: 2000
    })), e('button', {
      className: 'md-button',
      disabled: busy || !body.trim()
    }, 'Save shared note')))) : e('p', null, 'This person has not shared an assessment yet.')) : e('div', {
      className: 'md-empty'
    }, e('h3', null, 'Choose a person to begin.'), e('p', null, 'See the scores, context, and responses they have chosen to share.')))), view === 'sharing' && e('div', null, e('h3', null, 'You choose what your mentor can see.'), e('p', null, 'Premium members can invite a mentor. Acceptance shares nothing until you select an assessment. Each future assessment requires a separate choice.'), e('form', {
      onSubmit: event => {
        event.preventDefault();
        void run(async () => {
          if (demo) editDemo(d => d.connections.push({
            id: crypto.randomUUID(),
            owner_id: ownId,
            label,
            mentor_email: email,
            status: 'pending'
          }));else await api.invite(email, label);
        });
      }
    }, e('label', null, 'Name to show your mentor', e('input', {
      required: true,
      maxLength: 80,
      value: label,
      onChange: event => setLabel(event.target.value)
    })), e('label', null, 'Mentor email', e('input', {
      type: 'email',
      required: true,
      maxLength: 254,
      value: email,
      onChange: event => setEmail(event.target.value)
    })), e('button', {
      className: 'md-button',
      disabled: busy || !demo && !premium
    }, 'Create invitation')), !demo && !premium && e('p', null, 'An active Premium subscription is required to create or share through a connection.'), ...own.map(c => e('section', {
      className: 'md-connection',
      key: c.id
    }, e('h4', null, c.mentor_email), e('p', null, `Status: ${c.status}`), c.status === 'pending' && e('div', null, e('p', null, 'Give this connection ID to your mentor. They must sign in with the matching verified email and accept it.'), e('code', null, c.id)), c.status !== 'revoked' && button('Revoke this connection', () => void run(async () => {
      if (demo) editDemo(d => {
        d.connections.find(x => x.id === c.id).status = 'revoked';
        d.shares = d.shares.filter(s => s.connection_id !== c.id);
        const planIds=new Set(d.growthPlans.plans.filter(p=>p.connection_id===c.id).map(p=>p.id));
        d.growthPlans.plans=d.growthPlans.plans.filter(p=>!planIds.has(p.id));
        d.growthPlans.updates=d.growthPlans.updates.filter(u=>!planIds.has(u.plan_id));
      });else await api.revoke(c.id);
    })), c.status === 'accepted' && e('div', null, growthPlan(c), button('Choose assessment to share', () => {
      choose(c.id);
      setResultId('');
    }), ...shares.filter(s => s.connection_id === c.id).map(s => e('div', {
      key: s.id
    }, e('span', null, `${new Date(s.assessed_at).toLocaleDateString()} · ${s.answers ? 'Scores and answers' : 'Scores only'}`), ...feedback.filter(n => n.share_id === s.id).map(n => e('blockquote', {
      key: n.id
    }, n.body)), button('Stop sharing this assessment', () => void run(async () => {
      if (demo) editDemo(d => {
        d.shares = d.shares.filter(x => x.id !== s.id);
      });else await api.remove(c.id, s.id);
    }))))))), view === 'sharing' && current?.owner_id === ownId && current.status === 'accepted' && e('section', {
      className: 'md-connection'
    }, e('h3', null, `Share with ${current.mentor_email}`), available.length === 0 ? e('p', null, 'Save an assessment to your account first.') : e('form', {
      onSubmit: event => {
        event.preventDefault();
        void run(async () => {
          if (!consent) throw Error('Consent is required.');
          if (demo) {
            const a = includeAnswers ? verifiedAnswerSnapshot(raw, row) : null;
            if (includeAnswers && !answerConsent) throw Error('Answer consent is required.');
            editDemo(d => {
              d.shares = d.shares.filter(s => !(s.connection_id === current.id && s.result_id === row.id));
              d.shares.push({
                id: crypto.randomUUID(),
                result_id: row.id,
                connection_id: current.id,
                assessed_at: row.created_at,
                score_snapshot: row.score_snapshot,
                answers: a
              });
            });
          } else await api.share({
            connectionId: current.id,
            row,
            consent,
            includeAnswers,
            answerConsent,
            answers: raw
          });
        });
      }
    }, e('label', null, 'Assessment to share', e('select', {
      value: row?.id,
      onChange: event => {
        setResultId(event.target.value);
        setConsent(false);
        setAnswerConsent(false);
        setIncludeAnswers(false);
      }
    }, ...available.map(r => e('option', {
      key: r.id,
      value: r.id
    }, new Date(r.created_at).toLocaleDateString())))), e('details', null, e('summary', null, 'Preview shared scores and guidance'), e('pre', {
      className: 'md-report'
    }, report ? report(row) : '')), e('label', {
      className: 'md-check'
    }, e('input', {
      type: 'checkbox',
      checked: consent,
      onChange: event => setConsent(event.target.checked)
    }), 'I choose to share this assessment’s scores, category details, and reflection guidance with this mentor.'), e('label', {
      className: 'md-check'
    }, e('input', {
      type: 'checkbox',
      checked: includeAnswers,
      disabled: !answerReady,
      onChange: event => {
        setIncludeAnswers(event.target.checked);
        setAnswerConsent(false);
      }
    }), 'Also include my 44 individual responses for this assessment.'), !answerReady && e('p', null, 'Exact answers are unavailable for this saved assessment. We cannot reconstruct them from scores.'), includeAnswers && e('div', null, e('details', null, e('summary', null, 'Review all responses before sharing'), ...mentorQuestions.map(q => e('p', {
      key: q.id
    }, `${q.question} — ${raw[q.id]} / 10`))), e('label', {
      className: 'md-check'
    }, e('input', {
      type: 'checkbox',
      checked: answerConsent,
      onChange: event => setAnswerConsent(event.target.checked)
    }), 'I separately consent to storing and sharing these individual responses with this mentor.')), e('button', {
      className: 'md-button',
      disabled: busy || !consent || includeAnswers && !answerConsent || !demo && !premium
    }, 'Share selected assessment')))), e('p', {
      className: 'md-fine'
    }, 'You can stop dashboard access at any time. Revocation blocks future server access after it completes; it cannot recall screenshots or copies already made. Mentors should refresh before each session. Journals and unshared history are never included.')), notice && e('p', {
      role: 'status',
      className: 'md-status'
    }, notice), e('p', {
      className: 'md-fine'
    }, 'Etytomic supports Christ-centered prayer, reflection, and conversation. It does not provide a diagnosis or determine worth or standing with God.'),e('div',{className:'md-safety'},e('p',null,'Use shared notes respectfully. You can revoke sharing or leave a connection at any time. If someone makes you uncomfortable, stop the connection and contact Etytomic support.'),e('a',{href:'mailto:support@etytomic.com?subject=Etytomic%20mentorship%20concern'},'Report a concern')));
  };
}

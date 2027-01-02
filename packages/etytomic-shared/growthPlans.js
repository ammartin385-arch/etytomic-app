// One implementation for website and iPhone. No journal or assessment data is copied.
export const PLAN_CONSENT_VERSION = 'shared-growth-plan-v1';
export function localPlanDate(now = new Date()) {
  return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
export function validateGrowthPlan(input, today = localPlanDate()) {
  const focus = typeof input.focus === 'string' ? input.focus.trim() : '';
  const next_step = typeof input.next_step === 'string' ? input.next_step.trim() : '';
  const follow_up_on = input.follow_up_on;
  if (!focus || focus.length > 120) throw Error('Choose a growth focus of 1 to 120 characters.');
  if (!next_step || next_step.length > 600) throw Error('Describe one faithful next step in 1 to 600 characters.');
  if (typeof follow_up_on !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(follow_up_on) || !Number.isFinite(Date.parse(follow_up_on+'T12:00:00Z')) || new Date(follow_up_on+'T12:00:00Z').toISOString().slice(0,10) !== follow_up_on) throw Error('Choose a valid follow-up date.');
  const days = (Date.parse(follow_up_on+'T12:00:00Z')-Date.parse(today+'T12:00:00Z'))/86400000;
  if (days < 0 || days > 366) throw Error('Choose a follow-up date within the next year.');
  return {focus, next_step, follow_up_on};
}
export function createGrowthPlanClient(client, {enabled=false}={}) {
  async function rpc(action,payload={}) {
    if (!enabled || !client) throw Error('Shared growth plans are not connected in this preview.');
    const {data,error} = await client.rpc('mentorship_growth_plans',{action,payload});
    if (error) {
      if (error.message?.includes('Plan changed')) throw Error('This plan changed. Refresh before trying again.');
      throw Error('The growth plan could not be updated. Refresh to check your access and try again.');
    }
    return data;
  }
  return {
    load:()=>rpc('load'),
    propose:(connectionId,input,consent)=>{
      if (consent !== true) throw Error('Choose to share this proposal with your mentor or mentee first.');
      return rpc('propose',{connection_id:connectionId,...validateGrowthPlan(input),consent:true});
    },
    act:(action,connectionId,plan,extra={})=>{
      if (!['accept','check_in','complete','close'].includes(action)) throw Error('Unknown growth-plan action.');
      // Allowlist fields: callers cannot attach answers, journals or alternate identity claims.
      return rpc(action,{connection_id:connectionId,plan_id:plan.id,expected_version:plan.version,
        ...(action==='accept'?{consent:extra.consent===true}:{}),
        ...(action==='check_in'?{body:extra.body?.trim(),kind:extra.kind}: {})});
    }
  };
}
export function createDemoGrowthPlans(now=new Date()) {
  const follow = new Date(now); follow.setDate(follow.getDate()+7);
  const base={next_step:'Pause for five quiet minutes of prayer before a difficult conversation.',follow_up_on:localPlanDate(follow),created_at:now.toISOString(),updated_at:now.toISOString(),version:1,consent_version:PLAN_CONSENT_VERSION};
  return {plans:[
    {...base,id:'demo-plan-alex',connection_id:'demo-alex',focus:'Respond with patience',proposed_by:'demo-alex-owner',accepted_by:'demo-mentor',status:'active'},
    {...base,id:'demo-plan-jordan',connection_id:'demo-jordan',focus:'Make room for prayer',proposed_by:'demo-jordan-owner',accepted_by:null,status:'proposed'},
    {...base,id:'demo-plan-own',connection_id:'demo-own',focus:'Seek God before responding',proposed_by:'demo-guide',accepted_by:'demo-mentor',status:'active'}
  ],updates:[{id:'demo-update-alex',plan_id:'demo-plan-alex',author_id:'demo-alex-owner',kind:'practicing',body:'I paused before responding this week. I would like to talk about the conversation that was harder.',created_at:now.toISOString()}]};
}
// Sample changes are deliberately in-memory. Mirror the server's consent/state rules.
export function changeDemoGrowthPlan(store,{action,connection,userId,plan,input,consent,body,kind},now=new Date()) {
  if (connection.status!=='accepted' || ![connection.owner_id,connection.mentor_id].includes(userId)) throw Error('An accepted connection is required.');
  const next=structuredClone(store),stamp=now.toISOString();
  if (action==='propose') {
    if (consent!==true) throw Error('Choose to share this proposal first.');
    if (next.plans.some(p=>p.connection_id===connection.id&&['proposed','active'].includes(p.status))) throw Error('Close or finish the current plan before proposing another.');
    next.plans.unshift({...validateGrowthPlan(input,localPlanDate(now)),id:crypto.randomUUID(),connection_id:connection.id,proposed_by:userId,accepted_by:null,status:'proposed',version:1,created_at:stamp,updated_at:stamp,consent_version:PLAN_CONSENT_VERSION});
    return next;
  }
  const target=next.plans.find(p=>p.id===plan.id&&p.connection_id===connection.id);
  if (!target || target.version!==plan.version) throw Error('This plan changed. Refresh before trying again.');
  if (!['proposed','active'].includes(target.status)) throw Error('This plan has ended.');
  if (action==='accept') {
    if (target.status!=='proposed'||target.proposed_by===userId||consent!==true) throw Error('The other person must review and agree to this proposal.');
    target.status='active';target.accepted_by=userId;target.accepted_at=stamp;
  } else if (action==='check_in') {
    if (target.status!=='active') throw Error('Agree on the plan before adding updates.');
    const owner=userId===connection.owner_id;
    if (!(owner?['practicing','needs_support','ready_to_discuss']:['encouragement']).includes(kind) || typeof body!=='string'||!body.trim()||body.trim().length>1000) throw Error('Choose a valid update and write 1 to 1000 characters.');
    next.updates.push({id:crypto.randomUUID(),plan_id:target.id,author_id:userId,kind,body:body.trim(),created_at:stamp});
  } else if (action==='complete') {
    if (target.status!=='active'||userId!==connection.owner_id) throw Error('The mentee chooses when their step is complete.');
    target.status='completed';target.completed_at=stamp;
  } else if (action==='close') {target.status='closed';target.closed_by=userId;target.closed_at=stamp;}
  else throw Error('Unknown growth-plan action.');
  target.version++;target.updated_at=stamp;
  return next;
}

const kindLabels={practicing:'Practicing this step',needs_support:'I would like support',ready_to_discuss:'Ready to discuss',encouragement:'Mentor encouragement'};
const formatDate=value=>new Date(value+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
export function createGrowthPlanPanel(React) {
  const e=React.createElement;
  return function GrowthPlanPanel({client,enabled=false,connection,userId,premium,demo=false,demoStore,onDemoChange}) {
    const [remote,setRemote]=React.useState(null),[notice,setNotice]=React.useState(''),[busy,setBusy]=React.useState(false),[focus,setFocus]=React.useState(''),[step,setStep]=React.useState(''),[date,setDate]=React.useState(''),[consent,setConsent]=React.useState(false),[agreement,setAgreement]=React.useState(false),[body,setBody]=React.useState(''),[kind,setKind]=React.useState('practicing'),[closing,setClosing]=React.useState(false);
    const generation=React.useRef(0),mutationLock=React.useRef(false),requestSequence=React.useRef(0);
    const api=React.useMemo(()=>createGrowthPlanClient(client,{enabled}),[client,enabled]);
    React.useEffect(()=>{
      const token=++generation.current;let live=true;
      setRemote(null);setNotice('');setBusy(false);mutationLock.current=false;setFocus('');setStep('');setDate('');setConsent(false);setAgreement(false);setBody('');setKind('practicing');setClosing(false);
      async function refresh(){if(mutationLock.current)return;const sequence=++requestSequence.current;try{const next=await api.load();if(live&&token===generation.current&&sequence===requestSequence.current)setRemote(next);}catch{if(live&&token===generation.current&&sequence===requestSequence.current){setRemote(null);setNotice('Growth-plan access could not be verified. Shared plan content has been cleared. Refresh to retry.');}}}
      if(enabled&&!demo&&userId&&connection.status==='accepted')void refresh();
      const timer=enabled&&!demo?setInterval(refresh,30000):null;
      const visible=()=>{if(document.visibilityState==='visible'&&enabled&&!demo)void refresh();};document.addEventListener('visibilitychange',visible);
      return()=>{live=false;generation.current++;if(timer)clearInterval(timer);document.removeEventListener('visibilitychange',visible);};
    },[api,demo,userId,connection.id,connection.status,premium]);
    const store=demo?demoStore:remote;
    const plans=(store?.plans||[]).filter(p=>p.connection_id===connection.id).sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at));
    const active=plans.find(p=>['proposed','active'].includes(p.status)),past=plans.filter(p=>!['proposed','active'].includes(p.status));
    React.useEffect(()=>{setAgreement(false);setBody('');setClosing(false);},[active?.id,active?.version]);
    const owner=userId===connection.owner_id,canWrite=demo||!owner||premium;
    const on=demo||enabled;
    const button=(label,action,disabled=false)=>e('button',{type:'button',className:'md-button',onClick:action,disabled:busy||disabled},label);
    async function run(action,extra={}) {
      if(mutationLock.current)return;requestSequence.current++;mutationLock.current=true;setBusy(true);setNotice('');const token=generation.current;
      try {
        if(demo)onDemoChange(changeDemoGrowthPlan(demoStore,{action,connection,userId,plan:active,...extra}));
        else {
          if(action==='propose')await api.propose(connection.id,extra.input,extra.consent);
          else await api.act(action,connection.id,active,extra);
          const next=await api.load();if(token===generation.current)setRemote(next);
        }
        if(token===generation.current){setConsent(false);setAgreement(false);setBody('');setClosing(false);setNotice(demo?'Sample plan updated on this screen only.':'Shared growth plan updated.');}
      } catch(err) {if(token===generation.current)setNotice(err.message);}
      finally {if(token===generation.current){mutationLock.current=false;setBusy(false);}}
    }
    function planDetails(plan) {
      return e(React.Fragment,null,e('h4',null,plan.focus),e('p',{className:'gp-step'},plan.next_step),e('p',{className:'gp-date'},'Follow-up: ',e('time',{dateTime:plan.follow_up_on},formatDate(plan.follow_up_on))),e('p',{className:'md-fine'},plan.status==='proposed'?'Proposal awaiting the other person’s agreement.':plan.status==='active'?'Agreed together. This is a shared commitment, not a measure of spiritual worth.':plan.status==='completed'?'Completed by the mentee. Make room to reflect on what helped and what to carry forward.':'Closed. This record stays shared while the connection is active.'));
    }
    return e('section',{className:'md-growth-plan','aria-label':'Shared growth plan'},
      e('div',{className:'gp-heading'},e('p',{className:'eyebrow'},'GROW TOGETHER'),e('h3',null,'One faithful next step'),e('p',null,'Choose one focus, agree on a practical response and return to it together.')),
      !on?e('p',{className:'md-fine'},'Shared growth plans are in development. Explore the sample dashboard to try the next update.'):e(React.Fragment,null,
        e('p',{className:'gp-privacy'},'Plan proposals and updates are visible to both people in this connection. Nothing is copied from your journal or assessment answers.'),
        !store?e('p',null,'Loading the shared plan…'):active?e(React.Fragment,null,
          e('span',{className:'gp-badge'},active.status==='proposed'?'Proposed plan':'Our shared plan'),planDetails(active),
          active.status==='proposed'&&(active.proposed_by===userId?e('p',{className:'md-fine'},'You proposed this plan. It becomes active only when the other person agrees.'):e('div',null,e('label',{className:'md-check'},e('input',{type:'checkbox',checked:agreement,onChange:ev=>setAgreement(ev.target.checked),disabled:busy||!canWrite}),'I have reviewed this plan and agree to work on it together.'),button('Agree to this plan',()=>void run('accept',{consent:agreement}),!agreement||!canWrite))),
          active.status==='active'&&e(React.Fragment,null,
            e('h4',null,'Our conversation along the way'),
            ...(store.updates||[]).filter(u=>u.plan_id===active.id).map(u=>e('article',{className:'gp-update',key:u.id},e('p',{className:'gp-author'},u.author_id===connection.owner_id?'Mentee reflection':'Mentor encouragement'),e('small',null,new Date(u.created_at).toLocaleDateString(),' · ',kindLabels[u.kind]),e('p',null,u.body))),
            e('form',{onSubmit:ev=>{ev.preventDefault();void run('check_in',{body,kind:owner?kind:'encouragement'});}},
              owner&&e('label',null,'How is this step going?',e('select',{'aria-label':'How is this step going?',value:kind,onChange:ev=>setKind(ev.target.value),disabled:busy||!canWrite},...Object.entries(kindLabels).filter(([key])=>key!=='encouragement').map(([key,label])=>e('option',{key,value:key},label)))),
              e('label',null,owner?'Reflection to share':'Encouragement to share',e('textarea',{value:body,onChange:ev=>setBody(ev.target.value),required:true,maxLength:1000,disabled:busy||!canWrite,placeholder:owner?'What helped, what was difficult or what support would help?':'Offer encouragement or a question to bring to your next conversation.'})),
              e('p',{className:'md-fine'},'Only write what you choose to share with this person.'),e('button',{className:'md-button',disabled:busy||!canWrite||!body.trim()},owner?'Share reflection':'Share encouragement')),
            owner&&button('Mark my step complete',()=>void run('complete'),!canWrite)),
          !closing?button(active.status==='proposed'?'Close this proposal':'Close this plan',()=>setClosing(true)):e('div',{className:'gp-close'},e('p',null,'Closing ends new updates and keeps the shared record. To remove this person’s access, revoke the mentorship connection.'),button('Keep working on it',()=>setClosing(false)),button('Confirm close plan',()=>void run('close')))
        ):e('form',{onSubmit:ev=>{ev.preventDefault();void run('propose',{input:{focus,next_step:step,follow_up_on:date},consent});}},
          e('p',null,'Either person can propose a plan. The other person reviews it before it becomes active.'),
          e('label',null,'Growth focus',e('input',{value:focus,onChange:ev=>{setFocus(ev.target.value);setConsent(false);},maxLength:120,required:true,disabled:busy||!canWrite,placeholder:'For example, respond with patience'})),
          e('label',null,'One faithful next step',e('textarea',{value:step,onChange:ev=>{setStep(ev.target.value);setConsent(false);},maxLength:600,required:true,disabled:busy||!canWrite,placeholder:'Choose something small and practical to try together.'})),
          e('label',null,'Follow-up date',e('input',{type:'date',min:localPlanDate(),value:date,onChange:ev=>{setDate(ev.target.value);setConsent(false);},required:true,disabled:busy||!canWrite})),
          e('label',{className:'md-check'},e('input',{type:'checkbox',checked:consent,onChange:ev=>setConsent(ev.target.checked),disabled:busy||!canWrite}),'I choose to share this growth-plan proposal with the other person in this connection.'),
          e('button',{className:'md-button',disabled:busy||!canWrite||!consent},'Share plan proposal')),
        owner&&!premium&&!demo&&e('p',{className:'md-fine'},'Renew Premium to propose, agree to or add updates to a plan. You can still read or close your existing plan.'),
        past.length>0&&e('details',{className:'gp-history'},e('summary',null,'Previous growth plans'),...past.map(p=>e('article',{key:p.id},planDetails(p)))),
        !demo&&button('Refresh growth plan',()=>{const token=generation.current,sequence=++requestSequence.current;void (async()=>{try{const next=await api.load();if(token===generation.current&&sequence===requestSequence.current){setRemote(next);setNotice('');}}catch{if(token===generation.current&&sequence===requestSequence.current){setRemote(null);setNotice('Growth-plan access could not be verified.');}}})();})
      ),notice&&e('p',{role:'status',className:'md-status'},notice));
  };
}

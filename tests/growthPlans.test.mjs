import test from 'node:test';
import assert from 'node:assert/strict';
import {validateGrowthPlan,createGrowthPlanClient,createDemoGrowthPlans,changeDemoGrowthPlan} from '../packages/etytomic-shared/growthPlans.js';
const now=new Date('2027-01-01T12:00:00Z');
const connection={id:'demo-own',owner_id:'demo-mentor',mentor_id:'demo-guide',status:'accepted'};
test('plan validation rejects impossible dates and trims only allowlisted fields',()=>{
 const input={focus:' Prayer ',next_step:' Take five minutes. ',follow_up_on:'2027-01-02',journal:'not copied',answers:{}};
 assert.deepEqual(validateGrowthPlan(input,'2027-01-01'),{focus:'Prayer',next_step:'Take five minutes.',follow_up_on:'2027-01-02'});
 for(const date of ['2027-02-30','2026-12-31','2029-01-01','nonsense'])assert.throws(()=>validateGrowthPlan({...input,follow_up_on:date},'2027-01-01'));
 assert.throws(()=>validateGrowthPlan({...input,focus:' '}));
});
test('growth-plan backend is opt-in and RPCs exclude private or forged metadata',async()=>{
 let calls=[];const client={rpc:async(name,args)=>{calls.push({name,...args});return{data:{plans:[],updates:[]}};}};
 await assert.rejects(()=>createGrowthPlanClient(client).load(),/not connected/);assert.equal(calls.length,0);
 const api=createGrowthPlanClient(client,{enabled:true});
 assert.throws(()=>api.propose('c',{},false),/share/);assert.equal(calls.length,0);
 await api.act('check_in','c',{id:'p',version:2},{body:' Reflection ',kind:'practicing',author_id:'forged',journal:'secret',answers:{}});
 assert.deepEqual(calls[0],{name:'mentorship_growth_plans',action:'check_in',payload:{connection_id:'c',plan_id:'p',expected_version:2,body:'Reflection',kind:'practicing'}});
 assert.throws(()=>api.act('erase','c',{}),/Unknown/);
});
test('sample plans require mutual agreement, mentee completion and optimistic versions',()=>{
 let store=createDemoGrowthPlans(now);const own=store.plans.find(p=>p.connection_id===connection.id);
 assert.throws(()=>changeDemoGrowthPlan(store,{action:'complete',connection,userId:'demo-guide',plan:own},now),/mentee/);
 store=changeDemoGrowthPlan(store,{action:'check_in',connection,userId:'demo-mentor',plan:own,body:'I would like support.',kind:'needs_support'},now);
 assert.equal(store.updates.at(-1).body,'I would like support.');
 assert.equal(own.version,1); // no mutation of caller state
 assert.throws(()=>changeDemoGrowthPlan(store,{action:'complete',connection,userId:'demo-mentor',plan:own},now),/changed/);
 const current=store.plans.find(p=>p.id===own.id);
 store=changeDemoGrowthPlan(store,{action:'complete',connection,userId:'demo-mentor',plan:current},now);
 assert.equal(store.plans.find(p=>p.id===own.id).status,'completed');
 store=changeDemoGrowthPlan(store,{action:'propose',connection,userId:'demo-mentor',consent:true,input:{focus:'Prayer',next_step:'Pray before responding.',follow_up_on:'2027-01-03'}},now);
 const proposal=store.plans[0];assert.equal(proposal.status,'proposed');
 assert.throws(()=>changeDemoGrowthPlan(store,{action:'accept',connection,userId:'demo-mentor',plan:proposal,consent:true},now),/other person/);
 assert.throws(()=>changeDemoGrowthPlan(store,{action:'accept',connection,userId:'demo-guide',plan:proposal,consent:false},now),/other person/);
 store=changeDemoGrowthPlan(store,{action:'accept',connection,userId:'demo-guide',plan:proposal,consent:true},now);
 assert.equal(store.plans[0].status,'active');
 assert.throws(()=>changeDemoGrowthPlan(store,{action:'check_in',connection,userId:'demo-guide',plan:store.plans[0],kind:'practicing',body:'Wrong role'},now),/valid update/);
 assert.throws(()=>changeDemoGrowthPlan(store,{action:'close',connection:{...connection,status:'revoked'},userId:'demo-mentor',plan:store.plans[0]},now),/accepted/);
 assert.throws(()=>changeDemoGrowthPlan(store,{action:'close',connection,userId:'stranger',plan:store.plans[0]},now),/accepted/);
});

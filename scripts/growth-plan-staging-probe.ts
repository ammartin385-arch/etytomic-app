// Staging only. Substitute an expiring random-token digest before deploying.
// No email is sent; all identities are fictional and deleted in finally.
import {createClient} from 'npm:@supabase/supabase-js@2.49.4';
const PROJECT='https://vuzrrcrlvudomhvktfcu.supabase.co';
const TOKEN_HASH='__TOKEN_HASH__';
const EXPIRES=__EXPIRES__;
Deno.serve(async request=>{
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(request.headers.get('x-growth-test')||'')))).map(n=>n.toString(16).padStart(2,'0')).join('');
 if(request.method!=='POST'||Date.now()>EXPIRES||digest!==TOKEN_HASH||Deno.env.get('SUPABASE_URL')!==PROJECT)return new Response(null,{status:403});
 const options={auth:{persistSession:false,autoRefreshToken:false}};
 const admin=createClient(PROJECT,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,options);
 const key=Deno.env.get('SUPABASE_ANON_KEY')!;
 const users:any[]=[],passed:string[]=[],cleanupErrors:string[]=[];
 let error='';
 const check=(condition:unknown,label:string)=>{if(!condition)throw Error(label);passed.push(label);};
 const ok=async(promise:any)=>{const r=await promise;if(r.error)throw Error(r.error.message);return r.data;};
 const denied=async(promise:any,label:string)=>{const r=await promise;check(Boolean(r.error),label);};
 const dashboard=(u:any,action:string,payload={})=>u.client.rpc('mentorship_dashboard',{action,payload});
 const rpc=(u:any,action:string,payload={})=>u.client.rpc('mentorship_growth_plans',{action,payload});
 const load=async(u:any)=>ok(rpc(u,'load'));
 try{
  const suffix=crypto.randomUUID();
  for(const label of ['owner','mentor','outsider','second']){
   const email=`growth-${label}-${suffix}@example.invalid`,password=crypto.randomUUID()+crypto.randomUUID();
   const created=await ok(admin.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{full_name:`Disposable ${label}`}}));
   const user={id:created.user.id,email,client:createClient(PROJECT,key,options),token:''};users.push(user);
   const signed=await ok(user.client.auth.signInWithPassword({email,password}));user.token=signed.session.access_token;
  }
  const [owner,mentor,outsider,second]=users;
  check((await ok(owner.client.rpc('premium_access'))).premium===false,'real verified fixture starts free');
  await denied(dashboard(owner,'invite',{email:mentor.email,label:'Disposable owner'}),'free account cannot create a mentorship connection');
  // Only the newly-created disposable owner fixtures are changed, in staging.
  await ok(admin.from('profiles').update({subscription_status:'active'}).in('id',[owner.id,second.id]));
  check((await ok(owner.client.rpc('premium_access'))).premium===true,'server Premium access gates the real plan flow');
  const cid=(await ok(dashboard(owner,'invite',{email:mentor.email,label:'Disposable owner'}))).connection_id;
  await denied(dashboard(outsider,'accept',{connection_id:cid}),'unrelated account cannot accept the invitation');
  await ok(dashboard(mentor,'accept',{connection_id:cid}));
  const proposal={connection_id:cid,focus:'Respond with patience',next_step:'Pause for prayer before a difficult conversation.',follow_up_on:new Date(Date.now()+7*86400000).toISOString().slice(0,10)};
  await denied(rpc(owner,'propose',proposal),'proposal requires explicit sharing consent');
  await denied(rpc(outsider,'propose',{...proposal,consent:true}),'unrelated account cannot propose to this connection');
  const pid=(await ok(rpc(owner,'propose',{...proposal,consent:true,author_id:outsider.id,journal:'EXCLUDED_GROWTH_VALUE',answers:{private:'EXCLUDED_GROWTH_VALUE'}}))).plan_id;
  const plan=async(u:any,id=pid)=>(await load(u)).plans.find((p:any)=>p.id===id);
  const act=async(u:any,action:string,extra={},id=pid)=>{const p=await plan(u,id);return rpc(u,action,{connection_id:p.connection_id,plan_id:id,expected_version:p.version,...extra});};
  check((await plan(mentor)).proposed_by===owner.id,'mentor sees the real saved proposal with server-derived author');
  check(!JSON.stringify(await load(mentor)).includes('EXCLUDED_GROWTH_VALUE'),'raw answers and journals are excluded');
  await denied(act(owner,'accept',{consent:true}),'proposer cannot approve their own plan');
  await denied(act(mentor,'accept',{consent:false}),'independent agreement requires explicit consent');
  await ok(act(mentor,'accept',{consent:true}));
  check((await plan(owner)).status==='active','mentee sees mentor agreement across separate real sessions');
  await denied(rpc(owner,'check_in',{connection_id:cid,plan_id:pid,expected_version:1,kind:'practicing',body:'Stale update'}),'stale version cannot overwrite the plan');
  await denied(act(mentor,'complete'),'mentor cannot mark the mentee step complete');
  await denied(act(mentor,'check_in',{kind:'practicing',body:'Wrong role'}),'mentor cannot impersonate mentee reflection');
  await ok(act(owner,'check_in',{kind:'needs_support',body:'I would like to discuss one difficult moment.'}));
  await ok(act(mentor,'check_in',{kind:'encouragement',body:'Let us reflect and pray together.'}));
  check((await load(owner)).updates.length===2&&(await load(mentor)).updates.length===2,'reflection and encouragement sync between real participant sessions');
  check((await load(outsider)).plans.length===0&&(await load(outsider)).updates.length===0,'unrelated account sees no plans or updates');
  const anon=createClient(PROJECT,key,options);
  await denied(anon.rpc('mentorship_growth_plans',{action:'load',payload:{}}),'anonymous calls are denied');
  const before=(await plan(owner)).version;
  const competing=await Promise.all([rpc(owner,'check_in',{connection_id:cid,plan_id:pid,expected_version:before,kind:'practicing',body:'Concurrent reflection'}),rpc(mentor,'check_in',{connection_id:cid,plan_id:pid,expected_version:before,kind:'encouragement',body:'Concurrent encouragement'})]);
  check(competing.filter(r=>!r.error).length===1&&competing.filter(r=>r.error).length===1,'concurrent writes preserve one winner and reject the stale write');
  await ok(act(owner,'complete'));
  check((await plan(mentor)).status==='completed','mentee completion is visible to mentor');
  check((await load(owner)).updates.length===3,'completed plan retains its shared conversation');
  const nextPid=(await ok(rpc(mentor,'propose',{...proposal,consent:true}))).plan_id;
  await ok(act(owner,'accept',{consent:true},nextPid));
  check((await plan(owner,nextPid)).accepted_by===owner.id,'mentee can independently accept mentor proposal');
  await ok(admin.from('profiles').update({subscription_status:'free'}).eq('id',owner.id));
  check((await load(mentor)).plans.length===0,'Premium lapse removes mentor plan access');
  check((await load(owner)).plans.length===2,'mentee retains read access after Premium lapse');
  await denied(act(owner,'check_in',{kind:'practicing',body:'No entitlement'},nextPid),'Premium lapse prevents new shared updates');
  await ok(act(owner,'close',{},nextPid));
  check((await plan(owner,nextPid)).status==='closed','mentee can close a plan after Premium lapse');
  await ok(admin.from('profiles').update({subscription_status:'active'}).eq('id',owner.id));
  const cid2=(await ok(dashboard(second,'invite',{email:mentor.email,label:'Other disposable owner'}))).connection_id;
  await ok(dashboard(mentor,'accept',{connection_id:cid2}));
  await ok(rpc(second,'propose',{...proposal,connection_id:cid2,consent:true}));
  check((await load(mentor)).plans.length===3,'mentor can view multiple authorized people');
  await ok(dashboard(owner,'revoke',{connection_id:cid}));
  check((await load(owner)).plans.length===0&&(await load(owner)).updates.length===0,'existing revoke action clears plan and conversation access');
  check((await load(mentor)).plans.length===1,'revocation preserves another mentee plan');
  await ok(admin.auth.admin.signOut(mentor.token,'global'));
  await denied(rpc(mentor,'load'),'revoked session cannot reuse an unexpired token');
 }catch(e){error=e.message;}
 finally{
  for(const user of users){
   if(user.token)await admin.auth.admin.signOut(user.token,'global').catch(()=>{});
   const removed=await admin.auth.admin.deleteUser(user.id);if(removed.error)cleanupErrors.push('fixture deletion failed');
  }
 }
 return Response.json({success:!error&&!cleanupErrors.length,passed,error,fixturesCreated:users.length,fixturesDeleted:users.length-cleanupErrors.length,cleanupErrors},{status:error||cleanupErrors.length?500:200,headers:{'Cache-Control':'no-store'}});
});

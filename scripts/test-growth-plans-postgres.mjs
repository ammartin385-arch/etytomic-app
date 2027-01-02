// Disposable local PostgreSQL. No network calls or production credentials.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const {PGlite}=await import(process.env.PGLITE_MODULE?pathToFileURL(process.env.PGLITE_MODULE).href:'@electric-sql/pglite');
const db=new PGlite(),id=n=>`20000000-0000-4000-8000-${String(n).padStart(12,'0')}`;
const [owner,mentor,stranger,second,unverified]=[1,2,3,4,5].map(id),cid=id(10),otherCid=id(11),pendingCid=id(12);
try {
 await db.exec(`create role anon;create role authenticated;create schema auth;
 create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz);
 create table auth.sessions(id uuid primary key,user_id uuid references auth.users(id) on delete cascade);
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.uid',true),'')::uuid$$;
 create function auth.jwt() returns jsonb language sql stable as $$select jsonb_build_object('session_id',nullif(current_setting('request.session',true),''))$$;
 grant usage on schema auth,public to anon,authenticated;
 create table public.profiles(id uuid primary key references auth.users(id) on delete cascade,subscription_status text);
 create table public.assessment_results(id uuid primary key,user_id uuid references auth.users(id) on delete cascade,score_snapshot jsonb,created_at timestamptz default now());
 create schema etytomic_billing_private;
 create function etytomic_billing_private.has_premium(account_id uuid) returns boolean language sql stable as $$select exists(select 1 from public.profiles where id=account_id and subscription_status='active')$$;`);
 for(const [n,uid] of [owner,mentor,stranger,second,unverified].entries()) {
  await db.query('insert into auth.users values($1,$2,$3)',[uid,`person${n+1}@example.test`,uid===unverified?null:'2026-12-01']);
  await db.query('insert into auth.sessions values($1,$2)',[id(100+n),uid]);
  await db.query('insert into profiles values($1,$2)',[uid,[owner,second].includes(uid)?'active':'free']);
 }
 await db.exec(await fs.readFile(new URL('../supabase/migrations/20261231014603_mobile_release_linked_mentorship.sql',import.meta.url),'utf8'));
 await db.exec(await fs.readFile(new URL('../supabase/migrations/20270101183220_shared_mentorship_growth_plans.sql',import.meta.url),'utf8'));
 await db.query(`insert into etytomic_mentorship_private.connections(id,owner_id,mentor_id,mentor_email,label,status) values
 ($1,$2,$3,'person2@example.test','First','accepted'),($4,$5,$3,'person2@example.test','Second','accepted'),($6,$2,null,'person3@example.test','Pending','pending')`,[cid,owner,mentor,otherCid,second,pendingCid]);
 async function as(uid,fn){return db.transaction(async tx=>{const n=[owner,mentor,stranger,second,unverified].indexOf(uid);await tx.exec('set local role authenticated');await tx.query("select set_config('request.uid',$1,true),set_config('request.session',$2,true)",[uid,id(100+n)]);return fn(tx);});}
 const rpc=(uid,action,payload={})=>as(uid,async tx=>(await tx.query('select public.mentorship_growth_plans($1,$2::jsonb) value',[action,JSON.stringify(payload)])).rows[0].value);
 const load=uid=>rpc(uid,'load');
 const follow=(await db.query('select (current_date+7)::text value')).rows[0].value;
 const proposal={connection_id:cid,focus:'Respond with patience',next_step:'Pause for prayer before a difficult conversation.',follow_up_on:follow,consent:true};
 const propose=(uid,extra={})=>rpc(uid,'propose',{...proposal,...extra});
 const getPlan=async(uid,pid)=>(await load(uid)).plans.find(p=>p.id===pid);
 async function act(uid,action,pid,extra={}){const p=await getPlan(uid,pid);return rpc(uid,action,{connection_id:p?.connection_id||cid,plan_id:pid,expected_version:p?.version||1,...extra});}
 await assert.rejects(()=>db.transaction(async tx=>{await tx.exec('set local role anon');await tx.query("select public.mentorship_growth_plans('load','{}')");}),/permission denied/);
 await assert.rejects(()=>as(owner,tx=>tx.query('select * from etytomic_mentorship_private.growth_plans')),/permission denied/);
 await assert.rejects(()=>as(owner,tx=>tx.query("insert into etytomic_mentorship_private.growth_plan_updates(kind,body) values('encouragement','bypass')")),/permission denied/);
 await assert.rejects(()=>load(unverified),/Verified active session/);
 await assert.rejects(()=>propose(stranger),/Connection unavailable/);
 await assert.rejects(()=>propose(owner,{connection_id:pendingCid}),/Connection unavailable/);
 for(const consent of [false,'true',null])await assert.rejects(()=>propose(mentor,{consent}),/consent/);
 await assert.rejects(()=>propose(owner,{follow_up_on:'2027-02-30'}),/date\/time|range/);
 await assert.rejects(()=>propose(owner,{focus:' '}),/limits/);
 await assert.rejects(()=>propose(owner,{next_step:'x'.repeat(601)}),/limits/);
 const pid=(await propose(mentor,{journal:'NEVER_COPY',answers:{private:'NEVER_COPY'},proposed_by:stranger})).plan_id;
 assert.equal((await getPlan(owner,pid)).proposed_by,mentor);
 assert.ok(!JSON.stringify(await load(owner)).includes('NEVER_COPY'));
 assert.equal((await load(stranger)).plans.length,0);
 await assert.rejects(()=>propose(owner),/open plan/);
 await assert.rejects(()=>act(owner,'check_in',pid,{body:'Premature',kind:'practicing'}),/Agreed active/);
 await assert.rejects(()=>act(mentor,'accept',pid,{consent:true}),/Other participant/);
 await assert.rejects(()=>act(owner,'accept',pid,{consent:false}),/Other participant/);
 await act(owner,'accept',pid,{consent:true});
 assert.equal((await getPlan(owner,pid)).status,'active');
 assert.equal((await getPlan(owner,pid)).accepted_by,owner);
 await assert.rejects(()=>rpc(owner,'check_in',{connection_id:cid,plan_id:pid,expected_version:1,kind:'practicing',body:'stale'}),/Plan changed/);
 await assert.rejects(()=>rpc(stranger,'close',{connection_id:cid,plan_id:pid,expected_version:2}),/Connection unavailable/);
 await assert.rejects(()=>act(mentor,'complete',pid),/Mentee/);
 await assert.rejects(()=>act(mentor,'check_in',pid,{kind:'practicing',body:'Not the mentee'}),/not permitted/);
 await assert.rejects(()=>act(owner,'check_in',pid,{kind:'encouragement',body:'Not the mentor'}),/not permitted/);
 await assert.rejects(()=>act(owner,'check_in',pid,{kind:'practicing',body:'x'.repeat(1001)}),/1000/);
 await act(owner,'check_in',pid,{kind:'needs_support',body:'I would like to discuss a difficult moment.',author_id:stranger});
 await act(mentor,'check_in',pid,{kind:'encouragement',body:'Let us pray and reflect on it together.'});
 let loaded=await load(owner);assert.equal(loaded.updates.length,2);assert.equal(loaded.updates[0].author_id,owner);
 const secondPid=(await propose(second,{connection_id:otherCid})).plan_id;
 await assert.rejects(()=>rpc(mentor,'close',{connection_id:cid,plan_id:secondPid,expected_version:1}),/Plan unavailable/);
 assert.equal((await load(mentor)).plans.length,2);
 await db.query("update profiles set subscription_status='free' where id=$1",[owner]);
 assert.equal((await load(mentor)).plans.length,1);assert.equal((await load(owner)).plans.length,1);
 await assert.rejects(()=>act(owner,'check_in',pid,{kind:'practicing',body:'No entitlement'}),/Premium required/);
 const expiredVersion=(await getPlan(owner,pid)).version;
 await assert.rejects(()=>rpc(mentor,'close',{connection_id:cid,plan_id:pid,expected_version:expiredVersion}),/Premium required/);
 await act(owner,'close',pid);assert.equal((await getPlan(owner,pid)).status,'closed');
 await db.query("update profiles set subscription_status='active' where id=$1",[owner]);
 await assert.rejects(()=>act(owner,'complete',pid),/ended/);
 const nextPid=(await propose(owner)).plan_id;await act(mentor,'accept',nextPid,{consent:true});await act(owner,'complete',nextPid);
 assert.equal((await getPlan(owner,nextPid)).status,'completed');
 await propose(owner);
 await as(owner,tx=>tx.query("select public.mentorship_dashboard('revoke',$1::jsonb)",[JSON.stringify({connection_id:cid})]));
 assert.equal((await load(owner)).plans.length,0);assert.equal((await load(owner)).updates.length,0);
 assert.equal((await load(mentor)).plans.length,1); // unrelated person's plan is preserved
 await assert.rejects(()=>rpc(owner,'close',{connection_id:cid,plan_id:pid,expected_version:5}),/Connection unavailable/);
 const tables=(await db.query("select relname,relrowsecurity from pg_class where oid in ('etytomic_mentorship_private.growth_plans'::regclass,'etytomic_mentorship_private.growth_plan_updates'::regclass)")).rows;
 assert.equal(tables.length,2);assert.ok(tables.every(t=>t.relrowsecurity));
 assert.equal((await db.query("select has_table_privilege('authenticated','etytomic_mentorship_private.growth_plans','INSERT') value")).rows[0].value,false);
 const functions=(await db.query(`select p.proname,p.prosecdef,p.proconfig,has_function_privilege('anon',p.oid,'EXECUTE') anon_allowed from pg_proc p join pg_namespace n on n.oid=p.pronamespace where (n.nspname='etytomic_mentorship_private' and p.proname in ('growth_plan_service','clear_revoked_growth_plans')) or (n.nspname='public' and p.proname='mentorship_growth_plans')`)).rows;
 assert.equal(functions.length,3);assert.ok(functions.every(f=>!f.anon_allowed&&f.proconfig.some(c=>c.startsWith('search_path='))));
 assert.equal(functions.find(f=>f.proname==='mentorship_growth_plans').prosecdef,false);
 await db.query('delete from auth.sessions where user_id=$1',[mentor]);await assert.rejects(()=>load(mentor),/Verified active session/);
 await db.query('delete from auth.users where id=$1',[second]);
 assert.equal((await db.query('select count(*)::int count from etytomic_mentorship_private.growth_plans')).rows[0].count,0);
 console.log('PASS: local PostgreSQL plan consent, partner agreement, role restrictions, stale versions, cross-account isolation, Premium lapse, old-client revocation trigger, account cascades, payload allowlisting and private-table permissions. No external database touched.');
} finally {await db.close();}

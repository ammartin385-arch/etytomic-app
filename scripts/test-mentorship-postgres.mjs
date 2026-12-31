// Disposable PostgreSQL only. No network or production database credentials used.
// PGLITE_MODULE can point to the pinned @electric-sql/pglite 0.3.14 development install.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createDemoDashboard,mentorQuestions} from '../packages/etytomic-shared/mentorDashboard.js';
const {PGlite}=await import(process.env.PGLITE_MODULE?pathToFileURL(process.env.PGLITE_MODULE).href:'@electric-sql/pglite');
const db=new PGlite();const id=n=>`10000000-0000-4000-8000-${String(n).padStart(12,'0')}`;
const [owner,mentor,other,second,unverified]=[1,2,3,4,5].map(id),resultId=id(10),secondResult=id(11);const session=n=>id(100+n);
try{
 await db.exec(`create role anon;create role authenticated;create schema auth;
 create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz);
 create table auth.sessions(id uuid primary key,user_id uuid references auth.users(id) on delete cascade);
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.uid',true),'')::uuid$$;
 create function auth.jwt() returns jsonb language sql stable as $$select jsonb_build_object('session_id',nullif(current_setting('request.session',true),''))$$;
 grant usage on schema auth,public to anon,authenticated;
 create table public.profiles(id uuid primary key references auth.users(id) on delete cascade,subscription_status text);
 create table public.assessment_results(id uuid primary key,user_id uuid not null references auth.users(id) on delete cascade,score_snapshot jsonb,created_at timestamptz default now());
 alter table public.profiles enable row level security;alter table public.assessment_results enable row level security;
 revoke all on public.profiles,public.assessment_results from public,anon,authenticated;`);
 for(const [n,uid]of [owner,mentor,other,second,unverified].entries()){
  await db.query('insert into auth.users values($1,$2,$3)',[uid,`person${n+1}@example.test`,uid===unverified?null:'2026-12-01']);
  await db.query('insert into auth.sessions values($1,$2)',[session(n+1),uid]);await db.query('insert into profiles values($1,$2)',[uid,[owner,second].includes(uid)?'active':'free']);
 }
 await db.exec(`create schema etytomic_billing_private;create function etytomic_billing_private.has_premium(account_id uuid) returns boolean language sql stable as $$select exists(select 1 from public.profiles where id=account_id and subscription_status='active')$$;`);
 const sample=createDemoDashboard();const score={...sample.rows[0].score_snapshot,privateJournal:'MUST_NOT_LEAK',email:'SECRET_EMAIL'};
 await db.query('insert into assessment_results(id,user_id,score_snapshot) values($1,$2,$3),($4,$5,$3)',[resultId,owner,JSON.stringify(score),secondResult,second]);
 await db.exec(await fs.readFile(fileURLToPath(new URL('../supabase/review/mentorship-dashboard.DRAFT.sql',import.meta.url)),'utf8'));
 async function as(uid,fn){return db.transaction(async tx=>{const index=[owner,mentor,other,second,unverified].indexOf(uid)+1;await tx.exec('set local role authenticated');await tx.query("select set_config('request.uid',$1,true),set_config('request.session',$2,true)",[uid,session(index)]);return fn(tx);});}
 async function rpc(uid,action,payload={}){return as(uid,async tx=>(await tx.query('select public.mentorship_dashboard($1,$2::jsonb) value',[action,JSON.stringify(payload)])).rows[0].value);}
 await assert.rejects(()=>db.transaction(async tx=>{await tx.exec('set local role anon');await tx.query("select public.mentorship_dashboard('load','{}')");}),/permission denied/);
 await assert.rejects(()=>as(owner,tx=>tx.query('select * from etytomic_mentorship_private.shares')),/permission denied/);
 await assert.rejects(()=>rpc(unverified,'load'),/Verified active session/);
 await assert.rejects(()=>rpc(other,'invite',{email:'person2@example.test',label:'Free'}),/Premium required/);
 const invitation=await rpc(owner,'invite',{email:'PERSON2@EXAMPLE.TEST',label:'Alex'}),cid=invitation.connection_id;
 await assert.rejects(()=>rpc(other,'accept',{connection_id:cid}),/Invitation unavailable/);
 assert.equal((await rpc(mentor,'load')).shares.length,0);
 await rpc(mentor,'accept',{connection_id:cid});
 await assert.rejects(()=>rpc(owner,'share',{connection_id:cid,result_id:resultId}),/Consent required/);
 await assert.rejects(()=>rpc(owner,'share',{connection_id:cid,result_id:secondResult,consent:true}),/Own saved assessment/);
 const shared=await rpc(owner,'share',{connection_id:cid,result_id:resultId,consent:true});
 let loaded=await rpc(mentor,'load');assert.equal(loaded.shares.length,1);assert.equal(loaded.shares[0].answers,null);assert.ok(!JSON.stringify(loaded).includes('MUST_NOT_LEAK'));assert.ok(!JSON.stringify(loaded).includes('SECRET_EMAIL'));assert.equal(Object.keys(loaded.shares[0].score_snapshot.subScores).length,11);
 assert.equal((await rpc(other,'load')).shares.length,0);
 await assert.rejects(()=>rpc(other,'revoke',{connection_id:cid}),/Connection unavailable/);
 await assert.rejects(()=>rpc(mentor,'share',{connection_id:cid,result_id:resultId,consent:true}),/Premium owner/);
 await assert.rejects(()=>rpc(owner,'share',{connection_id:cid,result_id:resultId,consent:true,include_answers:true,answers:sample.answers}),/Separate answer consent/);
 await assert.rejects(()=>rpc(owner,'share',{connection_id:cid,result_id:resultId,consent:true,include_answers:true,answer_consent:true,answers:{...sample.answers,journal:'injected'}}),/Exactly 44/);
 const mismatch={...sample.answers,'0-0':1};await assert.rejects(()=>rpc(owner,'share',{connection_id:cid,result_id:resultId,consent:true,include_answers:true,answer_consent:true,answers:mismatch}),/do not match/);
 await rpc(owner,'share',{connection_id:cid,result_id:resultId,consent:true,include_answers:true,answer_consent:true,answers:sample.answers});
 loaded=await rpc(mentor,'load');assert.equal(Object.keys(loaded.shares[0].answers).length,44);assert.equal(loaded.shares[0].answers['0-0'],6);
 for(const uid of [other,owner])await assert.rejects(()=>rpc(uid,'feedback',{connection_id:cid,share_id:shared.share_id,body:'Not allowed'}),/Mentor access/);
 await rpc(mentor,'feedback',{connection_id:cid,share_id:shared.share_id,body:'Let us discuss one faithful next step.'});assert.equal((await rpc(owner,'load')).feedback.length,1);
 const secondCid=(await rpc(second,'invite',{email:'person2@example.test',label:'Jordan'})).connection_id;await rpc(mentor,'accept',{connection_id:secondCid});await rpc(second,'share',{connection_id:secondCid,result_id:secondResult,consent:true});assert.equal((await rpc(mentor,'load')).shares.length,2);
 await db.query("update profiles set subscription_status='free' where id=$1",[owner]);loaded=await rpc(mentor,'load');assert.equal(loaded.shares.length,1);assert.ok(loaded.shares.every(s=>s.connection_id===secondCid));
 await db.query("update profiles set subscription_status='active' where id=$1",[owner]);
 await rpc(owner,'remove',{connection_id:cid,share_id:shared.share_id});loaded=await rpc(owner,'load');assert.equal(loaded.shares.length,0);assert.equal(loaded.feedback.length,0);
 await rpc(owner,'share',{connection_id:cid,result_id:resultId,consent:true});await rpc(owner,'revoke',{connection_id:cid});assert.equal((await rpc(mentor,'load')).shares.length,1);await assert.rejects(()=>rpc(owner,'share',{connection_id:cid,result_id:resultId,consent:true}),/Active accepted/);
 await rpc(mentor,'revoke',{connection_id:secondCid});assert.equal((await rpc(mentor,'load')).shares.length,0);
 const expired=(await rpc(owner,'invite',{email:'person3@example.test',label:'Expired'})).connection_id;await db.query("update etytomic_mentorship_private.connections set expires_at=now()-interval '1 day' where id=$1",[expired]);await assert.rejects(()=>rpc(other,'accept',{connection_id:expired}),/Invitation unavailable/);
 await db.query('delete from auth.sessions where user_id=$1',[mentor]);await assert.rejects(()=>rpc(mentor,'load'),/Verified active session/);
 console.log('PASS: isolated PostgreSQL tests verify invitation identity/expiry, Premium enforcement, owner-only snapshots, separate answer consent, 44-answer validation and score matching, allowlisting, multiple mentees, cross-account denials, shared feedback, immediate revocation, removal cascades, and revoked sessions. No production writes.');
}finally{await db.close();}

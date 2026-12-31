import assert from 'node:assert/strict';import fs from 'node:fs/promises';import {pathToFileURL} from 'node:url';
const {PGlite}=await import(process.env.PGLITE_MODULE?pathToFileURL(process.env.PGLITE_MODULE).href:'@electric-sql/pglite');const db=new PGlite();
const a='10000000-0000-4000-8000-000000000001',b='10000000-0000-4000-8000-000000000002';
try{
await db.exec(`create role anon;create role authenticated;create role service_role;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.uid',true),'')::uuid$$;create schema etytomic_account_private;create function etytomic_account_private.session_active() returns boolean language sql stable as $$select coalesce(current_setting('request.active',true),'true')<>'false'$$;create table public.profiles(id uuid primary key references auth.users(id),subscription_status text);insert into auth.users values('${a}'),('${b}');insert into profiles values('${a}','free'),('${b}','active');`);
await db.exec(await fs.readFile(new URL('../supabase/review/apple-billing.DRAFT.sql',import.meta.url),'utf8'));
await db.exec(await fs.readFile(new URL('../supabase/review/apple-review-sandbox.DRAFT.sql',import.meta.url),'utf8'));
const payload={environment:'Production',original_transaction_id:'100',transaction_id:'101',user_id:a,product_id:'com.etytomic.alignment.premium.monthly',expires_at:'2099-01-01T00:00:00Z',revoked_at:null,signed_at:'2026-12-29T00:00:00Z'};
async function record(value){return db.transaction(async tx=>{await tx.exec('set local role service_role');return tx.query('select public.record_apple_entitlement($1::jsonb)',[JSON.stringify(value)]);});}
async function access(uid,active=true){return db.transaction(async tx=>{await tx.query("select set_config('request.uid',$1,true),set_config('request.active',$2,true)",[uid,String(active)]);await tx.exec('set local role authenticated');return (await tx.query('select public.premium_access() value')).rows[0].value;});}
assert.equal((await access(a)).premium,false);assert.equal((await access(b)).premium,true);
await assert.rejects(()=>db.transaction(async tx=>{await tx.exec('set local role authenticated');return tx.query('select public.record_apple_entitlement($1)',[JSON.stringify(payload)]);}),/permission denied/);
await assert.rejects(()=>record({...payload,environment:'Sandbox'}),/Wrong App Store environment/);
await db.query('insert into etytomic_billing_private.review_accounts values($1)',[a]);
await record({...payload,environment:'Sandbox',original_transaction_id:'900'});assert.equal((await access(a)).apple_subscription,true);
await db.query('delete from etytomic_billing_private.review_accounts where user_id=$1',[a]);assert.equal((await access(a)).apple_subscription,false);
await assert.rejects(()=>record({...payload,environment:'Sandbox',original_transaction_id:'901'}),/Wrong App Store environment/);
await record(payload);assert.equal((await access(a)).apple_subscription,true);assert.equal((await access(a)).website_subscription,false);
assert.equal((await db.query('select subscription_status from profiles where id=$1',[a])).rows[0].subscription_status,'free');
await assert.rejects(()=>record({...payload,user_id:b}),/another account/);
await record({...payload,transaction_id:'102',revoked_at:'2026-12-30T00:00:00Z',signed_at:'2026-12-30T00:00:00Z'});assert.equal((await access(a)).premium,false);
await record(payload);assert.equal((await access(a)).premium,false);
await assert.rejects(()=>access(a,false),/Active verified session/);
await record({...payload,original_transaction_id:'200',expires_at:'2020-01-01T00:00:00Z'});assert.equal((await access(a)).premium,false);
await db.query('delete from profiles where id=$1',[a]);await db.query('delete from auth.users where id=$1',[a]);assert.equal((await db.query('select count(*)::int n from etytomic_billing_private.apple_entitlements')).rows[0].n,0);
console.log('PASS: server-only entitlement writes, account binding, environment isolation, expiry, refund replay protection, Stripe preservation, session checks and account deletion cascade.');
}finally{await db.close();}

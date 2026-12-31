-- REVIEW/STAGING DRAFT. Requires account-session and apple-billing schemas first. No changes to existing account/result policies.
-- No raw-answer collection occurs until an owner explicitly shares a matching assessment.
begin;
create schema etytomic_mentorship_private;
revoke all on schema etytomic_mentorship_private from public, anon, authenticated;
create table etytomic_mentorship_private.connections(
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 mentor_id uuid references auth.users(id) on delete cascade, mentor_email text not null check(length(mentor_email)<=254),
 label text not null check(length(label) between 1 and 80), status text not null default 'pending' check(status in('pending','accepted','revoked')),
 created_at timestamptz not null default now(), expires_at timestamptz not null default now()+interval '7 days',
 check(mentor_id is null or mentor_id<>owner_id)
);
create unique index mentorship_unique_active_invite on etytomic_mentorship_private.connections(owner_id,mentor_email) where status<>'revoked';
create index mentorship_connections_owner on etytomic_mentorship_private.connections(owner_id);
create index mentorship_connections_mentor on etytomic_mentorship_private.connections(mentor_id,status);
create table etytomic_mentorship_private.shares(
 id uuid primary key default gen_random_uuid(),connection_id uuid not null references etytomic_mentorship_private.connections(id) on delete cascade,
 result_id uuid not null references public.assessment_results(id) on delete cascade,
 assessed_at timestamptz not null,score_snapshot jsonb not null,answers jsonb,
 consent_version text not null default 'mentorship-v1',consented_at timestamptz not null default now(),answer_consented_at timestamptz,
 unique(connection_id,result_id),check((answers is null)=(answer_consented_at is null))
);
create table etytomic_mentorship_private.feedback(
 id uuid primary key default gen_random_uuid(),share_id uuid not null references etytomic_mentorship_private.shares(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete cascade,body text not null check(length(body) between 1 and 2000),created_at timestamptz not null default now()
);
create index mentorship_shares_result on etytomic_mentorship_private.shares(result_id);
create index mentorship_feedback_author on etytomic_mentorship_private.feedback(author_id);
create index mentorship_feedback_share on etytomic_mentorship_private.feedback(share_id);
alter table etytomic_mentorship_private.connections enable row level security;
alter table etytomic_mentorship_private.shares enable row level security;
alter table etytomic_mentorship_private.feedback enable row level security;
revoke all on all tables in schema etytomic_mentorship_private from public,anon,authenticated;
-- An immutable original-question catalog, populated below, is used only inside the guarded function.
create table etytomic_mentorship_private.questions(id text primary key, domain text not null, reverse_scored boolean not null);
alter table etytomic_mentorship_private.questions enable row level security;
revoke all on etytomic_mentorship_private.questions from public,anon,authenticated;
insert into etytomic_mentorship_private.questions values
('0-0','spirit',false),
('0-1','spirit',false),
('0-2','spirit',false),
('0-3','spirit',false),
('1-0','spirit',false),
('1-1','spirit',false),
('1-2','spirit',false),
('1-3','spirit',false),
('2-0','spirit',false),
('2-1','spirit',false),
('2-2','spirit',false),
('2-3','spirit',false),
('3-0','spirit',false),
('3-1','spirit',false),
('3-2','spirit',true),
('3-3','spirit',false),
('4-0','soul',false),
('4-1','soul',false),
('4-2','soul',false),
('4-3','soul',false),
('5-0','soul',false),
('5-1','soul',false),
('5-2','soul',false),
('5-3','soul',false),
('6-0','soul',false),
('6-1','soul',false),
('6-2','soul',false),
('6-3','soul',false),
('7-0','soul',false),
('7-1','soul',false),
('7-2','soul',false),
('7-3','soul',false),
('8-0','body',false),
('8-1','body',false),
('8-2','body',false),
('8-3','body',false),
('9-0','body',false),
('9-1','body',false),
('9-2','body',false),
('9-3','body',false),
('10-0','body',false),
('10-1','body',false),
('10-2','body',false),
('10-3','body',false);
-- Narrow privileged boundary is needed to read an invitation target's verified auth email
-- and deliberately shared snapshots without exposing all underlying result/profile rows.
create function etytomic_mentorship_private.dashboard(action text,payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 uid uuid := auth.uid(); verified_email text; cid uuid; sid uuid;
 conn etytomic_mentorship_private.connections%rowtype; result public.assessment_results%rowtype;
 cleaned jsonb; answer_data jsonb; count_valid integer; calculated record; k text; email_value text; label_value text;
begin
 if uid is null then raise exception 'Authentication required'; end if;
 select lower(email) into verified_email from auth.users where id=uid and email_confirmed_at is not null;
 if verified_email is null or not exists(select 1 from auth.sessions where id=(auth.jwt()->>'session_id')::uuid and user_id=uid) then raise exception 'Verified active session required'; end if;
 if jsonb_typeof(payload)<>'object' then raise exception 'Invalid payload'; end if;
 if action='load' then
  return jsonb_build_object('user_id',uid,
   'connections',coalesce((select jsonb_agg(to_jsonb(c) order by c.created_at desc) from etytomic_mentorship_private.connections c where c.owner_id=uid or (c.mentor_id=uid and c.status='accepted' and etytomic_billing_private.has_premium(c.owner_id)) or (c.status='pending' and c.expires_at>now() and c.mentor_email=verified_email)),'[]'::jsonb),
   'shares',coalesce((select jsonb_agg(to_jsonb(s) order by s.assessed_at desc) from etytomic_mentorship_private.shares s join etytomic_mentorship_private.connections c on c.id=s.connection_id where c.status='accepted' and (c.owner_id=uid or (c.mentor_id=uid and etytomic_billing_private.has_premium(c.owner_id)))),'[]'::jsonb),
   'feedback',coalesce((select jsonb_agg(to_jsonb(f) order by f.created_at) from etytomic_mentorship_private.feedback f join etytomic_mentorship_private.shares s on s.id=f.share_id join etytomic_mentorship_private.connections c on c.id=s.connection_id where c.status='accepted' and (c.owner_id=uid or (c.mentor_id=uid and etytomic_billing_private.has_premium(c.owner_id)))),'[]'::jsonb));
 end if;
 if action='invite' then
  if not etytomic_billing_private.has_premium(uid) then raise exception 'Premium required'; end if;
  email_value=lower(trim(payload->>'email'));label_value=trim(payload->>'label');
  if email_value is null or email_value !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' or email_value=verified_email or length(email_value)>254 then raise exception 'Valid other email required'; end if;
  if label_value is null or length(label_value) not between 1 and 80 then raise exception 'Display name required'; end if;
  insert into etytomic_mentorship_private.connections(owner_id,mentor_email,label) values(uid,email_value,label_value) returning id into cid;
  return jsonb_build_object('connection_id',cid);
 end if;
 cid=(payload->>'connection_id')::uuid;
 select * into conn from etytomic_mentorship_private.connections where id=cid for update;
 if not found then raise exception 'Connection unavailable'; end if;
 if action='accept' then
  if conn.status<>'pending' or conn.expires_at<=now() or conn.mentor_email<>verified_email or conn.owner_id=uid then raise exception 'Invitation unavailable'; end if;
  update etytomic_mentorship_private.connections set mentor_id=uid,status='accepted' where id=cid;
  return jsonb_build_object('accepted',true);
 end if;
 if action='revoke' then
  if conn.owner_id<>uid and conn.mentor_id is distinct from uid then raise exception 'Connection unavailable'; end if;
  update etytomic_mentorship_private.connections set status='revoked' where id=cid;
  delete from etytomic_mentorship_private.shares where connection_id=cid;
  return jsonb_build_object('revoked',true);
 end if;
 if conn.status<>'accepted' then raise exception 'Active accepted connection required'; end if;
 if action='remove' then
  if conn.owner_id<>uid then raise exception 'Owner required'; end if;
  delete from etytomic_mentorship_private.shares where id=(payload->>'share_id')::uuid and connection_id=cid;
  return jsonb_build_object('removed',true);
 end if;
 if action='feedback' then
  if conn.mentor_id is distinct from uid or not etytomic_billing_private.has_premium(conn.owner_id) then raise exception 'Mentor access required'; end if;
  sid=(payload->>'share_id')::uuid;
  if not exists(select 1 from etytomic_mentorship_private.shares where id=sid and connection_id=cid) then raise exception 'Shared assessment required'; end if;
  if payload->>'body' is null or length(trim(payload->>'body')) not between 1 and 2000 then raise exception 'Note must contain 1 to 2000 characters'; end if;
  insert into etytomic_mentorship_private.feedback(share_id,author_id,body) values(sid,uid,trim(payload->>'body'));
  return jsonb_build_object('saved',true);
 end if;
 if action='share' then
  if conn.owner_id<>uid or not etytomic_billing_private.has_premium(uid) then raise exception 'Premium owner required'; end if;
  if (payload->>'consent') is distinct from 'true' then raise exception 'Consent required'; end if;
  select * into result from public.assessment_results where id=(payload->>'result_id')::uuid and user_id=uid;
  if not found then raise exception 'Own saved assessment required'; end if;
  -- Allowlist top-level fields; no answers, journals, email, IDs, or arbitrary metadata from old snapshots.
  cleaned='{}'::jsonb;
  foreach k in array array['total','resistance','spirit','soul','body'] loop
   if jsonb_typeof(result.score_snapshot->k) is distinct from 'number' or (result.score_snapshot->>k)::numeric not between 0 and 10 then raise exception 'Valid score snapshot required'; end if;
   cleaned=cleaned||jsonb_build_object(k,result.score_snapshot->k);
  end loop;
  cleaned=cleaned||jsonb_build_object('schemaVersion',1,'subScores',coalesce((select jsonb_object_agg(key,value) from jsonb_each(case when jsonb_typeof(result.score_snapshot->'subScores')='object' then result.score_snapshot->'subScores' else '{}'::jsonb end) where key=any(array['Connection to God','Conviction','Desire for Righteousness','Surrender','Thought Life','Emotional Stability','Identity and Humility','Relationships','Physical Health','Discipline','Self-Control']) and case when jsonb_typeof(value)='number' then (value#>>'{}')::numeric between 0 and 10 else false end),'{}'::jsonb));
  foreach k in array array['selectedSubscore','profileKey','profileVersion'] loop
   if jsonb_typeof(result.score_snapshot->k) in('string','number') and length(result.score_snapshot->>k)<150 then cleaned=cleaned||jsonb_build_object(k,result.score_snapshot->k);end if;
  end loop;
  answer_data=null;
  if (payload->>'include_answers')='true' then
   if (payload->>'answer_consent') is distinct from 'true' then raise exception 'Separate answer consent required'; end if;
   if jsonb_typeof(payload->'answers')<>'object' then raise exception 'Original answers required'; end if;
   select count(*) into count_valid from etytomic_mentorship_private.questions q where jsonb_typeof(payload->'answers'->q.id)='number' and (payload->'answers'->>q.id)~'^(10|[1-9])$';
   if count_valid<>44 or (select count(*) from jsonb_object_keys(payload->'answers'))<>44 then raise exception 'Exactly 44 valid responses required'; end if;
   select avg(case when q.domain='spirit' then case when q.reverse_scored then 11-(payload->'answers'->>q.id)::numeric else (payload->'answers'->>q.id)::numeric end end) spirit,
    avg(case when q.domain='soul' then case when q.reverse_scored then 11-(payload->'answers'->>q.id)::numeric else (payload->'answers'->>q.id)::numeric end end) soul,
    avg(case when q.domain='body' then case when q.reverse_scored then 11-(payload->'answers'->>q.id)::numeric else (payload->'answers'->>q.id)::numeric end end) body
   into calculated from etytomic_mentorship_private.questions q;
   if abs(calculated.spirit-(cleaned->>'spirit')::numeric)>.0001 or abs(calculated.soul-(cleaned->>'soul')::numeric)>.0001 or abs(calculated.body-(cleaned->>'body')::numeric)>.0001 or abs(.5*calculated.spirit+.3*calculated.soul+.2*calculated.body-(cleaned->>'total')::numeric)>.0001 or abs(10-(.5*calculated.spirit+.3*calculated.soul+.2*calculated.body)-(cleaned->>'resistance')::numeric)>.0001 then raise exception 'Answers do not match saved scores';end if;
   answer_data=payload->'answers';
  end if;
  insert into etytomic_mentorship_private.shares(connection_id,result_id,assessed_at,score_snapshot,answers,answer_consented_at)
   values(cid,result.id,result.created_at,cleaned,answer_data,case when answer_data is not null then now() else null end)
   on conflict(connection_id,result_id) do update set score_snapshot=excluded.score_snapshot,answers=excluded.answers,consented_at=now(),answer_consented_at=excluded.answer_consented_at returning id into sid;
  return jsonb_build_object('share_id',sid);
 end if;
 raise exception 'Unknown action';
end $$;
revoke all on function etytomic_mentorship_private.dashboard(text,jsonb) from public,anon,authenticated;
grant usage on schema etytomic_mentorship_private to authenticated;
grant execute on function etytomic_mentorship_private.dashboard(text,jsonb) to authenticated;
create function public.mentorship_dashboard(action text,payload jsonb default '{}'::jsonb)
returns jsonb language sql security invoker set search_path='' as $$ select etytomic_mentorship_private.dashboard(action,payload); $$;
revoke all on function public.mentorship_dashboard(text,jsonb) from public,anon,authenticated;
grant execute on function public.mentorship_dashboard(text,jsonb) to authenticated;
commit;

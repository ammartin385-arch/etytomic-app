-- Shared mentorship growth plans. Additive; preserves existing assessments and billing.
-- Requires the existing linked-mentorship and unified Premium schemas.
begin;
create table etytomic_mentorship_private.growth_plans (
 id uuid primary key default gen_random_uuid(),
 connection_id uuid not null references etytomic_mentorship_private.connections(id) on delete cascade,
 focus text not null check(char_length(focus) between 1 and 120),
 next_step text not null check(char_length(next_step) between 1 and 600),
 follow_up_on date not null,
 proposed_by uuid not null references auth.users(id) on delete cascade,
 accepted_by uuid references auth.users(id) on delete cascade,
 status text not null default 'proposed' check(status in ('proposed','active','completed','closed')),
 version integer not null default 1 check(version>0),
 consent_version text not null default 'shared-growth-plan-v1',
 proposed_at timestamptz not null default now(),
 accepted_at timestamptz, completed_at timestamptz, closed_at timestamptz,
 closed_by uuid references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now(),
 check(accepted_by is null or accepted_by<>proposed_by),
 check((accepted_by is null)=(accepted_at is null))
);
create unique index mentorship_one_open_growth_plan on etytomic_mentorship_private.growth_plans(connection_id) where status in ('proposed','active');
create index mentorship_growth_plans_connection on etytomic_mentorship_private.growth_plans(connection_id,created_at);
create index mentorship_growth_plans_proposer on etytomic_mentorship_private.growth_plans(proposed_by);
create index mentorship_growth_plans_acceptor on etytomic_mentorship_private.growth_plans(accepted_by);
create index mentorship_growth_plans_closer on etytomic_mentorship_private.growth_plans(closed_by);
create table etytomic_mentorship_private.growth_plan_updates (
 id uuid primary key default gen_random_uuid(),
 plan_id uuid not null references etytomic_mentorship_private.growth_plans(id) on delete cascade,
 author_id uuid not null references auth.users(id) on delete cascade,
 kind text not null check(kind in ('practicing','needs_support','ready_to_discuss','encouragement')),
 body text not null check(char_length(body) between 1 and 1000),
 created_at timestamptz not null default now()
);
create index mentorship_growth_updates_plan on etytomic_mentorship_private.growth_plan_updates(plan_id,created_at);
create index mentorship_growth_updates_author on etytomic_mentorship_private.growth_plan_updates(author_id);
alter table etytomic_mentorship_private.growth_plans enable row level security;
alter table etytomic_mentorship_private.growth_plan_updates enable row level security;
revoke all on etytomic_mentorship_private.growth_plans,etytomic_mentorship_private.growth_plan_updates from public,anon,authenticated;

-- Revocation is atomic with the existing connection update, including old clients.
create function etytomic_mentorship_private.clear_revoked_growth_plans()
returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.status='revoked' and old.status is distinct from 'revoked' then
  delete from etytomic_mentorship_private.growth_plans where connection_id=new.id;
 end if;
 return new;
end $$;
revoke all on function etytomic_mentorship_private.clear_revoked_growth_plans() from public,anon,authenticated;
create trigger mentorship_clear_revoked_growth_plans after update of status on etytomic_mentorship_private.connections
for each row execute function etytomic_mentorship_private.clear_revoked_growth_plans();

-- Narrow privileged boundary for already-linked, verified participants only.
-- No user-metadata roles, emails from payloads or direct table grants are trusted.
create function etytomic_mentorship_private.growth_plan_service(action text,payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 uid uuid:=auth.uid(); cid uuid; pid uuid; expected integer;
 conn etytomic_mentorship_private.connections%rowtype;
 plan etytomic_mentorship_private.growth_plans%rowtype;
 focus_value text; step_value text; follow_value date; body_value text; kind_value text;
begin
 if uid is null or not exists(select 1 from auth.users where id=uid and email_confirmed_at is not null)
  or not exists(select 1 from auth.sessions where id=(auth.jwt()->>'session_id')::uuid and user_id=uid)
 then raise exception 'Verified active session required'; end if;
 if payload is null or jsonb_typeof(payload) is distinct from 'object' then raise exception 'Invalid payload'; end if;
 if action='load' then
  return jsonb_build_object('user_id',uid,
   'plans',coalesce((select jsonb_agg(to_jsonb(p) order by p.created_at desc) from etytomic_mentorship_private.growth_plans p join etytomic_mentorship_private.connections c on c.id=p.connection_id
    where c.status='accepted' and (c.owner_id=uid or (c.mentor_id=uid and etytomic_billing_private.has_premium(c.owner_id)))),'[]'::jsonb),
   'updates',coalesce((select jsonb_agg(to_jsonb(u) order by u.created_at) from etytomic_mentorship_private.growth_plan_updates u join etytomic_mentorship_private.growth_plans p on p.id=u.plan_id join etytomic_mentorship_private.connections c on c.id=p.connection_id
    where c.status='accepted' and (c.owner_id=uid or (c.mentor_id=uid and etytomic_billing_private.has_premium(c.owner_id)))),'[]'::jsonb));
 end if;
 if action not in ('propose','accept','check_in','complete','close') or action is null then raise exception 'Unknown action'; end if;
 cid=(payload->>'connection_id')::uuid;
 -- Serialize plan actions with existing revocation actions on the same connection.
 select * into conn from etytomic_mentorship_private.connections where id=cid for update;
 if not found or conn.status<>'accepted' or (conn.owner_id<>uid and conn.mentor_id is distinct from uid) then raise exception 'Connection unavailable'; end if;
 if not etytomic_billing_private.has_premium(conn.owner_id) and not(action='close' and conn.owner_id=uid) then raise exception 'Premium required'; end if;
 if action='propose' then
  if payload->'consent' is distinct from 'true'::jsonb then raise exception 'Proposal sharing consent required'; end if;
  if jsonb_typeof(payload->'focus') is distinct from 'string' or jsonb_typeof(payload->'next_step') is distinct from 'string' or jsonb_typeof(payload->'follow_up_on') is distinct from 'string' then raise exception 'Valid plan fields required'; end if;
  focus_value=trim(payload->>'focus');step_value=trim(payload->>'next_step');
  if char_length(focus_value) not between 1 and 120 or char_length(step_value) not between 1 and 600 then raise exception 'Plan text is outside allowed limits'; end if;
  if payload->>'follow_up_on' !~ '^\d{4}-\d{2}-\d{2}$' then raise exception 'Valid follow-up date required'; end if;
  follow_value=(payload->>'follow_up_on')::date;
  -- One-day tolerance accommodates local calendar dates around UTC midnight.
  if follow_value<current_date-1 or follow_value>current_date+367 then raise exception 'Follow-up date must be within the next year'; end if;
  if exists(select 1 from etytomic_mentorship_private.growth_plans where connection_id=cid and status in('proposed','active')) then raise exception 'An open plan already exists'; end if;
  insert into etytomic_mentorship_private.growth_plans(connection_id,focus,next_step,follow_up_on,proposed_by)
   values(cid,focus_value,step_value,follow_value,uid) returning id into pid;
  return jsonb_build_object('plan_id',pid);
 end if;
 pid=(payload->>'plan_id')::uuid;
 select * into plan from etytomic_mentorship_private.growth_plans where id=pid and connection_id=cid for update;
 if not found then raise exception 'Plan unavailable'; end if;
 if jsonb_typeof(payload->'expected_version') is distinct from 'number' or payload->>'expected_version' !~ '^[1-9][0-9]*$' then raise exception 'Plan version required'; end if;
 expected=(payload->>'expected_version')::integer;
 if plan.version<>expected then raise exception 'Plan changed; refresh first'; end if;
 if plan.status not in ('proposed','active') then raise exception 'Plan has ended'; end if;
 if action='accept' then
  if plan.status<>'proposed' or plan.proposed_by=uid or payload->'consent' is distinct from 'true'::jsonb then raise exception 'Other participant agreement required'; end if;
  update etytomic_mentorship_private.growth_plans set status='active',accepted_by=uid,accepted_at=now(),updated_at=now(),version=version+1 where id=pid;
 elsif action='check_in' then
  if plan.status<>'active' then raise exception 'Agreed active plan required'; end if;
  if jsonb_typeof(payload->'body') is distinct from 'string' or jsonb_typeof(payload->'kind') is distinct from 'string' then raise exception 'Valid update required'; end if;
  body_value=trim(payload->>'body');kind_value=payload->>'kind';
  if char_length(body_value) not between 1 and 1000 then raise exception 'Update must contain 1 to 1000 characters'; end if;
  if (uid=conn.owner_id and kind_value not in ('practicing','needs_support','ready_to_discuss')) or (uid=conn.mentor_id and kind_value<>'encouragement') then raise exception 'Update type not permitted'; end if;
  insert into etytomic_mentorship_private.growth_plan_updates(plan_id,author_id,kind,body) values(pid,uid,kind_value,body_value);
  update etytomic_mentorship_private.growth_plans set version=version+1,updated_at=now() where id=pid;
 elsif action='complete' then
  if plan.status<>'active' or uid<>conn.owner_id then raise exception 'Mentee completes an active step'; end if;
  update etytomic_mentorship_private.growth_plans set status='completed',completed_at=now(),updated_at=now(),version=version+1 where id=pid;
 elsif action='close' then
  update etytomic_mentorship_private.growth_plans set status='closed',closed_at=now(),closed_by=uid,updated_at=now(),version=version+1 where id=pid;
 end if;
 return jsonb_build_object('updated',true);
end $$;
revoke all on function etytomic_mentorship_private.growth_plan_service(text,jsonb) from public,anon,authenticated;
grant execute on function etytomic_mentorship_private.growth_plan_service(text,jsonb) to authenticated;
create function public.mentorship_growth_plans(action text,payload jsonb default '{}'::jsonb)
returns jsonb language sql security invoker set search_path='' as $$ select etytomic_mentorship_private.growth_plan_service(action,payload); $$;
revoke all on function public.mentorship_growth_plans(text,jsonb) from public,anon,authenticated;
grant execute on function public.mentorship_growth_plans(text,jsonb) to authenticated;
notify pgrst, 'reload schema';
commit;

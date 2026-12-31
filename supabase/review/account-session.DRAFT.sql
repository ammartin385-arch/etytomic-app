-- Release staging first. No changes to user values or existing table policies.
begin;
create schema if not exists etytomic_account_private;
revoke all on schema etytomic_account_private from public,anon,authenticated;
create or replace function etytomic_account_private.session_active()
returns boolean language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and exists(
  select 1 from auth.sessions s join auth.users u on u.id=s.user_id
  where s.user_id=auth.uid() and s.id=(auth.jwt()->>'session_id')::uuid
   and u.email_confirmed_at is not null
 );
$$;
revoke all on function etytomic_account_private.session_active() from public,anon,authenticated;
grant usage on schema etytomic_account_private to authenticated;
grant execute on function etytomic_account_private.session_active() to authenticated;
create or replace function public.account_session_active()
returns boolean language sql stable security invoker set search_path='' as $$
 select etytomic_account_private.session_active();
$$;
revoke all on function public.account_session_active() from public,anon,authenticated;
grant execute on function public.account_session_active() to authenticated;
commit;

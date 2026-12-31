-- Applied to production with explicit user approval on 2026-12-29.
-- Permissions only; does not change subscription values or Stripe records.
begin;
do $$
begin
 if to_regclass('public.profiles') is null then raise exception 'Expected profiles table is absent'; end if;
 if not exists(select 1 from information_schema.columns where table_schema='public' and table_name='profiles' and column_name='full_name') then raise exception 'Expected full_name field is absent; review schema before applying'; end if;
end $$;
-- RLS ownership alone does not restrict which fields the owner can change.
revoke insert,update on public.profiles from public,anon,authenticated;
do $$
declare col record;
begin
 for col in select column_name from information_schema.columns where table_schema='public' and table_name='profiles' loop
  execute format('revoke insert (%I), update (%I) on public.profiles from public, anon, authenticated',col.column_name,col.column_name);
 end loop;
end $$;
grant select on public.profiles to authenticated;
grant update(full_name, weekly_reminders_enabled, reminder_email, reminder_day, timezone, updated_at) on public.profiles to authenticated;
alter table public.profiles enable row level security;
drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile" on public.profiles for update to authenticated using(auth.uid()=id) with check(auth.uid()=id);
revoke execute on function public.handle_new_user_profile() from public,anon,authenticated;
-- Revoking direct invocation does not prevent PostgreSQL from firing its existing trigger.
-- The existing SECURITY DEFINER signup trigger and service-role Stripe webhook remain the writers for privileged fields.
commit;

-- Release staging first. Stripe profile values are never modified by Apple billing.
begin;
create schema etytomic_billing_private;
revoke all on schema etytomic_billing_private from public,anon,authenticated;
create table etytomic_billing_private.configuration(singleton boolean primary key default true check(singleton),environment text not null check(environment in('Production','Sandbox')));
insert into etytomic_billing_private.configuration values(true,'Production');
create table etytomic_billing_private.apple_entitlements(
 environment text not null check(environment in('Production','Sandbox')),
 original_transaction_id text not null,transaction_id text not null,
 user_id uuid not null references auth.users(id) on delete cascade,
 product_id text not null check(product_id='com.etytomic.alignment.premium.monthly'),
 expires_at timestamptz not null,revoked_at timestamptz,signed_at timestamptz not null,
 primary key(environment,original_transaction_id)
);
create index apple_entitlements_owner on etytomic_billing_private.apple_entitlements(user_id,expires_at);
alter table etytomic_billing_private.configuration enable row level security;
alter table etytomic_billing_private.apple_entitlements enable row level security;
revoke all on all tables in schema etytomic_billing_private from public,anon,authenticated;
create function etytomic_billing_private.has_premium(account_id uuid)
returns boolean language sql stable security invoker set search_path='' as $$
 select exists(select 1 from public.profiles where id=account_id and subscription_status='active')
 or exists(select 1 from etytomic_billing_private.apple_entitlements e
 join etytomic_billing_private.configuration c on c.environment=e.environment
 where e.user_id=account_id and e.revoked_at is null and e.expires_at>now());
$$;
revoke all on function etytomic_billing_private.has_premium(uuid) from public,anon,authenticated;
create function etytomic_billing_private.premium_access()
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare uid uuid:=auth.uid();
begin
 if uid is null or not etytomic_account_private.session_active() then raise exception 'Active verified session required';end if;
 return jsonb_build_object('premium',etytomic_billing_private.has_premium(uid),
 'website_subscription',exists(select 1 from public.profiles where id=uid and subscription_status='active'),
 'apple_subscription',exists(select 1 from etytomic_billing_private.apple_entitlements e join etytomic_billing_private.configuration c on c.environment=e.environment where e.user_id=uid and e.revoked_at is null and e.expires_at>now()));
end;$$;
revoke all on function etytomic_billing_private.premium_access() from public,anon,authenticated;
grant usage on schema etytomic_billing_private to authenticated;
grant execute on function etytomic_billing_private.premium_access() to authenticated;
create function public.premium_access() returns jsonb language sql stable security invoker set search_path='' as $$select etytomic_billing_private.premium_access();$$;
revoke all on function public.premium_access() from public,anon,authenticated;
grant execute on function public.premium_access() to authenticated;
-- Only the backend using Apple's signed-data verifier can write entitlements.
create function etytomic_billing_private.record_apple(payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare existing uuid;affected integer;
begin
 if payload->>'environment'<>(select environment from etytomic_billing_private.configuration) then raise exception 'Wrong App Store environment';end if;
 select user_id into existing from etytomic_billing_private.apple_entitlements where environment=payload->>'environment' and original_transaction_id=payload->>'original_transaction_id';
 if existing is not null and existing<>(payload->>'user_id')::uuid then raise exception 'Purchase already belongs to another account';end if;
 insert into etytomic_billing_private.apple_entitlements as current(environment,original_transaction_id,transaction_id,user_id,product_id,expires_at,revoked_at,signed_at)
 values(payload->>'environment',payload->>'original_transaction_id',payload->>'transaction_id',(payload->>'user_id')::uuid,payload->>'product_id',(payload->>'expires_at')::timestamptz,(payload->>'revoked_at')::timestamptz,(payload->>'signed_at')::timestamptz)
 on conflict(environment,original_transaction_id) do update set transaction_id=excluded.transaction_id,expires_at=excluded.expires_at,revoked_at=excluded.revoked_at,signed_at=excluded.signed_at
 where current.user_id=excluded.user_id and excluded.signed_at>=current.signed_at;
 get diagnostics affected=row_count;
 if affected=0 and not exists(select 1 from etytomic_billing_private.apple_entitlements where environment=payload->>'environment' and original_transaction_id=payload->>'original_transaction_id' and user_id=(payload->>'user_id')::uuid) then raise exception 'Purchase account mismatch';end if;
 return jsonb_build_object('recorded',true,'userId',payload->>'user_id','transactionId',payload->>'transaction_id');
end;$$;
revoke all on function etytomic_billing_private.record_apple(jsonb) from public,anon,authenticated;
grant usage on schema etytomic_billing_private to service_role;
grant execute on function etytomic_billing_private.record_apple(jsonb) to service_role;
create function public.record_apple_entitlement(payload jsonb) returns jsonb language sql security invoker set search_path='' as $$select etytomic_billing_private.record_apple(payload);$$;
revoke all on function public.record_apple_entitlement(jsonb) from public,anon,authenticated;
grant execute on function public.record_apple_entitlement(jsonb) to service_role;
commit;

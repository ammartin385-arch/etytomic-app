-- Additive release migration. Sandbox on production is restricted to designated review accounts.
begin;
create table etytomic_billing_private.review_accounts(user_id uuid primary key references auth.users(id) on delete cascade);
alter table etytomic_billing_private.review_accounts enable row level security;
revoke all on etytomic_billing_private.review_accounts from public,anon,authenticated;
create function etytomic_billing_private.environment_allowed(account_id uuid,purchase_environment text)
returns boolean language sql stable security invoker set search_path='' as $$
 select exists(select 1 from etytomic_billing_private.configuration c where c.environment=purchase_environment)
 or (purchase_environment='Sandbox' and exists(select 1 from etytomic_billing_private.review_accounts r where r.user_id=account_id));
$$;
revoke all on function etytomic_billing_private.environment_allowed(uuid,text) from public,anon,authenticated;
create or replace function etytomic_billing_private.has_premium(account_id uuid)
returns boolean language sql stable security invoker set search_path='' as $$
 select exists(select 1 from public.profiles where id=account_id and subscription_status='active')
 or exists(select 1 from etytomic_billing_private.apple_entitlements e

 where etytomic_billing_private.environment_allowed(e.user_id,e.environment) and e.user_id=account_id and e.revoked_at is null and e.expires_at>now());
$$;
create or replace function etytomic_billing_private.premium_access()
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare uid uuid:=auth.uid();
begin
 if uid is null or not etytomic_account_private.session_active() then raise exception 'Active verified session required';end if;
 return jsonb_build_object('premium',etytomic_billing_private.has_premium(uid),
 'website_subscription',exists(select 1 from public.profiles where id=uid and subscription_status='active'),
 'apple_subscription',exists(select 1 from etytomic_billing_private.apple_entitlements e where etytomic_billing_private.environment_allowed(e.user_id,e.environment) and e.user_id=uid and e.revoked_at is null and e.expires_at>now()));
end;$$;
create or replace function etytomic_billing_private.record_apple(payload jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare existing uuid;affected integer;
begin
 if not etytomic_billing_private.environment_allowed((payload->>'user_id')::uuid,payload->>'environment') then raise exception 'Wrong App Store environment';end if;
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
commit;

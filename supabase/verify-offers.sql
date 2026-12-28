-- Run after setup in Supabase SQL Editor as the project owner.
-- The test rows use reserved negative IDs and are rolled back.
begin;

insert into public.offers (id, title, description, status, starts_on, ends_on)
overriding system value
select id, 'Milir setup check', 'Temporary offer', status, today + first_day, today + last_day
from (values
  (-101, 'published',  0,  0),
  (-102, 'draft',     -1,  1),
  (-103, 'published',  1,  2),
  (-104, 'published', -2, -1),
  (-105, 'paused',    -1,  1),
  (-106, 'archived',  -1,  1)
) as cases(id, status, first_day, last_day)
cross join (select (now() at time zone 'Asia/Colombo')::date as today) as clock;

set local role anon;
do $$
begin
  if (select array_agg(id) from public.offers where id < 0) is distinct from array[-101]
     or (select array_agg(id) from public.live_offers where id < 0) is distinct from array[-101] then
    raise exception 'Unexpected public offer visibility';
  end if;
  if has_table_privilege('public.offers', 'DELETE')
     or has_any_column_privilege('public.offers', 'UPDATE,INSERT') then
    raise exception 'Visitor role has write permissions';
  end if;
end
$$;
reset role;

-- Emulate an authenticated account with no staff membership.
select set_config('request.jwt.claim.sub', gen_random_uuid()::text, true);
set local role authenticated;
do $$
begin
  if (select array_agg(id) from public.offers where id < 0) is distinct from array[-101] then
    raise exception 'Unexpected non-staff offer visibility';
  end if;
  update public.offers set title = 'Unauthorised edit' where id = -101;
  if found then raise exception 'Non-staff user changed an offer'; end if;
  begin
    insert into public.offer_admins(user_id) values (auth.uid());
    raise exception 'Non-staff user granted themselves access';
  exception when insufficient_privilege then null;
  end;
end
$$;
reset role;

-- Use a registered staff member just for this transaction.
do $$
declare
  staff_id uuid := (select user_id from public.offer_admins limit 1);
begin
  if staff_id is null then raise exception 'Register the first admin before running this check.'; end if;
  perform set_config('request.jwt.claim.sub', staff_id::text, true);
end
$$;
set local role authenticated;
do $$
begin
  if (select count(*) from public.offers where id < 0) <> 6 then
    raise exception 'Staff cannot see all offers';
  end if;
  update public.offers set status = 'paused' where id = -101;
  if not found or exists (select 1 from public.live_offers where id < 0) then
    raise exception 'Pausing an offer did not remove it from the public view';
  end if;
end
$$;
rollback;

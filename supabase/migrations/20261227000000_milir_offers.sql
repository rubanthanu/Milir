-- Milir Design offer setup. Run once in a new Supabase project.
-- First create the private offer-artwork bucket as described in docs/supabase.md.
begin;

do $$
begin
  if not exists (
    select 1 from storage.buckets
    where id = 'offer-artwork' and public is false
  ) then
    raise exception 'Create a private Storage bucket called offer-artwork before running this migration.';
  end if;
end
$$;

-- Only a project owner in SQL Editor manages staff membership.
create table public.offer_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.offer_admins enable row level security;
revoke all on public.offer_admins from public, anon, authenticated;
grant select on public.offer_admins to authenticated;

create policy "Staff can check their own membership"
on public.offer_admins for select to authenticated
using (user_id = (select auth.uid()));

-- Use the ID for permanent links and the MD-001 reference in WhatsApp drafts.
-- Keep private staff notes and customer information out of this table.
create table public.offers (
  id integer generated always as identity primary key,
  title text not null check (length(btrim(title)) between 1 and 100),
  description text not null check (length(btrim(description)) between 1 and 1000),
  price_lkr integer check (price_lkr > 0),
  service_id text check (service_id ~ '^[a-z][a-z0-9-]{0,49}$'),
  artwork_path text unique check (artwork_path ~ '^[a-zA-Z0-9_-]{1,120}[.](jpg|jpeg|png|webp)$'),
  status text not null default 'draft'
    check (status in ('draft', 'published', 'paused', 'archived')),
  starts_on date not null,
  ends_on date not null,
  featured_at timestamptz,
  created_at timestamptz not null default now(),
  check (ends_on >= starts_on)
);

alter table public.offers enable row level security;
revoke all on public.offers from public, anon, authenticated;
grant select on public.offers to anon, authenticated;
grant insert (title, description, price_lkr, service_id, artwork_path, status,
              starts_on, ends_on, featured_at),
      update (title, description, price_lkr, service_id, artwork_path, status,
              starts_on, ends_on, featured_at)
on public.offers to authenticated;

-- Dates are inclusive. Scheduled and expired offers need no background job.
create policy "Visitors read current offers"
on public.offers for select to anon, authenticated
using (
  status = 'published'
  and (now() at time zone 'Asia/Colombo')::date between starts_on and ends_on
);

-- The column grants above permit archiving but no hard deletes through the app.
create policy "Milir staff manage offers"
on public.offers for all to authenticated
using (exists (select 1 from public.offer_admins where user_id = (select auth.uid())))
with check (exists (select 1 from public.offer_admins where user_id = (select auth.uid())));

-- Even a signed-in editor only sees live campaigns on the customer page.
create view public.live_offers with (security_invoker = true) as
select id, title, description, price_lkr, service_id, artwork_path,
       starts_on, ends_on, featured_at
from public.offers
where status = 'published'
  and (now() at time zone 'Asia/Colombo')::date between starts_on and ends_on;

revoke all on public.live_offers from public, anon, authenticated;
grant select on public.live_offers to anon, authenticated;

-- The offers table's read policy also controls visibility of its linked files.
create policy "Read posters for visible Milir offers"
on storage.objects for select to anon, authenticated
using (
  bucket_id = 'offer-artwork'
  and exists (select 1 from public.offers o where o.artwork_path = storage.objects.name)
);

create policy "Milir staff can preview unlinked artwork"
on storage.objects for select to authenticated
using (
  bucket_id = 'offer-artwork'
  and exists (select 1 from public.offer_admins where user_id = (select auth.uid()))
);

-- Use a fresh file name on replacement. Never overwrite a published image.
create policy "Milir staff upload posters"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'offer-artwork'
  and name ~ '^[a-zA-Z0-9_-]{1,120}[.](jpg|jpeg|png|webp)$'
  and exists (select 1 from public.offer_admins where user_id = (select auth.uid()))
);

create policy "Milir staff remove unlinked posters"
on storage.objects for delete to authenticated
using (
  bucket_id = 'offer-artwork'
  and exists (select 1 from public.offer_admins where user_id = (select auth.uid()))
  and not exists (select 1 from public.offers o where o.artwork_path = storage.objects.name)
);

commit;

-- HACKTIVATORS public events backend (Supabase / PostgreSQL)
-- Run this in Supabase SQL Editor. Public visitors can read published events;
-- only authenticated users listed in site_admins can create or edit them.

create table if not exists public.site_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title_en text not null,
  title_ar text not null,
  summary_en text not null default '',
  summary_ar text not null default '',
  date date,
  time_en text,
  time_ar text,
  location_en text not null default 'To be announced',
  location_ar text not null default 'سيتم الإعلان لاحقًا',
  category_en text not null default 'Community Event',
  category_ar text not null default 'فعالية مجتمعية',
  status text not null default 'announced' check (status in ('announced', 'registration-open', 'completed', 'cancelled')),
  registration_url text,
  image text,
  featured boolean not null default false,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists events_published_date_idx on public.events (published, date desc);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists events_set_updated_at on public.events;
create trigger events_set_updated_at
before update on public.events
for each row execute function public.set_updated_at();

alter table public.site_admins enable row level security;
alter table public.events enable row level security;

drop policy if exists "Admins can read their own admin record" on public.site_admins;
create policy "Admins can read their own admin record"
on public.site_admins for select to authenticated
using (user_id = auth.uid());

drop policy if exists "Anyone can read published events" on public.events;
create policy "Anyone can read published events"
on public.events for select to anon, authenticated
using (published = true or exists (
  select 1 from public.site_admins where site_admins.user_id = auth.uid()
));

drop policy if exists "Admins can insert events" on public.events;
create policy "Admins can insert events"
on public.events for insert to authenticated
with check (exists (select 1 from public.site_admins where site_admins.user_id = auth.uid()));

drop policy if exists "Admins can update events" on public.events;
create policy "Admins can update events"
on public.events for update to authenticated
using (exists (select 1 from public.site_admins where site_admins.user_id = auth.uid()))
with check (exists (select 1 from public.site_admins where site_admins.user_id = auth.uid()));

drop policy if exists "Admins can delete events" on public.events;
create policy "Admins can delete events"
on public.events for delete to authenticated
using (exists (select 1 from public.site_admins where site_admins.user_id = auth.uid()));

-- After creating your Supabase Auth account, add your user UUID as the first admin:
-- insert into public.site_admins (user_id) values ('YOUR-AUTH-USER-UUID');

grant select on public.events to anon, authenticated;
grant insert, update, delete on public.events to authenticated;
grant select on public.site_admins to authenticated;

-- Demo records based on the information currently supplied.
-- The two past-event titles, summaries and locations are placeholders until confirmed.
insert into public.events (
  slug, title_en, title_ar, summary_en, summary_ar, date,
  location_en, location_ar, category_en, category_ar, status, image, featured, published
) values
(
  'hacktivators-activity-november-27', 'HACKTIVATORS Community Activity', 'فعالية من HACKTIVATORS',
  'One of the community activities. Full story, venue and photos can be added when confirmed.',
  'واحدة من فعاليات المجتمع. نقدر نضيف تفاصيل اليوم والمكان والصور لما تتأكد.', '2026-11-27',
  'Details to be added', 'التفاصيل هتتضاف', 'Community Activity', 'نشاط مجتمعي', 'completed',
  '/assets/event-summit-preview.webp', false, true
),
(
  'hacktivators-activity-october-24', 'HACKTIVATORS Community Activity', 'فعالية من HACKTIVATORS',
  'Another step in our journey. Full story, venue and photos can be added when confirmed.',
  'خطوة تانية في رحلتنا. نقدر نضيف تفاصيل اليوم والمكان والصور لما تتأكد.', '2026-10-24',
  'Details to be added', 'التفاصيل هتتضاف', 'Community Activity', 'نشاط مجتمعي', 'completed',
  '/assets/story-city.webp', false, true
),
(
  'hacktivators-next-chapter', 'The Next HACKTIVATORS Chapter', 'الفصل الجاي من HACKTIVATORS',
  'A new experience is taking shape. Follow our channels for the announcement.',
  'في تجربة جديدة بتتجهز. تابعونا عشان تكونوا أول ناس تعرفوا تفاصيلها.', null,
  'To be announced', 'سيتم الإعلان لاحقًا', 'Upcoming Community Event', 'فعالية مجتمعية قادمة', 'announced',
  '/assets/event-summit-preview.webp', true, true
)
on conflict (slug) do update set
  title_en = excluded.title_en,
  title_ar = excluded.title_ar,
  summary_en = excluded.summary_en,
  summary_ar = excluded.summary_ar,
  date = excluded.date,
  location_en = excluded.location_en,
  location_ar = excluded.location_ar,
  category_en = excluded.category_en,
  category_ar = excluded.category_ar,
  status = excluded.status,
  image = excluded.image,
  featured = excluded.featured,
  published = excluded.published;

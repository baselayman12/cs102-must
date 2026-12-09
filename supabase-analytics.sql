-- CS 102 - MUST IT - site analytics
-- Paste this whole file into the Supabase SQL editor and run it once.
-- Safe to run again: every statement checks before it creates or replaces.

-- 1. one row per device that ever opened the site
create table if not exists public.site_visitors (
    visitor_id text primary key,
    first_seen timestamptz not null default now(),
    last_seen  timestamptz not null default now(),
    standalone boolean not null default false
);
create index if not exists site_visitors_last_seen_idx on public.site_visitors (last_seen desc);
create index if not exists site_visitors_standalone_idx on public.site_visitors (standalone) where standalone;

-- 2. one row per page opened (append only, used for the daily bars)
create table if not exists public.site_pageviews (
    id bigserial primary key,
    visitor_id text not null,
    path text,
    standalone boolean not null default false,
    created_at timestamptz not null default now()
);
create index if not exists site_pageviews_created_idx on public.site_pageviews (created_at desc);

-- 3. lock the tables down: a stranger may write a heartbeat, never read the numbers
alter table public.site_visitors  enable row level security;
alter table public.site_pageviews enable row level security;

drop policy if exists "visitors insert" on public.site_visitors;
create policy "visitors insert" on public.site_visitors for insert to anon, authenticated with check (true);
drop policy if exists "visitors update" on public.site_visitors;
create policy "visitors update" on public.site_visitors for update to anon, authenticated using (true) with check (true);
drop policy if exists "pageviews insert" on public.site_pageviews;
create policy "pageviews insert" on public.site_pageviews for insert to anon, authenticated with check (true);
drop policy if exists "visitors read" on public.site_visitors;
create policy "visitors read" on public.site_visitors for select to authenticated using (true);
drop policy if exists "pageviews read" on public.site_pageviews;
create policy "pageviews read" on public.site_pageviews for select to authenticated using (true);

-- 4. the four headline numbers in one call (Cairo day for "today")
create or replace function public.site_stats()
returns table (online_now bigint, total_visitors bigint, installs bigint, views_today bigint)
language sql security definer set search_path = public as $$
    select
        (select count(*) from public.site_visitors where last_seen > now() - interval '2 minutes'),
        (select count(*) from public.site_visitors),
        (select count(*) from public.site_visitors where standalone),
        (select count(*) from public.site_pageviews
          where created_at >= date_trunc('day', now() at time zone 'Africa/Cairo') at time zone 'Africa/Cairo');
$$;

-- 5. visitors and page views per day for the bars
create or replace function public.site_daily_stats(days int default 7)
returns table (day date, visitors bigint, views bigint)
language sql security definer set search_path = public as $$
    select (created_at at time zone 'Africa/Cairo')::date as day,
           count(distinct visitor_id) as visitors,
           count(*) as views
    from public.site_pageviews
    where created_at >= now() - (days || ' days')::interval
    group by 1 order by 1;
$$;

-- 6. only a logged-in admin may call them
revoke all on function public.site_stats() from public;
revoke all on function public.site_daily_stats(int) from public;
grant execute on function public.site_stats() to authenticated;
grant execute on function public.site_daily_stats(int) to authenticated;

-- ---------------------------------------------------------------------------
-- Additions: the write path a visitor uses.
-- An anonymous visitor cannot read the tables, and an "insert or update" has to
-- read the row it replaces, so the heartbeat runs inside these two functions,
-- which execute with the owner's rights. Safe to run again.
-- ---------------------------------------------------------------------------
create or replace function public.touch_visitor(p_visitor_id text, p_standalone boolean default false)
returns void
language sql security definer set search_path = public as $$
    insert into public.site_visitors (visitor_id, first_seen, last_seen, standalone)
    values (p_visitor_id, now(), now(), coalesce(p_standalone, false))
    on conflict (visitor_id) do update
        set last_seen = now(),
            standalone = public.site_visitors.standalone or excluded.standalone;
$$;

create or replace function public.log_pageview(p_visitor_id text, p_path text default null, p_standalone boolean default false)
returns void
language sql security definer set search_path = public as $$
    insert into public.site_pageviews (visitor_id, path, standalone)
    values (p_visitor_id, p_path, coalesce(p_standalone, false));
$$;

revoke all on function public.touch_visitor(text, boolean) from public;
revoke all on function public.log_pageview(text, text, boolean) from public;
grant execute on function public.touch_visitor(text, boolean) to anon, authenticated;
grant execute on function public.log_pageview(text, text, boolean) to anon, authenticated;

-- the numbers stay private: only a logged-in admin session may read them
revoke execute on function public.site_stats() from anon;
revoke execute on function public.site_daily_stats(int) from anon;

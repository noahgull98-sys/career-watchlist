-- Career Watchlist — Simplified Schema (no login, single shared list for now)
-- Run the cleanup below first if you have old tables, then run everything.

-- Cleanup old tables from the auth-based version, if they exist
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();
drop table if exists status_history cascade;
drop table if exists user_job_status cascade;
drop table if exists job_postings cascade;
drop table if exists company_tags cascade;
drop table if exists tags cascade;
drop table if exists notification_settings cascade;
drop table if exists user_settings cascade;
drop table if exists companies cascade;
drop table if exists list_members cascade;
drop table if exists lists cascade;

-- One list (no login needed — just a single shared watchlist for now)
create table lists (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'My Watchlist',
  created_at timestamptz default now()
);

create table companies (
  id uuid primary key default gen_random_uuid(),
  list_id uuid references lists(id) on delete cascade not null,
  name text,
  career_page_url text not null,
  logo_url text,
  industry text,
  location text,
  work_mode text check (work_mode in ('remote', 'hybrid', 'onsite', null)),
  company_size text,
  scrape_recipe jsonb,
  recipe_status text default 'pending' check (recipe_status in ('pending', 'ok', 'needs_repair', 'manual_only')),
  status text default 'active' check (status in ('active', 'archived')),
  last_checked_at timestamptz,
  created_at timestamptz default now()
);

create table tags (
  id uuid primary key default gen_random_uuid(),
  list_id uuid references lists(id) on delete cascade not null,
  name text not null,
  unique (list_id, name)
);

create table company_tags (
  company_id uuid references companies(id) on delete cascade not null,
  tag_id uuid references tags(id) on delete cascade not null,
  primary key (company_id, tag_id)
);

create table job_postings (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete cascade not null,
  title text not null,
  description text,
  original_url text,
  date_first_seen timestamptz default now(),
  date_closed timestamptz,
  is_closed boolean default false,
  status text not null default 'new' check (
    status in ('new', 'interested', 'not_interested', 'applied', 'interviewing', 'offer', 'rejected')
  ),
  notes text,
  rating int check (rating between 1 and 5),
  viewed boolean default false
);

create table notification_settings (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references companies(id) on delete cascade not null unique,
  channel text not null default 'in_app' check (channel in ('mute', 'in_app', 'email'))
);

create table app_settings (
  id boolean primary key default true,  -- always exactly one row
  check_frequency_minutes int not null default 1440,
  constraint single_row check (id)
);

-- Seed the one list and the one settings row
insert into lists (name) values ('My Watchlist');
insert into app_settings (check_frequency_minutes) values (1440);

-- No RLS for now — the anon key has full access. Fine for a private, unshared URL;
-- we'll lock this down again once login is back.

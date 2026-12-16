-- Waysole waitlist table for Supabase (Postgres).
-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.

create table if not exists public.waitlist_signups (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  email         text not null unique
                check (char_length(email) <= 254 and email = lower(email)),
  role          text not null
                check (role in ('user', 'caregiver', 'builder', 'supporter')),
  skills        text[] not null default '{}'
                check (skills <@ array['cad', 'electronics', 'firmware', 'design', 'other']::text[]),
  portfolio_url text check (char_length(portfolio_url) <= 300),
  note          text check (char_length(note) <= 500),
  source        text not null default 'website'
);

create index if not exists waitlist_signups_role_idx
  on public.waitlist_signups (role);

-- Row Level Security on, with no policies: the public anon key can't read or
-- write this table at all. The site's API route uses the service role key on
-- the server, which bypasses RLS.
alter table public.waitlist_signups enable row level security;

-- Handy views for checking traction in the dashboard.
create or replace view public.waitlist_counts
with (security_invoker = true) as
  select role, count(*) as signups
  from public.waitlist_signups
  group by role
  order by signups desc;

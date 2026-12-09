-- dezignloop-supabase-schema.sql
-- Supabase schema for dezignloop.com — run this in the Supabase dashboard
-- (SQL Editor → New query → paste → Run). Safe to re-run: every table and
-- policy is created only when it does not exist yet.
--
-- Tables:
--   popup_leads              Exit-intent audit popup
--   book_sessions            Strategy-session booking form
--   contact_messages         Plain message form on /contact
--   questionnaire_submissions  Questionnaire form (POST /api/questionnaire,
--                            database-first with email + file fallback —
--                            mirrors the file-storage record)
--   website_ndas             NDA signing links created from the admin panel
--   admin_login_attempts     Failed admin login attempts for brute-force
--                            protection (lib/admin-login-rate-limit.ts).
--                            Service key only — no anonymous policy.
--   admin_login_logs         Every admin login attempt (success + failure)
--                            with IP, location and device
--                            (lib/admin-login-log.ts). Service key only —
--                            no anonymous policy.
--
-- Access model (matches lib/supabase-rest.ts):
--   * Row Level Security is ON for every table.
--   * Anonymous (public) users may only INSERT into the four lead tables —
--     that is how the public forms save. They can never read, update or
--     delete rows.
--   * The admin dashboard reads with the service role key, which bypasses
--     RLS entirely, so no SELECT policy is needed.
--   * website_ndas has no anonymous policy at all: only the service key
--     (admin API routes) can read or write it.
--   * admin_login_attempts has no anonymous policy at all: only the
--     service key (login route) can read or write it.
--   * admin_login_logs has no anonymous policy at all: only the
--     service key (login route + admin dashboard) can read or write it.
--
-- After running this, set these Vercel env vars (if not already set) and
-- redeploy: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
-- (or SUPABASE_SECRET_KEY), NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.

-- ---------------------------------------------------------------------------
-- popup_leads
-- ---------------------------------------------------------------------------
create table if not exists public.popup_leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  service text,
  budget text,
  time_preference text,
  -- Source tracking (Dec 9 2026): where the lead came from — classified
  -- source (paid / organic / social / referral / direct) + raw UTM,
  -- referrer and landing page. See supabase/migrations/001_add_source_tracking.sql.
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  landing_page text
);

-- ---------------------------------------------------------------------------
-- book_sessions
-- ---------------------------------------------------------------------------
create table if not exists public.book_sessions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  service text not null default 'Web Design',
  time_preference text,
  message text,
  contacted_at timestamptz,
  follow_up_count integer not null default 0,
  last_follow_up_at timestamptz,
  follow_up_notes text,
  -- Source tracking (Dec 9 2026): where the lead came from — classified
  -- source (paid / organic / social / referral / direct) + raw UTM,
  -- referrer and landing page. See supabase/migrations/001_add_source_tracking.sql.
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  landing_page text
);

-- ---------------------------------------------------------------------------
-- contact_messages
-- ---------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  service text not null default 'Web Design',
  message text,
  -- Source tracking (Dec 9 2026): where the lead came from — classified
  -- source (paid / organic / social / referral / direct) + raw UTM,
  -- referrer and landing page. See supabase/migrations/001_add_source_tracking.sql.
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  landing_page text
);

-- ---------------------------------------------------------------------------
-- questionnaire_submissions
-- ---------------------------------------------------------------------------
create table if not exists public.questionnaire_submissions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  business text,
  service text,
  budget text,
  time_preference text,
  notes text,
  -- Source tracking (Dec 9 2026): where the lead came from — classified
  -- source (paid / organic / social / referral / direct) + raw UTM,
  -- referrer and landing page. See supabase/migrations/001_add_source_tracking.sql.
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  referrer text,
  landing_page text
);

-- ---------------------------------------------------------------------------
-- website_ndas
-- ---------------------------------------------------------------------------
create table if not exists public.website_ndas (
  id bigint generated always as identity primary key,
  lead_id bigint,
  lead_type text,
  token text not null unique,
  status text not null default 'pending',
  client_name text,
  client_email text,
  nda_version text not null default '1.0',
  created_at timestamptz not null default now(),
  signed_at timestamptz
);

-- ---------------------------------------------------------------------------
-- admin_login_attempts (brute-force protection for the admin login)
-- ---------------------------------------------------------------------------
-- One row per key: "ip:<client-ip>" or "email:<admin-email>". The login
-- route counts failed attempts in a 15-minute window and locks the key
-- for 15 minutes at 5 failures. Stale rows are harmless (their window
-- simply expires) and can be deleted any time.
create table if not exists public.admin_login_attempts (
  key text primary key,
  attempts integer not null default 0,
  first_attempt_at timestamptz not null default now(),
  last_attempt_at timestamptz not null default now(),
  locked_until timestamptz
);

-- ---------------------------------------------------------------------------
-- admin_login_logs (login history shown in the admin dashboard)
-- ---------------------------------------------------------------------------
-- One row per admin login attempt, success or failure: IP address,
-- city + country resolved from the IP, device (browser + OS parsed from
-- the user-agent), the email attempted, and whether it succeeded.
-- Written best-effort by the login route (lib/admin-login-log.ts) — a
-- missing table never breaks the login itself.
create table if not exists public.admin_login_logs (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  email text,
  ip text,
  city text,
  country text,
  device text,
  user_agent text,
  success boolean not null default false
);

-- ---------------------------------------------------------------------------
-- Indexes (admin lists read newest first)
-- ---------------------------------------------------------------------------
create index if not exists popup_leads_created_at_idx
  on public.popup_leads (created_at desc);
create index if not exists book_sessions_created_at_idx
  on public.book_sessions (created_at desc);
create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);
create index if not exists questionnaire_submissions_created_at_idx
  on public.questionnaire_submissions (created_at desc);
create index if not exists website_ndas_lead_idx
  on public.website_ndas (lead_id, status);
create index if not exists admin_login_logs_created_at_idx
  on public.admin_login_logs (created_at desc);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.popup_leads enable row level security;
alter table public.book_sessions enable row level security;
alter table public.contact_messages enable row level security;
alter table public.questionnaire_submissions enable row level security;
alter table public.website_ndas enable row level security;
alter table public.admin_login_attempts enable row level security;
alter table public.admin_login_logs enable row level security;

-- Anonymous INSERT only (public forms). No SELECT/UPDATE/DELETE for anon.
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'popup_leads'
      and policyname = 'anon insert popup_leads'
  ) then
    create policy "anon insert popup_leads"
      on public.popup_leads for insert to anon with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'book_sessions'
      and policyname = 'anon insert book_sessions'
  ) then
    create policy "anon insert book_sessions"
      on public.book_sessions for insert to anon with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'contact_messages'
      and policyname = 'anon insert contact_messages'
  ) then
    create policy "anon insert contact_messages"
      on public.contact_messages for insert to anon with check (true);
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'questionnaire_submissions'
      and policyname = 'anon insert questionnaire_submissions'
  ) then
    create policy "anon insert questionnaire_submissions"
      on public.questionnaire_submissions for insert to anon with check (true);
  end if;
end $$;

-- Privileges: RLS policies alone do not grant access — the roles also need
-- table/sequence privileges, or every read/write fails with 42501
-- ("permission denied for table ..."). The service key bypasses RLS but
-- still needs these grants; anon is limited by the RLS policies above
-- (insert-only on the four lead tables, nothing on website_ndas /
-- admin_login_attempts).
grant usage on schema public to anon, service_role;

grant select, insert, update, delete on table public.popup_leads to service_role;
grant select, insert, update, delete on table public.book_sessions to service_role;
grant select, insert, update, delete on table public.contact_messages to service_role;
grant select, insert, update, delete on table public.questionnaire_submissions to service_role;
grant select, insert, update, delete on table public.website_ndas to service_role;
grant select, insert, update, delete on table public.admin_login_attempts to service_role;
grant select, insert, update, delete on table public.admin_login_logs to service_role;

grant insert on table public.popup_leads to anon;
grant insert on table public.book_sessions to anon;
grant insert on table public.contact_messages to anon;
grant insert on table public.questionnaire_submissions to anon;

grant usage, select on all sequences in schema public to anon, service_role;

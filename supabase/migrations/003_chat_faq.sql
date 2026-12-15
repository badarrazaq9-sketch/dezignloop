-- DezignLoop — migration 003: chat answer bank (Dec 15 2026)
-- Every Muse reply is saved with its question topic; repeated questions
-- are promoted into this bank (and lib/chat-faq.ts) for instant answers.
create table if not exists public.chat_faq (
  id uuid primary key default gen_random_uuid(),
  topic text not null unique,
  keywords text[] not null default '{}',
  answer text not null,
  times_used integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.chat_faq enable row level security;
grant all on public.chat_faq to service_role;

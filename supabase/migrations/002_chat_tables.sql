-- DezignLoop — migration 002: website chat (Dec 15 2026)
-- Run in Supabase SQL Editor (project wfkyeqpvhzotqjlhmgwo) before merging
-- the chat widget PR, otherwise chat messages cannot be saved.
-- Safe to re-run.
create table if not exists public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  visitor_token text not null unique,
  name text,
  email text,
  page_url text,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.chat_conversations(id) on delete cascade,
  sender text not null check (sender in ('visitor','agent','ai','system')),
  body text not null,
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_conversation_idx
  on public.chat_messages (conversation_id, created_at);
alter table public.chat_conversations enable row level security;
alter table public.chat_messages enable row level security;
-- No anon policies: only the server (service role) reads/writes chat.
grant all on public.chat_conversations to service_role;
grant all on public.chat_messages to service_role;

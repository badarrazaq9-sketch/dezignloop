# DezignLoop website chat — setup

Built Dec 15 2026. Widget bottom-right on every page (black/electric blue,
Inter via site layout). Visitor gives name + email, messages save to
Supabase `chat_conversations` / `chat_messages`, ntfy ping on each message
(brand + Chat + time only, no message text). Widget polls `/api/chat`
every 5 seconds while open, so replies appear live.

## Before merging
1. Run `supabase/migrations/002_chat_tables.sql` in Supabase SQL Editor
   (project wfkyeqpvhzotqjlhmgwo). Without the tables, chat returns an error.
2. Merge PR, Vercel deploys, test one message end to end.

## Reply path (current)
No LLM API key exists in this project, so there are no instant AI replies
yet. Visitor gets an honest acknowledgement. Replies are inserted as
sender `agent` into `chat_messages`; the planned home is a Chat inbox in
the unified leads dashboard (list conversations, open thread, reply box,
same session guard as other admin APIs) reading these tables via the
DezignLoop Supabase project. Muse can also reply from the database when
notified, until the dashboard inbox is built.

## Zero-investment reply flow (user decision Dec 15: no API key, no paid API)
Muse itself handles replies. A scheduled check every 15-30 minutes during
user work hours (18:00-03:00 PKT) reads new visitor messages from
`chat_messages` (via dashboard inbox / protected endpoint / Supabase),
Muse writes the reply and inserts it as sender `agent`; the visitor
widget polling every 5 seconds shows it. Honest latency: visitor gets an
instant acknowledgement, real reply within about 15-30 minutes in work
hours, next work period outside them. Email follow-up using the captured
email if the visitor has left. No LLM API key, no per-message cost.

## Answer bank (user idea Dec 15)
Common questions (services, cost, timeline, process, contact) get an
instant saved answer from `lib/chat-faq.ts`, matched by keywords, and the
widget shows quick-question chips. Every Muse reply is saved with its
question topic; when a question repeats, Muse adds it to the bank
(`chat_faq` table, migration 003, plus `lib/chat-faq.ts`) so next time it
answers instantly. Over time most questions answer themselves and Muse
only handles new ones.

## Gemini free API (user decision Dec 15)
Chat replies use Gemini free tier when `GEMINI_API_KEY` is set in Vercel
env (Google AI Studio free key, no card/billing; optional `GEMINI_MODEL`,
default `gemini-3.5-flash-lite`). System prompt in `lib/chat-gemini.ts`
is trained on DezignLoop services, pricing approach, process and the
answer bank. No key or quota error: falls back to answer bank / ack.

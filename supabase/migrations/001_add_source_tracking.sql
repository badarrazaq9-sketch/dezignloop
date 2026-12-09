-- DezignLoop — migration 001: source tracking (Dec 9 2026)
--
-- Adds where-each-lead-came-from columns to all four lead tables:
--   source       — classified origin: paid / organic / social /
--                  referral / direct (classified by the API, same rules
--                  on all three brands — see lib/source-tracking.ts)
--   utm_source / utm_medium / utm_campaign — UTM params from the page URL
--   referrer     — document.referrer, captured in the browser at submit
--                  time (it is NOT in the POST Referer header, so only
--                  the frontend can capture it)
--   landing_page — the page the form was submitted from (frontend field,
--                  with the Referer request header as API fallback)
--
-- HOW TO RUN:
--   Supabase Dashboard → pick the DezignLoop project
--   (wfkyeqpvhzotqjlhmgwo) → SQL Editor → paste this file → Run.
--   Run by the user or Kelley — Muse cannot run it (no Supabase login).
--
-- SAFE TO RE-RUN: every statement is guarded (IF NOT EXISTS). The site
-- keeps working BEFORE this is run — the API inserts retry without the
-- source fields when the columns do not exist yet, so no lead is lost;
-- those pre-migration leads simply have no source recorded.
-- NOTE: the same columns are also in dezignloop-supabase-schema.sql, so
-- a fresh project created from that file already has them.

alter table public.popup_leads
  add column if not exists source text,
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text,
  add column if not exists referrer text,
  add column if not exists landing_page text;

alter table public.book_sessions
  add column if not exists source text,
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text,
  add column if not exists referrer text,
  add column if not exists landing_page text;

alter table public.contact_messages
  add column if not exists source text,
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text,
  add column if not exists referrer text,
  add column if not exists landing_page text;

alter table public.questionnaire_submissions
  add column if not exists source text,
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text,
  add column if not exists referrer text,
  add column if not exists landing_page text;

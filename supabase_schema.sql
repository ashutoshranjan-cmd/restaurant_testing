-- BuyyBox Restaurant QA Studio — Supabase Schema
-- Run this SQL in your Supabase Project -> SQL Editor

create table if not exists public.qa_test_cases (
  id text primary key,
  section text not null,
  feature text not null,
  steps text not null,
  expected_result text not null,
  status text not null default 'Not Tested Yet',
  reason text not null default '',
  priority text not null,
  tested_by text not null default '',
  test_date text not null default '',
  recheck_status text not null default 'Not Applicable',
  notes text not null default '',
  lot_name text not null default '',
  screenshot text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.qa_activity_logs (
  id bigserial primary key,
  test_id text not null,
  tester_name text not null,
  old_status text,
  new_status text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.qa_test_cases enable row level security;
alter table public.qa_activity_logs enable row level security;

-- Allow all team members with the app link to read & update QA results
create policy "Allow public read qa_test_cases"
  on public.qa_test_cases for select
  using (true);

create policy "Allow public insert qa_test_cases"
  on public.qa_test_cases for insert
  with check (true);

create policy "Allow public update qa_test_cases"
  on public.qa_test_cases for update
  using (true);

create policy "Allow public read qa_activity_logs"
  on public.qa_activity_logs for select
  using (true);

create policy "Allow public insert qa_activity_logs"
  on public.qa_activity_logs for insert
  with check (true);

-- Enable Realtime so Boss & Testers see live progress updates!
alter publication supabase_realtime add table public.qa_test_cases;
alter publication supabase_realtime add table public.qa_activity_logs;

-- Grant permissions to anon & authenticated roles (required for publishable key)
grant usage on schema public to anon, authenticated;
grant select, insert, update on table public.qa_test_cases to anon, authenticated;
grant select, insert on table public.qa_activity_logs to anon, authenticated;
grant usage, select on sequence public.qa_activity_logs_id_seq to anon, authenticated;


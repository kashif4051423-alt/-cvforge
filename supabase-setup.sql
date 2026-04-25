-- ═══════════════════════════════════════════════════════════════════════════
-- kashCVBuilder — Supabase Database + Auth Setup
-- Run this in: Supabase Dashboard → SQL Editor → New Query → Run
-- ═══════════════════════════════════════════════════════════════════════════

-- 1. Create the resumes table
create table if not exists public.resumes (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references auth.users(id) on delete cascade,
  title       text        not null default 'Untitled Resume',
  template    text        not null default 'classic',
  color_theme text        not null default 'blue',
  content     jsonb       not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- 2. Enable Row Level Security
alter table public.resumes enable row level security;

-- 3. RLS Policies (drop first so re-running is safe)
drop policy if exists "Users can select own resumes"  on public.resumes;
drop policy if exists "Users can insert own resumes"  on public.resumes;
drop policy if exists "Users can update own resumes"  on public.resumes;
drop policy if exists "Users can delete own resumes"  on public.resumes;

create policy "Users can select own resumes"
  on public.resumes for select
  using (auth.uid() = user_id);

create policy "Users can insert own resumes"
  on public.resumes for insert
  with check (auth.uid() = user_id);

create policy "Users can update own resumes"
  on public.resumes for update
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own resumes"
  on public.resumes for delete
  using (auth.uid() = user_id);

-- 4. Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_resumes_updated on public.resumes;
create trigger on_resumes_updated
  before update on public.resumes
  for each row execute function public.handle_updated_at();

-- 5. Indexes
create index if not exists idx_resumes_user_id    on public.resumes (user_id);
create index if not exists idx_resumes_updated_at on public.resumes (updated_at desc);

-- ═══════════════════════════════════════════════════════════════════════════
-- DONE! Now configure Auth in Supabase Dashboard:
-- ═══════════════════════════════════════════════════════════════════════════

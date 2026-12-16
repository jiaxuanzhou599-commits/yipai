-- 一拍记账：每个账号一行，存整本账（和原来的同步格式一样）
create table if not exists public.yipai_data (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.yipai_data enable row level security;
drop policy if exists "own row read" on public.yipai_data;
drop policy if exists "own row insert" on public.yipai_data;
drop policy if exists "own row update" on public.yipai_data;
create policy "own row read"   on public.yipai_data for select to authenticated using (user_id = auth.uid());
create policy "own row insert" on public.yipai_data for insert to authenticated with check (user_id = auth.uid());
create policy "own row update" on public.yipai_data for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

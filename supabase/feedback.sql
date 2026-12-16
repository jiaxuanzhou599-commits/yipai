-- 反馈与报错：app 里「设置 → 反馈与报错」提交到这里。
-- 在 Supabase → SQL Editor 里整段运行一次。之后在 Table Editor → feedback 里看。
create table if not exists public.feedback (
  id bigserial primary key,
  user_id uuid default auth.uid() references auth.users on delete set null,
  kind text not null default 'idea' check (kind in ('logo','ai','idea')),
  body text not null check (length(body) <= 2000),
  ctx jsonb,
  done boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
drop policy if exists "feedback insert own" on public.feedback;
create policy "feedback insert own" on public.feedback
  for insert to authenticated with check (user_id = auth.uid());
-- 没有 select 策略：用户只能提交，看不到别人的反馈；你在后台 Table Editor 里能看到全部。

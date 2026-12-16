-- 一拍记账：好友、欲望池、两人心愿（在 SQL Editor 里整段运行一次）
create table if not exists public.profiles (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  code text unique not null,
  name text not null default ''
);
create table if not exists public.friends (
  id uuid primary key default gen_random_uuid(),
  a uuid not null default auth.uid() references auth.users(id) on delete cascade,
  b uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','ok')),
  pool boolean not null default false,
  created_at timestamptz not null default now(),
  unique (a, b),
  check (a <> b)
);
create table if not exists public.shares (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 两个人之间有没有好友关系（linked: 包括还没同意的请求）
create or replace function public.is_friend(u uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists(select 1 from friends where status = 'ok'
    and ((a = auth.uid() and b = u) or (b = auth.uid() and a = u)))
$$;
create or replace function public.is_linked(u uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists(select 1 from friends
    where (a = auth.uid() and b = u) or (b = auth.uid() and a = u))
$$;
-- 用好友码找人（只返回 id 和昵称）
create or replace function public.find_code(c text) returns table(user_id uuid, name text)
language sql security definer stable set search_path = public as $$
  select user_id, name from profiles where code = upper(trim(c))
$$;
revoke all on function public.find_code(text) from public, anon;
grant execute on function public.find_code(text) to authenticated;
grant execute on function public.is_friend(uuid) to authenticated;
grant execute on function public.is_linked(uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.friends enable row level security;
alter table public.shares enable row level security;

drop policy if exists "own profile" on public.profiles;
drop policy if exists "linked profile" on public.profiles;
create policy "own profile" on public.profiles for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "linked profile" on public.profiles for select to authenticated
  using (public.is_linked(user_id));

drop policy if exists "see my links" on public.friends;
drop policy if exists "ask friend" on public.friends;
drop policy if exists "change link" on public.friends;
drop policy if exists "remove link" on public.friends;
create policy "see my links" on public.friends for select to authenticated
  using (a = auth.uid() or b = auth.uid());
create policy "ask friend" on public.friends for insert to authenticated
  with check (a = auth.uid() and status = 'pending' and pool = false);
create policy "change link" on public.friends for update to authenticated
  using (a = auth.uid() or b = auth.uid()) with check (a = auth.uid() or b = auth.uid());
create policy "remove link" on public.friends for delete to authenticated
  using (a = auth.uid() or b = auth.uid());

drop policy if exists "own share" on public.shares;
drop policy if exists "friend share" on public.shares;
create policy "own share" on public.shares for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "friend share" on public.shares for select to authenticated
  using (public.is_friend(user_id));

-- 只有被邀请的人能点「同意」；还不是好友不能开欲望池
create or replace function public.friends_guard() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.a <> old.a or new.b <> old.b then raise exception 'cannot change members'; end if;
  if new.status <> old.status and auth.uid() <> old.b then raise exception 'only the invited person can accept'; end if;
  if new.pool and new.status <> 'ok' then raise exception 'not friends yet'; end if;
  return new;
end $$;
drop trigger if exists friends_guard on public.friends;
create trigger friends_guard before update on public.friends
  for each row execute function public.friends_guard();

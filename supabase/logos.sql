-- 一拍记账：商家 logo 缓存（在 SQL Editor 里整段运行一次）
create table if not exists public.merchant_logos (
  key text primary key,
  name text not null default '',
  domain text not null default '',
  url text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.merchant_logos enable row level security;
drop policy if exists "read logos" on public.merchant_logos;
create policy "read logos" on public.merchant_logos for select to anon, authenticated using (true);

-- 公开的图片桶：只有服务器函数能写，所有人能看
insert into storage.buckets (id, name, public) values ('logos', 'logos', true)
on conflict (id) do update set public = true;

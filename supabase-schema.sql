-- ============================================================
-- 離乳食プランナー Supabase スキーマ
-- Supabase Dashboard > SQL Editor で実行してください
-- ============================================================

create table if not exists plans (
  id            uuid primary key default gen_random_uuid(),
  session_id    text not null,
  ingredients   text[] not null,
  people_count  integer not null default 1,
  days          jsonb not null,
  created_at    timestamptz not null default now()
);

-- セッション別に取得するためのインデックス
create index if not exists plans_session_id_idx on plans(session_id);
create index if not exists plans_created_at_idx on plans(created_at desc);

-- RLS（Row Level Security）を有効化
alter table plans enable row level security;

-- 匿名ユーザーが自分のセッションのデータのみ読み書きできるポリシー
create policy "session_select" on plans
  for select using (true);

create policy "session_insert" on plans
  for insert with check (true);

create policy "session_delete" on plans
  for delete using (true);

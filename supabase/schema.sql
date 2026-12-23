-- KnowNow schema. Run in Supabase SQL editor.
create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','team','business')),
  answers_used int not null default 0,
  period_start timestamptz not null default now(),
  stripe_customer text, created_at timestamptz default now()
);
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null, source text default 'upload', char_count int default 0,
  created_at timestamptz default now()
);
create table if not exists chunks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  document_id uuid not null references documents on delete cascade,
  content text not null,
  tsv tsvector generated always as (to_tsvector('english', content)) stored
);
create index if not exists chunks_tsv_idx on chunks using gin (tsv);
create index if not exists chunks_user_idx on chunks (user_id);
create table if not exists answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  question text not null, answer text not null, sources jsonb default '[]', confidence text,
  created_at timestamptz default now()
);
create table if not exists questionnaires (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null, created_at timestamptz default now()
);
create table if not exists questionnaire_items (
  id uuid primary key default gen_random_uuid(),
  questionnaire_id uuid not null references questionnaires on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  position int, question text not null, answer text, sources jsonb default '[]'
);
create table if not exists payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users, email text, amount int, session_id text unique,
  plan text, created_at timestamptz default now()
);

alter table profiles enable row level security;
alter table documents enable row level security;
alter table chunks enable row level security;
alter table answers enable row level security;
alter table questionnaires enable row level security;
alter table questionnaire_items enable row level security;
alter table payments enable row level security;

create policy "own profile read" on profiles for select using (auth.uid() = id);
create policy "own profile update" on profiles for update using (auth.uid() = id);
revoke update on profiles from authenticated;
grant update (full_name, company) on profiles to authenticated;
create policy "own docs" on documents for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own chunks" on chunks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own answers" on answers for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own questionnaires" on questionnaires for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own items" on questionnaire_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own payments read" on payments for select using (auth.uid() = user_id);

create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id, email, full_name) values (new.id, new.email, new.raw_user_meta_data->>'full_name') on conflict do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- Ranked full-text retrieval, restricted to the calling user.
create or replace function match_chunks(q text, k int default 6)
returns table (id uuid, document_id uuid, title text, content text, rank real)
language sql stable security invoker as $$
  -- OR the question's terms: a natural question rarely has every word in one passage.
  with query as (select replace(plainto_tsquery('english', q)::text, '&', '|')::tsquery as tq)
  select c.id, c.document_id, d.title, c.content, ts_rank(c.tsv, query.tq) as rank
  from query, chunks c join documents d on d.id = c.document_id
  where c.user_id = auth.uid() and c.tsv @@ query.tq
  order by rank desc limit k;
$$;

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text, email text, message text, created_at timestamptz default now()
);
alter table contact_messages enable row level security; -- inserts happen via server (service role) only

-- Table privileges. Needed on projects that do not expose new tables to the API roles automatically.
grant usage on schema public to anon, authenticated, service_role;
grant all on profiles, documents, chunks, answers, questionnaires, questionnaire_items, payments, contact_messages to service_role;
revoke all on profiles, documents, chunks, answers, questionnaires, questionnaire_items, payments, contact_messages from anon, authenticated;
grant select on profiles, payments to authenticated;
grant update (full_name, company) on profiles to authenticated;
grant select, insert, delete on documents, chunks, answers, questionnaires, questionnaire_items to authenticated;
grant execute on function match_chunks(text, int) to authenticated;

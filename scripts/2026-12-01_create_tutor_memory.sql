-- What LastMind remembers about each student: its notes, the specific issues it has seen in their work (open or fixed), and what has been covered.
-- One JSON document per student. Only the compile backend reads and writes it, with the service-role key. Safe to run more than once.
create table if not exists tutor_memory (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table tutor_memory add column if not exists data jsonb not null default '{}'::jsonb;
alter table tutor_memory enable row level security;

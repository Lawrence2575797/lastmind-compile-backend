-- What LastMind remembers about each student: short notes it writes itself (level, subjects, strengths, gaps, how they like to learn)
-- and how secure each knowledge-map node is. Only the compile backend reads and writes it, with the service-role key.
create table if not exists tutor_memory (
  user_id uuid primary key references auth.users(id) on delete cascade,
  notes text not null default '',
  topics jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table tutor_memory enable row level security;

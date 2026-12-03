-- One row for each reply from the AI: Anthropic's own token counts and what they cost, next to the LM tokens charged for it.
-- Nothing anyone wrote is kept. If an account is deleted its rows stay without the account, so past days still add up.
-- Only the compile backend writes it, with the service-role key. Safe to run more than once.
create table if not exists ai_usage (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  reason text not null,
  model text not null,
  input_tokens integer not null default 0,
  cache_write_tokens integer not null default 0,
  cache_read_tokens integer not null default 0,
  output_tokens integer not null default 0,
  cost_usd numeric(12, 8) not null default 0,
  lm_tokens integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists ai_usage_created_at_idx on ai_usage (created_at desc);
create index if not exists ai_usage_user_id_idx on ai_usage (user_id);
alter table ai_usage enable row level security;

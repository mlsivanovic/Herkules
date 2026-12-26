-- Only opt-in coach profiles and saved reviews. Never store drafts or provider credentials.
create table public.ai_entries (
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id uuid not null,
  kind text not null check (kind in ('profile', 'review')),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  updated_at timestamptz not null default now(),
  primary key (owner_id, id),
  constraint ai_entries_profile_key check ((kind = 'profile') = (id = owner_id))
);

create trigger trg_ai_entries_touch
  before update on public.ai_entries
  for each row execute function public.fn_touch_updated_at();

alter table public.ai_entries enable row level security;

revoke all on public.ai_entries from public, anon, authenticated;
grant select, insert, update, delete on public.ai_entries to authenticated;

-- Private even when a coach has access to the owner's workouts.
create policy ai_entries_owner on public.ai_entries
  for all to authenticated
  using (owner_id = (select auth.uid()) and not public.fn_is_light())
  with check (owner_id = (select auth.uid()) and not public.fn_is_light());

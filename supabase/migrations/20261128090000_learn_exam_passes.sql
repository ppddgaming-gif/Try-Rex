-- ===========================================================================
-- Belajar 101 exam passes on the account, for the Akun Latihan unlock
-- (lib/demo/access.ts: the exams of levels 1 to UNLOCK.EXAM_LEVELS).
--
-- One row per (player, level), written only when POST /api/belajar/ujian
-- grades a passing paper for a signed-in player. The exam is graded on the
-- server, so a row here is a pass the server saw; the device's own list
-- (lib/learn/levels.ts) still drives which lessons are open, and a pass made
-- as a guest is never copied here.
--
-- Players read their own rows; only the service role writes, through
-- learn_record_exam_pass(). Safe to run more than once. Until it runs, no
-- pass is on record, so only players who already have an account can open
-- Akun Latihan.
-- ===========================================================================

create table if not exists public.learn_exam_passes (
  user_id         uuid not null references auth.users on delete cascade,
  level           smallint not null check (level between 1 and 6),
  best_score      smallint not null check (best_score between 0 and 100),
  first_passed_at timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  primary key (user_id, level)
);

alter table public.learn_exam_passes enable row level security;
drop policy if exists "own exam passes" on public.learn_exam_passes;
create policy "own exam passes" on public.learn_exam_passes
  for select to authenticated using (user_id = (select auth.uid()));
revoke all on public.learn_exam_passes from anon, authenticated;
grant select on public.learn_exam_passes to authenticated;

-- Records a pass, keeping the first pass time and the best score.
create or replace function public.learn_record_exam_pass(p_user uuid, p_level smallint, p_score smallint)
returns void
language sql
security invoker
set search_path = ''
as $$
  insert into public.learn_exam_passes (user_id, level, best_score)
  values (p_user, p_level, p_score)
  on conflict (user_id, level) do update
    set best_score = greatest(public.learn_exam_passes.best_score, excluded.best_score),
        updated_at = now();
$$;

-- Server-only: Postgres grants EXECUTE to PUBLIC by default, and Supabase
-- exposes every public function at /rest/v1/rpc/<name>.
revoke all on function public.learn_record_exam_pass(uuid, smallint, smallint) from public, anon, authenticated;
grant execute on function public.learn_record_exam_pass(uuid, smallint, smallint) to service_role;

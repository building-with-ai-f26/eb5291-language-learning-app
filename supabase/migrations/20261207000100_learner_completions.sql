begin;

create table public.learner_completions (
  user_id uuid not null references auth.users (id) on delete cascade,
  course text not null,
  milestone text not null,
  primary key (user_id, course, milestone),
  constraint valid_learner_completion check (
    (course = 'spanish-extra' and milestone = 'level-two-unlocked') or
    (course in ('spanish', 'german', 'korean') and length(milestone) <= 80
      and milestone ~ '^(lesson(-test)?-[0-9]+-[a-z0-9-]+|review-[0-9]+)$')
  )
);

alter table public.learner_completions enable row level security;

revoke all on public.learner_completions from public, anon, authenticated;
grant select, insert on public.learner_completions to authenticated;

create policy "Learners read their own completions"
  on public.learner_completions for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Learners add their own completions"
  on public.learner_completions for insert to authenticated
  with check ((select auth.uid()) = user_id);

commit;

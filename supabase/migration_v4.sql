-- Thapar Seniors Circle · v4 migration
-- Realtime updates, student batch/branch on questions, anonymous senior replies.
-- Run AFTER migration_v3.sql, in Supabase → SQL Editor.

-- 1) Show a student's batch and branch to the senior who picks up their question
alter table public.questions add column if not exists junior_batch int, add column if not exists junior_branch text;
update public.questions q set junior_batch = a.batch, junior_branch = a.branch
  from public.applications a where lower(a.email) = lower(q.junior_email) and q.junior_batch is null;

-- 2) Seniors reply anonymously: names are no longer stored on senior messages
update public.messages set sender_name = 'Senior' where sender_role = 'senior';
update public.questions set assigned_name = 'Senior' where assigned_to is not null;

-- 3) Realtime (live chat, red dots and notifications). RLS still decides who receives what.
do $$ declare t text; begin
  foreach t in array array['messages','questions','announcements','jobs','resources'] loop
    begin execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;

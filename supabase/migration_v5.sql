-- Thapar Seniors Circle · v5 migration
-- Mentors are no longer shown publicly. Run after migration_v4.sql.
drop policy if exists "profiles public" on public.senior_profiles;
revoke select on public.senior_profiles from anon;
create policy "profiles members" on public.senior_profiles for select to authenticated
  using (public.is_senior() or public.is_approved());

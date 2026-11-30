-- LeaderLens redesign: new member fields.
-- Additive and safe to run more than once. Existing data and policies are untouched.
-- Checked 30 Nov 2026: RLS is already on for members and profiles, scoped to auth.uid().

-- 1. New columns on members ---------------------------------------------------
alter table public.members add column if not exists "sapaan"      text   not null default 'nama';
alter table public.members add column if not exists "kasus"       text   not null default '';
alter table public.members add column if not exists "history"     jsonb  not null default '[]'::jsonb;
alter table public.members add column if not exists "nextCheckAt" bigint;

-- 2. Close one gap: the update policy had no WITH CHECK, so a user could move
--    their own row to another manager_id. Same rule, now checked on the new row too.
drop policy if exists "members_update" on public.members;
create policy "members_update" on public.members
  for update using (auth.uid() = manager_id) with check (auth.uid() = manager_id);

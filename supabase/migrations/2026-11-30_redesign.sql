-- LeaderLens redesign: new member fields + strict row-level security.
-- Additive and safe to run more than once. Existing data is untouched.
-- Run in Supabase → SQL Editor (project "Leaderlens") BEFORE merging the redesign branch.

-- 1. New columns on members ---------------------------------------------------
alter table public.members add column if not exists "sapaan"      text   not null default 'nama';
alter table public.members add column if not exists "kasus"       text   not null default '';
alter table public.members add column if not exists "history"     jsonb  not null default '[]'::jsonb;
alter table public.members add column if not exists "nextCheckAt" bigint;

-- 2. Row-level security: each manager sees and edits only their own rows -------
-- Drops whatever policies exist today on these two tables and replaces them.
-- Casts to text so it works whether manager_id/id are uuid or text columns.
do $$
declare p record;
begin
  for p in select policyname, tablename from pg_policies
           where schemaname = 'public' and tablename in ('members', 'profiles')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

alter table public.members  enable row level security;
alter table public.profiles enable row level security;

create policy "members_select_own" on public.members for select to authenticated using (manager_id::text = auth.uid()::text);
create policy "members_insert_own" on public.members for insert to authenticated with check (manager_id::text = auth.uid()::text);
create policy "members_update_own" on public.members for update to authenticated using (manager_id::text = auth.uid()::text) with check (manager_id::text = auth.uid()::text);
create policy "members_delete_own" on public.members for delete to authenticated using (manager_id::text = auth.uid()::text);

create policy "profiles_select_own" on public.profiles for select to authenticated using (id::text = auth.uid()::text);
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (id::text = auth.uid()::text);
create policy "profiles_update_own" on public.profiles for update to authenticated using (id::text = auth.uid()::text) with check (id::text = auth.uid()::text);

-- The Scalev webhook uses the service-role key, which bypasses RLS, so invites keep working.

-- 3. Check: should list 7 policies and rls_on = true for both tables ------------
select c.relname as table_name, c.relrowsecurity as rls_on, p.policyname, p.cmd
from pg_class c
left join pg_policies p on p.tablename = c.relname and p.schemaname = 'public'
where c.relname in ('members', 'profiles') and c.relnamespace = 'public'::regnamespace
order by 1, 3;

-- FOREST/LAB 4.0: run once in YOUR new Supabase project's SQL Editor.
-- No credentials here. Test project only, until independent security/legal review.
begin;
create table public.forest_projects (
  user_id uuid primary key references auth.users(id) on delete cascade,
  project jsonb not null check (jsonb_typeof(project) = 'object' and project->>'schema' = '1' and pg_column_size(project) <= 12000000),
  revision integer not null default 0 check (revision >= 0)
);
alter table public.forest_projects enable row level security;
revoke all on public.forest_projects from public, anon, authenticated;
grant select, insert, update, delete on public.forest_projects to authenticated;
create policy own_read on public.forest_projects for select to authenticated using ((select auth.uid()) = user_id);
create policy own_insert on public.forest_projects for insert to authenticated with check ((select auth.uid()) = user_id);
create policy own_update on public.forest_projects for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy own_delete on public.forest_projects for delete to authenticated using ((select auth.uid()) = user_id);
-- Self-deletion only; no caller-supplied user id. Authenticated session is the server-side authorization.
create function public.delete_own_forest_account() returns void
language plpgsql security definer set search_path = '' as $$
declare caller uuid := auth.uid();
begin
  if caller is null then raise exception 'Authentication required'; end if;
  delete from auth.users where id = caller;
end;
$$;
revoke all on function public.delete_own_forest_account() from public, anon, authenticated;
grant execute on function public.delete_own_forest_account() to authenticated;
commit;

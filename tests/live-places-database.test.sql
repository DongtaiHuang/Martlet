-- Codified live places (migration 042). Disposable database; rolls back.
begin;
set local role anon;
do $$ begin
  if (select count(*) from public.places) < 83 then raise exception 'Expected the 36 seeded + 47 codified places'; end if;
  if not exists (select 1 from public.places where id = 'haidilao-49e11a' and kind = 'food') then raise exception 'Codified place missing'; end if;
end $$;
rollback;

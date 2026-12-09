-- Orange Julep and World Trade Centre places (migration 053). Disposable database; rolls back.
begin;
set local role anon;
do $$ begin
  if (select count(*) from public.places where not hidden and description <> '' and (id, kind) in (
    ('orange-julep', 'food'), ('world-trade-centre-montreal', 'activity')
  )) <> 2 then raise exception 'Expected Orange Julep (food) and World Trade Centre (activity) as visible places'; end if;
end $$;
rollback;

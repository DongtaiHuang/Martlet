-- Creator cover choice (migration 050). Run on a disposable migrated database. Fixtures roll back.
begin;

-- C and D are creators.
insert into auth.users (id) values
  ('9b000000-0000-4000-8000-00000000000a'), ('9b000000-0000-4000-8000-000000000001');

set local role authenticated;

select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-000000000001', true);
select public.save_creator_profile('Another painter', '', array['art'], '', array[]::text[], true);
select set_config('test.other', public.add_creator_work('Theirs', '', '', true)::text, true);

select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000a', true);
select public.save_creator_profile('Portrait painter', '', array['art'], '', array[]::text[], true);
select set_config('test.first', public.add_creator_work('First', '', '', true)::text, true);
select set_config('test.second', public.add_creator_work('Second', '', '', true)::text, true);
select set_config('test.link', public.add_creator_work('Link only', '', 'https://example.com/a', false)::text, true);

select public.set_creator_cover(current_setting('test.first')::uuid);
select public.set_creator_cover(current_setting('test.second')::uuid);
do $$ begin
  if (select array_agg(id) from public.creator_works where creator_id = auth.uid() and is_cover)
     is distinct from array[current_setting('test.second')::uuid] then
    raise exception 'Exactly the second work should be the cover';
  end if;
  begin
    perform public.set_creator_cover(current_setting('test.other')::uuid);
    raise exception 'Chose someone else''s work';
  exception when sqlstate 'P0002' then null; end;
  begin
    perform public.set_creator_cover(current_setting('test.link')::uuid);
    raise exception 'Chose a work with no image';
  exception when sqlstate 'P0002' then null; end;
  begin
    update public.creator_works set is_cover = true where id = current_setting('test.first')::uuid;
    raise exception 'Wrote is_cover directly';
  exception when insufficient_privilege then null; end;
  if not (select is_cover from public.creator_works where id = current_setting('test.second')::uuid) then
    raise exception 'A refused choice changed the cover';
  end if;
end $$;

select public.set_creator_cover(null);
do $$ begin
  if exists (select 1 from public.creator_works where creator_id = auth.uid() and is_cover) then
    raise exception 'Cover not cleared';
  end if;
end $$;

rollback;

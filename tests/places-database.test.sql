-- Places (migration 038). Run on a disposable migrated database. Fixtures roll back.
begin;

-- S is a student, T another student, M a moderator.
insert into auth.users (id) values
  ('9a000000-0000-4000-8000-00000000000a'), ('9a000000-0000-4000-8000-00000000000b'), ('9a000000-0000-4000-8000-00000000000c');
update public.profiles set is_moderator = true where id = '9a000000-0000-4000-8000-00000000000c';
insert into public.places (id, name, kind, latitude, longitude, hidden) values ('test-hidden-spot', 'Hidden spot', 'park', 45.50, -73.57, true);
create temp table ctx (name text primary key, val text);
grant all on ctx to authenticated;

-- Guests see the seed list, never hidden places.
set local role anon;
do $$ begin
  if (select count(*) from public.places) < 30 then raise exception 'Seed list missing for guests'; end if;
  if exists (select 1 from public.places where id = 'test-hidden-spot') then raise exception 'Guest saw a hidden place'; end if;
end $$;

-- Favourites are private, and only for visible places.
set local role authenticated;
select set_config('request.jwt.claim.sub', '9a000000-0000-4000-8000-00000000000a', true);
insert into public.place_favorites (user_id, place_id) values ('9a000000-0000-4000-8000-00000000000a', 'schwartzs');
do $$ begin
  begin
    insert into public.place_favorites (user_id, place_id) values ('9a000000-0000-4000-8000-00000000000a', 'test-hidden-spot');
    raise exception 'Favourited a hidden place';
  exception when insufficient_privilege then null; end;
  begin
    insert into public.place_favorites (user_id, place_id) values ('9a000000-0000-4000-8000-00000000000b', 'kazu');
    raise exception 'Favourited for someone else';
  exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub', '9a000000-0000-4000-8000-00000000000b', true);
do $$ begin
  if exists (select 1 from public.place_favorites) then raise exception 'Saw someone else''s favourites'; end if;
end $$;

-- Suggestions: a duplicate of a place already on the map is refused; others queue for review.
select set_config('request.jwt.claim.sub', '9a000000-0000-4000-8000-00000000000a', true);
do $$ begin
  begin
    perform public.suggest_place('Schwartz''s', 'food', '', '', 45.51634, -73.57766);
    raise exception 'Duplicate suggestion accepted';
  exception when raise_exception then if sqlerrm <> 'already on the map' then raise; end if; end;
end $$;
insert into ctx values ('good', public.suggest_place('Café Résumé', 'cafe', 'Quiet tables upstairs.', '123 Rue Test', 45.5050, -73.5760)::text);
insert into ctx values ('meh', public.suggest_place('Somewhere', 'park', '', '', 45.5100, -73.5800)::text);
do $$ begin
  if (select count(*) from public.place_suggestions) <> 2 then raise exception 'Can''t see own suggestions'; end if;
  begin
    perform public.review_place_suggestion((select val from ctx where name = 'good')::uuid, true, '');
    raise exception 'A student approved a suggestion';
  exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub', '9a000000-0000-4000-8000-00000000000b', true);
do $$ begin
  if exists (select 1 from public.place_suggestions) then raise exception 'Saw someone else''s suggestions'; end if;
end $$;

-- The moderator approves one (it becomes a place with a clean id) and declines the other.
select set_config('request.jwt.claim.sub', '9a000000-0000-4000-8000-00000000000c', true);
do $$ declare v_place text; begin
  if (select count(*) from public.place_suggestions where status = 'pending') <> 2 then raise exception 'Moderator can''t see the queue'; end if;
  v_place := public.review_place_suggestion((select val from ctx where name = 'good')::uuid, true, 'Great spot!');
  if v_place !~ '^cafe-resume-[0-9a-f]{6}$' then raise exception 'Unexpected place id %', v_place; end if;
  if not exists (select 1 from public.places where id = v_place and suggested_by = '9a000000-0000-4000-8000-00000000000a') then raise exception 'Place not created'; end if;
  if public.review_place_suggestion((select val from ctx where name = 'meh')::uuid, false, 'Not public.') <> 'declined' then raise exception 'Decline failed'; end if;
  begin
    perform public.review_place_suggestion((select val from ctx where name = 'meh')::uuid, true, '');
    raise exception 'Reviewed twice';
  exception when no_data_found then null; end;
  perform public.set_place_hidden(v_place, true);
end $$;

-- The student hears back (one current notice).
select set_config('request.jwt.claim.sub', '9a000000-0000-4000-8000-00000000000a', true);
do $$ begin
  if (select count(*) from public.notifications where kind = 'place_suggestion') <> 1 then raise exception 'Expected one suggestion notice'; end if;
end $$;

rollback;

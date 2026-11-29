-- New landmarks and moderator location edits (migration 040). Disposable database; rolls back.
begin;
insert into auth.users (id) values ('9c000000-0000-4000-8000-000000000001'), ('9c000000-0000-4000-8000-000000000002');
update public.profiles set is_moderator = true where id = '9c000000-0000-4000-8000-000000000002';

set local role authenticated;
-- A student: sees the new landmarks, can't edit.
select set_config('request.jwt.claim.sub', '9c000000-0000-4000-8000-000000000001', true);
insert into public.meetups (host_id, title, category, location_name, latitude, longitude, place_id, starts_at)
select auth.uid(), 'Lunch at Kazu', 'food', name, latitude, longitude, id, now() + interval '2 hours' from public.places where id = 'kazu';
do $$ begin
  if (select count(*) from public.landmarks where id in ('la-ronde', 'casino-de-montreal', 'the-ring', 'old-port-clock-tower',
      'grande-roue-montreal', 'udem-roger-gaudry', 'polytechnique-montreal')) <> 7 then
    raise exception 'New landmarks missing';
  end if;
  begin
    perform public.moderate_landmark('the-ring', 'Hacked', '', 'Photo', 45.5, -73.57, 80, false);
    raise exception 'A student edited a landmark';
  exception when insufficient_privilege then null; end;
  begin
    perform public.moderate_place('kazu', 'Hacked', 'food', '', '', 45.5, -73.57, false);
    raise exception 'A student edited a place';
  exception when insufficient_privilege then null; end;
  begin
    perform public.hidden_locations();
    raise exception 'A student listed hidden locations';
  exception when insufficient_privilege then null; end;
end $$;

-- A moderator: edits a landmark, moves a place (its meetup follows), hides and restores.
select set_config('request.jwt.claim.sub', '9c000000-0000-4000-8000-000000000002', true);
do $$ begin
  perform public.moderate_landmark('the-ring', 'The Ring', 'A ring downtown.', 'Photo through the ring.', 45.5016, -73.5694, 60, false);
  if not exists (select 1 from public.landmarks where id = 'the-ring' and name = 'The Ring' and radius_m = 60
      and updated_by = '9c000000-0000-4000-8000-000000000002') then
    raise exception 'Landmark edit not saved';
  end if;
  begin
    perform public.moderate_landmark('the-ring', 'The Ring', '', 'Photo', 10, 10, 60, false);
    raise exception 'Bad coordinates accepted';
  exception when check_violation then null; end;

  perform public.moderate_place('kazu', 'Kazu Izakaya', 'food', 'Japanese.', '1844 Rue Sainte-Catherine Ouest', 45.4931, -73.5799, false);
  if not exists (select 1 from public.meetups where title = 'Lunch at Kazu' and location_name = 'Kazu Izakaya' and latitude = 45.4931) then
    raise exception 'Meetup did not follow its place';
  end if;

  perform public.moderate_place('kazu', 'Kazu Izakaya', 'food', 'Japanese.', '', 45.4931, -73.5799, true);
  if jsonb_array_length(public.hidden_locations()) < 1 then raise exception 'Hidden place not listed'; end if;
  perform public.restore_location('place', 'kazu');
  if not exists (select 1 from public.places where id = 'kazu') then raise exception 'Restore failed'; end if;
  begin
    perform public.moderate_place('no-such-place', 'X', 'food', '', '', 45.5, -73.57, false);
    raise exception 'Edited a missing place';
  exception when no_data_found then null; end;
end $$;
rollback;

-- Groups (migration 045). Run on a disposable migrated database. Fixtures roll back.
begin;

-- O owns the groups, A and B are students, X is blocked by O.
insert into auth.users (id) values
  ('9b000000-0000-4000-8000-00000000000a'), ('9b000000-0000-4000-8000-00000000000b'),
  ('9b000000-0000-4000-8000-00000000000c'), ('9b000000-0000-4000-8000-00000000000d');
insert into public.user_blocks (blocker_id, blocked_id) values ('9b000000-0000-4000-8000-00000000000a', '9b000000-0000-4000-8000-00000000000d');
create temp table ctx (name text primary key, val text);
grant all on ctx to anon, authenticated;

-- Nobody writes the tables directly.
set local role authenticated;
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000a', true);
do $$ begin
  begin
    insert into public.groups (name, category, owner_id) values ('Sneaky', 'study', auth.uid());
    raise exception 'Inserted a group directly';
  exception when insufficient_privilege then null; end;
end $$;

-- O creates an open group and an invite-only one. Bad fields are refused.
insert into ctx values ('open', public.create_group('  COMP 202 study crew ', 'study', 'Tuesdays in Redpath.', 'COMP 202', 'open')::text);
insert into ctx values ('secret', public.create_group('Werewolf night', 'gaming', '', '', 'invite')::text);
do $$ begin
  if (select name from public.groups where id = (select val from ctx where name = 'open')::uuid) <> 'COMP 202 study crew' then raise exception 'Name not trimmed'; end if;
  if (select course_code from public.groups where id = (select val from ctx where name = 'secret')::uuid) is not null then raise exception 'Empty course code not null'; end if;
  if (select member_count from public.groups where id = (select val from ctx where name = 'open')::uuid) <> 1 then raise exception 'Owner not counted'; end if;
  if (select role from public.group_members where group_id = (select val from ctx where name = 'open')::uuid and user_id = auth.uid()) <> 'owner' then raise exception 'Creator not owner'; end if;
  if exists (select 1 from public.group_invites where group_id = (select val from ctx where name = 'open')::uuid) then raise exception 'Open group got a code'; end if;
  begin perform public.create_group('ab', 'study', '', '', 'open'); raise exception 'Short name accepted';
  exception when invalid_parameter_value then null; end;
  begin perform public.create_group('Nice name', 'parties', '', '', 'open'); raise exception 'Unknown category accepted';
  exception when invalid_parameter_value then null; end;
  begin perform public.create_group('Nice name', 'study', '', 'comp202', 'open'); raise exception 'Bad course code accepted';
  exception when invalid_parameter_value then null; end;
  begin perform public.create_group('Nice name', 'study', '', '', 'secret'); raise exception 'Unknown access accepted';
  exception when invalid_parameter_value then null; end;
end $$;
insert into ctx select 'code', code from public.group_invites where group_id = (select val from ctx where name = 'secret')::uuid;
-- 3 new groups a day.
do $$ begin
  perform public.create_group('Third group', 'coffee', '', '', 'open');
  begin perform public.create_group('Fourth group', 'coffee', '', '', 'open'); raise exception 'Rate limit missing';
  exception when raise_exception then if sqlerrm <> 'creating too fast' then raise; end if; end;
end $$;

-- Guests see the open group only, and never members or codes.
reset role;
set local role anon;
select set_config('request.jwt.claim.sub', '', true);
do $$ begin
  if not exists (select 1 from public.groups where id = (select val from ctx where name = 'open')::uuid) then raise exception 'Guest can''t see an open group'; end if;
  if exists (select 1 from public.groups where id = (select val from ctx where name = 'secret')::uuid) then raise exception 'Guest saw an invite-only group'; end if;
  begin perform 1 from public.group_members; raise exception 'Guest read members';
  exception when insufficient_privilege then null; end;
end $$;

-- A: sees the open group, not the invite-only one, its code or anyone's membership.
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000b', true);
do $$ begin
  if exists (select 1 from public.groups where id = (select val from ctx where name = 'secret')::uuid) then raise exception 'Non-member saw an invite-only group'; end if;
  if exists (select 1 from public.group_members) then raise exception 'Non-member read members'; end if;
  if exists (select 1 from public.group_invites) then raise exception 'Non-member read a code'; end if;
  if public.group_member_list((select val from ctx where name = 'open')::uuid) <> '[]'::jsonb then raise exception 'Non-member listed members'; end if;
  begin perform public.join_group((select val from ctx where name = 'secret')::uuid); raise exception 'Joined invite-only without a code';
  exception when no_data_found then null; end;
  begin perform public.join_group_by_code('ZZZZZZ'); raise exception 'Joined with a wrong code';
  exception when no_data_found then null; end;
end $$;

-- A joins both (the code is case-insensitive) and now sees members and the code.
do $$ begin
  if public.join_group((select val from ctx where name = 'open')::uuid) <> 'joined' then raise exception 'Join failed'; end if;
  if public.join_group((select val from ctx where name = 'open')::uuid) <> 'already' then raise exception 'Second join not "already"'; end if;
  if public.join_group_by_code(' ' || lower((select val from ctx where name = 'code')) || ' ') <> (select val from ctx where name = 'secret')::uuid then raise exception 'Code join failed'; end if;
  if not exists (select 1 from public.groups where id = (select val from ctx where name = 'secret')::uuid) then raise exception 'Member can''t see the invite-only group'; end if;
  if (select count(*) from public.group_invites) <> 1 then raise exception 'Member can''t read the code'; end if;
  if (select member_count from public.groups where id = (select val from ctx where name = 'open')::uuid) <> 2 then raise exception 'Count not 2'; end if;
  if jsonb_array_length(public.group_member_list((select val from ctx where name = 'open')::uuid)) <> 2 then raise exception 'Member list not 2'; end if;
  if public.group_member_list((select val from ctx where name = 'open')::uuid) -> 0 ->> 'role' <> 'owner' then raise exception 'Owner not first'; end if;
end $$;

-- A member can't edit, reset the code, remove anyone or delete.
do $$ begin
  begin perform public.update_group((select val from ctx where name = 'open')::uuid, 'Mine now', 'study', '', '', 'open'); raise exception 'Member edited';
  exception when insufficient_privilege then null; end;
  begin perform public.reset_group_code((select val from ctx where name = 'secret')::uuid); raise exception 'Member reset the code';
  exception when insufficient_privilege then null; end;
  begin perform public.remove_group_member((select val from ctx where name = 'open')::uuid, '9b000000-0000-4000-8000-00000000000a'); raise exception 'Member removed the owner';
  exception when insufficient_privilege then null; end;
  begin perform public.delete_group((select val from ctx where name = 'open')::uuid); raise exception 'Member deleted';
  exception when insufficient_privilege then null; end;
end $$;

-- X, blocked by the owner, can't join, even with the code.
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000d', true);
do $$ begin
  begin perform public.join_group((select val from ctx where name = 'open')::uuid); raise exception 'Blocked student joined';
  exception when insufficient_privilege then null; end;
  begin perform public.join_group_by_code((select val from ctx where name = 'code')); raise exception 'Blocked student joined by code';
  exception when insufficient_privilege then null; end;
end $$;

-- B joins; O makes A an admin. An admin edits and removes members, but not other admins or the owner.
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000c', true);
select public.join_group((select val from ctx where name = 'open')::uuid);
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000a', true);
select public.set_group_admin((select val from ctx where name = 'open')::uuid, '9b000000-0000-4000-8000-00000000000b', true);
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000b', true);
do $$ begin
  begin perform public.set_group_admin((select val from ctx where name = 'open')::uuid, '9b000000-0000-4000-8000-00000000000c', true); raise exception 'Admin promoted someone';
  exception when insufficient_privilege then null; end;
  begin perform public.remove_group_member((select val from ctx where name = 'open')::uuid, '9b000000-0000-4000-8000-00000000000a'); raise exception 'Admin removed the owner';
  exception when insufficient_privilege then null; end;
  perform public.update_group((select val from ctx where name = 'open')::uuid, 'COMP 202 crew', 'study', 'New time.', 'COMP 202', 'open');
  perform public.remove_group_member((select val from ctx where name = 'open')::uuid, '9b000000-0000-4000-8000-00000000000c');
  if (select member_count from public.groups where id = (select val from ctx where name = 'open')::uuid) <> 2 then raise exception 'Count not back to 2'; end if;
end $$;

-- Switching to invite-only makes a code and hides the group from B, who was removed.
do $$ begin
  perform public.update_group((select val from ctx where name = 'open')::uuid, 'COMP 202 crew', 'study', '', 'COMP 202', 'invite');
  if not exists (select 1 from public.group_invites where group_id = (select val from ctx where name = 'open')::uuid) then raise exception 'No code after going invite-only'; end if;
end $$;
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000c', true);
do $$ begin
  if exists (select 1 from public.groups where id = (select val from ctx where name = 'open')::uuid) then raise exception 'Removed member still sees invite-only group'; end if;
end $$;

-- Resetting the code retires the old one.
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000a', true);
do $$ declare v_new text; begin
  v_new := public.reset_group_code((select val from ctx where name = 'secret')::uuid);
  if v_new = (select val from ctx where name = 'code') then raise exception 'Code unchanged'; end if;
end $$;
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000c', true);
do $$ begin
  begin perform public.join_group_by_code((select val from ctx where name = 'code')); raise exception 'Old code still works';
  exception when no_data_found then null; end;
end $$;

-- The owner leaves: the admin (A) takes over. In the invite-only group A is the only other member,
-- so A takes it over too, and A leaving it then deletes it.
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000a', true);
do $$ begin
  if public.leave_group((select val from ctx where name = 'open')::uuid) <> 'left' then raise exception 'Owner leave failed'; end if;
  if public.leave_group((select val from ctx where name = 'secret')::uuid) <> 'left' then raise exception 'Owner leave failed (secret)'; end if;
end $$;
select set_config('request.jwt.claim.sub', '9b000000-0000-4000-8000-00000000000b', true);
do $$ begin
  if (select owner_id from public.groups where id = (select val from ctx where name = 'open')::uuid) <> auth.uid() then raise exception 'Admin didn''t become owner'; end if;
  if public.leave_group((select val from ctx where name = 'secret')::uuid) <> 'deleted' then raise exception 'Last member didn''t delete'; end if;
end $$;
reset role;
do $$ begin
  if exists (select 1 from public.groups where id = (select val from ctx where name = 'secret')::uuid) then raise exception 'Empty group left behind'; end if;
  if (select role from public.group_members where group_id = (select val from ctx where name = 'open')::uuid and user_id = '9b000000-0000-4000-8000-00000000000b') <> 'owner' then raise exception 'New owner role missing'; end if;
end $$;

rollback;

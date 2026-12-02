-- Group chat (migration 048). Run only on a disposable database with all migrations applied.
-- Fixtures roll back. A owns the group, B is a member, C is outside, D is blocked by B, M moderates.
begin;
create function pg_temp.expect_error(command text, expected text) returns void language plpgsql as $$
begin
  execute command;
  raise exception 'Expected SQLSTATE % from: %', expected, command;
exception when others then
  if sqlstate <> expected then raise; end if;
end;
$$;
create function pg_temp.assert(ok boolean, what text) returns void language plpgsql as $$
begin
  if ok is not true then raise exception 'Assertion failed: %', what; end if;
end;
$$;
create function pg_temp.as_user(c text) returns void language sql as $$
  select set_config('request.jwt.claim.sub', '9d000000-0000-4000-8000-00000000000' || c, true);
$$;
create temp table ids (name text primary key, id uuid);
grant all on ids to authenticated;

insert into auth.users (id) values
  ('9d000000-0000-4000-8000-00000000000a'), ('9d000000-0000-4000-8000-00000000000b'),
  ('9d000000-0000-4000-8000-00000000000c'), ('9d000000-0000-4000-8000-00000000000d'),
  ('9d000000-0000-4000-8000-00000000000e');
update public.profiles set is_moderator = true where id = '9d000000-0000-4000-8000-00000000000e';
insert into public.user_blocks (blocker_id, blocked_id) values ('9d000000-0000-4000-8000-00000000000b', '9d000000-0000-4000-8000-00000000000d');

select pg_temp.assert(
  not exists (select 1 from pg_publication where pubname = 'supabase_realtime')
  or exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'group_chat_messages'),
  'chat in the realtime publication');

set local role authenticated;
select pg_temp.as_user('a');
insert into ids select 'g', public.create_group('Chat crew', 'coffee', '', '', 'open');
select pg_temp.as_user('b'); select public.join_group((select id from ids where name = 'g'));
select pg_temp.as_user('d'); select public.join_group((select id from ids where name = 'g'));

-- Only members chat; 1 to 300 characters; nobody writes the table directly.
select pg_temp.as_user('c');
select pg_temp.assert(public.group_chat_recent((select id from ids where name = 'g')) is null, 'outsider: no chat');
select pg_temp.expect_error($q$select public.group_chat_send((select id from ids where name = 'g'), 'hi')$q$, '42501');
select pg_temp.as_user('a');
select pg_temp.expect_error($q$select public.group_chat_send((select id from ids where name = 'g'), '   ')$q$, '22023');
select pg_temp.expect_error($q$select public.group_chat_send((select id from ids where name = 'g'), repeat('x', 301))$q$, '22023');
select pg_temp.expect_error($q$insert into public.group_chat_messages (group_id, user_id, body) values ((select id from ids where name = 'g'), '9d000000-0000-4000-8000-00000000000a', 'x')$q$, '42501');
select public.group_chat_send((select id from ids where name = 'g'), '  see  you  at  noon ');

select pg_temp.as_user('b');
select public.group_chat_send((select id from ids where name = 'g'), 'on my way');
select pg_temp.as_user('d');
select public.group_chat_send((select id from ids where name = 'g'), 'me too');

do $$
declare c jsonb;
begin
  -- B blocked D: B sees A and B, not D. A sees all three.
  perform pg_temp.as_user('b');
  c := public.group_chat_recent((select id from ids where name = 'g'));
  perform pg_temp.assert(jsonb_array_length(c) = 2, 'B does not see the blocked D: ' || c::text);
  perform pg_temp.assert(c->0->>'body' = 'see you at noon', 'whitespace tidied, oldest first');
  perform pg_temp.assert(c::text not like '%9d000000%', 'no user ids');
  perform pg_temp.as_user('a');
  perform pg_temp.assert(jsonb_array_length(public.group_chat_recent((select id from ids where name = 'g'))) = 3, 'A sees all');
  -- RLS lets members read (for Realtime), not outsiders.
  perform pg_temp.assert((select count(*) from public.group_chat_messages) = 3, 'member reads the table');
  perform pg_temp.as_user('c');
  perform pg_temp.assert((select count(*) from public.group_chat_messages) = 0, 'outsider reads nothing');
end $$;

-- Reports: members only, not your own, two reports hide.
select pg_temp.as_user('b');
insert into ids select 'msg', id from public.group_chat_messages where body = 'see you at noon';
select pg_temp.as_user('c');
select pg_temp.assert(public.report_content('group_chat', (select id from ids where name = 'msg'), 'spam', '') = 'already', 'outsider can''t report');
select pg_temp.as_user('a');
select pg_temp.assert(public.report_content('group_chat', (select id from ids where name = 'msg'), 'spam', '') = 'already', 'can''t report your own');
select pg_temp.as_user('b');
select pg_temp.assert(public.report_content('group_chat', (select id from ids where name = 'msg'), 'spam', '') = 'reported', 'first report keeps it up');
select pg_temp.assert(jsonb_array_length(public.group_chat_recent((select id from ids where name = 'g'))) = 2, 'still visible after one report');
select pg_temp.as_user('d');
select pg_temp.assert(public.report_content('group_chat', (select id from ids where name = 'msg'), 'spam', '') = 'hidden', 'second report hides it');
select pg_temp.as_user('b');
select pg_temp.assert(jsonb_array_length(public.group_chat_recent((select id from ids where name = 'g'))) = 1, 'hidden message is gone');

-- Blocking by message: B blocks the author of A's message; a moderator restores it.
select pg_temp.as_user('b');
select pg_temp.assert(public.block_author('group_chat', (select id from ids where name = 'msg')) = 'blocked', 'block by group message');
select pg_temp.as_user('e');
select pg_temp.assert((select count(*) from public.group_chat_messages where status = 'hidden') = 1, 'moderator reads hidden chat');
select public.moderate_content('group_chat', (select id from ids where name = 'msg'), 'restore');
select pg_temp.as_user('a');
select pg_temp.assert((select status from public.group_chat_messages where id = (select id from ids where name = 'msg')) = 'visible', 'restored');
select pg_temp.as_user('b');
select pg_temp.expect_error($q$select public.moderate_content('group_chat', (select id from ids where name = 'msg'), 'remove')$q$, '42501');

-- Leaving the group ends access.
select pg_temp.as_user('b'); select public.leave_group((select id from ids where name = 'g'));
select pg_temp.assert(public.group_chat_recent((select id from ids where name = 'g')) is null, 'left: no chat');
select pg_temp.expect_error($q$select public.group_chat_send((select id from ids where name = 'g'), 'hi')$q$, '42501');

-- A has sent 10 messages in a minute by now; the 11th is refused.
select pg_temp.as_user('a');
do $$ begin
  for i in 1..9 loop perform public.group_chat_send((select id from ids where name = 'g'), 'msg ' || i); end loop;
  begin perform public.group_chat_send((select id from ids where name = 'g'), 'one too many'); raise exception 'Rate limit missing';
  exception when raise_exception then if sqlerrm <> 'slow down' then raise; end if; end;
end $$;

rollback;

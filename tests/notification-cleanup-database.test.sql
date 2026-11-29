-- Notification auto-delete (migration 041). Disposable database; rolls back.
begin;
-- One notice per student (the dedupe index allows one place_suggestion each).
insert into auth.users (id) select ('9d100000-0000-4000-8000-00000000000' || n)::uuid from generate_series(1, 4) n;
insert into public.notifications (user_id, kind, title, created_at, read_at) values
  ('9d100000-0000-4000-8000-000000000001', 'place_suggestion', 'read long ago', now() - interval '30 days', now() - interval '20 days'),
  ('9d100000-0000-4000-8000-000000000002', 'place_suggestion', 'read recently', now() - interval '30 days', now() - interval '3 days'),
  ('9d100000-0000-4000-8000-000000000003', 'place_suggestion', 'unread, old', now() - interval '61 days', null),
  ('9d100000-0000-4000-8000-000000000004', 'place_suggestion', 'unread, recent', now() - interval '10 days', null);
do $$ begin
  if public.purge_old_notifications() < 2 then raise exception 'Old notifications not purged'; end if;
  if (select array_agg(title order by title) from public.notifications where user_id::text like '9d100000-%')
     <> array['read recently', 'unread, recent'] then
    raise exception 'Wrong notifications kept';
  end if;
end $$;

-- Students can't run it.
set local role authenticated;
select set_config('request.jwt.claim.sub', '9d100000-0000-4000-8000-000000000001', true);
do $$ begin
  begin
    perform public.purge_old_notifications();
    raise exception 'A student ran the purge';
  exception when insufficient_privilege then null; end;
end $$;
rollback;

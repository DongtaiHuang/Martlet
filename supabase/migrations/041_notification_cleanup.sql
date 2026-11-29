-- Notification auto-delete (ADR 0058). Old notifications are removed so the list stays short:
--   read notifications 14 days after they were read,
--   unread ones 60 days after they arrived.
-- Runs daily with pg_cron, like the meetup cleanup (024). Safe to re-run.
begin;

create or replace function public.purge_old_notifications(p_now timestamptz default now())
returns integer
language plpgsql security definer set search_path = '' as $$
declare v_deleted integer;
begin
  delete from public.notifications n
  where (n.read_at is not null and n.read_at < p_now - interval '14 days')
     or n.created_at < p_now - interval '60 days';
  get diagnostics v_deleted = row_count;
  return v_deleted;
end $$;

-- Only the database owner (and pg_cron, which runs as the owner) may call it.
revoke all on function public.purge_old_notifications(timestamptz) from public, anon, authenticated;

commit;

-- Daily at 04:23. If pg_cron can't be enabled here, the function still exists: enable pg_cron
-- (Dashboard → Database → Extensions) and re-run this file.
do $$
begin
  if not exists (select 1 from pg_extension where extname = 'pg_cron') then
    begin
      create extension pg_cron with schema pg_catalog;
    exception when others then
      raise warning 'pg_cron is not available (%). Enable it in Database → Extensions and re-run 041_notification_cleanup.sql.', sqlerrm;
      return;
    end;
  end if;
  perform cron.unschedule(jobid) from cron.job where jobname = 'purge-old-notifications';
  perform cron.schedule('purge-old-notifications', '23 4 * * *', 'select public.purge_old_notifications()');
end $$;

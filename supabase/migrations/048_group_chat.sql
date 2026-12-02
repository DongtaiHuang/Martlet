-- Group chat (ADR 0066, issue #42): members of a group text each other on the group page.
-- Same pattern as blackjack table chat (028): only members read it (RLS, so Realtime is safe),
-- messages are fetched through a function that leaves out blocked pairs (035), a report hides a
-- message until a moderator checks, and old messages are deleted. Run after 047. Safe to re-run.
begin;

create table if not exists public.group_chat_messages (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 300),
  status text not null default 'visible' check (status in ('visible', 'hidden', 'removed')),
  created_at timestamptz not null default now()
);
create index if not exists group_chat_group_idx on public.group_chat_messages (group_id, created_at desc);
create index if not exists group_chat_user_idx on public.group_chat_messages (user_id, created_at desc);

alter table public.group_chat_messages enable row level security;
revoke all on public.group_chat_messages from public, anon, authenticated;
grant select on public.group_chat_messages to authenticated;

drop policy if exists "Members read group chat" on public.group_chat_messages;
create policy "Members read group chat" on public.group_chat_messages for select to authenticated
  using (status = 'visible' and created_at > now() - interval '30 days' and public.is_group_member(group_id));
drop policy if exists "Moderators read group chat" on public.group_chat_messages;
create policy "Moderators read group chat" on public.group_chat_messages for select to authenticated
  using (public.is_moderator());

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'group_chat_messages') then
    alter publication supabase_realtime add table public.group_chat_messages;
  end if;
end $$;

/** Send a message to a group you're in. 1 to 300 characters, 10 a minute. */
create or replace function public.group_chat_send(p_group uuid, p_body text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user();
  v_body text := btrim(regexp_replace(coalesce(p_body, ''), '\s+', ' ', 'g'));
begin
  if char_length(v_body) not between 1 and 300 then raise exception 'messages are 1 to 300 characters' using errcode = '22023'; end if;
  if not exists (select 1 from public.group_members where group_id = p_group and user_id = v_user) then
    raise exception 'not a member' using errcode = '42501', hint = 'member';
  end if;
  if (select count(*) from public.group_chat_messages where user_id = v_user and created_at > now() - interval '1 minute') >= 10 then
    raise exception 'slow down' using errcode = 'P0001', hint = 'rate';
  end if;
  insert into public.group_chat_messages (group_id, user_id, body) values (p_group, v_user, v_body);
  -- Chat is short-lived: 30 days. Hidden messages wait the same time for a moderator.
  delete from public.group_chat_messages where group_id = p_group and created_at < now() - interval '30 days';
end $$;

/** The last 50 messages of a group you're in (null if you aren't), without blocked pairs. */
create or replace function public.group_chat_recent(p_group uuid) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user();
begin
  if not exists (select 1 from public.group_members where group_id = p_group and user_id = v_user) then return null; end if;
  return coalesce((
    select jsonb_agg(m order by m.at) from (
      select c.id, coalesce(p.display_name, 'Martlet Student') as name, c.body, c.user_id = v_user as mine, c.created_at as at
      from public.group_chat_messages c left join public.profiles p on p.id = c.user_id
      where c.group_id = p_group and c.status = 'visible' and c.created_at > now() - interval '30 days'
        and not public.blocked_between(v_user, c.user_id)
      order by c.created_at desc limit 50
    ) m), '[]'::jsonb);
end $$;

revoke execute on function public.group_chat_send(uuid, text), public.group_chat_recent(uuid) from public, anon;
grant execute on function public.group_chat_send(uuid, text), public.group_chat_recent(uuid) to authenticated;

-- Blocking by message (035's content_author), reports and moderation ----------------------------
create or replace function public.content_author(p_type text, p_id uuid) returns uuid
language sql stable security definer set search_path = '' as $$
  select case p_type
    when 'post' then (select author_id from public.board_posts where id = p_id)
    when 'comment' then (select author_id from public.board_comments where id = p_id)
    when 'photo' then (select uploader_id from public.meetup_photos where id = p_id)
    when 'listing' then (select seller_id from public.listings where id = p_id)
    when 'listing_message' then (select sender_id from public.listing_messages where id = p_id)
    when 'table_chat' then (select user_id from public.bj_chat_messages where id = p_id)
    when 'group_chat' then (select user_id from public.group_chat_messages where id = p_id)
    when 'creator' then (select user_id from public.creator_profiles where user_id = p_id)
    when 'creator_message' then (select sender_id from public.creator_messages where id = p_id)
  end;
$$;
revoke execute on function public.content_author(text, uuid) from public, anon, authenticated;

alter table public.content_reports drop constraint if exists content_reports_target_type_check;
alter table public.content_reports add constraint content_reports_target_type_check
  check (target_type in ('post', 'comment', 'photo', 'listing', 'listing_message', 'table_chat', 'group_chat', 'creator', 'creator_message', 'trend_image'));

-- 030's report_content, plus group chat. Two reports hide a group message (a group is bigger than a
-- blackjack table, so one report isn't enough, but waiting for three leaves abuse up too long).
create or replace function public.report_content(p_type text, p_id uuid, p_reason text, p_note text)
returns text language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_open integer;
begin
  if p_type = 'post' and not exists (select 1 from public.board_posts where id = p_id and author_id <> v_user and status = 'visible') then return 'already'; end if;
  if p_type = 'comment' and not exists (select 1 from public.board_comments where id = p_id and author_id <> v_user and status = 'visible') then return 'already'; end if;
  if p_type = 'photo' and not exists (
    select 1 from public.meetup_photos where id = p_id and uploader_id <> v_user and status = 'visible' and public.can_view_meetup_photo(id)
  ) then return 'already'; end if;
  if p_type = 'listing' and not exists (
    select 1 from public.listings where id = p_id and seller_id <> v_user and status in ('active', 'reserved', 'sold') and expires_at > now()
  ) then return 'already'; end if;
  if p_type = 'listing_message' and not exists (
    select 1 from public.listing_messages m join public.listings l on l.id = m.listing_id
    where m.id = p_id and m.sender_id <> v_user and m.status = 'visible' and (m.buyer_id = v_user or l.seller_id = v_user)
  ) then return 'already'; end if;
  if p_type = 'table_chat' and not exists (
    select 1 from public.bj_chat_messages where id = p_id and user_id <> v_user and status = 'visible' and public.bj_is_seated(table_id)
  ) then return 'already'; end if;
  if p_type = 'group_chat' and not exists (
    select 1 from public.group_chat_messages where id = p_id and user_id <> v_user and status = 'visible' and public.is_group_member(group_id)
  ) then return 'already'; end if;
  if p_type = 'creator' and not exists (
    select 1 from public.creator_profiles where user_id = p_id and user_id <> v_user and status = 'visible'
  ) then return 'already'; end if;
  if p_type = 'creator_message' and not exists (
    select 1 from public.creator_messages m join public.creator_requests r on r.id = m.request_id
    where m.id = p_id and m.sender_id <> v_user and m.status = 'visible' and v_user in (r.creator_id, r.client_id)
  ) then return 'already'; end if;
  if p_type = 'trend_image' and not exists (
    select 1 from public.trend_entries where id = p_id and created_by <> v_user and image_status = 'visible'
  ) then return 'already'; end if;
  if p_type not in ('post', 'comment', 'photo', 'listing', 'listing_message', 'table_chat', 'group_chat', 'creator', 'creator_message', 'trend_image') then return 'already'; end if;
  insert into public.content_reports (target_type, target_id, reporter_id, reason, note)
  values (p_type, p_id, v_user, p_reason, left(coalesce(p_note, ''), 300))
  on conflict (target_type, target_id, reporter_id) do nothing;
  if not found then return 'already'; end if;
  select count(*) into v_open from public.content_reports where target_type = p_type and target_id = p_id and resolved_at is null;
  -- A private message has one possible reporter, and a table has at most four others, so one
  -- report hides either.
  if v_open >= 3 or p_type in ('listing_message', 'table_chat', 'creator_message') or (p_type = 'group_chat' and v_open >= 2) then
    if p_type = 'post' then update public.board_posts set status = 'hidden' where id = p_id and status = 'visible';
    elsif p_type = 'comment' then update public.board_comments set status = 'hidden' where id = p_id and status = 'visible';
    elsif p_type = 'photo' then update public.meetup_photos set status = 'hidden' where id = p_id and status = 'visible';
    elsif p_type = 'listing' then update public.listings set status = 'hidden', updated_at = now() where id = p_id and status in ('active', 'reserved', 'sold');
    elsif p_type = 'listing_message' then update public.listing_messages set status = 'hidden' where id = p_id and status = 'visible';
    elsif p_type = 'table_chat' then update public.bj_chat_messages set status = 'hidden' where id = p_id and status = 'visible';
    elsif p_type = 'group_chat' then update public.group_chat_messages set status = 'hidden' where id = p_id and status = 'visible';
    elsif p_type = 'creator' then update public.creator_profiles set status = 'hidden' where user_id = p_id and status = 'visible';
    elsif p_type = 'creator_message' then update public.creator_messages set status = 'hidden' where id = p_id and status = 'visible';
    else update public.trend_entries set image_status = 'hidden' where id = p_id and image_status = 'visible'; end if;
    return 'hidden';
  end if;
  return 'reported';
end $$;

create or replace function public.moderate_content(p_type text, p_id uuid, p_action text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_status text := case p_action when 'restore' then 'visible' when 'remove' then 'removed' else null end;
begin
  if not public.is_moderator() then raise exception 'moderators only' using errcode = '42501'; end if;
  if p_action not in ('restore', 'remove', 'dismiss') then raise exception 'bad action'; end if;
  if v_status is not null then
    if p_type = 'post' then update public.board_posts set status = v_status where id = p_id;
    elsif p_type = 'comment' then update public.board_comments set status = v_status where id = p_id;
    elsif p_type = 'photo' then update public.meetup_photos set status = v_status where id = p_id and status <> 'removed';
    elsif p_type = 'listing' then
      update public.listings set status = case v_status when 'visible' then 'active' else v_status end, updated_at = now()
      where id = p_id and status <> 'removed';
    elsif p_type = 'listing_message' then update public.listing_messages set status = v_status where id = p_id and status <> 'removed';
    elsif p_type = 'table_chat' then update public.bj_chat_messages set status = v_status where id = p_id and status <> 'removed';
    elsif p_type = 'group_chat' then update public.group_chat_messages set status = v_status where id = p_id and status <> 'removed';
    elsif p_type = 'creator' then update public.creator_profiles set status = v_status, updated_at = now() where user_id = p_id and status <> 'removed';
    elsif p_type = 'creator_message' then update public.creator_messages set status = v_status where id = p_id and status <> 'removed';
    elsif p_type = 'trend_image' then update public.trend_entries set image_status = v_status where id = p_id and image_status in ('visible', 'hidden'); end if;
  end if;
  update public.content_reports
  set resolved_at = now(), resolution = case p_action when 'restore' then 'restored' when 'remove' then 'removed' else 'dismissed' end
  where target_type = p_type and target_id = p_id and resolved_at is null;
end $$;

commit;

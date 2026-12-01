-- Groups (ADR 0063, issue #42): ongoing study groups, coffee crews, food clubs and game nights.
-- The creator picks Open (listed; anyone signed in joins) or Invite-only (hidden; join with a
-- 6-character code a member shares). Only members see an invite-only group, the member list and
-- the code. Every write goes through the functions below; RLS is read-only. Blocking (ADR 0051)
-- applies: you can't join a group whose owner you've blocked or who blocked you, and the member
-- list leaves out blocked pairs. Group meetups come in a later migration. Run after 035. Safe to re-run.
begin;

create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 3 and 60),
  category text not null check (category in ('coffee', 'study', 'food', 'sports', 'gaming', 'skills', 'other')),
  description text not null default '' check (char_length(description) <= 500),
  course_code text check (course_code ~ '^[A-Z][A-Z0-9]{2,3} [0-9]{3}[A-Z0-9]{0,3}$'),
  access text not null default 'open' check (access in ('open', 'invite')),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  member_count integer not null default 0 check (member_count >= 0),
  hidden boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists groups_open_idx on public.groups (category, created_at desc) where access = 'open' and not hidden;
create index if not exists groups_owner_idx on public.groups (owner_id);

create table if not exists public.group_members (
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  joined_at timestamptz not null default now(),
  primary key (group_id, user_id)
);
create index if not exists group_members_user_idx on public.group_members (user_id);

-- Invite codes live apart from groups so only members can read them.
create table if not exists public.group_invites (
  group_id uuid primary key references public.groups(id) on delete cascade,
  code text not null unique check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  created_at timestamptz not null default now()
);

/** True when the signed-in student is in the group. Used by the policies below. */
create or replace function public.is_group_member(p_group uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.group_members where group_id = p_group and user_id = (select auth.uid()));
$$;

alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.group_invites enable row level security;
revoke all on public.groups, public.group_members, public.group_invites from public, anon, authenticated;
grant select on public.groups to anon, authenticated;
grant select on public.group_members, public.group_invites to authenticated;

drop policy if exists "Read open or own groups" on public.groups;
create policy "Read open or own groups" on public.groups for select to anon, authenticated
  using (not hidden and (access = 'open' or public.is_group_member(id)));
drop policy if exists "Members read members" on public.group_members;
create policy "Members read members" on public.group_members for select to authenticated
  using (public.is_group_member(group_id));
drop policy if exists "Members read the invite code" on public.group_invites;
create policy "Members read the invite code" on public.group_invites for select to authenticated
  using (public.is_group_member(group_id));

-- member_count follows group_members, whichever function adds or removes the row.
create or replace function public.groups_count_members() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    update public.groups set member_count = member_count + 1 where id = new.group_id;
  else
    update public.groups set member_count = greatest(member_count - 1, 0) where id = old.group_id;
  end if;
  return null;
end $$;
drop trigger if exists group_members_count on public.group_members;
create trigger group_members_count after insert or delete on public.group_members
  for each row execute function public.groups_count_members();

-- Helpers -----------------------------------------------------------------------------------------

/** A fresh, unused 6-character code (no 0/O/1/I, like Drift rooms). */
create or replace function public.group_new_code() returns text
language plpgsql volatile set search_path = '' as $$
declare v_alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; v_code text;
begin
  loop
    v_code := (select string_agg(substr(v_alphabet, 1 + floor(random() * length(v_alphabet))::int, 1), '') from generate_series(1, 6));
    exit when not exists (select 1 from public.group_invites where code = v_code);
  end loop;
  return v_code;
end $$;

/** The caller's role in a group, or null. */
create or replace function public.group_role(p_group uuid, p_user uuid) returns text
language sql stable security definer set search_path = '' as $$
  select role from public.group_members where group_id = p_group and user_id = p_user;
$$;

/** Checks the fields a creator or admin sends, and tidies them. */
create or replace function public.group_check_fields(
  p_name text, p_category text, p_description text, p_course_code text, p_access text
) returns void
language plpgsql immutable set search_path = '' as $$
begin
  if char_length(btrim(coalesce(p_name, ''))) not between 3 and 60 then
    raise exception 'name length' using errcode = '22023', hint = 'name';
  end if;
  if coalesce(p_category, '') not in ('coffee', 'study', 'food', 'sports', 'gaming', 'skills', 'other') then
    raise exception 'unknown category' using errcode = '22023', hint = 'category';
  end if;
  if char_length(btrim(coalesce(p_description, ''))) > 500 then
    raise exception 'description length' using errcode = '22023', hint = 'description';
  end if;
  if nullif(btrim(coalesce(p_course_code, '')), '') is not null
     and btrim(p_course_code) !~ '^[A-Z][A-Z0-9]{2,3} [0-9]{3}[A-Z0-9]{0,3}$' then
    raise exception 'bad course code' using errcode = '22023', hint = 'course';
  end if;
  if coalesce(p_access, '') not in ('open', 'invite') then
    raise exception 'unknown access' using errcode = '22023', hint = 'access';
  end if;
end $$;

/** Adds the caller to a group after the shared checks (limits, blocks, size). */
create or replace function public.group_add_member(p_group public.groups, p_user uuid) returns text
language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.group_members where group_id = p_group.id and user_id = p_user) then return 'already'; end if;
  if public.blocked_between(p_user, p_group.owner_id) then
    raise exception 'blocked' using errcode = '42501', hint = 'blocked';
  end if;
  if p_group.member_count >= 200 then raise exception 'group full' using errcode = 'P0001', hint = 'full'; end if;
  if (select count(*) from public.group_members where user_id = p_user) >= 30 then
    raise exception 'too many groups' using errcode = 'P0001', hint = 'join-limit';
  end if;
  insert into public.group_members (group_id, user_id) values (p_group.id, p_user);
  return 'joined';
end $$;

-- Creating and editing ----------------------------------------------------------------------------

/** Starts a group with the caller as owner. 5 owned groups at most, 3 new ones a day. */
create or replace function public.create_group(
  p_name text, p_category text, p_description text, p_course_code text, p_access text
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_id uuid;
begin
  perform public.group_check_fields(p_name, p_category, p_description, p_course_code, p_access);
  if (select count(*) from public.groups where owner_id = v_user) >= 5 then
    raise exception 'too many groups' using errcode = 'P0001', hint = 'own-limit';
  end if;
  if (select count(*) from public.groups where owner_id = v_user and created_at > now() - interval '1 day') >= 3 then
    raise exception 'creating too fast' using errcode = 'P0001', hint = 'rate-limit';
  end if;
  if (select count(*) from public.group_members where user_id = v_user) >= 30 then
    raise exception 'too many groups' using errcode = 'P0001', hint = 'join-limit';
  end if;
  insert into public.groups (name, category, description, course_code, access, owner_id)
  values (btrim(p_name), p_category, btrim(coalesce(p_description, '')), nullif(btrim(coalesce(p_course_code, '')), ''), p_access, v_user)
  returning id into v_id;
  insert into public.group_members (group_id, user_id, role) values (v_id, v_user, 'owner');
  if p_access = 'invite' then
    insert into public.group_invites (group_id, code) values (v_id, public.group_new_code());
  end if;
  return v_id;
end $$;

/** The owner or an admin edits the group. Switching to invite-only makes a code; to open drops it. */
create or replace function public.update_group(
  p_id uuid, p_name text, p_category text, p_description text, p_course_code text, p_access text
) returns void
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user();
begin
  if coalesce(public.group_role(p_id, v_user), '') not in ('owner', 'admin') then
    raise exception 'not a group admin' using errcode = '42501';
  end if;
  perform public.group_check_fields(p_name, p_category, p_description, p_course_code, p_access);
  update public.groups
  set name = btrim(p_name), category = p_category, description = btrim(coalesce(p_description, '')),
      course_code = nullif(btrim(coalesce(p_course_code, '')), ''), access = p_access, updated_at = now()
  where id = p_id;
  if p_access = 'invite' then
    insert into public.group_invites (group_id, code) values (p_id, public.group_new_code()) on conflict (group_id) do nothing;
  else
    delete from public.group_invites where group_id = p_id;
  end if;
end $$;

/** The owner or an admin replaces the invite code (the old one stops working). */
create or replace function public.reset_group_code(p_id uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_code text := public.group_new_code();
begin
  if coalesce(public.group_role(p_id, v_user), '') not in ('owner', 'admin') then
    raise exception 'not a group admin' using errcode = '42501';
  end if;
  update public.group_invites set code = v_code, created_at = now() where group_id = p_id;
  if not found then raise exception 'group is open' using errcode = 'P0002'; end if;
  return v_code;
end $$;

/** Only the owner deletes a group. */
create or replace function public.delete_group(p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user();
begin
  delete from public.groups where id = p_id and owner_id = v_user;
  if not found then raise exception 'not the owner' using errcode = '42501'; end if;
end $$;

-- Joining and leaving -----------------------------------------------------------------------------

/** Join an open group. Returns 'joined' or 'already'. */
create or replace function public.join_group(p_id uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_group public.groups%rowtype;
begin
  select * into v_group from public.groups where id = p_id and not hidden for update;
  if not found or v_group.access <> 'open' then raise exception 'no such group' using errcode = 'P0002'; end if;
  return public.group_add_member(v_group, v_user);
end $$;

/** Join with an invite code. Returns the group's id. */
create or replace function public.join_group_by_code(p_code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_group public.groups%rowtype;
begin
  select g.* into v_group from public.groups g join public.group_invites i on i.group_id = g.id
  where i.code = upper(btrim(coalesce(p_code, ''))) and not g.hidden for update of g;
  if not found then raise exception 'no such code' using errcode = 'P0002'; end if;
  perform public.group_add_member(v_group, v_user);
  return v_group.id;
end $$;

/**
 * Leave a group. An owner who leaves hands the group to the longest-serving admin, else member;
 * the last one out deletes it. Returns 'left' or 'deleted'.
 */
create or replace function public.leave_group(p_id uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_role text; v_next uuid;
begin
  select role into v_role from public.group_members where group_id = p_id and user_id = v_user for update;
  if v_role is null then raise exception 'not a member' using errcode = 'P0002'; end if;
  if v_role = 'owner' then
    select user_id into v_next from public.group_members
    where group_id = p_id and user_id <> v_user
    order by (role = 'admin') desc, joined_at, user_id limit 1;
    if v_next is null then
      delete from public.groups where id = p_id;
      return 'deleted';
    end if;
    update public.group_members set role = 'owner' where group_id = p_id and user_id = v_next;
    update public.groups set owner_id = v_next, updated_at = now() where id = p_id;
  end if;
  delete from public.group_members where group_id = p_id and user_id = v_user;
  return 'left';
end $$;

-- Running the group -------------------------------------------------------------------------------

/** The owner removes anyone; an admin removes members (not other admins or the owner). */
create or replace function public.remove_group_member(p_id uuid, p_user uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user(); v_mine text := public.group_role(p_id, v_user); v_theirs text := public.group_role(p_id, p_user);
begin
  if v_theirs is null then raise exception 'not a member' using errcode = 'P0002'; end if;
  if p_user = v_user or v_theirs = 'owner' or not (v_mine = 'owner' or (v_mine = 'admin' and v_theirs = 'member')) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  delete from public.group_members where group_id = p_id and user_id = p_user;
end $$;

/** The owner makes a member an admin, or back. */
create or replace function public.set_group_admin(p_id uuid, p_user uuid, p_admin boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user();
begin
  if coalesce(public.group_role(p_id, v_user), '') <> 'owner' then raise exception 'not the owner' using errcode = '42501'; end if;
  update public.group_members set role = case when p_admin then 'admin' else 'member' end
  where group_id = p_id and user_id = p_user and role <> 'owner';
  if not found then raise exception 'not a member' using errcode = 'P0002'; end if;
end $$;

/** Members of a group you're in, owner first, with display names; blocked pairs left out. */
create or replace function public.group_member_list(p_id uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'user_id', m.user_id, 'name', coalesce(p.display_name, 'Martlet Student'), 'role', m.role,
    'joined_at', m.joined_at, 'me', m.user_id = (select auth.uid())
  ) order by array_position(array['owner', 'admin', 'member'], m.role), m.joined_at), '[]'::jsonb)
  from public.group_members m left join public.profiles p on p.id = m.user_id
  where m.group_id = p_id and public.is_group_member(p_id)
    and (m.user_id = (select auth.uid()) or not public.blocked_between((select auth.uid()), m.user_id));
$$;

revoke execute on function public.group_new_code(), public.group_role(uuid, uuid),
  public.group_check_fields(text, text, text, text, text), public.group_add_member(public.groups, uuid),
  public.groups_count_members() from public, anon, authenticated;
revoke execute on function public.is_group_member(uuid) from public;
grant execute on function public.is_group_member(uuid) to anon, authenticated;
revoke execute on function public.create_group(text, text, text, text, text), public.update_group(uuid, text, text, text, text, text),
  public.reset_group_code(uuid), public.delete_group(uuid), public.join_group(uuid), public.join_group_by_code(text),
  public.leave_group(uuid), public.remove_group_member(uuid, uuid), public.set_group_admin(uuid, uuid, boolean),
  public.group_member_list(uuid) from public, anon;
grant execute on function public.create_group(text, text, text, text, text), public.update_group(uuid, text, text, text, text, text),
  public.reset_group_code(uuid), public.delete_group(uuid), public.join_group(uuid), public.join_group_by_code(text),
  public.leave_group(uuid), public.remove_group_member(uuid, uuid), public.set_group_admin(uuid, uuid, boolean),
  public.group_member_list(uuid) to authenticated;

commit;

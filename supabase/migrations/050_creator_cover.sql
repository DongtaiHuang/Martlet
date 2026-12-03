-- Creator cover choice (ADR 0069): a creator picks which portfolio image shows on their
-- directory card. No choice means the oldest image, as before. Run after 029. Safe to re-run.
begin;

alter table public.creator_works add column if not exists is_cover boolean not null default false;
create unique index if not exists creator_works_one_cover_idx on public.creator_works (creator_id) where is_cover;

-- p_work null clears the choice.
create or replace function public.set_creator_cover(p_work uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_user uuid := public.board_require_user();
begin
  if not exists (select 1 from public.creator_profiles where user_id = v_user and status <> 'removed') then
    raise exception 'no creator profile' using errcode = 'P0002';
  end if;
  if p_work is not null and not exists (
    select 1 from public.creator_works where id = p_work and creator_id = v_user and has_image
  ) then
    raise exception 'no such image work' using errcode = 'P0002';
  end if;
  update public.creator_works set is_cover = false where creator_id = v_user and is_cover;
  update public.creator_works set is_cover = true where id = p_work and creator_id = v_user;
end $$;

revoke execute on function public.set_creator_cover(uuid) from public, anon;
grant execute on function public.set_creator_cover(uuid) to authenticated;

commit;

-- Portfolio filters + soft delete + optional cover URL for weddings.
-- Apply after migrations 001–003.

do $$ begin
  create type public.wedding_location_type as enum ('south_africa', 'international');
exception
  when duplicate_object then null;
end $$;

do $$ begin
  create type public.wedding_media_kind as enum ('photography', 'film');
exception
  when duplicate_object then null;
end $$;

alter table public.wedding_stories
  add column if not exists location_type public.wedding_location_type,
  add column if not exists media_kinds public.wedding_media_kind[] not null default '{photography}'::public.wedding_media_kind[],
  add column if not exists cover_url text,
  add column if not exists deleted_at timestamptz;

create index if not exists wedding_stories_public_list_idx
  on public.wedding_stories (status, sort_order)
  where deleted_at is null;

create index if not exists wedding_stories_location_type_idx
  on public.wedding_stories (location_type)
  where deleted_at is null;

comment on column public.wedding_stories.location_type is
  'Filter: South Africa vs International destinations.';
comment on column public.wedding_stories.media_kinds is
  'Filter tags: photography and/or film.';
comment on column public.wedding_stories.cover_url is
  'Optional cover image URL/path when Cloudinary media_asset is unset.';
comment on column public.wedding_stories.deleted_at is
  'Soft delete timestamp; null means active.';

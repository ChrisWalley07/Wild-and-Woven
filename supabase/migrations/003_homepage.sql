-- Homepage content model: featured stories, hero media, availability.
-- Apply after 001_cms_schema.sql and 002_site_chrome_settings.sql.

-- Featured portfolio control (homepage featured weddings section)
alter table public.wedding_stories
  add column if not exists featured boolean not null default false,
  add column if not exists featured_sort_order int not null default 0;

create index if not exists wedding_stories_featured_idx
  on public.wedding_stories (featured, featured_sort_order)
  where featured = true;

-- Optional second image for founders (working / process photograph)
alter table public.founders
  add column if not exists working_media_id uuid references public.media_assets (id) on delete set null;

-- Hero video + poster on pages (home uses these; stills remain hero_media_id)
alter table public.pages
  add column if not exists hero_video_media_id uuid references public.media_assets (id) on delete set null,
  add column if not exists hero_poster_media_id uuid references public.media_assets (id) on delete set null;

-- Limited weddings accepted per month (homepage availability). Confirm operationally.
alter table public.site_settings
  add column if not exists weddings_per_month int;

comment on column public.wedding_stories.featured is
  'When true, story may appear in homepage Featured Weddings.';
comment on column public.wedding_stories.featured_sort_order is
  'Order among featured stories on the homepage (lower first).';
comment on column public.site_settings.weddings_per_month is
  'Editable limited-availability number for homepage (e.g. 2). Confirm with studio.';
comment on column public.pages.hero_video_media_id is
  'Optional background video for page hero (homepage).';
comment on column public.pages.hero_poster_media_id is
  'Poster / first frame shown before video loads.';

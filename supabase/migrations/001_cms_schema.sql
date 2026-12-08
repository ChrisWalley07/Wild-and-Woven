-- Wild & Woven CMS schema (Stage 1)
-- Apply in Supabase SQL editor or via Supabase CLI.

create extension if not exists "pgcrypto";

create type public.content_status as enum ('draft', 'published');
create type public.media_resource_type as enum ('image', 'video', 'raw');

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Admin profiles (maps Supabase Auth users → owner role)
-- ---------------------------------------------------------------------------
create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'owner' check (role in ('owner')),
  display_name text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Site settings (singleton)
-- ---------------------------------------------------------------------------
create table public.site_settings (
  id int primary key default 1 check (id = 1),
  brand_name text not null default 'WILD & WOVEN',
  brand_line text not null default 'Two perspectives. One extraordinary story.',
  contact_email text,
  contact_phone text,
  instagram_url text,
  based_in text,
  default_seo_title text,
  default_seo_description text,
  enquire_intro text,
  hailo_enquire_embed_code text,
  updated_at timestamptz not null default now()
);

create trigger site_settings_updated_at
before update on public.site_settings
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Media (Cloudinary references)
-- ---------------------------------------------------------------------------
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  public_id text not null unique,
  resource_type public.media_resource_type not null default 'image',
  format text,
  width int,
  height int,
  bytes int,
  alt text not null default '',
  caption text,
  folder text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger media_assets_updated_at
before update on public.media_assets
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Pages (flexible section JSON)
-- ---------------------------------------------------------------------------
create table public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  sections jsonb not null default '[]'::jsonb,
  hero_media_id uuid references public.media_assets (id) on delete set null,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger pages_updated_at
before update on public.pages
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Founders
-- ---------------------------------------------------------------------------
create table public.founders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  bio text not null default '',
  portrait_media_id uuid references public.media_assets (id) on delete set null,
  sort_order int not null default 0,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger founders_updated_at
before update on public.founders
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Collections & wedding stories
-- ---------------------------------------------------------------------------
create table public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  cover_media_id uuid references public.media_assets (id) on delete set null,
  sort_order int not null default 0,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger collections_updated_at
before update on public.collections
for each row execute function public.set_updated_at();

create table public.wedding_stories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  couple_names text not null,
  location text,
  wedding_date date,
  excerpt text not null default '',
  body text not null default '',
  cover_media_id uuid references public.media_assets (id) on delete set null,
  collection_id uuid references public.collections (id) on delete set null,
  hailo_embed_code text,
  sort_order int not null default 0,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger wedding_stories_updated_at
before update on public.wedding_stories
for each row execute function public.set_updated_at();

create table public.story_gallery_items (
  id uuid primary key default gen_random_uuid(),
  story_id uuid not null references public.wedding_stories (id) on delete cascade,
  media_asset_id uuid not null references public.media_assets (id) on delete cascade,
  caption text,
  alt_override text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index story_gallery_items_story_id_idx on public.story_gallery_items (story_id, sort_order);

-- ---------------------------------------------------------------------------
-- Packages, testimonials, journal
-- ---------------------------------------------------------------------------
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  price_label text not null default '',
  blurb text not null default '',
  inclusions text[] not null default '{}',
  featured boolean not null default false,
  sort_order int not null default 0,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger packages_updated_at
before update on public.packages
for each row execute function public.set_updated_at();

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  attribution text not null,
  location text,
  wedding_date text,
  related_story_id uuid references public.wedding_stories (id) on delete set null,
  sort_order int not null default 0,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger testimonials_updated_at
before update on public.testimonials
for each row execute function public.set_updated_at();

create table public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  cover_media_id uuid references public.media_assets (id) on delete set null,
  author_name text,
  status public.content_status not null default 'draft',
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger journal_posts_updated_at
before update on public.journal_posts
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- RLS (baseline — tighten in Stage 2 with real owner user)
-- ---------------------------------------------------------------------------
alter table public.site_settings enable row level security;
alter table public.media_assets enable row level security;
alter table public.pages enable row level security;
alter table public.founders enable row level security;
alter table public.collections enable row level security;
alter table public.wedding_stories enable row level security;
alter table public.story_gallery_items enable row level security;
alter table public.packages enable row level security;
alter table public.testimonials enable row level security;
alter table public.journal_posts enable row level security;
alter table public.admin_users enable row level security;

-- Public read of published content (anon + authenticated)
create policy "Public read published pages"
  on public.pages for select
  using (status = 'published');

create policy "Public read published founders"
  on public.founders for select
  using (status = 'published');

create policy "Public read published collections"
  on public.collections for select
  using (status = 'published');

create policy "Public read published stories"
  on public.wedding_stories for select
  using (status = 'published');

create policy "Public read gallery for published stories"
  on public.story_gallery_items for select
  using (
    exists (
      select 1 from public.wedding_stories s
      where s.id = story_id and s.status = 'published'
    )
  );

create policy "Public read published packages"
  on public.packages for select
  using (status = 'published');

create policy "Public read published testimonials"
  on public.testimonials for select
  using (status = 'published');

create policy "Public read published journal"
  on public.journal_posts for select
  using (status = 'published');

create policy "Public read site settings"
  on public.site_settings for select
  using (true);

create policy "Public read media assets"
  on public.media_assets for select
  using (true);

-- Owner full access helper
create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users a
    where a.user_id = auth.uid() and a.role = 'owner'
  );
$$;

create policy "Owners manage site settings"
  on public.site_settings for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage media"
  on public.media_assets for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage pages"
  on public.pages for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage founders"
  on public.founders for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage collections"
  on public.collections for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage stories"
  on public.wedding_stories for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage gallery"
  on public.story_gallery_items for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage packages"
  on public.packages for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage testimonials"
  on public.testimonials for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners manage journal"
  on public.journal_posts for all
  using (public.is_owner())
  with check (public.is_owner());

create policy "Owners read admin_users"
  on public.admin_users for select
  using (public.is_owner() or user_id = auth.uid());

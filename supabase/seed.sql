-- Placeholder seed content for Wild & Woven (clearly marked).
-- Apply after migrations 001–004. Replace via /admin once live.
-- Never invent real couples, venues, or testimonials beyond [PLACEHOLDER] labels.

insert into public.site_settings (
  id,
  brand_name,
  brand_line,
  brand_description,
  contact_email,
  contact_phone,
  instagram_url,
  based_in,
  location_label,
  availability_text,
  weddings_per_month,
  default_seo_title,
  default_seo_description,
  enquire_intro,
  navigation
) values (
  1,
  'WILD & WOVEN',
  'Two perspectives. One extraordinary story.',
  '[PLACEHOLDER] Premium wedding photography and cinematography from South Africa — South African, African and international destination celebrations.',
  null,
  null,
  null,
  null,
  'South Africa',
  '[PLACEHOLDER] Available for destination weddings worldwide',
  2,
  'WILD & WOVEN | Wedding Photography & Cinematography',
  '[PLACEHOLDER] Premium wedding photography and cinematography from South Africa.',
  '[PLACEHOLDER] Tell us about your day — we will reply with availability and next steps.',
  '[
    {"href":"/work","label":"The Work"},
    {"href":"/our-story","label":"Our Story"},
    {"href":"/experience","label":"Experience"},
    {"href":"/journal","label":"Journal"},
    {"href":"/enquire","label":"Enquire","emphasize":true}
  ]'::jsonb
) on conflict (id) do update set
  brand_name = excluded.brand_name,
  brand_line = excluded.brand_line,
  brand_description = excluded.brand_description,
  contact_email = excluded.contact_email,
  contact_phone = excluded.contact_phone,
  instagram_url = excluded.instagram_url,
  based_in = excluded.based_in,
  location_label = excluded.location_label,
  availability_text = excluded.availability_text,
  weddings_per_month = excluded.weddings_per_month,
  navigation = excluded.navigation,
  updated_at = now();

insert into public.media_assets (id, public_id, resource_type, format, width, height, alt, caption, folder)
values
  ('11111111-1111-1111-1111-111111111101', 'wild-and-woven/placeholders/hero', 'image', 'jpg', 2400, 1600, '[PLACEHOLDER] Hero still — open light over landscape', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111102', 'wild-and-woven/placeholders/story-cover', 'image', 'jpg', 2000, 1333, '[PLACEHOLDER] Story cover', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111103', 'wild-and-woven/placeholders/hero-poster', 'image', 'jpg', 2400, 1350, '[PLACEHOLDER] Hero video poster frame', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111104', 'wild-and-woven/placeholders/hero-video', 'video', 'mp4', 1920, 1080, '[PLACEHOLDER] Hero background film', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111105', 'wild-and-woven/placeholders/story-cover-b', 'image', 'jpg', 1600, 2000, '[PLACEHOLDER] Story cover B', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111106', 'wild-and-woven/placeholders/story-cover-c', 'image', 'jpg', 2200, 1400, '[PLACEHOLDER] Story cover C', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111107', 'wild-and-woven/placeholders/film-still', 'image', 'jpg', 2400, 1350, '[PLACEHOLDER] Cinematic film still', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111108', 'wild-and-woven/placeholders/founder-a', 'image', 'jpg', 1600, 2000, '[PLACEHOLDER] Founder A portrait', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111109', 'wild-and-woven/placeholders/founder-b', 'image', 'jpg', 1600, 2000, '[PLACEHOLDER] Founder B portrait', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111110', 'wild-and-woven/placeholders/working-a', 'image', 'jpg', 2000, 1333, '[PLACEHOLDER] Filmmaking process still', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111111', 'wild-and-woven/placeholders/working-b', 'image', 'jpg', 2000, 1333, '[PLACEHOLDER] Photography process still', '[PLACEHOLDER]', 'wild-and-woven/placeholders')
on conflict (public_id) do nothing;

insert into public.pages (
  slug, title, sections, hero_media_id, hero_poster_media_id, hero_video_media_id,
  status, published_at, seo_title, seo_description
)
values (
  'home',
  'Home',
  '[
    {"id":"hero","type":"home_hero","brandMark":"WILD & WOVEN","headline":"Two perspectives. One extraordinary story.","supportingText":"Wedding photography and cinematography, thoughtfully created in South Africa and beyond.","enquireLabel":"Enquire","enquireHref":"/enquire","scrollLabel":"Scroll"},
    {"id":"intro","type":"home_intro","heading":"Some stories deserve more than one perspective.","body":"[PLACEHOLDER] Photography and cinematography work together here — stills and film documenting real emotion, atmosphere, relationships and the quiet details that make a day feel complete."},
    {"id":"featured","type":"home_featured","eyebrow":"The Work","heading":"Featured weddings","lede":"[PLACEHOLDER] A selection of recent celebrations — each told through photographs and film.","viewAllLabel":"View the work","viewAllHref":"/work"},
    {"id":"film","type":"home_film","eyebrow":"Film","heading":"More than a moment. A feeling that stays.","body":"[PLACEHOLDER] Immersive wedding films shaped with the sensibility of a luxury film studio — emotion first, craft always.","ctaLabel":"Explore the films","ctaHref":"/work","stillPublicId":"wild-and-woven/placeholders/film-still"},
    {"id":"perspectives","type":"home_perspectives","eyebrow":"Two perspectives","heading":"Photography and film, side by side.","body":"[PLACEHOLDER] A South African filmmaker/cinematographer and a Scottish photographer based in South Africa — complementary ways of seeing, one shared story."},
    {"id":"approach","type":"home_approach","heading":"Present in every moment. Intentional in every frame.","body":"[PLACEHOLDER] A documentary heart with an editorial eye — authenticity, atmosphere and storytelling. We stay present so the photographs and films feel like the day itself."},
    {"id":"availability","type":"home_availability","heading":"Limited availability","body":"[PLACEHOLDER] We intentionally accept a limited number of weddings each year — currently {count} per month — so every couple receives a personal, considered experience.","ctaLabel":"Check availability","ctaHref":"/enquire"},
    {"id":"testimonials","type":"home_testimonials","eyebrow":"Words","heading":"From couples we''ve celebrated with"},
    {"id":"enquiry","type":"home_enquiry","heading":"Let''s make something worth remembering.","ctaLabel":"Tell us about your wedding.","ctaHref":"/enquire"}
  ]'::jsonb,
  '11111111-1111-1111-1111-111111111101',
  '11111111-1111-1111-1111-111111111103',
  null,
  'published',
  now(),
  'WILD & WOVEN | Wedding Photography & Cinematography',
  '[PLACEHOLDER] Two perspectives. One extraordinary story. Premium wedding photography and cinematography from South Africa and beyond.'
) on conflict (slug) do update set
  sections = excluded.sections,
  hero_media_id = excluded.hero_media_id,
  hero_poster_media_id = excluded.hero_poster_media_id,
  hero_video_media_id = excluded.hero_video_media_id,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  updated_at = now();

insert into public.pages (
  slug, title, sections, hero_media_id, hero_poster_media_id, hero_video_media_id,
  status, published_at, seo_title, seo_description
)
values (
  'work',
  'The Work',
  '[
    {"id":"intro","type":"work_intro","heading":"Stories, beautifully told.","body":"An evolving collection of celebrations, places and people that have stayed with us."}
  ]'::jsonb,
  null,
  null,
  null,
  'published',
  now(),
  'The Work | WILD & WOVEN',
  '[PLACEHOLDER] Wedding stories — photography and film from South Africa and beyond.'
) on conflict (slug) do update set
  sections = excluded.sections,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  updated_at = now();

delete from public.founders;
insert into public.founders (
  name, role, bio, portrait_media_id, working_media_id, sort_order, status, published_at
) values
  (
    '[PLACEHOLDER Founder A]',
    'Filmmaker / Cinematographer',
    '[PLACEHOLDER] South African filmmaker bio — replace with the real founder story.',
    '11111111-1111-1111-1111-111111111108',
    '11111111-1111-1111-1111-111111111110',
    1,
    'published',
    now()
  ),
  (
    '[PLACEHOLDER Founder B]',
    'Photographer',
    '[PLACEHOLDER] Scottish photographer based in South Africa — replace with the real founder story.',
    '11111111-1111-1111-1111-111111111109',
    '11111111-1111-1111-1111-111111111111',
    2,
    'published',
    now()
  );

insert into public.collections (slug, title, description, cover_media_id, sort_order, status, published_at)
values (
  'featured',
  '[PLACEHOLDER] Featured stories',
  '[PLACEHOLDER] A selection of recent weddings.',
  '11111111-1111-1111-1111-111111111102',
  1,
  'published',
  now()
) on conflict (slug) do nothing;

insert into public.wedding_stories (
  slug, title, couple_names, location, location_type, wedding_date, excerpt, body,
  cover_media_id, cover_url, hailo_embed_code, media_kinds, featured,
  featured_sort_order, sort_order, status, published_at, seo_title
)
values
  (
    'placeholder-coastal-weekend',
    '[PLACEHOLDER] Coastal weekend',
    '[PLACEHOLDER Couple A]',
    '[PLACEHOLDER Venue / Location]',
    'south_africa',
    '2025-01-01',
    '[PLACEHOLDER] Short story excerpt.',
    '[PLACEHOLDER] Longer story body.',
    '11111111-1111-1111-1111-111111111102',
    null,
    null,
    '{photography,film}'::public.wedding_media_kind[],
    true,
    1,
    1,
    'published',
    now(),
    '[PLACEHOLDER] Coastal weekend | WILD & WOVEN'
  ),
  (
    'placeholder-garden-gathering',
    '[PLACEHOLDER] Garden gathering',
    '[PLACEHOLDER Couple B]',
    '[PLACEHOLDER Venue / Location]',
    'south_africa',
    '2024-11-01',
    '[PLACEHOLDER] Short story excerpt.',
    '[PLACEHOLDER] Longer story body.',
    '11111111-1111-1111-1111-111111111105',
    null,
    null,
    '{photography}'::public.wedding_media_kind[],
    true,
    2,
    2,
    'published',
    now(),
    null
  ),
  (
    'placeholder-mountain-light',
    '[PLACEHOLDER] Mountain light',
    '[PLACEHOLDER Couple C]',
    '[PLACEHOLDER Destination]',
    'international',
    '2024-09-01',
    '[PLACEHOLDER] Short story excerpt.',
    '[PLACEHOLDER] Longer story body.',
    '11111111-1111-1111-1111-111111111106',
    null,
    null,
    '{film}'::public.wedding_media_kind[],
    true,
    3,
    3,
    'published',
    now(),
    null
  )
on conflict (slug) do update set
  couple_names = excluded.couple_names,
  location = excluded.location,
  location_type = excluded.location_type,
  cover_media_id = excluded.cover_media_id,
  media_kinds = excluded.media_kinds,
  featured = excluded.featured,
  featured_sort_order = excluded.featured_sort_order,
  updated_at = now();

insert into public.packages (slug, name, price_label, blurb, inclusions, featured, sort_order, status, published_at)
values
  ('the-wild', '[PLACEHOLDER] The Wild', '[PRICE]', '[PLACEHOLDER] Intimate coverage.', array['[PLACEHOLDER] Inclusion 1','[PLACEHOLDER] Inclusion 2'], false, 1, 'published', now()),
  ('the-woven', '[PLACEHOLDER] The Woven', '[PRICE]', '[PLACEHOLDER] Full-day storytelling.', array['[PLACEHOLDER] Inclusion 1','[PLACEHOLDER] Inclusion 2','[PLACEHOLDER] Inclusion 3'], true, 2, 'published', now())
on conflict (slug) do nothing;

delete from public.testimonials;
insert into public.testimonials (quote, attribution, location, wedding_date, sort_order, status, published_at)
values
  (
    '[PLACEHOLDER] They caught the quiet looks we would have forgotten.',
    '[PLACEHOLDER Couple]',
    '[PLACEHOLDER Location]',
    '[Month Year]',
    1,
    'published',
    now()
  ),
  (
    '[PLACEHOLDER] The film feels like the day — not a highlight reel of poses.',
    '[PLACEHOLDER Couple]',
    '[PLACEHOLDER Location]',
    '[Month Year]',
    2,
    'published',
    now()
  );

insert into public.journal_posts (slug, title, excerpt, body, author_name, status, published_at, seo_title)
values (
  'placeholder-first-note',
  '[PLACEHOLDER] A note from the studio',
  '[PLACEHOLDER] Journal excerpt.',
  '[PLACEHOLDER] Journal body — replace with a real article.',
  'WILD & WOVEN',
  'published',
  now(),
  '[PLACEHOLDER] Journal | WILD & WOVEN'
) on conflict (slug) do nothing;

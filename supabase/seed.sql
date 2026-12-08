-- Placeholder seed content for Wild & Woven (clearly marked).
-- Apply after 001_cms_schema.sql. Replace via /admin once live.

insert into public.site_settings (
  id, brand_name, brand_line, contact_email, based_in,
  default_seo_title, default_seo_description, enquire_intro
) values (
  1,
  'WILD & WOVEN',
  'Two perspectives. One extraordinary story.',
  'hello@example.com',
  '[PLACEHOLDER] South Africa · destination worldwide',
  'WILD & WOVEN | Wedding Photography & Cinematography',
  '[PLACEHOLDER] Premium wedding photography and cinematography from South Africa.',
  '[PLACEHOLDER] Tell us about your day — we will reply with availability and next steps.'
) on conflict (id) do update set
  brand_name = excluded.brand_name,
  brand_line = excluded.brand_line,
  updated_at = now();

insert into public.media_assets (id, public_id, resource_type, format, width, height, alt, caption, folder)
values
  ('11111111-1111-1111-1111-111111111101', 'wild-and-woven/placeholders/hero', 'image', 'jpg', 2400, 1600, '[PLACEHOLDER] Hero still', '[PLACEHOLDER]', 'wild-and-woven/placeholders'),
  ('11111111-1111-1111-1111-111111111102', 'wild-and-woven/placeholders/story-cover', 'image', 'jpg', 2000, 1333, '[PLACEHOLDER] Story cover', '[PLACEHOLDER]', 'wild-and-woven/placeholders')
on conflict (public_id) do nothing;

insert into public.pages (slug, title, sections, hero_media_id, status, published_at, seo_title, seo_description)
values (
  'home',
  'Home',
  '[
    {"id":"hero","type":"hero","eyebrow":"[PLACEHOLDER] South Africa & beyond","heading":"WILD & WOVEN","subheading":"Two perspectives. One extraordinary story.","ctaLabel":"View the work","ctaHref":"/work"},
    {"id":"intro","type":"richtext","heading":"[PLACEHOLDER] Editorial films & photographs","body":"[PLACEHOLDER] Spontaneity and connection — wild energy, woven stories."}
  ]'::jsonb,
  '11111111-1111-1111-1111-111111111101',
  'published',
  now(),
  'WILD & WOVEN | Home',
  '[PLACEHOLDER] Homepage SEO description'
) on conflict (slug) do update set sections = excluded.sections, updated_at = now();

insert into public.founders (name, role, bio, sort_order, status, published_at)
values
  ('[PLACEHOLDER Founder A]', 'Filmmaker / Cinematographer', '[PLACEHOLDER] South African filmmaker bio.', 1, 'published', now()),
  ('[PLACEHOLDER Founder B]', 'Photographer', '[PLACEHOLDER] Scottish photographer based in South Africa.', 2, 'published', now());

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
  slug, title, couple_names, location, wedding_date, excerpt, body,
  cover_media_id, hailo_embed_code, sort_order, status, published_at, seo_title
)
select
  'placeholder-coastal-weekend',
  '[PLACEHOLDER] Coastal weekend',
  '[PLACEHOLDER Couple]',
  '[PLACEHOLDER Location]',
  '2025-01-01',
  '[PLACEHOLDER] Short story excerpt for the portfolio card.',
  '[PLACEHOLDER] Longer story body for the individual wedding page.',
  '11111111-1111-1111-1111-111111111102',
  null,
  1,
  'published',
  now(),
  '[PLACEHOLDER] Coastal weekend | WILD & WOVEN'
where not exists (
  select 1 from public.wedding_stories where slug = 'placeholder-coastal-weekend'
);

insert into public.packages (slug, name, price_label, blurb, inclusions, featured, sort_order, status, published_at)
values
  ('the-wild', '[PLACEHOLDER] The Wild', '[PRICE]', '[PLACEHOLDER] Intimate coverage.', array['[PLACEHOLDER] Inclusion 1','[PLACEHOLDER] Inclusion 2'], false, 1, 'published', now()),
  ('the-woven', '[PLACEHOLDER] The Woven', '[PRICE]', '[PLACEHOLDER] Full-day storytelling.', array['[PLACEHOLDER] Inclusion 1','[PLACEHOLDER] Inclusion 2','[PLACEHOLDER] Inclusion 3'], true, 2, 'published', now())
on conflict (slug) do nothing;

insert into public.testimonials (quote, attribution, location, wedding_date, sort_order, status, published_at)
values (
  '[PLACEHOLDER] They caught the quiet looks we would have forgotten.',
  '[PLACEHOLDER Couple]',
  '[PLACEHOLDER Location]',
  '[Month Year]',
  1,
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

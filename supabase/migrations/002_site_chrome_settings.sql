-- Site chrome fields for global navigation + footer (CMS-editable).
-- Apply after 001_cms_schema.sql.

alter table public.site_settings
  add column if not exists brand_description text,
  add column if not exists location_label text,
  add column if not exists availability_text text,
  add column if not exists navigation jsonb not null default '[
    {"href":"/work","label":"The Work"},
    {"href":"/our-story","label":"Our Story"},
    {"href":"/experience","label":"Experience"},
    {"href":"/journal","label":"Journal"},
    {"href":"/enquire","label":"Enquire","emphasize":true}
  ]'::jsonb;

comment on column public.site_settings.brand_description is
  'Short brand description for the footer; CMS-editable.';
comment on column public.site_settings.location_label is
  'Primary location line (e.g. South Africa).';
comment on column public.site_settings.availability_text is
  'Destination / availability line for the footer.';
comment on column public.site_settings.navigation is
  'Ordered primary nav items: [{href,label,emphasize?}].';

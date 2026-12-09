# Wild & Woven — Stage 1 architecture

Foundation for a production CMS-backed site. Public pages are **not** fully built yet; this stage locks routes, data model, design system, and integrations.

## Route map

| Route | Purpose | Stage |
| --- | --- | --- |
| `/` | Home (complete editorial + cinematic homepage) | **Home (done)** |
| `/work` | Portfolio / “The Work” (editorial grid + filters) | **Portfolio (done)** |
| `/work/[slug]` | Individual wedding story (basic page; full editorial later) | **Portfolio (basic done)** |
| `/our-story` | Studio story + founder profiles | 2 |
| `/experience` | Process, collections, pricing | 2 |
| `/journal` | Journal index | 2 |
| `/journal/[slug]` | Journal article | 2 |
| `/enquire` | Enquiry (Hailo / studio form per owner instructions) | 2 |
| `/design-system` | Full design-system showcase (internal, noindex) | **1–DS (done)** |
| `/admin` | Secure CMS overview | **Weddings CMS (done)**; other types later |
| `/admin/login` | Supabase Auth sign-in | stub (proxy enforces session when env set) |
| `/admin/weddings` | Wedding story CRUD, order, publish, soft delete | **done** |
| `/admin/...` | CRUD for remaining content types | later |
| `/api/preview` | Enable Next.js draft mode with shared secret | **done** |
| `/api/preview/disable` | Exit draft mode | **done** |
| `/api/cloudinary/sign` | Signed upload params for admin only | 2 |

Public content always loads through `src/lib/data/*` — never hardcoded in page components.

## Supabase schema (CMS)

Postgres in Supabase. All editorial tables share:

- `status` ∈ `draft` | `published`
- `published_at` (nullable until first publish)
- `created_at` / `updated_at`
- Optional `seo_title`, `seo_description`

### Tables

1. **`site_settings`** (singleton row) — brand name, brand line, brand description, location/availability copy, ordered `navigation` JSON, **`weddings_per_month`** (homepage limited availability; confirm operationally), contact email/phone, Instagram URL, default SEO, enquire intro. Email/Instagram render in the footer only when set.
2. **`pages`** — keyed by `slug` (`home`, `our-story`, `experience`, `enquire`, …). JSON `sections` for flexible blocks (headings, body, CTAs) editable in admin. Home also uses `hero_media_id`, `hero_poster_media_id`, `hero_video_media_id`.
3. **`media_assets`** — Cloudinary `public_id`, `resource_type` (`image`|`video`), `format`, width/height, `alt`, `caption`, folder/tags.
4. **`founders`** — name, role, bio, portrait `media_asset_id`, optional `working_media_id`, sort order, status.
5. **`collections`** — portfolio groupings (title, slug, description, cover asset, sort, status).
6. **`wedding_stories`** — title, slug, couple names, location, **`location_type`** (`south_africa`|`international`), date, excerpt, body, cover asset, optional **`cover_url`**, collection id, **`hailo_embed_code`** (owner-supplied raw embed markup only), **`media_kinds`** (`photography`|`film`[]), **`featured`** + **`featured_sort_order`** (homepage featured weddings), **`deleted_at`** (soft delete), status, SEO. Migration **`004_portfolio_weddings.sql`**.
7. **`story_gallery_items`** — story id, media asset id, caption, alt override, sort order.
8. **`packages`** — name, slug, price label, blurb, inclusions (text[]), featured flag, sort, status.
9. **`testimonials`** — quote, attribution, wedding date/location, related story (optional), sort, status.
10. **`journal_posts`** — title, slug, excerpt, body (markdown/HTML), cover asset, author, status, SEO, published_at.

### Draft / published / preview

- Public queries: `status = 'published'` (and `published_at <= now()` when set).
- Admin queries: all rows; editors toggle draft → published.
- **Preview:** Next.js `draftMode()`. `/api/preview?secret=…&slug=…` sets the draft cookie after validating `PREVIEW_SECRET`. Data layer accepts `{ preview: boolean }` and, when draft mode is on, returns the latest row regardless of status. Preview links stay private to the owner.

### Auth & RLS (planned)

- Supabase Auth for owners only — **email + password** (owner decision recorded; not magic link).
- `profiles` / `admin_users` table: `user_id` → role `owner`.
- RLS: anonymous/`authenticated` **select** published only on public tables; **insert/update/delete** restricted to `owner`.
- Service role used only on trusted server routes (signed Cloudinary uploads, never exposed to the browser).

## `/admin` auth approach

1. `src/proxy.ts` matches `/admin/:path*` (except `/admin/login`).
2. Uses `@supabase/ssr` to read the session cookie.
3. No session → redirect to `/admin/login`.
4. Session without owner role → 403.
5. Admin UI (Stage 2+) is a private App Router segment with server actions / route handlers that write through the typed data layer.
6. `/admin/login` uses **email + password** via Supabase Auth (`signInWithPassword`). Create the owner user in the Supabase Auth dashboard (or invite), then insert their `user_id` into `admin_users`.

Stage 1 ships a stub `/admin` page and a proxy that allows access when Supabase env is unset (local foundation), and enforces session checks when configured.

## Cloudinary asset flow

1. Admin requests signature from `/api/cloudinary/sign` (auth required).
2. Browser uploads direct to Cloudinary (unsigned preset **or** signed params — prefer signed).
3. On success, admin saves `media_assets` row (`public_id`, type, dims, alt).
4. Public components `MediaImage` / `MediaVideo` build URLs via `src/lib/cloudinary/url.ts` (transforms: quality, width, format). No raw Cloudinary credentials in client bundles beyond cloud name (and only when needed for delivery URLs).

Env (server): `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`. Optional `CLOUDINARY_UPLOAD_FOLDER=wild-and-woven`.

## Hailo embeds

- Store **only** the official embed code the account owner pastes from Hailo Studio into `wedding_stories.hailo_embed_code` (and enquire integration snippets in settings when supplied).
- `HailoEmbed` parses/validates the markup: allowlisted iframe `src` hosts only (Hailo domains provided by the owner). Rejects scripts and unknown origins.
- **Do not** invent Hailo REST APIs or undocumented endpoints. Enquiry widgets follow the same rule when the owner supplies integration instructions.

## Deployment plan

| Target | Role |
| --- | --- |
| **Vercel** (user’s target) | Production host for Next.js; env vars; preview deployments per PR. |
| **Supabase** | Postgres + Auth + RLS. |
| **Cloudinary** | Media CDN. |
| **Hailo Studio** | Film delivery / enquiry embeds (owner-configured). |

**Production domain:** `wildandwovenstudios.co.za` (canonical site URL `https://wildandwovenstudios.co.za`).

This Cursor / Grok Build environment can run local `next dev` / `next build` for foundation work. **Production deploy is Vercel**, not Cursor `publish-app`, unless the owner later asks for a Cursor-hosted preview.

Site URL helpers live in `src/lib/site.ts` (`NEXT_PUBLIC_SITE_URL`, metadataBase, canonicals, sitemap, Open Graph). Default production URL is `https://wildandwovenstudios.co.za`.

### Vercel domain setup

1. Create/link the Vercel project to this repo; deploy `main`.
2. Project → **Settings → Domains** → add `wildandwovenstudios.co.za` (and optionally `www.wildandwovenstudios.co.za`).
3. Prefer **apex as primary**; redirect `www` → apex (or the reverse — keep one canonical).
4. At the DNS host for `.co.za`, add the records Vercel shows (typically `A`/`ALIAS` for apex and `CNAME` for `www`).
5. Wait for TLS to issue; confirm `https://wildandwovenstudios.co.za` loads.
6. Set Production env `NEXT_PUBLIC_SITE_URL=https://wildandwovenstudios.co.za` and redeploy so canonicals / sitemap / OG match.

### Supabase project (recorded)

- **Project URL (public):** `https://mvotecfjysglgzfouygg.supabase.co`
- Set as `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_URL` (see `.env.example`).
- **Publishable key (public by design):** prefer `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` / `SUPABASE_PUBLISHABLE_KEY`; code falls back to legacy `*_SUPABASE_ANON_KEY`. Do **not** commit key values — bind via secure secrets / Vercel env.
- **Still outstanding for Stage 2:** secret/service-role key (`SUPABASE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY`), Cloudinary values, Vercel project/DNS. Do **not** store or use any database password shared in chat — Auth/API keys and migrations via CLI/dashboard only.

### Supabase Auth redirect URLs

In the project at `https://mvotecfjysglgzfouygg.supabase.co` → **Authentication → URL configuration**:

- **Site URL:** `https://wildandwovenstudios.co.za`
- **Redirect URLs** (allowlist), matching `getAuthRedirectUrls()` in `src/lib/site.ts`:
  - `https://wildandwovenstudios.co.za/admin`
  - `https://wildandwovenstudios.co.za/admin/login`
  - `https://wildandwovenstudios.co.za/admin/**`
  - `https://wildandwovenstudios.co.za/api/auth/callback`
  - Local: `http://127.0.0.1:3000/admin/**`, `http://localhost:3000/admin/**`, and the matching `/api/auth/callback` URLs

Add the Vercel preview URL pattern later if preview Auth is needed (e.g. `https://*-your-team.vercel.app/**`).

### Suggested Vercel env

```
NEXT_PUBLIC_SITE_URL=https://wildandwovenstudios.co.za
NEXT_PUBLIC_SUPABASE_URL=https://mvotecfjysglgzfouygg.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
# Legacy aliases still supported:
# NEXT_PUBLIC_SUPABASE_ANON_KEY=  SUPABASE_SERVICE_ROLE_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
PREVIEW_SECRET=
```

Server / Cursor binding also accepts `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` (and legacy `SUPABASE_ANON_KEY`) because some hosts reserve `NEXT_PUBLIC_*` binding.

## Design system

Palette matched to the Olive Heirloom reference (computed hex), exposed as CSS variables + Tailwind tokens:

| Token | Hex | Role |
| --- | --- | --- |
| `--color-sand` / `stone` | `#C8BCAC` | Light page bands, soft text on dark |
| `--color-sand-light` / `ivory` | `#D4CEC4` | Primary light background |
| `--color-olive-deep` / `charcoal` | `#27290F` | Dark cinematic surfaces, footer |
| `--color-olive-mid` | `#44471F` | Marquee / thin bands |
| `--color-plum` | `#2C1119` | Full-screen menu, plum sections |
| `--color-mauve` / `olive` | `#8F5C63` | CTA fill, menu links, accents |
| `--color-gold` | `#9D8357` | Type/borders on dark; labels on dark |
| `--color-ink` | `#0A0000` | Body + labels on light |
| `--color-caption` | `#191111` | Photo captions on light |
| `--color-white` | `#FFFFFF` | Rare accents |

**WCAG:** gold on sand / sand-light **fails AA** for small text (reference does this on dark only). We keep gold for dark surfaces; on light surfaces labels use ink/caption. Mauve on sand fails for small text — use for large type/CTAs with ink text on mauve fill (CTA ink-on-mauve passes large/UI).

Typography (all free — Google Fonts + system mono; **no commercial licence required**):

1. **Instrument Serif 400** — uppercase display (`next/font`)
2. **Monsieur La Doulaise 400** — script accents / ghost marks
3. **Courier New** — caps labels, nav, CTAs, meta (system stack)
4. **Lato 300** — body copy (~13px / 1.8)

Roles live in `globals.css` / `components/typography/Type.tsx`.

Layout primitives: `Container`, `Section`, `EditorialGrid`, `Breakout`, spacing scale `--space-1`…`--space-11`, max widths narrow/prose/content/wide.

Reusable sections (props-only content): `PageIntro`, `EditorialHeading`, `FullBleedImage`, `SplitSection`, `ImageGallery`, `ImageCaption`, `VideoHero`, `CinematicSection`, `TestimonialBlock`, `CallToAction`, plus chrome `SiteHeader` / mobile nav / `SiteFooter`, `TextLink`, `Button`.

### Global navigation & footer

- Wired through `(site)/layout` → `SiteShell` (every public route, including stubs and `/design-system`).
- **`/admin` uses its own layout** without public header/footer — CMS chrome stays separate from the marketing site.
- Nav labels/order and footer copy come from `site_settings` via `getSiteSettings()` / `getNavigation()` — no hardcoded brand content in chrome components.
- Header themes: transparent overlay on `/` (ivory after scroll); other routes solid ivory by default. Pages can override with `<ChromeTheme overlay tone contrast />` (e.g. charcoal cinematic).
- Active links use `aria-current="page"`; `/work/[slug]` and `/journal/[slug]` mark their parent. Enquire uses a refined underline/outline treatment, not a large button.
- Mobile: full-screen overlay, focus trap, Esc, return focus, skip link; respects `prefers-reduced-motion`.
- Footer: wordmark, brand line, description, nav, location, availability; Instagram + email only when present in settings. Copyright year via client `CopyrightYear`.

Motion: `FadeIn`, `RevealImage`, `PageFade` — restrained Framer Motion; respects `prefers-reduced-motion`.

Inspect at `/design-system` (robots noindex), `/` (homepage), `/work` (portfolio), and `/admin/weddings` (CMS). Remaining marketing pages stay stubs until later stages.

### Portfolio & weddings CMS

- Public `/work` loads intro copy from `pages` slug `work` (`work_intro` section) and published `wedding_stories` via `getWeddingStories()`.
- Filters (client): South Africa, International, Photography, Films — driven by `location_type` / `media_kinds`.
- Admin writes go through `src/lib/data/stories-admin.ts` (service role when configured; in-memory when Supabase unset).
- Soft delete sets `deleted_at` and forces draft; UI nudges unpublish first.
- Draft preview: `/api/preview?secret=PREVIEW_SECRET&slug=/work/[slug]` enables `draftMode`; banner + `/api/preview/disable` to exit.

## Dependencies (npm)


Runtime: `next`, `react`, `react-dom`, `framer-motion`, `lucide-react`, `@supabase/supabase-js`, `@supabase/ssr`, `cloudinary`, `clsx`.

Dev: `typescript`, `tailwindcss`, `eslint`, `@types/*`.

## External accounts / keys needed before Stage 2

1. **Supabase** — project URL recorded; publishable key via secure env (not git); still need secret/service-role key; create owner Auth user. Never use a DB password from chat.
2. **Cloudinary** cloud (cloud name, API key, API secret); confirm upload folder.
3. **Vercel** project linked to this repo; set env vars above.
4. **Hailo Studio** — official film embed codes (and enquire embed/instructions if used).
5. **PREVIEW_SECRET** — random string for draft preview URLs.
6. Decisions: **admin login = email/password** (recorded). Still open: whether journal uses Markdown or rich text in admin.
7. **Domain (recorded):** point DNS for `wildandwovenstudios.co.za` at Vercel and set Auth redirect URLs as above.

Secrets are declared via platform secret binding / Vercel env — **never paste values into chat**.

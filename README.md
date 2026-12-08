# WILD & WOVEN

Premium wedding photography and cinematography studio site (South Africa & destinations).

**Stage 1 (current):** foundation, design system, architecture, typed CMS data layer. Public pages are shells / not fully designed yet.

## Stack

Next.js App Router · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide · Supabase · Cloudinary · Vercel (production target) · Hailo Studio embeds (owner-supplied only)

## Scripts

```bash
npm run dev        # local development
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm run lint
```

## Docs

- [Architecture](./docs/architecture.md) — routes, schema, auth, Cloudinary, Hailo, deploy
- Design preview: `/design-system`
- Admin stub: `/admin`

## Content

All public content loads via `src/lib/data/*`. Placeholder seed: `supabase/seed.sql` (mirrored in `src/lib/data/seed-placeholder.ts` when Supabase env is unset).

## Secrets

Declare / set via Vercel env (and Cursor secret binding where applicable). Never paste secret values into chat. See `.env.example`.

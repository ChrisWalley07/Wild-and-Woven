/**
 * Production site URL and helpers for canonicals, sitemap, Open Graph, Auth redirects.
 * Override with NEXT_PUBLIC_SITE_URL in Vercel / .env.local when needed.
 */

export const PRODUCTION_DOMAIN = "wildandwovenstudios.co.za";
export const PRODUCTION_SITE_URL = `https://${PRODUCTION_DOMAIN}`;

/** Public routes included in sitemap (admin + design-system excluded). */
export const PUBLIC_SITEMAP_PATHS = [
  "/",
  "/work",
  "/our-story",
  "/experience",
  "/journal",
  "/enquire",
] as const;

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (process.env.VERCEL_ENV === "production") return PRODUCTION_SITE_URL;
  if (process.env.VERCEL_URL)
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  return PRODUCTION_SITE_URL;
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Supabase Auth redirect allowlist entries for this domain (document in dashboard). */
export function getAuthRedirectUrls(siteUrl = getSiteUrl()): string[] {
  const base = siteUrl.replace(/\/$/, "");
  return [
    `${base}/admin`,
    `${base}/admin/login`,
    `${base}/admin/**`,
    `${base}/api/auth/callback`,
    "http://127.0.0.1:3000/admin/**",
    "http://localhost:3000/admin/**",
    "http://127.0.0.1:3000/api/auth/callback",
    "http://localhost:3000/api/auth/callback",
  ];
}

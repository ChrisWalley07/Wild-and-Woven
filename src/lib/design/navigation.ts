import type { NavItem, SiteSettings } from "@/lib/types/cms";

export type { NavItem };

/** Fallback when CMS navigation is empty or malformed. */
export const DEFAULT_NAVIGATION: NavItem[] = [
  { href: "/work", label: "The Work" },
  { href: "/our-story", label: "Our Story" },
  { href: "/experience", label: "Experience" },
  { href: "/journal", label: "Journal" },
  { href: "/enquire", label: "Enquire", emphasize: true },
];

/** @deprecated Use DEFAULT_NAVIGATION or settings.navigation */
export const PRIMARY_NAV = DEFAULT_NAVIGATION;

export function getNavigation(settings: Pick<SiteSettings, "navigation">): NavItem[] {
  if (Array.isArray(settings.navigation) && settings.navigation.length > 0) {
    return settings.navigation;
  }
  return DEFAULT_NAVIGATION;
}

/**
 * Active state for primary nav.
 * `/` is exact-only; nested routes (`/work/[slug]`, `/journal/[slug]`)
 * mark their parent section.
 */
export function isNavItemActive(pathname: string, href: string): boolean {
  const path = normalizePath(pathname);
  const target = normalizePath(href);

  if (target === "/") return path === "/";
  return path === target || path.startsWith(`${target}/`);
}

function normalizePath(value: string): string {
  if (!value) return "/";
  const trimmed = value.split("?")[0]?.split("#")[0] ?? "/";
  if (trimmed.length > 1 && trimmed.endsWith("/")) {
    return trimmed.slice(0, -1);
  }
  return trimmed || "/";
}

import { ChromeThemeProvider } from "@/components/layout/ChromeTheme";
import { SiteFooterWithPath } from "@/components/layout/SiteFooterWithPath";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteMain } from "@/components/layout/SiteMain";
import { getNavigation } from "@/lib/design/navigation";
import type { SiteSettings } from "@/lib/types/cms";

/**
 * Public site chrome. Used by `(site)/layout` for every public route
 * (stubs, homepage shell, /design-system). `/admin` keeps its own layout
 * without this chrome.
 */
export function SiteShell({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
}) {
  const navItems = getNavigation(settings);

  return (
    <ChromeThemeProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-olive-deep focus:text-gold focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader brandName={settings.brandName} items={navItems} />
      <SiteMain>{children}</SiteMain>
      <SiteFooterWithPath settings={settings} items={navItems} />
    </ChromeThemeProvider>
  );
}

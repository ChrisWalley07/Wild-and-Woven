import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PRIMARY_NAV } from "@/lib/design/navigation";
import type { SiteSettings } from "@/lib/types/cms";

export function SiteShell({
  settings,
  children,
  navItems = PRIMARY_NAV,
}: {
  settings: SiteSettings;
  children: React.ReactNode;
  navItems?: typeof PRIMARY_NAV;
}) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:text-ivory focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader brandName={settings.brandName} items={navItems} />
      <main
        id="main"
        tabIndex={-1}
        className="flex-1 pt-[var(--header-height)] outline-none"
      >
        {children}
      </main>
      <SiteFooter settings={settings} items={navItems} />
    </>
  );
}

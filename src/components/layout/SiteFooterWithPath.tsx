"use client";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { useChromeTheme } from "@/components/layout/ChromeTheme";
import type { NavItem } from "@/lib/design/navigation";
import type { SiteSettings } from "@/lib/types/cms";

export function SiteFooterWithPath({
  settings,
  items,
}: {
  settings: SiteSettings;
  items: NavItem[];
}) {
  const { pathname } = useChromeTheme();
  return <SiteFooter settings={settings} items={items} pathname={pathname} />;
}

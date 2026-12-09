"use client";

import { cn } from "@/lib/utils/cn";
import { useChromeTheme } from "@/components/layout/ChromeTheme";

/** Main landmark — drops top padding when the header overlays a hero. */
export function SiteMain({ children }: { children: React.ReactNode }) {
  const { theme } = useChromeTheme();

  return (
    <main
      id="main"
      tabIndex={-1}
      className={cn(
        "flex-1 outline-none",
        !theme.overlay && "pt-[var(--header-height)]",
      )}
    >
      {children}
    </main>
  );
}

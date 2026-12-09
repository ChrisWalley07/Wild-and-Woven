"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/admin", label: "Overview", match: (path: string) => path === "/admin" },
  {
    href: "/admin/weddings",
    label: "Weddings",
    match: (path: string) => path.startsWith("/admin/weddings"),
  },
] as const;

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className="flex flex-wrap gap-5">
      {NAV.map((item) => {
        const current = item.match(pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            className="type-nav text-olive-ink hover:text-charcoal"
            aria-current={current ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
      <Link href="/" className="type-nav text-charcoal/55 hover:text-charcoal">
        View site
      </Link>
    </nav>
  );
}

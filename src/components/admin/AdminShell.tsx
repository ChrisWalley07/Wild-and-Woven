import Link from "next/link";
import { Container } from "@/components/layout/Container";
import {
  getSupabaseServiceRoleKey,
  isSupabaseConfigured,
} from "@/lib/supabase/env";
import { cn } from "@/lib/utils/cn";

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/weddings", label: "Weddings" },
] as const;

export function AdminShell({
  children,
  title,
  actions,
}: {
  children: React.ReactNode;
  title: string;
  actions?: React.ReactNode;
}) {
  const configured = isSupabaseConfigured();
  const hasService = Boolean(getSupabaseServiceRoleKey());

  return (
    <div className="min-h-screen bg-stone/25 text-charcoal">
      <header className="border-b border-charcoal/10 bg-ivory">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="type-label mb-1">CMS</p>
            <Link href="/admin" className="font-serif text-2xl tracking-[0.06em]">
              WILD &amp; WOVEN Admin
            </Link>
          </div>
          <nav aria-label="Admin" className="flex flex-wrap gap-5">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="type-nav text-olive-ink hover:text-charcoal"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/" className="type-nav text-charcoal/55 hover:text-charcoal">
              View site
            </Link>
          </nav>
        </Container>
      </header>

      {!configured ? (
        <div className="bg-olive/15 text-sm text-center py-2 px-4">
          Local foundation mode — Supabase env unset. Weddings save in memory
          until the process restarts.
        </div>
      ) : !hasService ? (
        <div className="bg-charcoal text-ivory text-sm text-center py-2 px-4">
          Supabase URL is set but <code>SUPABASE_SECRET_KEY</code> is missing —
          admin writes will fail until it is bound.
        </div>
      ) : null}

      <Container className="py-10 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h1 className="font-serif text-3xl md:text-4xl">{title}</h1>
          {actions}
        </div>
        {children}
      </Container>
    </div>
  );
}

export function AdminStatusPill({
  status,
}: {
  status: "draft" | "published";
}) {
  return (
    <span
      className={cn(
        "type-meta inline-flex px-2 py-0.5 border",
        status === "published"
          ? "border-olive/40 text-olive-ink"
          : "border-charcoal/20 text-charcoal/60",
      )}
    >
      {status}
    </span>
  );
}

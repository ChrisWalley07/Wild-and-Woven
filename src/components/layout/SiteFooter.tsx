import Link from "next/link";
import { Container } from "@/components/layout/Container";
import type { SiteSettings } from "@/lib/types/cms";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-charcoal/10 bg-stone/40 py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-2xl tracking-[0.08em] uppercase mb-2">
            {settings.brandName}
          </p>
          <p className="text-sm text-charcoal/70 max-w-sm">{settings.brandLine}</p>
          {settings.basedIn ? (
            <p className="mt-3 text-sm text-olive">{settings.basedIn}</p>
          ) : null}
        </div>
        <div className="flex flex-col gap-2 text-sm">
          {settings.contactEmail ? (
            <a
              className="underline-offset-4 hover:underline"
              href={`mailto:${settings.contactEmail}`}
            >
              {settings.contactEmail}
            </a>
          ) : null}
          <Link href="/enquire" className="nav-label text-olive hover:text-charcoal w-fit">
            Enquire
          </Link>
          <p className="text-charcoal/55 pt-2">
            © {settings.brandName}. [PLACEHOLDER legal]
          </p>
        </div>
      </Container>
    </footer>
  );
}

import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/ui/TextLink";
import type { NavItem } from "@/lib/design/navigation";
import type { SiteSettings } from "@/lib/types/cms";

type Props = {
  settings: SiteSettings;
  items?: NavItem[];
};

export function SiteFooter({ settings, items = [] }: Props) {
  return (
    <footer className="border-t border-charcoal/10 bg-stone/35 pt-14 pb-10">
      <Container className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-start">
        <div>
          <p className="type-brand text-2xl mb-3">{settings.brandName}</p>
          <p className="type-body text-charcoal/70 max-w-sm">{settings.brandLine}</p>
          {settings.basedIn ? (
            <p className="type-meta mt-4 text-olive-ink">{settings.basedIn}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-8 sm:flex-row sm:justify-end sm:gap-16">
          {items.length ? (
            <nav aria-label="Footer" className="flex flex-col gap-3">
              {items.map((item) => (
                <TextLink key={item.href} href={item.href} variant="secondary">
                  {item.label}
                </TextLink>
              ))}
            </nav>
          ) : null}

          <div className="flex flex-col gap-3 text-sm">
            {settings.contactEmail ? (
              <a
                className="hover-underline w-fit underline-offset-4"
                href={`mailto:${settings.contactEmail}`}
              >
                {settings.contactEmail}
              </a>
            ) : null}
            {settings.instagramUrl ? (
              <TextLink href={settings.instagramUrl} variant="secondary" external>
                Instagram
              </TextLink>
            ) : null}
            <Link
              href="/enquire"
              className="type-nav text-olive-ink hover:text-charcoal w-fit transition-colors"
            >
              Enquire
            </Link>
          </div>
        </div>
      </Container>

      <Container className="mt-12 pt-6 border-t border-charcoal/10">
        <p className="type-meta text-charcoal/55">© {settings.brandName}</p>
      </Container>
    </footer>
  );
}

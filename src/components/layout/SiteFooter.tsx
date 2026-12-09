import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { TextLink } from "@/components/ui/TextLink";
import { isNavItemActive, type NavItem } from "@/lib/design/navigation";
import type { SiteSettings } from "@/lib/types/cms";

type Props = {
  settings: SiteSettings;
  items?: NavItem[];
  pathname?: string;
};

export function SiteFooter({ settings, items = [], pathname = "/" }: Props) {
  const location = settings.locationLabel;
  const availability = settings.availabilityText;
  const hasContact =
    Boolean(settings.contactEmail) || Boolean(settings.instagramUrl);

  return (
    <footer className="border-t border-charcoal/10 bg-stone/35 pt-16 pb-10">
      <Container className="grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
        <div className="max-w-md">
          <p className="type-brand text-2xl md:text-3xl mb-4">
            {settings.brandName}
          </p>
          <p className="font-serif text-[clamp(1.15rem,0.9rem+1vw,1.4rem)] leading-snug text-charcoal mb-5">
            {settings.brandLine}
          </p>
          {settings.brandDescription ? (
            <p className="type-body text-charcoal/70 mb-6">
              {settings.brandDescription}
            </p>
          ) : null}
          {(location || availability) && (
            <div className="space-y-1">
              {location ? (
                <p className="type-meta text-olive-ink">{location}</p>
              ) : null}
              {availability ? (
                <p className="type-meta text-charcoal/55">{availability}</p>
              ) : null}
            </div>
          )}
        </div>

        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:justify-items-end">
          {items.length ? (
            <nav aria-label="Footer" className="flex flex-col gap-3">
              <p className="type-label mb-1">Explore</p>
              {items.map((item) => {
                const active = isNavItemActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={
                      item.emphasize || item.href === "/enquire"
                        ? "type-nav text-charcoal border-b border-charcoal/35 w-fit pb-0.5 hover:border-charcoal transition-colors"
                        : "type-nav text-olive-ink hover:text-charcoal w-fit transition-colors"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          ) : null}

          {hasContact ? (
            <div className="flex flex-col gap-3">
              <p className="type-label mb-1">Contact</p>
              {settings.contactEmail ? (
                <a
                  className="type-body text-charcoal/80 hover-underline w-fit underline-offset-4"
                  href={`mailto:${settings.contactEmail}`}
                >
                  {settings.contactEmail}
                </a>
              ) : null}
              {settings.instagramUrl ? (
                <TextLink
                  href={settings.instagramUrl}
                  variant="secondary"
                  external
                >
                  Instagram
                </TextLink>
              ) : null}
            </div>
          ) : null}
        </div>
      </Container>

      <Container className="mt-14 pt-6 border-t border-charcoal/10">
        <p className="type-meta text-charcoal/55">
          © <CopyrightYear /> {settings.brandName}
        </p>
      </Container>
    </footer>
  );
}

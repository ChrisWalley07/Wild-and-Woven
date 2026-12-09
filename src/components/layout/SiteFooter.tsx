import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { isNavItemActive, type NavItem } from "@/lib/design/navigation";
import type { SiteSettings } from "@/lib/types/cms";

type Props = {
  settings: SiteSettings;
  items?: NavItem[];
  pathname?: string;
};

/** Dark oversized wordmark footer — reference rhythm, our brand tokens. */
export function SiteFooter({ settings, items = [], pathname = "/" }: Props) {
  const location = settings.locationLabel;
  const blurb = settings.brandDescription;

  return (
    <footer
      data-tone="charcoal"
      className="bg-olive-deep text-sand pt-16 pb-8 md:pt-20 md:pb-10"
    >
      <Container className="text-center">
        <p className="type-footer-mark text-gold mb-10 md:mb-14">
          {settings.brandName}
        </p>

        {items.length ? (
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-10"
          >
            {items.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="type-nav text-gold hover:text-sand transition-colors duration-500"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : null}

        {blurb ? (
          <p className="type-body mx-auto max-w-md text-sand-light mb-8">
            {blurb}
          </p>
        ) : null}

        {(location || settings.brandLine) && (
          <p className="type-meta text-gold mb-10 !text-gold">
            {[settings.brandLine, location].filter(Boolean).join(" · ")}
          </p>
        )}

        <div className="border-t border-gold/20 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-meta text-gold !text-gold">
            © <CopyrightYear /> {settings.brandName}
          </p>
          {(settings.contactEmail || settings.instagramUrl) && (
            <p className="type-meta text-gold !text-gold flex flex-wrap gap-x-4 gap-y-1 justify-center sm:justify-end">
              {settings.contactEmail ? (
                <a
                  className="hover:text-sand transition-colors"
                  href={`mailto:${settings.contactEmail}`}
                >
                  {settings.contactEmail}
                </a>
              ) : null}
              {settings.instagramUrl ? (
                <a
                  className="hover:text-sand transition-colors"
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              ) : null}
            </p>
          )}
        </div>
      </Container>
    </footer>
  );
}

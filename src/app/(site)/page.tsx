import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MediaImage } from "@/components/media/MediaImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { getPageBySlug, getSiteSettings, getWeddingStories } from "@/lib/data";

/**
 * Stage 1 home shell — content from data layer only.
 * Full editorial homepage lands in Stage 2.
 */
export default async function HomePage() {
  const [settings, page, stories] = await Promise.all([
    getSiteSettings(),
    getPageBySlug("home"),
    getWeddingStories(),
  ]);

  const hero = page?.sections.find((s) => s.type === "hero");
  const intro = page?.sections.find((s) => s.type === "richtext");

  return (
    <>
      <section className="relative overflow-hidden border-b border-charcoal/10">
        <Container className="grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-24 lg:py-28">
          <FadeIn className="md:col-span-6 lg:col-span-5 flex flex-col justify-center">
            <p className="nav-label text-olive mb-4">
              {String(hero?.eyebrow ?? "[PLACEHOLDER] South Africa & beyond")}
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,10vw,4.5rem)] md:text-6xl lg:text-7xl tracking-[0.04em] uppercase text-balance break-words mb-6">
              {String(hero?.heading ?? settings.brandName)}
            </h1>
            <p className="text-lg md:text-xl text-charcoal/75 max-w-md mb-8">
              {String(hero?.subheading ?? settings.brandLine)}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href={String(hero?.ctaHref ?? "/work")}>
                {String(hero?.ctaLabel ?? "View the work")}
              </Button>
              <Button href="/design-system" variant="secondary">
                Design system
              </Button>
            </div>
            <p className="mt-8 text-sm text-olive max-w-sm">
              Stage 1 foundation — placeholder content from the CMS data layer /
              seed. Full pages arrive in Stage 2.
            </p>
          </FadeIn>

          <FadeIn delay={0.12} className="md:col-span-6 lg:col-span-7 relative min-h-[50vh] md:min-h-[70vh]">
            <div className="absolute inset-0 bg-stone">
              <MediaImage
                asset={page?.heroMedia}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover"
                alt={page?.heroMedia?.alt}
              />
            </div>
          </FadeIn>
        </Container>
      </section>

      <Section
        eyebrow="Studio"
        heading={String(intro?.heading ?? "[PLACEHOLDER] Editorial films & photographs")}
        lede={String(
          intro?.body ??
            "[PLACEHOLDER] Spontaneity and connection — wild energy, woven stories.",
        )}
      >
        <FadeIn>
          <div className="editorial-rule mb-10" />
          <p className="nav-label text-olive mb-4">From the data layer</p>
          <ul className="grid gap-6 md:grid-cols-3">
            {stories.map((story) => (
              <li key={story.id} className="border-t border-charcoal/15 pt-4">
                <p className="font-serif text-2xl mb-2">{story.title}</p>
                <p className="text-sm text-charcoal/70">{story.excerpt}</p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </Section>
    </>
  );
}

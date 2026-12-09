import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MediaImage } from "@/components/media/MediaImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { RevealImage } from "@/components/motion/RevealImage";
import { BodyText, Label } from "@/components/typography/Type";
import { Button } from "@/components/ui/Button";
import { storyCoverAsset } from "@/lib/cloudinary/url";
import { yearFromDate } from "@/lib/utils/date";
import type { HomeFeaturedContent } from "@/lib/types/homepage";
import type { WeddingStory } from "@/lib/types/cms";

type Props = {
  content: HomeFeaturedContent;
  stories: WeddingStory[];
};

/** Equal 3-up portrait row — gallery rhythm from the reference. */
export function HomeFeaturedWeddings({ content, stories }: Props) {
  if (!stories.length) return null;

  const shown = stories.slice(0, 3);

  return (
    <section
      className="bg-sand-light text-ink py-[var(--spacing-section)]"
      aria-labelledby="home-featured-heading"
    >
      <Container>
        <FadeIn className="mx-auto max-w-[36rem] text-center mb-14 md:mb-16">
          <p className="type-accent text-ink mb-3">{content.eyebrow}</p>
          <h2 id="home-featured-heading" className="type-section mb-5">
            {content.heading}
          </h2>
          <BodyText className="mx-auto max-w-sm">{content.lede}</BodyText>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10">
          {shown.map((story, index) => {
            const year = yearFromDate(story.weddingDate);
            const meta = [story.location, year].filter(Boolean).join(" · ");
            const cover = storyCoverAsset(story);

            return (
              <RevealImage key={story.id} delay={Math.min(index * 0.06, 0.18)}>
                <Link
                  href={`/work/${story.slug}`}
                  className="group block focus-visible:outline-none"
                >
                  <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-stone">
                    <MediaImage
                      asset={cover}
                      alt={cover?.alt || story.coupleNames}
                      fill
                      sizes="(max-width:640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <Label tone="default" className="mb-1 text-left">
                    {story.coupleNames}
                    {meta ? ` | ${meta}` : ""}
                  </Label>
                </Link>
              </RevealImage>
            );
          })}
        </div>

        <div className="mt-14 md:mt-16 flex justify-center">
          <Button href={content.viewAllHref}>{content.viewAllLabel}</Button>
        </div>
      </Container>
    </section>
  );
}

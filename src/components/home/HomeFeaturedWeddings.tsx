import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MediaImage } from "@/components/media/MediaImage";
import { FadeIn } from "@/components/motion/FadeIn";
import { RevealImage } from "@/components/motion/RevealImage";
import {
  BodyText,
  Label,
  Meta,
  SectionHeading,
} from "@/components/typography/Type";
import { TextLink } from "@/components/ui/TextLink";
import { yearFromDate } from "@/lib/utils/date";
import { cn } from "@/lib/utils/cn";
import type { HomeFeaturedContent } from "@/lib/types/homepage";
import type { WeddingStory } from "@/lib/types/cms";

type Props = {
  content: HomeFeaturedContent;
  stories: WeddingStory[];
};

const layouts = [
  {
    column: "md:col-span-7",
    frame: "aspect-[4/5] md:aspect-[5/6]",
    offset: "",
  },
  {
    column: "md:col-span-5",
    frame: "aspect-[3/4]",
    offset: "md:mt-24",
  },
  {
    column: "md:col-span-6 md:col-start-6",
    frame: "aspect-[16/11]",
    offset: "md:-mt-6",
  },
] as const;

export function HomeFeaturedWeddings({ content, stories }: Props) {
  if (!stories.length) return null;

  return (
    <section
      className="bg-white text-charcoal py-[var(--spacing-section)]"
      aria-labelledby="home-featured-heading"
    >
      <Container>
        <FadeIn className="max-w-[40rem] mb-12 md:mb-16">
          <Label className="mb-3">{content.eyebrow}</Label>
          <SectionHeading id="home-featured-heading" className="mb-5">
            {content.heading}
          </SectionHeading>
          <BodyText size="lg">{content.lede}</BodyText>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-x-8 md:gap-y-20">
          {stories.map((story, index) => {
            const year = yearFromDate(story.weddingDate);
            const meta = [story.location, year].filter(Boolean).join(" · ");
            const layout = layouts[index % layouts.length];

            return (
              <article
                key={story.id}
                className={cn("min-w-0", layout.column, layout.offset)}
              >
                <RevealImage delay={Math.min(index * 0.06, 0.18)}>
                  <Link
                    href={`/work/${story.slug}`}
                    className="group block focus-visible:outline-none"
                  >
                    <div
                      className={cn(
                        "relative overflow-hidden mb-5",
                        layout.frame,
                      )}
                    >
                      <MediaImage
                        asset={story.cover}
                        alt={story.cover?.alt || story.coupleNames}
                        fill
                        sizes="(max-width:768px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.02]"
                      />
                    </div>
                    <p className="font-serif text-[clamp(1.5rem,1.1rem+1.5vw,2.15rem)] mb-2 transition-opacity group-hover:opacity-80">
                      {story.coupleNames}
                    </p>
                    {meta ? <Meta>{meta}</Meta> : null}
                  </Link>
                </RevealImage>
              </article>
            );
          })}
        </div>

        <div className="mt-14 md:mt-16">
          <TextLink href={content.viewAllHref} variant="primary">
            {content.viewAllLabel}
          </TextLink>
        </div>
      </Container>
    </section>
  );
}

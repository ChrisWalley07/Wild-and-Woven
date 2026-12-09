import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Label, Meta } from "@/components/typography/Type";
import type { HomeTestimonialsContent } from "@/lib/types/homepage";
import type { Testimonial } from "@/lib/types/cms";

type Props = {
  content: HomeTestimonialsContent;
  testimonials: Testimonial[];
};

/** Dark cinematic testimonial band — large serif quote + attribution. */
export function HomeTestimonials({ content, testimonials }: Props) {
  if (!testimonials.length) return null;

  const primary = testimonials[0];
  const meta = [primary.location, primary.weddingDate]
    .filter(Boolean)
    .join(" · ");

  return (
    <section
      data-tone="charcoal"
      className="bg-olive-deep text-sand py-[var(--spacing-section)]"
      aria-labelledby="home-testimonials-heading"
    >
      <Container>
        <FadeIn>
          <Label tone="inverse" className="mb-8 !text-gold">
            {content.eyebrow} · {content.heading}
          </Label>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 items-start">
            <blockquote>
              <p
                id="home-testimonials-heading"
                className="type-section text-gold text-balance !text-[clamp(1.6rem,1rem+2.2vw,3.75rem)]"
              >
                {primary.quote}
              </p>
            </blockquote>
            <figcaption className="lg:pt-2">
              <p className="type-nav text-gold mb-2 !text-gold">
                — {primary.attribution}
              </p>
              {meta ? (
                <Meta className="!text-sand-light/80">{meta}</Meta>
              ) : null}
            </figcaption>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}

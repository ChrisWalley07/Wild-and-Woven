import { Container } from "@/components/layout/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Label, Meta, SectionHeading } from "@/components/typography/Type";
import type { HomeTestimonialsContent } from "@/lib/types/homepage";
import type { Testimonial } from "@/lib/types/cms";

type Props = {
  content: HomeTestimonialsContent;
  testimonials: Testimonial[];
};

export function HomeTestimonials({ content, testimonials }: Props) {
  if (!testimonials.length) return null;

  return (
    <section
      className="bg-white text-charcoal py-[var(--spacing-section)]"
      aria-labelledby="home-testimonials-heading"
    >
      <Container>
        <FadeIn className="mb-12 md:mb-16 max-w-[36rem]">
          <Label className="mb-3">{content.eyebrow}</Label>
          <SectionHeading id="home-testimonials-heading">
            {content.heading}
          </SectionHeading>
        </FadeIn>

        <div className="grid gap-14 md:grid-cols-2 md:gap-16">
          {testimonials.map((item, index) => {
            const meta = [item.location, item.weddingDate]
              .filter(Boolean)
              .join(" · ");
            return (
              <FadeIn key={item.id} delay={Math.min(index * 0.08, 0.16)}>
                <figure className="max-w-[34rem]">
                  <blockquote>
                    <p className="font-serif text-[clamp(1.35rem,1rem+1.5vw,1.85rem)] leading-[1.4] mb-8 text-balance">
                      “{item.quote}”
                    </p>
                  </blockquote>
                  <figcaption>
                    <p className="type-nav text-charcoal mb-2">
                      {item.attribution}
                    </p>
                    {meta ? <Meta>{meta}</Meta> : null}
                  </figcaption>
                </figure>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

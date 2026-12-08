import { cn } from "@/lib/utils/cn";
import { FadeIn } from "@/components/motion/FadeIn";
import { BodyText, Label, Meta } from "@/components/typography/Type";
import type { Testimonial } from "@/lib/types/cms";

type Props = {
  testimonial: Pick<
    Testimonial,
    "quote" | "attribution" | "location" | "weddingDate"
  >;
  tone?: "ivory" | "stone" | "charcoal" | "white";
  className?: string;
  eyebrow?: string;
};

/** Single testimonial — typographic, not a quote card. */
export function TestimonialBlock({
  testimonial,
  tone = "ivory",
  className,
  eyebrow = "Words",
}: Props) {
  const inverse = tone === "charcoal";
  const tones = {
    ivory: "bg-ivory text-charcoal",
    stone: "bg-stone text-charcoal",
    charcoal: "bg-charcoal text-ivory",
    white: "bg-white text-charcoal",
  } as const;

  const meta = [testimonial.location, testimonial.weddingDate]
    .filter(Boolean)
    .join(" · ");

  return (
    <figure
      data-tone={tone}
      className={cn(
        "py-[var(--spacing-section-sm)]",
        tones[tone],
        className,
      )}
    >
      <FadeIn className="max-w-[var(--max-width-prose)]">
        {eyebrow ? (
          <Label tone={inverse ? "inverse" : "olive"} className="mb-6">
            {eyebrow}
          </Label>
        ) : null}
        <blockquote>
          <BodyText
            as="p"
            size="lg"
            className={cn(
              "font-serif text-[clamp(1.35rem,1rem+1.8vw,2rem)] leading-[1.35] mb-8",
              inverse ? "text-ivory" : "text-charcoal",
            )}
          >
            “{testimonial.quote}”
          </BodyText>
        </blockquote>
        <figcaption>
          <p
            className={cn(
              "type-nav mb-2",
              inverse ? "text-ivory/85" : "text-charcoal",
            )}
          >
            {testimonial.attribution}
          </p>
          {meta ? (
            <Meta tone={inverse ? "inverse" : "olive"}>{meta}</Meta>
          ) : null}
        </figcaption>
      </FadeIn>
    </figure>
  );
}

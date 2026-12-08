import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { BodyText, Label, SectionHeading } from "@/components/typography/Type";

type Tone = "ivory" | "stone" | "charcoal" | "white";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory text-charcoal",
  stone: "bg-stone text-charcoal",
  charcoal: "bg-charcoal text-ivory",
  white: "bg-white text-charcoal",
};

export function Section({
  children,
  className,
  tone = "ivory",
  id,
  contained = true,
  eyebrow,
  heading,
  lede,
  spacing = "default",
}: {
  children?: React.ReactNode;
  className?: string;
  tone?: Tone;
  id?: string;
  contained?: boolean;
  eyebrow?: string;
  heading?: string;
  lede?: string;
  spacing?: "default" | "compact" | "flush";
}) {
  const inverse = tone === "charcoal";
  const header = (eyebrow || heading || lede) && (
    <header className="mb-10 max-w-[var(--max-width-prose)]">
      {eyebrow ? (
        <Label tone={inverse ? "inverse" : "olive"} className="mb-3">
          {eyebrow}
        </Label>
      ) : null}
      {heading ? (
        <SectionHeading
          tone={inverse ? "inverse" : "default"}
          className="mb-4 break-words"
        >
          {heading}
        </SectionHeading>
      ) : null}
      {lede ? (
        <BodyText
          size="lg"
          tone={inverse ? "inverse" : "muted"}
          className={cn(inverse && "text-ivory/70")}
        >
          {lede}
        </BodyText>
      ) : null}
    </header>
  );

  const inner = (
    <>
      {header}
      {children}
    </>
  );

  return (
    <section
      id={id}
      data-tone={tone}
      className={cn(
        spacing === "default" && "py-[var(--spacing-section)]",
        spacing === "compact" && "py-[var(--spacing-section-sm)]",
        spacing === "flush" && "py-0",
        tones[tone],
        className,
      )}
    >
      {contained ? <Container>{inner}</Container> : inner}
    </section>
  );
}

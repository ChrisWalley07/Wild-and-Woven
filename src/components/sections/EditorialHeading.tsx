import { cn } from "@/lib/utils/cn";
import { BodyText, Label, SectionHeading } from "@/components/typography/Type";

type Props = {
  eyebrow?: string;
  heading: string;
  lede?: string;
  align?: "start" | "center";
  inverse?: boolean;
  className?: string;
  as?: "h2" | "h3";
};

/** Reusable section heading block for editorial layouts. */
export function EditorialHeading({
  eyebrow,
  heading,
  lede,
  align = "start",
  inverse = false,
  className,
  as = "h2",
}: Props) {
  return (
    <header
      className={cn(
        "max-w-[var(--max-width-prose)] mb-10 md:mb-12",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Label tone={inverse ? "inverse" : "olive"} className="mb-3">
          {eyebrow}
        </Label>
      ) : null}
      <SectionHeading
        as={as}
        tone={inverse ? "inverse" : "default"}
        className={lede ? "mb-4" : undefined}
      >
        {heading}
      </SectionHeading>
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
}

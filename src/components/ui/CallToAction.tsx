import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/Button";
import { BodyText, Label, SectionHeading } from "@/components/typography/Type";

type Props = {
  eyebrow?: string;
  heading: string;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  tone?: "ivory" | "stone" | "charcoal" | "white";
  align?: "start" | "center";
  className?: string;
};

const tones = {
  ivory: "bg-ivory text-charcoal",
  stone: "bg-stone/50 text-charcoal",
  charcoal: "bg-charcoal text-ivory",
  white: "bg-white text-charcoal",
} as const;

/** Editorial CTA band — content entirely via props. */
export function CallToAction({
  eyebrow,
  heading,
  body,
  primary,
  secondary,
  tone = "ivory",
  align = "start",
  className,
}: Props) {
  const inverse = tone === "charcoal";

  return (
    <div
      data-tone={tone}
      className={cn(
        "py-[var(--spacing-section-sm)]",
        tones[tone],
        align === "center" && "text-center",
        className,
      )}
    >
      <div
        className={cn(
          "max-w-[var(--max-width-prose)]",
          align === "center" && "mx-auto",
        )}
      >
        {eyebrow ? (
          <Label tone={inverse ? "inverse" : "olive"} className="mb-3">
            {eyebrow}
          </Label>
        ) : null}
        <SectionHeading tone={inverse ? "inverse" : "default"} className="mb-4">
          {heading}
        </SectionHeading>
        {body ? (
          <BodyText
            size="lg"
            tone={inverse ? "inverse" : "muted"}
            className={cn(inverse && "text-ivory/70", "mb-8")}
          >
            {body}
          </BodyText>
        ) : null}
        {(primary || secondary) && (
          <div
            className={cn(
              "flex flex-wrap gap-3",
              align === "center" && "justify-center",
            )}
          >
            {primary ? (
              <Button
                href={primary.href}
                variant={inverse ? "inverse" : "primary"}
              >
                {primary.label}
              </Button>
            ) : null}
            {secondary ? (
              <Button
                href={secondary.href}
                variant={inverse ? "ghost" : "secondary"}
                className={inverse ? "text-ivory border-ivory/35 hover:border-ivory" : undefined}
              >
                {secondary.label}
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

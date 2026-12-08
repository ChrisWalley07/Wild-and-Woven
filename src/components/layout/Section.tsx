import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";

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
}: {
  children?: React.ReactNode;
  className?: string;
  tone?: Tone;
  id?: string;
  contained?: boolean;
  eyebrow?: string;
  heading?: string;
  lede?: string;
}) {
  const header = (eyebrow || heading || lede) && (
    <header className="mb-10 max-w-2xl">
      {eyebrow ? (
        <p className="nav-label mb-3">{eyebrow}</p>
      ) : null}
      {heading ? (
        <h2 className="text-[clamp(1.75rem,6vw,3rem)] md:text-5xl text-balance break-words mb-4">
          {heading}
        </h2>
      ) : null}
      {lede ? (
        <p className="text-lg text-charcoal/75 md:max-w-xl">{lede}</p>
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
    <section id={id} className={cn("py-[var(--spacing-section)]", tones[tone], className)}>
      {contained ? <Container>{inner}</Container> : inner}
    </section>
  );
}

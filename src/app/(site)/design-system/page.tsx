import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { MediaImage } from "@/components/media/MediaImage";
import { MediaVideo } from "@/components/media/MediaVideo";
import { HailoEmbed } from "@/components/media/HailoEmbed";
import { FadeIn } from "@/components/motion/FadeIn";
import { PLACEHOLDER_MEDIA } from "@/lib/data/seed-placeholder";

export const metadata: Metadata = {
  title: "Design system",
  description: "Wild & Woven Stage 1 design tokens and primitives",
  robots: { index: false, follow: false },
};

const SWATCHES = [
  { name: "Ivory", value: "#F5F1E9", className: "bg-ivory border border-charcoal/15" },
  { name: "Stone", value: "#DCD5C9", className: "bg-stone" },
  { name: "Charcoal", value: "#242320", className: "bg-charcoal text-ivory" },
  { name: "Olive", value: "#777B65", className: "bg-olive text-ivory" },
  { name: "White", value: "#FFFFFF", className: "bg-white border border-charcoal/15" },
] as const;

export default function DesignSystemPage() {
  return (
    <>
      <section className="bg-ivory text-charcoal pt-[var(--spacing-section)] pb-10">
        <Container>
          <p className="nav-label mb-3">Stage 1</p>
          <h1 className="font-serif text-[clamp(2rem,7vw,3.5rem)] text-balance mb-4">
            Design system
          </h1>
          <p className="text-lg text-charcoal/75 max-w-2xl">
            Tokens, type, and reusable primitives for WILD &amp; WOVEN. Editorial
            luxury with a contemporary African palette — no pink, rose gold, or
            generic wedding chrome. Preview route for foundation review.
          </p>
        </Container>
      </section>

      <Section tone="white" eyebrow="Colour" heading="Palette">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {SWATCHES.map((swatch) => (
            <div key={swatch.name} className="space-y-3">
              <div className={`aspect-[4/5] ${swatch.className}`} />
              <div>
                <p className="font-serif text-xl">{swatch.name}</p>
                <p className="text-sm text-olive">{swatch.value}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="stone" eyebrow="Typography" heading="Cormorant & Manrope">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="nav-label text-olive mb-3">Display</p>
            <p className="font-serif text-5xl md:text-6xl leading-[1.05] mb-4">
              WILD &amp; WOVEN
            </p>
            <p className="font-serif text-3xl italic text-charcoal/80">
              Two perspectives. One extraordinary story.
            </p>
          </div>
          <div>
            <p className="nav-label text-olive mb-3">Body</p>
            <p className="text-lg mb-4">
              Manrope carries body copy with a clean international feel. Keep
              line length comfortable; favour whitespace over decoration.
            </p>
            <p className="nav-label">Nav labels · letter-spaced</p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Components" heading="Buttons & sections">
        <div className="flex flex-wrap gap-3 mb-12">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <span className="bg-charcoal p-3 inline-flex">
            <Button variant="inverse">Inverse</Button>
          </span>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-charcoal text-ivory p-8">
            <p className="nav-label text-olive mb-3">Cinematic tone</p>
            <p className="font-serif text-3xl mb-3">Dark charcoal moments</p>
            <p className="text-ivory/70 text-sm">
              Use for immersive film sections — not as the whole site.
            </p>
          </div>
          <div className="bg-ivory border border-charcoal/10 p-8">
            <p className="nav-label text-olive mb-3">Editorial tone</p>
            <p className="font-serif text-3xl mb-3">Ivory whitespace</p>
            <p className="text-charcoal/70 text-sm">
              Light pages for story, journal, and experience copy.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white" eyebrow="Media" heading="Image, video, Hailo">
        <div className="grid gap-8 lg:grid-cols-2">
          <FadeIn>
            <p className="nav-label text-olive mb-3">MediaImage</p>
            <MediaImage asset={PLACEHOLDER_MEDIA.hero} sizes="(max-width:1024px) 100vw, 50vw" />
          </FadeIn>
          <FadeIn delay={0.08}>
            <p className="nav-label text-olive mb-3">MediaVideo</p>
            <MediaVideo asset={null} />
          </FadeIn>
        </div>
        <div className="mt-10">
          <p className="nav-label text-olive mb-3">HailoEmbed</p>
          <HailoEmbed embedCode={null} />
        </div>
      </Section>

      <Section tone="charcoal" contained={false}>
        <Container>
          <FadeIn>
            <p className="nav-label text-olive mb-4">Motion</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Restrained Framer Motion</h2>
            <p className="max-w-xl text-ivory/70">
              FadeIn / FadeInItem only — no bounce, no glitter. Disabled when
              the visitor prefers reduced motion.
            </p>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}

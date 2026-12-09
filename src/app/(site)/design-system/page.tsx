import type { Metadata } from "next";
import { Breakout } from "@/components/layout/Breakout";
import { Container } from "@/components/layout/Container";
import {
  EditorialGrid,
  EditorialGridCell,
} from "@/components/layout/EditorialGrid";
import { Section } from "@/components/layout/Section";
import { MediaImage } from "@/components/media/MediaImage";
import { MediaVideo } from "@/components/media/MediaVideo";
import { FadeIn } from "@/components/motion/FadeIn";
import { PageFade } from "@/components/motion/PageFade";
import { RevealImage } from "@/components/motion/RevealImage";
import { CallToAction } from "@/components/ui/CallToAction";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { CinematicSection } from "@/components/sections/CinematicSection";
import { EditorialHeading } from "@/components/sections/EditorialHeading";
import { FullBleedImage } from "@/components/sections/FullBleedImage";
import { ImageCaption } from "@/components/sections/ImageCaption";
import { ImageGallery } from "@/components/sections/ImageGallery";
import { PageIntro } from "@/components/sections/PageIntro";
import { SplitSection } from "@/components/sections/SplitSection";
import { TestimonialBlock } from "@/components/sections/TestimonialBlock";
import { VideoHero } from "@/components/sections/VideoHero";
import {
  BodyText,
  Caption,
  HeroHeading,
  Label,
  Meta,
  PageTitle,
  SectionHeading,
  Subheading,
} from "@/components/typography/Type";
import {
  SHOWCASE_GALLERY,
  SHOWCASE_MEDIA,
  SHOWCASE_NAV,
  SHOWCASE_TESTIMONIAL,
} from "@/lib/design/showcase-fixtures";

export const metadata: Metadata = {
  title: "Design system",
  description:
    "Internal Wild & Woven design system — tokens, type, layout, and components",
  robots: { index: false, follow: false },
};

const SWATCHES = [
  {
    name: "Sand light",
    token: "--color-sand-light / ivory",
    value: "#D4CEC4",
    className: "bg-sand-light border border-ink/15",
  },
  {
    name: "Sand",
    token: "--color-sand / stone",
    value: "#C8BCAC",
    className: "bg-sand",
  },
  {
    name: "Olive deep",
    token: "--color-olive-deep / charcoal",
    value: "#27290F",
    className: "bg-olive-deep text-gold",
  },
  {
    name: "Olive mid",
    token: "--color-olive-mid",
    value: "#44471F",
    className: "bg-olive-mid text-gold",
  },
  {
    name: "Plum",
    token: "--color-plum",
    value: "#2C1119",
    className: "bg-plum text-mauve",
  },
  {
    name: "Mauve",
    token: "--color-mauve / olive",
    value: "#8F5C63",
    className: "bg-mauve text-ink",
  },
  {
    name: "Gold",
    token: "--color-gold",
    value: "#9D8357",
    className: "bg-gold text-olive-deep",
  },
  {
    name: "Ink",
    token: "--color-ink",
    value: "#0A0000",
    className: "bg-ink text-sand",
  },
] as const;

const SPACING = [
  ["1", "0.25rem"],
  ["2", "0.5rem"],
  ["3", "0.75rem"],
  ["4", "1rem"],
  ["5", "1.5rem"],
  ["6", "2rem"],
  ["7", "3rem"],
  ["8", "4.5rem"],
  ["9", "6rem"],
  ["10", "8rem"],
] as const;

export default function DesignSystemPage() {
  return (
    <PageFade>
      <PageIntro
        eyebrow="Internal"
        title="Design system"
        subheading="Olive Heirloom–matched palette & type · Wild & Woven content"
        lede="Tokens, typography, spacing, grids, and every reusable component. Photography leads; square corners; no card chrome. This route is noindex."
        meta="Inspect at ~375 · 768 · 1280+"
      />

      <nav
        aria-label="Design system sections"
        className="border-y border-charcoal/10 bg-white/70"
      >
        <Container className="flex flex-wrap gap-x-6 gap-y-3 py-4">
          {SHOWCASE_NAV.map((item) => (
            <TextLink key={item.href} href={item.href} variant="nav">
              {item.label}
            </TextLink>
          ))}
        </Container>
      </nav>

      {/* Colour */}
      <Section id="colour" tone="ivory" eyebrow="Colour" heading="Palette">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {SWATCHES.map((swatch) => (
            <div key={swatch.name} className="space-y-3">
              <div className={`aspect-[4/5] ${swatch.className}`} />
              <div>
                <p className="font-serif text-xl uppercase tracking-[-0.02em]">
                  {swatch.name}
                </p>
                <Meta className="mt-1">{swatch.value}</Meta>
                <Caption className="mt-1">{swatch.token}</Caption>
              </div>
            </div>
          ))}
        </div>
        <p className="type-body mt-8 max-w-2xl text-ink">
          Extracted from oliveheirloom.showit.site. Gold and mauve on sand fail
          WCAG AA for small text — use gold on deep olive/plum only; ink on
          light surfaces. CTA: ink on mauve fill (passes for UI/large).
        </p>
      </Section>

      {/* Typography */}
      <Section
        id="type"
        tone="ivory"
        eyebrow="Typography"
        heading="Instrument · Monsieur · Courier · Lato"
        lede="All free via Google Fonts / system mono. Hierarchy is family + size, not weight."
      >
        <div className="space-y-12">
          <div className="space-y-3 border-b border-ink/10 pb-10">
            <Label>Hero heading · Instrument Serif</Label>
            <HeroHeading as="p">WILD &amp; WOVEN</HeroHeading>
          </div>
          <div className="space-y-3 border-b border-ink/10 pb-10">
            <Label>Script accent · Monsieur La Doulaise</Label>
            <p className="type-accent text-ink">Two perspectives</p>
          </div>
          <div className="space-y-3 border-b border-ink/10 pb-10">
            <Label>Page title</Label>
            <PageTitle as="p">The Work</PageTitle>
          </div>
          <div className="space-y-3 border-b border-ink/10 pb-10">
            <Label>Section heading</Label>
            <SectionHeading as="p">Two perspectives</SectionHeading>
            <Subheading>One extraordinary story.</Subheading>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-3">
              <Label>Body · Lato 300</Label>
              <BodyText size="lg">
                Lato Light carries body copy at ~13px / 1.8, often in a narrow
                measure. Keep line length comfortable; favour whitespace over
                decoration.
              </BodyText>
            </div>
            <div className="space-y-4">
              <div>
                <Label className="mb-2">Courier label</Label>
                <p className="type-label">South Africa &amp; destinations</p>
              </div>
              <div>
                <Label className="mb-2">Navigation</Label>
                <p className="type-nav text-ink">The Work</p>
              </div>
              <div>
                <Label className="mb-2">Caption &amp; meta</Label>
                <Caption>Image caption under a frame</Caption>
                <Meta className="mt-1">Stellenbosch · Autumn</Meta>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Spacing & layout */}
      <Section
        id="layout"
        tone="stone"
        eyebrow="Spacing & layout"
        heading="Whitespace and grids"
        lede="Generous scale, refined content width, asymmetric editorial compositions. Selected images may break beyond the content column."
      >
        <div className="mb-14">
          <Label className="mb-5">Spacing scale</Label>
          <div className="space-y-3">
            {SPACING.map(([step, rem]) => (
              <div key={step} className="flex items-center gap-4">
                <Meta className="w-16 shrink-0">space-{step}</Meta>
                <div
                  className="h-3 bg-charcoal/80"
                  style={{ width: `var(--space-${step})` }}
                />
                <Caption>{rem}</Caption>
              </div>
            ))}
          </div>
        </div>

        <EditorialHeading
          eyebrow="Grid"
          heading="Asymmetric editorial"
          lede="Two columns with intentional imbalance — photography and copy share a magazine rhythm."
        />
        <EditorialGrid offset className="mb-16">
          <EditorialGridCell>
            <RevealImage>
              <div className="relative aspect-[4/5] overflow-hidden">
                <MediaImage
                  asset={SHOWCASE_MEDIA.portrait}
                  fill
                  sizes="(max-width:768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </RevealImage>
          </EditorialGridCell>
          <EditorialGridCell className="flex flex-col justify-end">
            <Label className="mb-3">Composition</Label>
            <SectionHeading className="mb-4">
              Offset, not boxed
            </SectionHeading>
            <BodyText size="lg" className="prose-measure">
              Avoid equal card grids. Let one frame lead; give the secondary
              column room to breathe.
            </BodyText>
          </EditorialGridCell>
        </EditorialGrid>

        <Label className="mb-5">Breakout image</Label>
        <Breakout>
          <div className="relative aspect-[21/9] overflow-hidden">
            <MediaImage
              asset={SHOWCASE_MEDIA.wide}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </Breakout>
        <ImageCaption
          caption="Full-bleed breakout past the content measure"
          className="px-[var(--spacing-gutter)]"
        />
      </Section>

      {/* Components */}
      <div id="components">
        <Section
          tone="white"
          eyebrow="Components"
          heading="Links, buttons, introductions"
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-10">
            <TextLink href="#components" variant="primary">
              Primary link
            </TextLink>
            <TextLink href="#components" variant="secondary">
              Secondary link
            </TextLink>
            <TextLink href="#components" variant="nav">
              Nav link
            </TextLink>
            <TextLink href="#components" variant="subtle">
              Subtle link
            </TextLink>
          </div>
          <div className="flex flex-wrap gap-3 mb-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <span className="bg-charcoal p-3 inline-flex">
              <Button variant="inverse">Inverse</Button>
            </span>
          </div>
          <Caption>
            Header, full-screen mobile menu, and footer are live site chrome from
            CMS settings — resize to ~375 / 768 / 1280+, check Enquire underline
            treatment, aria-current on the active route, Esc + focus trap in the
            menu, and footer fields (Instagram/email hide when unset). Homepage
            uses a transparent overlay header; mount{" "}
            <code className="text-charcoal">&lt;ChromeTheme /&gt;</code> on a
            page to force charcoal or overlay contrast.
          </Caption>
        </Section>

        <PageIntro
          eyebrow="Page intro"
          title="Our Story"
          titleAs="h2"
          lede="A quieter opening for editorial pages — title, optional subheading, measured lede."
          meta="Component · PageIntro"
          tone="ivory"
        />

        <FullBleedImage
          asset={SHOWCASE_MEDIA.hero}
          caption="Full-width image section"
          aspect="cinema"
        />

        <SplitSection
          eyebrow="Split"
          heading="Image and text in conversation"
          body="Copy arrives through props. Photography stays unboxed. Offset alignment keeps the composition editorial."
          asset={SHOWCASE_MEDIA.portrait}
          imagePosition="start"
          cta={{ href: "#components", label: "Secondary action" }}
          tone="white"
        />

        <Section tone="ivory" spacing="compact">
          <EditorialHeading
            eyebrow="Gallery"
            heading="Asymmetric frames"
            lede="One leading image, supporting stills — captions optional."
          />
          <ImageGallery items={SHOWCASE_GALLERY} layout="asymmetric" />
        </Section>

        <VideoHero
          eyebrow="Video hero"
          title="Cinematic openings"
          titleAs="h2"
          lede="Full-bleed hero with optional film. Falls back to a still when video is unset — as here."
          fallbackImage={SHOWCASE_MEDIA.filmStill}
          primaryCta={{ href: "#motion", label: "Primary" }}
          secondaryCta={{ href: "#layout", label: "Secondary" }}
          minHeightClassName="min-h-[70vh]"
        />

        <CinematicSection
          eyebrow="Film"
          heading="Charcoal film section"
          body="Darker immersive moment for Hailo films and studio reels — not the whole site."
          poster={SHOWCASE_MEDIA.filmStill}
          cta={{ href: "#components", label: "View films" }}
        />

        <Section tone="stone" spacing="compact">
          <TestimonialBlock
            testimonial={SHOWCASE_TESTIMONIAL}
            tone="stone"
            className="py-0"
          />
        </Section>

        <Section tone="ivory" spacing="compact">
          <CallToAction
            eyebrow="Call to action"
            heading="Begin the conversation"
            body="Primary and secondary actions without marketing card chrome."
            primary={{ href: "/enquire", label: "Enquire" }}
            secondary={{ href: "/work", label: "The Work" }}
          />
        </Section>

        <Section tone="white" eyebrow="Media primitives" heading="Image & video shells">
          <div className="grid gap-8 lg:grid-cols-2">
            <FadeIn>
              <Label className="mb-3">MediaImage</Label>
              <MediaImage
                asset={SHOWCASE_MEDIA.detail}
                sizes="(max-width:1024px) 100vw, 50vw"
              />
            </FadeIn>
            <FadeIn delay={0.08}>
              <Label className="mb-3">MediaVideo</Label>
              <MediaVideo asset={null} />
            </FadeIn>
          </div>
        </Section>
      </div>

      {/* Motion */}
      <Section
        id="motion"
        tone="charcoal"
        eyebrow="Motion"
        heading="Restrained Framer Motion"
        lede="Image reveals, scroll entrances, navigation transitions, gentle page fade. Respects prefers-reduced-motion — no parallax sprawl, no spin."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {["FadeIn", "RevealImage", "PageFade"].map((name) => (
            <FadeIn key={name}>
              <p className="type-nav text-olive mb-2">{name}</p>
              <p className="text-ivory/70 text-sm">
                Meaningful motion only — opacity and soft rise.
              </p>
            </FadeIn>
          ))}
        </div>
      </Section>
    </PageFade>
  );
}

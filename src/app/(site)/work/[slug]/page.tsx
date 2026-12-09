import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { Container } from "@/components/layout/Container";
import { HailoEmbed } from "@/components/media/HailoEmbed";
import { MediaImage } from "@/components/media/MediaImage";
import { PageFade } from "@/components/motion/PageFade";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  BodyText,
  Meta,
  PageTitle,
} from "@/components/typography/Type";
import { getWeddingStories, getWeddingStoryBySlug } from "@/lib/data";
import { storyCoverAsset } from "@/lib/cloudinary/url";
import { absoluteUrl } from "@/lib/site";
import { yearFromDate } from "@/lib/utils/date";

type Props = { params: Promise<{ slug: string }> };

/** Draft preview + per-story CMS reads — allow blocking render. */
export const instant = false;

export async function generateStaticParams() {
  const stories = await getWeddingStories();
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const story = await getWeddingStoryBySlug(slug, { preview });
  if (!story) return { title: "Story" };

  const title =
    story.seoTitle ?? `${story.coupleNames} | WILD & WOVEN`;
  const description =
    story.seoDescription ?? story.excerpt ?? story.coupleNames;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(`/work/${story.slug}`) },
    robots: preview ? { index: false, follow: false } : undefined,
  };
}

/** Solid basic story page — full editorial design comes in a later stage. */
export default async function WeddingStoryPage({ params }: Props) {
  const { slug } = await params;
  const { isEnabled: preview } = await draftMode();
  const story = await getWeddingStoryBySlug(slug, { preview });
  if (!story) notFound();

  const cover = storyCoverAsset(story);
  const year = yearFromDate(story.weddingDate);
  const meta = [story.location, year].filter(Boolean).join(" · ");

  return (
    <PageFade>
      {preview ? (
        <div className="bg-charcoal text-ivory text-center text-sm py-2">
          Draft preview —{" "}
          <a className="underline" href="/api/preview/disable">
            Exit preview
          </a>
        </div>
      ) : null}

      <article>
        <div className="relative min-h-[55vh] md:min-h-[70vh] bg-stone overflow-hidden">
          {cover ? (
            <MediaImage
              asset={cover}
              alt={cover.alt || story.coupleNames}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : null}
          <div
            className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent"
            aria-hidden
          />
        </div>

        <Container className="py-[var(--spacing-section-sm)] max-w-[var(--max-width-prose)]">
          <FadeIn>
            <p className="type-label mb-4">Wedding story</p>
            <PageTitle className="mb-4">{story.coupleNames}</PageTitle>
            {meta ? <Meta className="mb-8">{meta}</Meta> : null}
            {story.excerpt ? (
              <BodyText size="lg" className="mb-8">
                {story.excerpt}
              </BodyText>
            ) : null}
            {story.body ? (
              <BodyText className="whitespace-pre-wrap mb-12">
                {story.body}
              </BodyText>
            ) : null}
            {story.hailoEmbedCode ? (
              <div className="mb-12">
                <HailoEmbed embedCode={story.hailoEmbedCode} />
              </div>
            ) : null}
            <Link
              href="/work"
              className="type-nav text-olive-ink hover:text-charcoal border-b border-charcoal/25 pb-1 transition-colors"
            >
              Back to The Work
            </Link>
          </FadeIn>
        </Container>
      </article>
    </PageFade>
  );
}

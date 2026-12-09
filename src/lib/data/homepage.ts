import { getFounders } from "@/lib/data/founders";
import { getPageBySlug } from "@/lib/data/pages";
import { getSiteSettings } from "@/lib/data/site-settings";
import { getFeaturedWeddingStories } from "@/lib/data/stories";
import { getTestimonials } from "@/lib/data/testimonials";
import {
  PLACEHOLDER_MEDIA,
  seedHomeSections,
} from "@/lib/data/seed-placeholder";
import type { DataQueryOptions, MediaAsset, PageSection } from "@/lib/types/cms";
import type {
  HomeApproachContent,
  HomeAvailabilityContent,
  HomeEnquiryContent,
  HomeFeaturedContent,
  HomeFilmContent,
  HomeHeroContent,
  HomeIntroContent,
  HomePerspectivesContent,
  HomeTestimonialsContent,
  HomepageContent,
} from "@/lib/types/homepage";

const defaults = Object.fromEntries(
  seedHomeSections.map((section) => [section.type, section]),
) as Record<string, (typeof seedHomeSections)[number]>;

export async function getHomepageContent(
  options: DataQueryOptions = {},
): Promise<HomepageContent> {
  const [settings, page, featuredStories, founders, testimonials] =
    await Promise.all([
      getSiteSettings(options),
      getPageBySlug("home", options),
      getFeaturedWeddingStories(options),
      getFounders(options),
      getTestimonials(options),
    ]);

  const sections = page?.sections ?? [...seedHomeSections];

  const hero = asHero(findSection(sections, "home_hero"));
  const intro = asIntro(findSection(sections, "home_intro"));
  const featured = asFeatured(findSection(sections, "home_featured"));
  const film = asFilm(findSection(sections, "home_film"));
  const perspectives = asPerspectives(
    findSection(sections, "home_perspectives"),
  );
  const approach = asApproach(findSection(sections, "home_approach"));
  const availability = asAvailability(
    findSection(sections, "home_availability"),
  );
  const testimonialsHeading = asTestimonialsHeading(
    findSection(sections, "home_testimonials"),
  );
  const enquiry = asEnquiry(findSection(sections, "home_enquiry"));

  const filmStill =
    mediaByPublicId(film.stillPublicId) ?? PLACEHOLDER_MEDIA.filmStill;

  return {
    seoTitle: page?.seoTitle ?? settings.defaultSeoTitle,
    seoDescription: page?.seoDescription ?? settings.defaultSeoDescription,
    hero,
    heroVideo: page?.heroVideo ?? null,
    heroPoster: page?.heroPoster ?? PLACEHOLDER_MEDIA.heroPoster,
    heroFallback: page?.heroMedia ?? PLACEHOLDER_MEDIA.hero,
    intro,
    featured,
    featuredStories,
    film,
    filmStill,
    filmVideo: null,
    perspectives,
    founders,
    approach,
    availability,
    weddingsPerMonth: settings.weddingsPerMonth,
    testimonialsHeading,
    testimonials: testimonials.slice(0, 3),
    enquiry,
  };
}

function findSection(
  sections: PageSection[],
  type: string,
): PageSection | undefined {
  return sections.find((section) => section.type === type);
}

function mediaByPublicId(publicId?: string): MediaAsset | null {
  if (!publicId) return null;
  return (
    Object.values(PLACEHOLDER_MEDIA).find(
      (asset) => asset.publicId === publicId,
    ) ?? null
  );
}

function asHero(section?: PageSection): HomeHeroContent {
  const fallback = defaults.home_hero as HomeHeroContent;
  return {
    type: "home_hero",
    id: String(section?.id ?? fallback.id),
    brandMark: String(section?.brandMark ?? fallback.brandMark),
    headline: String(section?.headline ?? fallback.headline),
    supportingText: String(
      section?.supportingText ?? fallback.supportingText,
    ),
    enquireLabel: String(section?.enquireLabel ?? fallback.enquireLabel),
    enquireHref: String(section?.enquireHref ?? fallback.enquireHref),
    scrollLabel: String(section?.scrollLabel ?? fallback.scrollLabel),
  };
}

function asIntro(section?: PageSection): HomeIntroContent {
  const fallback = defaults.home_intro as HomeIntroContent;
  return {
    type: "home_intro",
    id: String(section?.id ?? fallback.id),
    heading: String(section?.heading ?? fallback.heading),
    body: String(section?.body ?? fallback.body),
  };
}

function asFeatured(section?: PageSection): HomeFeaturedContent {
  const fallback = defaults.home_featured as HomeFeaturedContent;
  return {
    type: "home_featured",
    id: String(section?.id ?? fallback.id),
    eyebrow: String(section?.eyebrow ?? fallback.eyebrow),
    heading: String(section?.heading ?? fallback.heading),
    lede: String(section?.lede ?? fallback.lede),
    viewAllLabel: String(section?.viewAllLabel ?? fallback.viewAllLabel),
    viewAllHref: String(section?.viewAllHref ?? fallback.viewAllHref),
  };
}

function asFilm(section?: PageSection): HomeFilmContent {
  const fallback = defaults.home_film as HomeFilmContent;
  return {
    type: "home_film",
    id: String(section?.id ?? fallback.id),
    eyebrow: String(section?.eyebrow ?? fallback.eyebrow),
    heading: String(section?.heading ?? fallback.heading),
    body: String(section?.body ?? fallback.body),
    ctaLabel: String(section?.ctaLabel ?? fallback.ctaLabel),
    ctaHref: String(section?.ctaHref ?? fallback.ctaHref),
    stillPublicId:
      (section?.stillPublicId as string | undefined) ?? fallback.stillPublicId,
    videoPublicId: section?.videoPublicId as string | undefined,
  };
}

function asPerspectives(section?: PageSection): HomePerspectivesContent {
  const fallback = defaults.home_perspectives as HomePerspectivesContent;
  return {
    type: "home_perspectives",
    id: String(section?.id ?? fallback.id),
    eyebrow: String(section?.eyebrow ?? fallback.eyebrow),
    heading: String(section?.heading ?? fallback.heading),
    body: String(section?.body ?? fallback.body),
  };
}

function asApproach(section?: PageSection): HomeApproachContent {
  const fallback = defaults.home_approach as HomeApproachContent;
  return {
    type: "home_approach",
    id: String(section?.id ?? fallback.id),
    heading: String(section?.heading ?? fallback.heading),
    body: String(section?.body ?? fallback.body),
  };
}

function asAvailability(section?: PageSection): HomeAvailabilityContent {
  const fallback = defaults.home_availability as HomeAvailabilityContent;
  return {
    type: "home_availability",
    id: String(section?.id ?? fallback.id),
    heading: String(section?.heading ?? fallback.heading),
    body: String(section?.body ?? fallback.body),
    ctaLabel: String(section?.ctaLabel ?? fallback.ctaLabel),
    ctaHref: String(section?.ctaHref ?? fallback.ctaHref),
  };
}

function asTestimonialsHeading(
  section?: PageSection,
): HomeTestimonialsContent {
  const fallback = defaults.home_testimonials as HomeTestimonialsContent;
  return {
    type: "home_testimonials",
    id: String(section?.id ?? fallback.id),
    eyebrow: String(section?.eyebrow ?? fallback.eyebrow),
    heading: String(section?.heading ?? fallback.heading),
  };
}

function asEnquiry(section?: PageSection): HomeEnquiryContent {
  const fallback = defaults.home_enquiry as HomeEnquiryContent;
  return {
    type: "home_enquiry",
    id: String(section?.id ?? fallback.id),
    heading: String(section?.heading ?? fallback.heading),
    ctaLabel: String(section?.ctaLabel ?? fallback.ctaLabel),
    ctaHref: String(section?.ctaHref ?? fallback.ctaHref),
  };
}

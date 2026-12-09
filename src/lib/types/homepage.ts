import type { Founder, MediaAsset, Testimonial, WeddingStory } from "@/lib/types/cms";

/** Typed homepage section payloads stored in pages.sections JSON. */

export type HomeHeroContent = {
  type: "home_hero";
  id: string;
  brandMark: string;
  headline: string;
  supportingText: string;
  enquireLabel: string;
  enquireHref: string;
  scrollLabel: string;
};

export type HomeIntroContent = {
  type: "home_intro";
  id: string;
  heading: string;
  body: string;
};

export type HomeFeaturedContent = {
  type: "home_featured";
  id: string;
  eyebrow: string;
  heading: string;
  lede: string;
  viewAllLabel: string;
  viewAllHref: string;
};

export type HomeFilmContent = {
  type: "home_film";
  id: string;
  eyebrow: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  /** Optional still media public id resolved by loader when set */
  stillPublicId?: string;
  videoPublicId?: string;
};

export type HomePerspectivesContent = {
  type: "home_perspectives";
  id: string;
  eyebrow: string;
  heading: string;
  body: string;
};

export type HomeApproachContent = {
  type: "home_approach";
  id: string;
  heading: string;
  body: string;
};

export type HomeAvailabilityContent = {
  type: "home_availability";
  id: string;
  heading: string;
  /** Use {count} placeholder for weddings-per-month from settings */
  body: string;
  ctaLabel: string;
  ctaHref: string;
};

export type HomeTestimonialsContent = {
  type: "home_testimonials";
  id: string;
  eyebrow: string;
  heading: string;
};

export type HomeEnquiryContent = {
  type: "home_enquiry";
  id: string;
  heading: string;
  ctaLabel: string;
  ctaHref: string;
};

export type HomeSection =
  | HomeHeroContent
  | HomeIntroContent
  | HomeFeaturedContent
  | HomeFilmContent
  | HomePerspectivesContent
  | HomeApproachContent
  | HomeAvailabilityContent
  | HomeTestimonialsContent
  | HomeEnquiryContent;

export type HomepageContent = {
  seoTitle: string | null;
  seoDescription: string | null;
  hero: HomeHeroContent;
  heroVideo: MediaAsset | null;
  heroPoster: MediaAsset | null;
  heroFallback: MediaAsset | null;
  intro: HomeIntroContent;
  featured: HomeFeaturedContent;
  featuredStories: WeddingStory[];
  film: HomeFilmContent;
  filmStill: MediaAsset | null;
  filmVideo: MediaAsset | null;
  perspectives: HomePerspectivesContent;
  founders: Founder[];
  approach: HomeApproachContent;
  availability: HomeAvailabilityContent;
  weddingsPerMonth: number | null;
  testimonialsHeading: HomeTestimonialsContent;
  testimonials: Testimonial[];
  enquiry: HomeEnquiryContent;
};

export type ContentStatus = "draft" | "published";

export type MediaResourceType = "image" | "video" | "raw";

export type MediaAsset = {
  id: string;
  publicId: string;
  resourceType: MediaResourceType;
  format: string | null;
  width: number | null;
  height: number | null;
  alt: string;
  caption: string | null;
  folder: string | null;
};

export type SiteSettings = {
  brandName: string;
  brandLine: string;
  contactEmail: string | null;
  contactPhone: string | null;
  instagramUrl: string | null;
  basedIn: string | null;
  defaultSeoTitle: string | null;
  defaultSeoDescription: string | null;
  enquireIntro: string | null;
  hailoEnquireEmbedCode: string | null;
};

export type PageSection = {
  id: string;
  type: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  body?: string;
  ctaLabel?: string;
  ctaHref?: string;
  [key: string]: unknown;
};

export type PageContent = {
  id: string;
  slug: string;
  title: string;
  sections: PageSection[];
  heroMedia: MediaAsset | null;
  status: ContentStatus;
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type Founder = {
  id: string;
  name: string;
  role: string;
  bio: string;
  portrait: MediaAsset | null;
  sortOrder: number;
  status: ContentStatus;
};

export type Collection = {
  id: string;
  slug: string;
  title: string;
  description: string;
  cover: MediaAsset | null;
  sortOrder: number;
  status: ContentStatus;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type WeddingStory = {
  id: string;
  slug: string;
  title: string;
  coupleNames: string;
  location: string | null;
  weddingDate: string | null;
  excerpt: string;
  body: string;
  cover: MediaAsset | null;
  collectionId: string | null;
  hailoEmbedCode: string | null;
  sortOrder: number;
  status: ContentStatus;
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type StoryGalleryItem = {
  id: string;
  storyId: string;
  media: MediaAsset;
  caption: string | null;
  altOverride: string | null;
  sortOrder: number;
};

export type Package = {
  id: string;
  slug: string;
  name: string;
  priceLabel: string;
  blurb: string;
  inclusions: string[];
  featured: boolean;
  sortOrder: number;
  status: ContentStatus;
};

export type Testimonial = {
  id: string;
  quote: string;
  attribution: string;
  location: string | null;
  weddingDate: string | null;
  relatedStoryId: string | null;
  sortOrder: number;
  status: ContentStatus;
};

export type JournalPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover: MediaAsset | null;
  authorName: string | null;
  status: ContentStatus;
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type DataQueryOptions = {
  /** When true (Next.js draft mode), include draft rows. */
  preview?: boolean;
};

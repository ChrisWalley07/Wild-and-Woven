/**
 * In-memory mirror of supabase/seed.sql.
 * Used when Supabase env is unset so builds and local previews work.
 * Page components must never import this directly — use src/lib/data/*.
 */
import type {
  Collection,
  Founder,
  JournalPost,
  MediaAsset,
  Package,
  PageContent,
  SiteSettings,
  Testimonial,
  WeddingStory,
} from "@/lib/types/cms";

export const PLACEHOLDER_MEDIA = {
  hero: {
    id: "11111111-1111-1111-1111-111111111101",
    publicId: "wild-and-woven/placeholders/hero",
    resourceType: "image",
    format: "jpg",
    width: 2400,
    height: 1600,
    alt: "[PLACEHOLDER] Hero still",
    caption: "[PLACEHOLDER]",
    folder: "wild-and-woven/placeholders",
  },
  storyCover: {
    id: "11111111-1111-1111-1111-111111111102",
    publicId: "wild-and-woven/placeholders/story-cover",
    resourceType: "image",
    format: "jpg",
    width: 2000,
    height: 1333,
    alt: "[PLACEHOLDER] Story cover",
    caption: "[PLACEHOLDER]",
    folder: "wild-and-woven/placeholders",
  },
} as const satisfies Record<string, MediaAsset>;

export const seedSiteSettings: SiteSettings = {
  brandName: "WILD & WOVEN",
  brandLine: "Two perspectives. One extraordinary story.",
  brandDescription:
    "[PLACEHOLDER] Premium wedding photography and cinematography from South Africa — South African, African and international destination celebrations.",
  contactEmail: null,
  contactPhone: null,
  instagramUrl: null,
  basedIn: null,
  locationLabel: "South Africa",
  availabilityText: "[PLACEHOLDER] Available for destination weddings worldwide",
  navigation: [
    { href: "/work", label: "The Work" },
    { href: "/our-story", label: "Our Story" },
    { href: "/experience", label: "Experience" },
    { href: "/journal", label: "Journal" },
    { href: "/enquire", label: "Enquire", emphasize: true },
  ],
  defaultSeoTitle: "WILD & WOVEN | Wedding Photography & Cinematography",
  defaultSeoDescription:
    "[PLACEHOLDER] Premium wedding photography and cinematography from South Africa.",
  enquireIntro:
    "[PLACEHOLDER] Tell us about your day — we will reply with availability and next steps.",
  hailoEnquireEmbedCode: null,
};

export const seedHomePage: PageContent = {
  id: "seed-home",
  slug: "home",
  title: "Home",
  sections: [
    {
      id: "hero",
      type: "hero",
      eyebrow: "[PLACEHOLDER] South Africa & beyond",
      heading: "WILD & WOVEN",
      subheading: "Two perspectives. One extraordinary story.",
      ctaLabel: "View the work",
      ctaHref: "/work",
    },
    {
      id: "intro",
      type: "richtext",
      heading: "[PLACEHOLDER] Editorial films & photographs",
      body: "[PLACEHOLDER] Spontaneity and connection — wild energy, woven stories.",
    },
  ],
  heroMedia: PLACEHOLDER_MEDIA.hero,
  status: "published",
  publishedAt: "2025-01-01T00:00:00.000Z",
  seoTitle: "WILD & WOVEN | Home",
  seoDescription: "[PLACEHOLDER] Homepage SEO description",
};

export const seedFounders: Founder[] = [
  {
    id: "seed-founder-a",
    name: "[PLACEHOLDER Founder A]",
    role: "Filmmaker / Cinematographer",
    bio: "[PLACEHOLDER] South African filmmaker bio.",
    portrait: null,
    sortOrder: 1,
    status: "published",
  },
  {
    id: "seed-founder-b",
    name: "[PLACEHOLDER Founder B]",
    role: "Photographer",
    bio: "[PLACEHOLDER] Scottish photographer based in South Africa.",
    portrait: null,
    sortOrder: 2,
    status: "published",
  },
];

export const seedCollections: Collection[] = [
  {
    id: "seed-collection-featured",
    slug: "featured",
    title: "[PLACEHOLDER] Featured stories",
    description: "[PLACEHOLDER] A selection of recent weddings.",
    cover: PLACEHOLDER_MEDIA.storyCover,
    sortOrder: 1,
    status: "published",
    seoTitle: null,
    seoDescription: null,
  },
];

export const seedStories: WeddingStory[] = [
  {
    id: "seed-story-1",
    slug: "placeholder-coastal-weekend",
    title: "[PLACEHOLDER] Coastal weekend",
    coupleNames: "[PLACEHOLDER Couple]",
    location: "[PLACEHOLDER Location]",
    weddingDate: "2025-01-01",
    excerpt: "[PLACEHOLDER] Short story excerpt for the portfolio card.",
    body: "[PLACEHOLDER] Longer story body for the individual wedding page.",
    cover: PLACEHOLDER_MEDIA.storyCover,
    collectionId: "seed-collection-featured",
    hailoEmbedCode: null,
    sortOrder: 1,
    status: "published",
    publishedAt: "2025-01-01T00:00:00.000Z",
    seoTitle: "[PLACEHOLDER] Coastal weekend | WILD & WOVEN",
    seoDescription: null,
  },
];

export const seedPackages: Package[] = [
  {
    id: "seed-pkg-wild",
    slug: "the-wild",
    name: "[PLACEHOLDER] The Wild",
    priceLabel: "[PRICE]",
    blurb: "[PLACEHOLDER] Intimate coverage.",
    inclusions: ["[PLACEHOLDER] Inclusion 1", "[PLACEHOLDER] Inclusion 2"],
    featured: false,
    sortOrder: 1,
    status: "published",
  },
  {
    id: "seed-pkg-woven",
    slug: "the-woven",
    name: "[PLACEHOLDER] The Woven",
    priceLabel: "[PRICE]",
    blurb: "[PLACEHOLDER] Full-day storytelling.",
    inclusions: [
      "[PLACEHOLDER] Inclusion 1",
      "[PLACEHOLDER] Inclusion 2",
      "[PLACEHOLDER] Inclusion 3",
    ],
    featured: true,
    sortOrder: 2,
    status: "published",
  },
];

export const seedTestimonials: Testimonial[] = [
  {
    id: "seed-testimonial-1",
    quote:
      "[PLACEHOLDER] They caught the quiet looks we would have forgotten.",
    attribution: "[PLACEHOLDER Couple]",
    location: "[PLACEHOLDER Location]",
    weddingDate: "[Month Year]",
    relatedStoryId: null,
    sortOrder: 1,
    status: "published",
  },
];

export const seedJournalPosts: JournalPost[] = [
  {
    id: "seed-journal-1",
    slug: "placeholder-first-note",
    title: "[PLACEHOLDER] A note from the studio",
    excerpt: "[PLACEHOLDER] Journal excerpt.",
    body: "[PLACEHOLDER] Journal body — replace with a real article.",
    cover: null,
    authorName: "WILD & WOVEN",
    status: "published",
    publishedAt: "2025-01-01T00:00:00.000Z",
    seoTitle: "[PLACEHOLDER] Journal | WILD & WOVEN",
    seoDescription: null,
  },
];

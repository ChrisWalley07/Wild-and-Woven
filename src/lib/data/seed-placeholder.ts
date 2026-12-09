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

function media(
  id: string,
  publicId: string,
  alt: string,
  width: number,
  height: number,
  resourceType: MediaAsset["resourceType"] = "image",
): MediaAsset {
  return {
    id,
    publicId,
    resourceType,
    format: resourceType === "video" ? "mp4" : "jpg",
    width,
    height,
    alt,
    caption: "[PLACEHOLDER]",
    folder: "wild-and-woven/placeholders",
  };
}

export const PLACEHOLDER_MEDIA = {
  hero: media(
    "11111111-1111-1111-1111-111111111101",
    "wild-and-woven/placeholders/hero",
    "[PLACEHOLDER] Hero still — open light over landscape",
    2400,
    1600,
  ),
  heroPoster: media(
    "11111111-1111-1111-1111-111111111103",
    "wild-and-woven/placeholders/hero-poster",
    "[PLACEHOLDER] Hero video poster frame",
    2400,
    1350,
  ),
  heroVideo: media(
    "11111111-1111-1111-1111-111111111104",
    "wild-and-woven/placeholders/hero-video",
    "[PLACEHOLDER] Hero background film",
    1920,
    1080,
    "video",
  ),
  storyCover: media(
    "11111111-1111-1111-1111-111111111102",
    "wild-and-woven/placeholders/story-cover",
    "[PLACEHOLDER] Story cover",
    2000,
    1333,
  ),
  storyCoverB: media(
    "11111111-1111-1111-1111-111111111105",
    "wild-and-woven/placeholders/story-cover-b",
    "[PLACEHOLDER] Story cover B",
    1600,
    2000,
  ),
  storyCoverC: media(
    "11111111-1111-1111-1111-111111111106",
    "wild-and-woven/placeholders/story-cover-c",
    "[PLACEHOLDER] Story cover C",
    2200,
    1400,
  ),
  filmStill: media(
    "11111111-1111-1111-1111-111111111107",
    "wild-and-woven/placeholders/film-still",
    "[PLACEHOLDER] Cinematic film still",
    2400,
    1350,
  ),
  founderA: media(
    "11111111-1111-1111-1111-111111111108",
    "wild-and-woven/placeholders/founder-a",
    "[PLACEHOLDER] Founder A portrait",
    1600,
    2000,
  ),
  founderB: media(
    "11111111-1111-1111-1111-111111111109",
    "wild-and-woven/placeholders/founder-b",
    "[PLACEHOLDER] Founder B portrait",
    1600,
    2000,
  ),
  workingA: media(
    "11111111-1111-1111-1111-111111111110",
    "wild-and-woven/placeholders/working-a",
    "[PLACEHOLDER] Filmmaking process still",
    2000,
    1333,
  ),
  workingB: media(
    "11111111-1111-1111-1111-111111111111",
    "wild-and-woven/placeholders/working-b",
    "[PLACEHOLDER] Photography process still",
    2000,
    1333,
  ),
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
  /** Confirm with studio — seeded positioning value only. */
  weddingsPerMonth: 2,
};

/** Homepage section copy — labels placeholders; replace via CMS /admin later. */
export const seedHomeSections = [
  {
    id: "hero",
    type: "home_hero",
    brandMark: "WILD & WOVEN",
    headline: "Two perspectives. One extraordinary story.",
    supportingText:
      "Wedding photography and cinematography, thoughtfully created in South Africa and beyond.",
    enquireLabel: "Enquire",
    enquireHref: "/enquire",
    scrollLabel: "Scroll",
  },
  {
    id: "intro",
    type: "home_intro",
    heading: "Some stories deserve more than one perspective.",
    body: "[PLACEHOLDER] Photography and cinematography work together here — stills and film documenting real emotion, atmosphere, relationships and the quiet details that make a day feel complete.",
  },
  {
    id: "featured",
    type: "home_featured",
    eyebrow: "The Work",
    heading: "Featured weddings",
    lede: "[PLACEHOLDER] A selection of recent celebrations — each told through photographs and film.",
    viewAllLabel: "View the work",
    viewAllHref: "/work",
  },
  {
    id: "film",
    type: "home_film",
    eyebrow: "Film",
    heading: "More than a moment. A feeling that stays.",
    body: "[PLACEHOLDER] Immersive wedding films shaped with the sensibility of a luxury film studio — emotion first, craft always.",
    ctaLabel: "Explore the films",
    ctaHref: "/work",
    stillPublicId: "wild-and-woven/placeholders/film-still",
  },
  {
    id: "perspectives",
    type: "home_perspectives",
    eyebrow: "Two perspectives",
    heading: "Photography and film, side by side.",
    body: "[PLACEHOLDER] A South African filmmaker/cinematographer and a Scottish photographer based in South Africa — complementary ways of seeing, one shared story.",
  },
  {
    id: "approach",
    type: "home_approach",
    heading: "Present in every moment. Intentional in every frame.",
    body: "[PLACEHOLDER] A documentary heart with an editorial eye — authenticity, atmosphere and storytelling. We stay present so the photographs and films feel like the day itself.",
  },
  {
    id: "availability",
    type: "home_availability",
    heading: "Limited availability",
    body: "[PLACEHOLDER] We intentionally accept a limited number of weddings each year — currently {count} per month — so every couple receives a personal, considered experience.",
    ctaLabel: "Check availability",
    ctaHref: "/enquire",
  },
  {
    id: "testimonials",
    type: "home_testimonials",
    eyebrow: "Words",
    heading: "From couples we've celebrated with",
  },
  {
    id: "enquiry",
    type: "home_enquiry",
    heading: "Let's make something worth remembering.",
    ctaLabel: "Tell us about your wedding.",
    ctaHref: "/enquire",
  },
] as const;

export const seedHomePage: PageContent = {
  id: "seed-home",
  slug: "home",
  title: "Home",
  sections: [...seedHomeSections],
  heroMedia: PLACEHOLDER_MEDIA.hero,
  heroVideo: null,
  heroPoster: PLACEHOLDER_MEDIA.heroPoster,
  status: "published",
  publishedAt: "2025-01-01T00:00:00.000Z",
  seoTitle: "WILD & WOVEN | Wedding Photography & Cinematography",
  seoDescription:
    "[PLACEHOLDER] Two perspectives. One extraordinary story. Premium wedding photography and cinematography from South Africa and beyond.",
};

export const seedFounders: Founder[] = [
  {
    id: "seed-founder-a",
    name: "[PLACEHOLDER Founder A]",
    role: "Filmmaker / Cinematographer",
    bio: "[PLACEHOLDER] South African filmmaker bio — replace with the real founder story.",
    portrait: PLACEHOLDER_MEDIA.founderA,
    workingImage: PLACEHOLDER_MEDIA.workingA,
    sortOrder: 1,
    status: "published",
  },
  {
    id: "seed-founder-b",
    name: "[PLACEHOLDER Founder B]",
    role: "Photographer",
    bio: "[PLACEHOLDER] Scottish photographer based in South Africa — replace with the real founder story.",
    portrait: PLACEHOLDER_MEDIA.founderB,
    workingImage: PLACEHOLDER_MEDIA.workingB,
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
    coupleNames: "[PLACEHOLDER Couple A]",
    location: "[PLACEHOLDER Venue / Location]",
    locationType: "south_africa",
    weddingDate: "2025-01-01",
    excerpt: "[PLACEHOLDER] Short story excerpt.",
    body: "[PLACEHOLDER] Longer story body for the individual wedding page.",
    cover: PLACEHOLDER_MEDIA.storyCover,
    coverUrl: null,
    collectionId: "seed-collection-featured",
    hailoEmbedCode: null,
    mediaKinds: ["photography", "film"],
    featured: true,
    featuredSortOrder: 1,
    sortOrder: 1,
    status: "published",
    publishedAt: "2025-01-01T00:00:00.000Z",
    deletedAt: null,
    seoTitle: "[PLACEHOLDER] Coastal weekend | WILD & WOVEN",
    seoDescription: "[PLACEHOLDER] SEO description for coastal weekend.",
  },
  {
    id: "seed-story-2",
    slug: "placeholder-garden-gathering",
    title: "[PLACEHOLDER] Garden gathering",
    coupleNames: "[PLACEHOLDER Couple B]",
    location: "[PLACEHOLDER Venue / Location]",
    locationType: "south_africa",
    weddingDate: "2024-11-01",
    excerpt: "[PLACEHOLDER] Short story excerpt.",
    body: "[PLACEHOLDER] Longer story body for the individual wedding page.",
    cover: PLACEHOLDER_MEDIA.storyCoverB,
    coverUrl: null,
    collectionId: "seed-collection-featured",
    hailoEmbedCode: null,
    mediaKinds: ["photography"],
    featured: true,
    featuredSortOrder: 2,
    sortOrder: 2,
    status: "published",
    publishedAt: "2024-11-01T00:00:00.000Z",
    deletedAt: null,
    seoTitle: null,
    seoDescription: null,
  },
  {
    id: "seed-story-3",
    slug: "placeholder-mountain-light",
    title: "[PLACEHOLDER] Mountain light",
    coupleNames: "[PLACEHOLDER Couple C]",
    location: "[PLACEHOLDER Destination]",
    locationType: "international",
    weddingDate: "2024-09-01",
    excerpt: "[PLACEHOLDER] Short story excerpt.",
    body: "[PLACEHOLDER] Longer story body for the individual wedding page.",
    cover: PLACEHOLDER_MEDIA.storyCoverC,
    coverUrl: null,
    collectionId: "seed-collection-featured",
    hailoEmbedCode: null,
    mediaKinds: ["film"],
    featured: true,
    featuredSortOrder: 3,
    sortOrder: 3,
    status: "published",
    publishedAt: "2024-09-01T00:00:00.000Z",
    deletedAt: null,
    seoTitle: null,
    seoDescription: null,
  },
];

/** Portfolio page intro — editable via pages.sections for slug=work. */
export const seedWorkPage: PageContent = {
  id: "seed-work",
  slug: "work",
  title: "The Work",
  sections: [
    {
      id: "intro",
      type: "work_intro",
      heading: "Stories, beautifully told.",
      body: "An evolving collection of celebrations, places and people that have stayed with us.",
    },
  ],
  heroMedia: null,
  heroVideo: null,
  heroPoster: null,
  status: "published",
  publishedAt: "2025-01-01T00:00:00.000Z",
  seoTitle: "The Work | WILD & WOVEN",
  seoDescription:
    "[PLACEHOLDER] Wedding stories — photography and film from South Africa and beyond.",
};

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
  {
    id: "seed-testimonial-2",
    quote:
      "[PLACEHOLDER] The film feels like the day — not a highlight reel of poses.",
    attribution: "[PLACEHOLDER Couple]",
    location: "[PLACEHOLDER Location]",
    weddingDate: "[Month Year]",
    relatedStoryId: null,
    sortOrder: 2,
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

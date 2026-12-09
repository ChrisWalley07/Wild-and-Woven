import type {
  Collection,
  ContentStatus,
  Founder,
  JournalPost,
  MediaAsset,
  MediaResourceType,
  Package,
  PageContent,
  PageSection,
  SiteSettings,
  Testimonial,
  WeddingStory,
} from "@/lib/types/cms";

type MediaRow = {
  id: string;
  public_id: string;
  resource_type: MediaResourceType;
  format: string | null;
  width: number | null;
  height: number | null;
  alt: string;
  caption: string | null;
  folder: string | null;
};

export function mapMedia(row: MediaRow | null | undefined): MediaAsset | null {
  if (!row) return null;
  return {
    id: row.id,
    publicId: row.public_id,
    resourceType: row.resource_type,
    format: row.format,
    width: row.width,
    height: row.height,
    alt: row.alt,
    caption: row.caption,
    folder: row.folder,
  };
}

export function mapSiteSettings(row: Record<string, unknown>): SiteSettings {
  return {
    brandName: String(row.brand_name ?? "WILD & WOVEN"),
    brandLine: String(
      row.brand_line ?? "Two perspectives. One extraordinary story.",
    ),
    brandDescription: (row.brand_description as string | null) ?? null,
    contactEmail: emptyToNull(row.contact_email as string | null | undefined),
    contactPhone: emptyToNull(row.contact_phone as string | null | undefined),
    instagramUrl: emptyToNull(row.instagram_url as string | null | undefined),
    basedIn: emptyToNull(row.based_in as string | null | undefined),
    locationLabel: emptyToNull(row.location_label as string | null | undefined),
    availabilityText: emptyToNull(
      row.availability_text as string | null | undefined,
    ),
    navigation: mapNavigation(row.navigation),
    defaultSeoTitle: (row.default_seo_title as string | null) ?? null,
    defaultSeoDescription:
      (row.default_seo_description as string | null) ?? null,
    enquireIntro: (row.enquire_intro as string | null) ?? null,
    hailoEnquireEmbedCode:
      (row.hailo_enquire_embed_code as string | null) ?? null,
    weddingsPerMonth: mapOptionalInt(row.weddings_per_month),
  };
}

function mapOptionalInt(value: unknown): number | null {
  if (value == null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function emptyToNull(value: string | null | undefined): string | null {
  if (value == null) return null;
  const trimmed = value.trim();
  return trimmed.length ? trimmed : null;
}

function mapNavigation(value: unknown): SiteSettings["navigation"] {
  if (!Array.isArray(value)) return [];
  const items: SiteSettings["navigation"] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const href = String(row.href ?? "").trim();
    const label = String(row.label ?? "").trim();
    if (!href || !label) continue;
    items.push({
      href,
      label,
      emphasize: Boolean(row.emphasize) || href === "/enquire",
    });
  }
  return items;
}

export function mapPage(row: Record<string, unknown>): PageContent {
  const hero = row.hero_media as MediaRow | null | undefined;
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    sections: (row.sections as PageSection[]) ?? [],
    heroMedia: mapMedia(hero),
    heroVideo: mapMedia(row.hero_video as MediaRow | null | undefined),
    heroPoster: mapMedia(row.hero_poster as MediaRow | null | undefined),
    status: row.status as ContentStatus,
    publishedAt: (row.published_at as string | null) ?? null,
    seoTitle: (row.seo_title as string | null) ?? null,
    seoDescription: (row.seo_description as string | null) ?? null,
  };
}

export function mapFounder(row: Record<string, unknown>): Founder {
  return {
    id: String(row.id),
    name: String(row.name),
    role: String(row.role),
    bio: String(row.bio ?? ""),
    portrait: mapMedia(row.portrait_media as MediaRow | null | undefined),
    workingImage: mapMedia(row.working_media as MediaRow | null | undefined),
    sortOrder: Number(row.sort_order ?? 0),
    status: row.status as ContentStatus,
  };
}

export function mapCollection(row: Record<string, unknown>): Collection {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    description: String(row.description ?? ""),
    cover: mapMedia(row.cover_media as MediaRow | null | undefined),
    sortOrder: Number(row.sort_order ?? 0),
    status: row.status as ContentStatus,
    seoTitle: (row.seo_title as string | null) ?? null,
    seoDescription: (row.seo_description as string | null) ?? null,
  };
}

export function mapStory(row: Record<string, unknown>): WeddingStory {
  const kinds = Array.isArray(row.media_kinds)
    ? (row.media_kinds as WeddingStory["mediaKinds"])
    : (["photography"] as WeddingStory["mediaKinds"]);

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    coupleNames: String(row.couple_names),
    location: (row.location as string | null) ?? null,
    locationType:
      (row.location_type as WeddingStory["locationType"] | null) ?? null,
    weddingDate: (row.wedding_date as string | null) ?? null,
    excerpt: String(row.excerpt ?? ""),
    body: String(row.body ?? ""),
    cover: mapMedia(row.cover_media as MediaRow | null | undefined),
    coverUrl: emptyToNull(row.cover_url as string | null | undefined),
    collectionId: (row.collection_id as string | null) ?? null,
    hailoEmbedCode: (row.hailo_embed_code as string | null) ?? null,
    mediaKinds: kinds.length ? kinds : ["photography"],
    featured: Boolean(row.featured),
    featuredSortOrder: Number(row.featured_sort_order ?? 0),
    sortOrder: Number(row.sort_order ?? 0),
    status: row.status as ContentStatus,
    publishedAt: (row.published_at as string | null) ?? null,
    deletedAt: (row.deleted_at as string | null) ?? null,
    seoTitle: (row.seo_title as string | null) ?? null,
    seoDescription: (row.seo_description as string | null) ?? null,
  };
}

export function mapPackage(row: Record<string, unknown>): Package {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    priceLabel: String(row.price_label ?? ""),
    blurb: String(row.blurb ?? ""),
    inclusions: (row.inclusions as string[]) ?? [],
    featured: Boolean(row.featured),
    sortOrder: Number(row.sort_order ?? 0),
    status: row.status as ContentStatus,
  };
}

export function mapTestimonial(row: Record<string, unknown>): Testimonial {
  return {
    id: String(row.id),
    quote: String(row.quote),
    attribution: String(row.attribution),
    location: (row.location as string | null) ?? null,
    weddingDate: (row.wedding_date as string | null) ?? null,
    relatedStoryId: (row.related_story_id as string | null) ?? null,
    sortOrder: Number(row.sort_order ?? 0),
    status: row.status as ContentStatus,
  };
}

export function mapJournalPost(row: Record<string, unknown>): JournalPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt ?? ""),
    body: String(row.body ?? ""),
    cover: mapMedia(row.cover_media as MediaRow | null | undefined),
    authorName: (row.author_name as string | null) ?? null,
    status: row.status as ContentStatus,
    publishedAt: (row.published_at as string | null) ?? null,
    seoTitle: (row.seo_title as string | null) ?? null,
    seoDescription: (row.seo_description as string | null) ?? null,
  };
}

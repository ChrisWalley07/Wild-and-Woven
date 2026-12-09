import type {
  ContentStatus,
  WeddingLocationType,
  WeddingMediaKind,
} from "@/lib/types/cms";

export type WeddingStoryInput = {
  title: string;
  slug: string;
  coupleNames: string;
  location: string | null;
  locationType: WeddingLocationType | null;
  weddingDate: string | null;
  excerpt: string;
  body: string;
  coverUrl: string | null;
  hailoEmbedCode: string | null;
  mediaKinds: WeddingMediaKind[];
  featured: boolean;
  featuredSortOrder: number;
  sortOrder: number;
  status: ContentStatus;
  seoTitle: string | null;
  seoDescription: string | null;
};

export type AdminActionResult =
  | { ok: true; id?: string; slug?: string }
  | { ok: false; error: string };

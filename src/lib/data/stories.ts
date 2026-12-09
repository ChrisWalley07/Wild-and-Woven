import { getDataClient, statusFilter } from "@/lib/data/client";
import { mapCollection, mapStory } from "@/lib/data/mappers";
import { seedCollections } from "@/lib/data/seed-placeholder";
import { getMemoryStories } from "@/lib/data/stories-memory";
import type {
  Collection,
  DataQueryOptions,
  WeddingStory,
} from "@/lib/types/cms";

export async function getWeddingStories(
  options: DataQueryOptions = {},
): Promise<WeddingStory[]> {
  const supabase = await getDataClient();
  if (!supabase) {
    return filterPublic(getMemoryStories(), options.preview);
  }

  let query = supabase
    .from("wedding_stories")
    .select("*, cover_media:media_assets!wedding_stories_cover_media_id_fkey(*)")
    .is("deleted_at", null)
    .order("sort_order", { ascending: true });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) {
    return filterPublic(getMemoryStories(), options.preview);
  }
  return data.map((row) => mapStory(row));
}

/** Homepage featured weddings — featured flag + featured_sort_order. */
export async function getFeaturedWeddingStories(
  options: DataQueryOptions = {},
): Promise<WeddingStory[]> {
  const stories = await getWeddingStories(options);
  return stories
    .filter((story) => story.featured)
    .sort((a, b) => a.featuredSortOrder - b.featuredSortOrder);
}

export async function getWeddingStoryBySlug(
  slug: string,
  options: DataQueryOptions = {},
): Promise<WeddingStory | null> {
  const supabase = await getDataClient();
  if (!supabase) {
    return (
      filterPublic(getMemoryStories(), options.preview).find(
        (s) => s.slug === slug,
      ) ?? null
    );
  }

  let query = supabase
    .from("wedding_stories")
    .select("*, cover_media:media_assets!wedding_stories_cover_media_id_fkey(*)")
    .eq("slug", slug)
    .is("deleted_at", null);

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query.maybeSingle();
  if (error || !data) {
    return (
      filterPublic(getMemoryStories(), options.preview).find(
        (s) => s.slug === slug,
      ) ?? null
    );
  }
  return mapStory(data);
}

export async function getCollections(
  options: DataQueryOptions = {},
): Promise<Collection[]> {
  const supabase = await getDataClient();
  if (!supabase) return filterStatus(seedCollections, options.preview);

  let query = supabase
    .from("collections")
    .select("*, cover_media:media_assets!collections_cover_media_id_fkey(*)")
    .order("sort_order", { ascending: true });

  const publishedOnly = statusFilter(options.preview);
  if (publishedOnly) query = query.eq("status", publishedOnly);

  const { data, error } = await query;
  if (error || !data) return filterStatus(seedCollections, options.preview);
  return data.map((row) => mapCollection(row));
}

function filterPublic(
  rows: WeddingStory[],
  preview?: boolean,
): WeddingStory[] {
  const active = rows.filter((row) => !row.deletedAt);
  if (preview) return active;
  return active.filter((row) => row.status === "published");
}

function filterStatus<T extends { status: string }>(
  rows: T[],
  preview?: boolean,
): T[] {
  if (preview) return rows;
  return rows.filter((row) => row.status === "published");
}

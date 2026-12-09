"use server";

import { revalidatePath } from "next/cache";
import { getDataClient } from "@/lib/data/client";
import { mapStory } from "@/lib/data/mappers";
import {
  getMemoryStories,
  setMemoryStories,
} from "@/lib/data/stories-memory";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { slugify } from "@/lib/utils/slug";
import type { ContentStatus, WeddingStory } from "@/lib/types/cms";
import type {
  AdminActionResult,
  WeddingStoryInput,
} from "@/lib/data/wedding-input";

function revalidateWeddingPaths(slug?: string) {
  revalidatePath("/work");
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/weddings");
  if (slug) {
    revalidatePath(`/work/${slug}`);
    revalidatePath(`/admin/weddings/${slug}`);
  }
}

/** All non-deleted stories for admin (includes drafts). */
export async function listAdminWeddingStories(): Promise<WeddingStory[]> {
  const admin = createSupabaseAdminClient();
  const client = admin ?? (await getDataClient());

  if (!client) {
    return getMemoryStories()
      .filter((s) => !s.deletedAt)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }

  const { data, error } = await client
    .from("wedding_stories")
    .select("*, cover_media:media_assets!wedding_stories_cover_media_id_fkey(*)")
    .is("deleted_at", null)
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return getMemoryStories()
      .filter((s) => !s.deletedAt)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }
  return data.map((row) => mapStory(row));
}

export async function getAdminWeddingStory(
  idOrSlug: string,
): Promise<WeddingStory | null> {
  const stories = await listAdminWeddingStories();
  return (
    stories.find((s) => s.id === idOrSlug || s.slug === idOrSlug) ?? null
  );
}

export async function createWeddingStory(
  input: WeddingStoryInput,
): Promise<AdminActionResult> {
  const slug = input.slug.trim() || slugify(input.coupleNames || input.title);
  if (!slug) return { ok: false, error: "Slug is required." };
  if (!input.coupleNames.trim()) {
    return { ok: false, error: "Couple names are required." };
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    if (isSupabaseConfigured()) {
      return {
        ok: false,
        error:
          "Supabase is configured but SUPABASE_SECRET_KEY is missing — required for admin writes.",
      };
    }
    const stories = getMemoryStories();
    if (stories.some((s) => s.slug === slug && !s.deletedAt)) {
      return { ok: false, error: "Slug already exists." };
    }
    const maxOrder = stories.reduce((m, s) => Math.max(m, s.sortOrder), 0);
    const story: WeddingStory = {
      id: `local-${crypto.randomUUID()}`,
      slug,
      title: input.title.trim() || input.coupleNames.trim(),
      coupleNames: input.coupleNames.trim(),
      location: input.location,
      locationType: input.locationType,
      weddingDate: input.weddingDate,
      excerpt: input.excerpt,
      body: input.body,
      cover: null,
      coverUrl: input.coverUrl,
      collectionId: null,
      hailoEmbedCode: input.hailoEmbedCode,
      mediaKinds: input.mediaKinds.length ? input.mediaKinds : ["photography"],
      featured: input.featured,
      featuredSortOrder: input.featuredSortOrder,
      sortOrder: input.sortOrder || maxOrder + 1,
      status: input.status,
      publishedAt:
        input.status === "published" ? new Date().toISOString() : null,
      deletedAt: null,
      seoTitle: input.seoTitle,
      seoDescription: input.seoDescription,
    };
    setMemoryStories([story, ...stories]);
    revalidateWeddingPaths(slug);
    return { ok: true, id: story.id, slug };
  }

  const { data, error } = await admin
    .from("wedding_stories")
    .insert({
      slug,
      title: input.title.trim() || input.coupleNames.trim(),
      couple_names: input.coupleNames.trim(),
      location: input.location,
      location_type: input.locationType,
      wedding_date: input.weddingDate,
      excerpt: input.excerpt,
      body: input.body,
      cover_url: input.coverUrl,
      hailo_embed_code: input.hailoEmbedCode,
      media_kinds: input.mediaKinds.length ? input.mediaKinds : ["photography"],
      featured: input.featured,
      featured_sort_order: input.featuredSortOrder,
      sort_order: input.sortOrder,
      status: input.status,
      published_at: input.status === "published" ? new Date().toISOString() : null,
      seo_title: input.seoTitle,
      seo_description: input.seoDescription,
    })
    .select("id, slug")
    .single();

  if (error || !data) {
    return { ok: false, error: error?.message ?? "Create failed." };
  }
  revalidateWeddingPaths(data.slug);
  return { ok: true, id: data.id, slug: data.slug };
}

export async function updateWeddingStory(
  id: string,
  input: WeddingStoryInput,
): Promise<AdminActionResult> {
  const slug = input.slug.trim() || slugify(input.coupleNames || input.title);
  if (!slug) return { ok: false, error: "Slug is required." };

  const admin = createSupabaseAdminClient();
  if (!admin) {
    if (isSupabaseConfigured()) {
      return {
        ok: false,
        error:
          "Supabase is configured but SUPABASE_SECRET_KEY is missing — required for admin writes.",
      };
    }
    const stories = getMemoryStories();
    const index = stories.findIndex((s) => s.id === id);
    if (index < 0) return { ok: false, error: "Story not found." };
    if (stories.some((s) => s.slug === slug && s.id !== id && !s.deletedAt)) {
      return { ok: false, error: "Slug already exists." };
    }
    const prev = stories[index];
    const next: WeddingStory = {
      ...prev,
      slug,
      title: input.title.trim() || input.coupleNames.trim(),
      coupleNames: input.coupleNames.trim(),
      location: input.location,
      locationType: input.locationType,
      weddingDate: input.weddingDate,
      excerpt: input.excerpt,
      body: input.body,
      coverUrl: input.coverUrl,
      hailoEmbedCode: input.hailoEmbedCode,
      mediaKinds: input.mediaKinds.length ? input.mediaKinds : ["photography"],
      featured: input.featured,
      featuredSortOrder: input.featuredSortOrder,
      sortOrder: input.sortOrder,
      status: input.status,
      publishedAt:
        input.status === "published"
          ? prev.publishedAt ?? new Date().toISOString()
          : prev.publishedAt,
      seoTitle: input.seoTitle,
      seoDescription: input.seoDescription,
    };
    const copy = [...stories];
    copy[index] = next;
    setMemoryStories(copy);
    revalidateWeddingPaths(slug);
    return { ok: true, id, slug };
  }

  const existing = await getAdminWeddingStory(id);
  const { error } = await admin
    .from("wedding_stories")
    .update({
      slug,
      title: input.title.trim() || input.coupleNames.trim(),
      couple_names: input.coupleNames.trim(),
      location: input.location,
      location_type: input.locationType,
      wedding_date: input.weddingDate,
      excerpt: input.excerpt,
      body: input.body,
      cover_url: input.coverUrl,
      hailo_embed_code: input.hailoEmbedCode,
      media_kinds: input.mediaKinds.length ? input.mediaKinds : ["photography"],
      featured: input.featured,
      featured_sort_order: input.featuredSortOrder,
      sort_order: input.sortOrder,
      status: input.status,
      published_at:
        input.status === "published"
          ? existing?.publishedAt ?? new Date().toISOString()
          : existing?.publishedAt ?? null,
      seo_title: input.seoTitle,
      seo_description: input.seoDescription,
    })
    .eq("id", id)
    .is("deleted_at", null);

  if (error) return { ok: false, error: error.message };
  revalidateWeddingPaths(slug);
  return { ok: true, id, slug };
}

/** Soft delete — sets deleted_at. Prefer unpublish first in UI. */
export async function softDeleteWeddingStory(
  id: string,
): Promise<AdminActionResult> {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    if (isSupabaseConfigured()) {
      return {
        ok: false,
        error:
          "Supabase is configured but SUPABASE_SECRET_KEY is missing — required for admin writes.",
      };
    }
    const stories = getMemoryStories();
    const index = stories.findIndex((s) => s.id === id);
    if (index < 0) return { ok: false, error: "Story not found." };
    const copy = [...stories];
    copy[index] = {
      ...copy[index],
      deletedAt: new Date().toISOString(),
      status: "draft",
    };
    setMemoryStories(copy);
    revalidateWeddingPaths(copy[index].slug);
    return { ok: true, id };
  }

  const existing = await getAdminWeddingStory(id);
  const { error } = await admin
    .from("wedding_stories")
    .update({
      deleted_at: new Date().toISOString(),
      status: "draft",
    })
    .eq("id", id);

  if (error) return { ok: false, error: error.message };
  revalidateWeddingPaths(existing?.slug);
  return { ok: true, id };
}

export async function setWeddingStoryStatus(
  id: string,
  status: ContentStatus,
): Promise<AdminActionResult> {
  const story = await getAdminWeddingStory(id);
  if (!story) return { ok: false, error: "Story not found." };
  return updateWeddingStory(id, {
    title: story.title,
    slug: story.slug,
    coupleNames: story.coupleNames,
    location: story.location,
    locationType: story.locationType,
    weddingDate: story.weddingDate,
    excerpt: story.excerpt,
    body: story.body,
    coverUrl: story.coverUrl,
    hailoEmbedCode: story.hailoEmbedCode,
    mediaKinds: story.mediaKinds,
    featured: story.featured,
    featuredSortOrder: story.featuredSortOrder,
    sortOrder: story.sortOrder,
    status,
    seoTitle: story.seoTitle,
    seoDescription: story.seoDescription,
  });
}

export async function setWeddingStoryFeatured(
  id: string,
  featured: boolean,
): Promise<AdminActionResult> {
  const story = await getAdminWeddingStory(id);
  if (!story) return { ok: false, error: "Story not found." };
  return updateWeddingStory(id, {
    title: story.title,
    slug: story.slug,
    coupleNames: story.coupleNames,
    location: story.location,
    locationType: story.locationType,
    weddingDate: story.weddingDate,
    excerpt: story.excerpt,
    body: story.body,
    coverUrl: story.coverUrl,
    hailoEmbedCode: story.hailoEmbedCode,
    mediaKinds: story.mediaKinds,
    featured,
    featuredSortOrder: story.featuredSortOrder,
    sortOrder: story.sortOrder,
    status: story.status,
    seoTitle: story.seoTitle,
    seoDescription: story.seoDescription,
  });
}

export async function moveWeddingStory(
  id: string,
  direction: "up" | "down",
): Promise<AdminActionResult> {
  const stories = await listAdminWeddingStories();
  const index = stories.findIndex((s) => s.id === id);
  if (index < 0) return { ok: false, error: "Story not found." };
  const swapWith = direction === "up" ? index - 1 : index + 1;
  if (swapWith < 0 || swapWith >= stories.length) {
    return { ok: true, id };
  }

  const a = stories[index];
  const b = stories[swapWith];
  const orderA = a.sortOrder;
  const orderB = b.sortOrder;

  const r1 = await updateWeddingStory(a.id, {
    title: a.title,
    slug: a.slug,
    coupleNames: a.coupleNames,
    location: a.location,
    locationType: a.locationType,
    weddingDate: a.weddingDate,
    excerpt: a.excerpt,
    body: a.body,
    coverUrl: a.coverUrl,
    hailoEmbedCode: a.hailoEmbedCode,
    mediaKinds: a.mediaKinds,
    featured: a.featured,
    featuredSortOrder: a.featuredSortOrder,
    sortOrder: orderB,
    status: a.status,
    seoTitle: a.seoTitle,
    seoDescription: a.seoDescription,
  });
  if (!r1.ok) return r1;

  return updateWeddingStory(b.id, {
    title: b.title,
    slug: b.slug,
    coupleNames: b.coupleNames,
    location: b.location,
    locationType: b.locationType,
    weddingDate: b.weddingDate,
    excerpt: b.excerpt,
    body: b.body,
    coverUrl: b.coverUrl,
    hailoEmbedCode: b.hailoEmbedCode,
    mediaKinds: b.mediaKinds,
    featured: b.featured,
    featuredSortOrder: b.featuredSortOrder,
    sortOrder: orderA,
    status: b.status,
    seoTitle: b.seoTitle,
    seoDescription: b.seoDescription,
  });
}

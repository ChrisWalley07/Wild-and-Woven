"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  createWeddingStory,
  updateWeddingStory,
} from "@/lib/data/stories-admin";
import { slugify } from "@/lib/utils/slug";
import type { WeddingStory } from "@/lib/types/cms";
import type { WeddingStoryInput } from "@/lib/data/wedding-input";
import { Button } from "@/components/ui/Button";

type Props = {
  story?: WeddingStory | null;
  cloudName?: string | null;
};

export function WeddingForm({ story, cloudName = null }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<WeddingStoryInput>({
    title: story?.title ?? "",
    slug: story?.slug ?? "",
    coupleNames: story?.coupleNames ?? "",
    location: story?.location ?? "",
    locationType: story?.locationType ?? null,
    weddingDate: story?.weddingDate ?? "",
    excerpt: story?.excerpt ?? "",
    body: story?.body ?? "",
    coverUrl: story?.coverUrl ?? story?.cover?.publicId ?? "",
    hailoEmbedCode: story?.hailoEmbedCode ?? "",
    mediaKinds: story?.mediaKinds?.length
      ? story.mediaKinds
      : ["photography"],
    featured: story?.featured ?? false,
    featuredSortOrder: story?.featuredSortOrder ?? 0,
    sortOrder: story?.sortOrder ?? 0,
    status: story?.status ?? "draft",
    seoTitle: story?.seoTitle ?? "",
    seoDescription: story?.seoDescription ?? "",
  });

  function update<K extends keyof WeddingStoryInput>(
    key: K,
    value: WeddingStoryInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function toggleKind(kind: "photography" | "film") {
    setForm((prev) => {
      const has = prev.mediaKinds.includes(kind);
      const next = has
        ? prev.mediaKinds.filter((k) => k !== kind)
        : [...prev.mediaKinds, kind];
      return {
        ...prev,
        mediaKinds: next.length ? next : ["photography"],
      };
    });
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const payload: WeddingStoryInput = {
        ...form,
        location: form.location?.trim() || null,
        weddingDate: form.weddingDate?.trim() || null,
        coverUrl: form.coverUrl?.trim() || null,
        hailoEmbedCode: form.hailoEmbedCode?.trim() || null,
        seoTitle: form.seoTitle?.trim() || null,
        seoDescription: form.seoDescription?.trim() || null,
        slug: form.slug.trim() || slugify(form.coupleNames || form.title),
      };

      const result = story
        ? await updateWeddingStory(story.id, payload)
        : await createWeddingStory(payload);

      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.push("/admin/weddings");
      router.refresh();
    });
  }

  const field = "w-full border border-charcoal/20 bg-white px-3 py-2 text-sm";
  const label = "type-label mb-2 block";

  return (
    <form onSubmit={onSubmit} className="space-y-8 max-w-3xl">
      {error ? (
        <p className="text-sm border border-charcoal/30 bg-ivory px-3 py-2" role="alert">
          {error}
        </p>
      ) : null}

      <fieldset className="space-y-4">
        <legend className="font-serif text-2xl mb-2">Story</legend>
        <div>
          <label className={label} htmlFor="coupleNames">
            Couple names
          </label>
          <input
            id="coupleNames"
            className={field}
            required
            value={form.coupleNames}
            onChange={(e) => {
              update("coupleNames", e.target.value);
              if (!story && !form.slug) {
                update("slug", slugify(e.target.value));
              }
            }}
          />
        </div>
        <div>
          <label className={label} htmlFor="title">
            Title
          </label>
          <input
            id="title"
            className={field}
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="Defaults to couple names"
          />
        </div>
        <div>
          <label className={label} htmlFor="slug">
            Slug
          </label>
          <input
            id="slug"
            className={field}
            required
            value={form.slug}
            onChange={(e) => update("slug", e.target.value)}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="location">
              Location text
            </label>
            <input
              id="location"
              className={field}
              value={form.location ?? ""}
              onChange={(e) => update("location", e.target.value)}
            />
          </div>
          <div>
            <label className={label} htmlFor="locationType">
              Location type
            </label>
            <select
              id="locationType"
              className={field}
              value={form.locationType ?? ""}
              onChange={(e) =>
                update(
                  "locationType",
                  (e.target.value || null) as WeddingStoryInput["locationType"],
                )
              }
            >
              <option value="">—</option>
              <option value="south_africa">South Africa</option>
              <option value="international">International</option>
            </select>
          </div>
        </div>
        <div>
          <label className={label} htmlFor="weddingDate">
            Wedding date
          </label>
          <input
            id="weddingDate"
            type="date"
            className={field}
            value={form.weddingDate ?? ""}
            onChange={(e) => update("weddingDate", e.target.value)}
          />
        </div>
        <div>
          <p className={label}>Categories</p>
          <div className="flex gap-4">
            {(["photography", "film"] as const).map((kind) => (
              <label key={kind} className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.mediaKinds.includes(kind)}
                  onChange={() => toggleKind(kind)}
                />
                {kind === "film" ? "Film" : "Photography"}
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-serif text-2xl mb-2">Cover image</legend>
        <p className="text-sm text-charcoal/70 mb-2">
          {cloudName
            ? `Cloudinary cloud “${cloudName}” is configured — paste a public_id or full delivery URL. Signed browser upload UI arrives in a later stage.`
            : "Cloudinary is not configured — paste a full image URL or site path. Bind CLOUDINARY_* secrets to enable CDN delivery."}
        </p>
        <div>
          <label className={label} htmlFor="coverUrl">
            Cover URL / public_id / path
          </label>
          <input
            id="coverUrl"
            className={field}
            value={form.coverUrl ?? ""}
            onChange={(e) => update("coverUrl", e.target.value)}
            placeholder="https://… or wild-and-woven/…"
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-serif text-2xl mb-2">Copy</legend>
        <div>
          <label className={label} htmlFor="excerpt">
            Excerpt
          </label>
          <textarea
            id="excerpt"
            className={field}
            rows={3}
            value={form.excerpt}
            onChange={(e) => update("excerpt", e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="body">
            Body
          </label>
          <textarea
            id="body"
            className={field}
            rows={8}
            value={form.body}
            onChange={(e) => update("body", e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="hailo">
            Hailo embed code
          </label>
          <textarea
            id="hailo"
            className={field}
            rows={3}
            value={form.hailoEmbedCode ?? ""}
            onChange={(e) => update("hailoEmbedCode", e.target.value)}
            placeholder="Paste official Hailo embed markup only"
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-serif text-2xl mb-2">Publishing</legend>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={label} htmlFor="status">
              Status
            </label>
            <select
              id="status"
              className={field}
              value={form.status}
              onChange={(e) =>
                update("status", e.target.value as "draft" | "published")
              }
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
          <div>
            <label className={label} htmlFor="sortOrder">
              Display order
            </label>
            <input
              id="sortOrder"
              type="number"
              className={field}
              value={form.sortOrder}
              onChange={(e) => update("sortOrder", Number(e.target.value))}
            />
          </div>
          <div>
            <label className={label} htmlFor="featuredSort">
              Featured order
            </label>
            <input
              id="featuredSort"
              type="number"
              className={field}
              value={form.featuredSortOrder}
              onChange={(e) =>
                update("featuredSortOrder", Number(e.target.value))
              }
            />
          </div>
        </div>
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => update("featured", e.target.checked)}
          />
          Featured on homepage
        </label>
        <div>
          <label className={label} htmlFor="seoTitle">
            SEO title
          </label>
          <input
            id="seoTitle"
            className={field}
            value={form.seoTitle ?? ""}
            onChange={(e) => update("seoTitle", e.target.value)}
          />
        </div>
        <div>
          <label className={label} htmlFor="seoDescription">
            SEO description
          </label>
          <textarea
            id="seoDescription"
            className={field}
            rows={2}
            value={form.seoDescription ?? ""}
            onChange={(e) => update("seoDescription", e.target.value)}
          />
        </div>
      </fieldset>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : story ? "Save changes" : "Create wedding"}
        </Button>
        <Button href="/admin/weddings" variant="secondary">
          Cancel
        </Button>
      </div>
    </form>
  );
}

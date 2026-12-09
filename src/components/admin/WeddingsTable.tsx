"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { AdminStatusPill } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";
import {
  moveWeddingStory,
  setWeddingStoryFeatured,
  setWeddingStoryStatus,
  softDeleteWeddingStory,
} from "@/lib/data/stories-admin";
import type { AdminActionResult } from "@/lib/data/wedding-input";
import type { WeddingStory } from "@/lib/types/cms";

export function WeddingsTable({ stories }: { stories: WeddingStory[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function run(action: () => Promise<AdminActionResult>) {
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (!result.ok) {
        setError(result.error);
        return;
      }
      router.refresh();
    });
  }

  function confirmDelete(story: WeddingStory) {
    if (story.status === "published") {
      const unpublishFirst = window.confirm(
        `“${story.coupleNames}” is published.\n\nOK = unpublish only (recommended).\nCancel = continue to soft-delete options.`,
      );
      if (unpublishFirst) {
        run(() => setWeddingStoryStatus(story.id, "draft"));
        return;
      }
    }

    if (
      !window.confirm(
        `Soft-delete “${story.coupleNames}”? It will leave the public site and admin list. Recovery requires the database.`,
      )
    ) {
      return;
    }
    run(() => softDeleteWeddingStory(story.id));
  }

  if (!stories.length) {
    return (
      <div className="space-y-4">
        <p className="text-charcoal/70">
          No weddings yet. Create the first story to populate The Work.
        </p>
        <Button href="/admin/weddings/new">New wedding</Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error ? (
        <p
          className="text-sm border border-charcoal/30 bg-ivory px-3 py-2"
          role="alert"
        >
          {error}
        </p>
      ) : null}
      <div className="overflow-x-auto border border-charcoal/10 bg-ivory">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-charcoal/10 type-label">
            <tr>
              <th className="px-3 py-3 font-medium">Order</th>
              <th className="px-3 py-3 font-medium">Couple</th>
              <th className="px-3 py-3 font-medium">Location</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 font-medium">Featured</th>
              <th className="px-3 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {stories.map((story, index) => (
              <tr
                key={story.id}
                className="border-b border-charcoal/10 align-top"
              >
                <td className="px-3 py-3">
                  <div className="flex flex-col gap-1">
                    <span className="type-meta">{story.sortOrder}</span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        className="text-xs underline disabled:opacity-30"
                        disabled={pending || index === 0}
                        aria-label={`Move ${story.coupleNames} up`}
                        onClick={() =>
                          run(() => moveWeddingStory(story.id, "up"))
                        }
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        className="text-xs underline disabled:opacity-30"
                        disabled={pending || index === stories.length - 1}
                        aria-label={`Move ${story.coupleNames} down`}
                        onClick={() =>
                          run(() => moveWeddingStory(story.id, "down"))
                        }
                      >
                        Down
                      </button>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <Link
                    href={`/admin/weddings/${story.id}`}
                    className="font-medium hover:underline"
                  >
                    {story.coupleNames}
                  </Link>
                  <p className="type-meta mt-1">/{story.slug}</p>
                </td>
                <td className="px-3 py-3">
                  <p>{story.location || "—"}</p>
                  <p className="type-meta mt-1">
                    {story.locationType?.replace("_", " ") ?? "—"} ·{" "}
                    {story.mediaKinds.join(", ")}
                  </p>
                </td>
                <td className="px-3 py-3">
                  <AdminStatusPill status={story.status} />
                  <div className="mt-2">
                    <button
                      type="button"
                      className="text-xs underline disabled:opacity-40"
                      disabled={pending}
                      aria-label={
                        story.status === "published"
                          ? `Unpublish ${story.coupleNames}`
                          : `Publish ${story.coupleNames}`
                      }
                      onClick={() =>
                        run(() =>
                          setWeddingStoryStatus(
                            story.id,
                            story.status === "published" ? "draft" : "published",
                          ),
                        )
                      }
                    >
                      {story.status === "published" ? "Unpublish" : "Publish"}
                    </button>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <button
                    type="button"
                    className="text-xs underline disabled:opacity-40"
                    disabled={pending}
                    aria-pressed={story.featured}
                    aria-label={
                      story.featured
                        ? `Remove ${story.coupleNames} from featured`
                        : `Feature ${story.coupleNames} on homepage`
                    }
                    onClick={() =>
                      run(() =>
                        setWeddingStoryFeatured(story.id, !story.featured),
                      )
                    }
                  >
                    {story.featured ? "Featured ✓" : "Not featured"}
                  </button>
                </td>
                <td className="px-3 py-3">
                  <div className="flex flex-col gap-2 items-start">
                    <Link
                      href={`/admin/weddings/${story.id}`}
                      className="underline"
                      aria-label={`Edit ${story.coupleNames}`}
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/work/${story.slug}`}
                      className="underline text-charcoal/60"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${story.coupleNames} on site`}
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      className="text-xs text-charcoal/70 underline disabled:opacity-40"
                      disabled={pending}
                      aria-label={`Delete ${story.coupleNames}`}
                      onClick={() => confirmDelete(story)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button href="/admin/weddings/new">New wedding</Button>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { listAdminWeddingStories } from "@/lib/data/stories-admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getSupabaseServiceRoleKey } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const stories = await listAdminWeddingStories();
  const published = stories.filter((s) => s.status === "published").length;
  const drafts = stories.filter((s) => s.status === "draft").length;
  const configured = isSupabaseConfigured();
  const hasService = Boolean(getSupabaseServiceRoleKey());
  const previewSecret = Boolean(process.env.PREVIEW_SECRET?.trim());

  return (
    <AdminShell title="Overview">
      <div className="grid gap-6 md:grid-cols-3 mb-10">
        <div className="border border-charcoal/10 bg-ivory p-5">
          <p className="type-label mb-2">Weddings</p>
          <p className="font-serif text-4xl">{stories.length}</p>
        </div>
        <div className="border border-charcoal/10 bg-ivory p-5">
          <p className="type-label mb-2">Published</p>
          <p className="font-serif text-4xl">{published}</p>
        </div>
        <div className="border border-charcoal/10 bg-ivory p-5">
          <p className="type-label mb-2">Drafts</p>
          <p className="font-serif text-4xl">{drafts}</p>
        </div>
      </div>

      <div className="space-y-4 max-w-2xl text-charcoal/80">
        <p>
          Manage portfolio weddings from{" "}
          <Link href="/admin/weddings" className="underline">
            Weddings
          </Link>
          . Public{" "}
          <Link href="/work" className="underline">
            /work
          </Link>{" "}
          only shows published stories.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm">
          <li>
            Supabase public env:{" "}
            <strong>{configured ? "configured" : "not set (memory mode)"}</strong>
          </li>
          <li>
            Service role key:{" "}
            <strong>{hasService ? "present" : "missing"}</strong>
          </li>
          <li>
            Preview secret:{" "}
            <strong>{previewSecret ? "set" : "not set"}</strong> — use{" "}
            <code className="text-xs">/api/preview?secret=…&amp;slug=/work/…</code>
          </li>
        </ul>
      </div>
    </AdminShell>
  );
}

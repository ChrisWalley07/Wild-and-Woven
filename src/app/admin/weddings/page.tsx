import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { WeddingsTable } from "@/components/admin/WeddingsTable";
import { listAdminWeddingStories } from "@/lib/data/stories-admin";

export const metadata: Metadata = {
  title: "Weddings · Admin",
  robots: { index: false, follow: false },
};

export default async function AdminWeddingsPage() {
  const stories = await listAdminWeddingStories();

  return (
    <AdminShell
      title="Weddings"
      actions={
        <Link
          href="/admin/weddings/new"
          className="inline-flex items-center justify-center px-5 py-3 type-nav tracking-[0.14em] bg-charcoal text-ivory border border-charcoal hover:bg-olive hover:border-olive transition-colors"
        >
          New wedding
        </Link>
      }
    >
      <WeddingsTable stories={stories} />
    </AdminShell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { WeddingForm } from "@/components/admin/WeddingForm";
import { getCloudinaryCloudName } from "@/lib/cloudinary/config";
import { getAdminWeddingStory } from "@/lib/data/stories-admin";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Edit wedding · Admin",
  robots: { index: false, follow: false },
};

export default async function EditWeddingPage({ params }: Props) {
  const { id } = await params;
  const story = await getAdminWeddingStory(id);
  if (!story) notFound();

  return (
    <AdminShell title={`Edit · ${story.coupleNames}`}>
      <div className="mb-6 text-sm text-charcoal/70">
        Preview draft:{" "}
        <code className="text-xs">
          /api/preview?secret=PREVIEW_SECRET&amp;slug=/work/{story.slug}
        </code>
      </div>
      <WeddingForm story={story} cloudName={getCloudinaryCloudName()} />
    </AdminShell>
  );
}

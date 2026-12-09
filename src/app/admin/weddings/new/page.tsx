import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { WeddingForm } from "@/components/admin/WeddingForm";
import { getCloudinaryCloudName } from "@/lib/cloudinary/config";

export const metadata: Metadata = {
  title: "New wedding · Admin",
  robots: { index: false, follow: false },
};

export default function NewWeddingPage() {
  return (
    <AdminShell title="New wedding">
      <WeddingForm cloudName={getCloudinaryCloudName()} />
    </AdminShell>
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

/** Stage 1 stub — full CMS lands in Stage 2. */
export default function AdminPage() {
  const configured = isSupabaseConfigured();

  return (
    <div className="min-h-[70vh] bg-stone/30 py-16">
      <Container className="max-w-2xl">
        <p className="nav-label text-olive mb-3">CMS</p>
        <h1 className="font-serif text-4xl md:text-5xl mb-4">Admin (Stage 1 stub)</h1>
        <p className="text-charcoal/75 mb-6">
          The secure CMS at <code className="text-sm">/admin</code> will let
          the owner edit all site content without touching code. Auth uses
          Supabase (session cookie + owner role), guarded by{" "}
          <code className="text-sm">src/proxy.ts</code>.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-charcoal/80 mb-8">
          <li>Draft / publish workflow with Next.js draftMode preview</li>
          <li>Cloudinary signed uploads for photos &amp; video</li>
          <li>Hailo embeds stored as owner-supplied codes only</li>
        </ul>
        <p className="text-sm text-olive border border-olive/30 bg-ivory px-4 py-3">
          Supabase env:{" "}
          <strong>{configured ? "detected" : "not configured (local foundation mode)"}</strong>
          . Connect keys before Stage 2 admin build.
        </p>
      </Container>
    </div>
  );
}

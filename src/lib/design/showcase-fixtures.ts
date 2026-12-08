/**
 * Demo-only fixtures for /design-system.
 * Not CMS content — public pages must load through src/lib/data/*.
 */
import type { MediaAsset, Testimonial } from "@/lib/types/cms";
import type { GalleryItem } from "@/components/sections/ImageGallery";

function asset(
  id: string,
  publicId: string,
  alt: string,
  width: number,
  height: number,
  caption?: string,
): MediaAsset {
  return {
    id,
    publicId,
    resourceType: "image",
    format: "jpg",
    width,
    height,
    alt,
    caption: caption ?? null,
    folder: "wild-and-woven/placeholders",
  };
}

export const SHOWCASE_MEDIA = {
  hero: asset(
    "ds-hero",
    "wild-and-woven/placeholders/hero-light",
    "Warm coastal light across open landscape",
    2400,
    1600,
    "Full-bleed landscape",
  ),
  portrait: asset(
    "ds-portrait",
    "wild-and-woven/placeholders/portrait-soft",
    "Soft portrait study in natural light",
    1600,
    2000,
    "Portrait study",
  ),
  detail: asset(
    "ds-detail",
    "wild-and-woven/placeholders/detail-hands",
    "Quiet detail — hands and textile",
    1600,
    1600,
    "Detail",
  ),
  wide: asset(
    "ds-wide",
    "wild-and-woven/placeholders/wide-ceremony",
    "Wide ceremonial frame",
    2400,
    1350,
    "Wide frame",
  ),
  filmStill: asset(
    "ds-film",
    "wild-and-woven/placeholders/film-still",
    "Cinematic film still",
    1920,
    1080,
    "Film still",
  ),
  galleryA: asset(
    "ds-g1",
    "wild-and-woven/placeholders/gallery-a",
    "Gallery frame A",
    1800,
    2400,
  ),
  galleryB: asset(
    "ds-g2",
    "wild-and-woven/placeholders/gallery-b",
    "Gallery frame B",
    1800,
    2200,
  ),
  galleryC: asset(
    "ds-g3",
    "wild-and-woven/placeholders/gallery-c",
    "Gallery frame C",
    1800,
    2200,
  ),
} as const satisfies Record<string, MediaAsset>;

export const SHOWCASE_GALLERY: GalleryItem[] = [
  {
    id: "g1",
    asset: SHOWCASE_MEDIA.galleryA,
    caption: "Leading frame",
  },
  {
    id: "g2",
    asset: SHOWCASE_MEDIA.galleryB,
    caption: "Secondary",
  },
  {
    id: "g3",
    asset: SHOWCASE_MEDIA.galleryC,
    caption: "Closing beat",
  },
];

export const SHOWCASE_TESTIMONIAL: Pick<
  Testimonial,
  "quote" | "attribution" | "location" | "weddingDate"
> = {
  quote:
    "They caught the quiet looks we would have forgotten — and the energy of the whole day.",
  attribution: "A. & M.",
  location: "Stellenbosch",
  weddingDate: "Autumn",
};

export const SHOWCASE_NAV = [
  { href: "#colour", label: "Colour" },
  { href: "#type", label: "Type" },
  { href: "#layout", label: "Layout" },
  { href: "#components", label: "Components" },
  { href: "#motion", label: "Motion" },
];

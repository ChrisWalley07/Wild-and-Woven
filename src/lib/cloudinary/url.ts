import { getCloudinaryCloudName } from "@/lib/cloudinary/config";
import type { MediaAsset } from "@/lib/types/cms";

export type CloudinaryTransform = {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "limit" | "scale";
  quality?: "auto" | number;
  format?: "auto" | "jpg" | "webp" | "avif";
};

/**
 * Builds a delivery URL. When Cloudinary is not configured, returns a
 * local SVG placeholder so layouts remain stable without secrets.
 */
export function buildCloudinaryUrl(
  publicId: string,
  transforms: CloudinaryTransform = {},
  resourceType: "image" | "video" | "raw" = "image",
): string {
  const cloudName = getCloudinaryCloudName();
  if (!cloudName) {
    return placeholderDataUri(publicId, transforms.width, transforms.height);
  }

  const parts = [
    transforms.width ? `w_${transforms.width}` : null,
    transforms.height ? `h_${transforms.height}` : null,
    transforms.crop ? `c_${transforms.crop}` : null,
    `q_${transforms.quality ?? "auto"}`,
    `f_${transforms.format ?? "auto"}`,
  ].filter(Boolean);

  const transformPath = parts.length ? `${parts.join(",")}/` : "";
  return `https://res.cloudinary.com/${cloudName}/${resourceType}/upload/${transformPath}${publicId}`;
}

export function mediaSrc(
  asset: MediaAsset | null | undefined,
  transforms: CloudinaryTransform = {},
): string | null {
  if (!asset) return null;
  const id = asset.publicId.trim();
  if (
    id.startsWith("http://") ||
    id.startsWith("https://") ||
    id.startsWith("/")
  ) {
    return id;
  }
  return buildCloudinaryUrl(
    asset.publicId,
    transforms,
    asset.resourceType === "video" ? "video" : "image",
  );
}

/** Prefer Cloudinary cover asset; fall back to cover_url field. */
export function storyCoverAsset(story: {
  id: string;
  cover: MediaAsset | null;
  coverUrl?: string | null;
  coupleNames?: string;
}): MediaAsset | null {
  if (story.cover) return story.cover;
  const url = story.coverUrl?.trim();
  if (!url) return null;
  return {
    id: `cover-url-${story.id}`,
    publicId: url,
    resourceType: "image",
    format: null,
    width: null,
    height: null,
    alt: story.coupleNames
      ? `[PLACEHOLDER] ${story.coupleNames}`
      : "[PLACEHOLDER] Cover",
    caption: null,
    folder: null,
  };
}

/** Tasteful brand-toned atmospheric placeholder when Cloudinary is unset. */
function placeholderDataUri(
  label: string,
  width = 1600,
  height = 1000,
): string {
  const w = width || 1600;
  const h = height || 1000;
  const seed = hashLabel(label);
  const variant = seed % 4;
  const safe = label.replace(/[<>&'"]/g, "").split("/").pop() ?? "frame";

  const palettes = [
    { a: "#E8E0D2", b: "#C9BFAE", c: "#8A8574", d: "#5C5A4E" },
    { a: "#F0EBE1", b: "#D5CBBA", c: "#777B65", d: "#3A3832" },
    { a: "#DCD5C9", b: "#B8AFA0", c: "#6E6B5C", d: "#242320" },
    { a: "#F5F1E9", b: "#CFC6B6", c: "#9A9484", d: "#4F5343" },
  ] as const;
  const p = palettes[variant];
  const gx = 20 + (seed % 60);
  const gy = 15 + ((seed * 3) % 55);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.a}"/>
        <stop offset="45%" stop-color="${p.b}"/>
        <stop offset="100%" stop-color="${p.c}"/>
      </linearGradient>
      <radialGradient id="r" cx="${gx}%" cy="${gy}%" r="70%">
        <stop offset="0%" stop-color="${p.a}" stop-opacity="0.95"/>
        <stop offset="55%" stop-color="${p.b}" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="${p.d}" stop-opacity="0.55"/>
      </radialGradient>
    </defs>
    <rect fill="url(#g)" width="100%" height="100%"/>
    <rect fill="url(#r)" width="100%" height="100%"/>
    <rect fill="${p.d}" x="0" y="${h * 0.72}" width="100%" height="${h * 0.28}" opacity="0.18"/>
    <text x="${Math.round(w * 0.04)}" y="${Math.round(h * 0.92)}" fill="#242320" fill-opacity="0.55" font-family="Georgia, serif" font-size="${Math.max(18, Math.round(w * 0.018))}">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function hashLabel(label: string): number {
  let h = 0;
  for (let i = 0; i < label.length; i += 1) {
    h = (h * 31 + label.charCodeAt(i)) >>> 0;
  }
  return h;
}

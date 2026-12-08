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
 * local SVG placeholder so layouts remain stable in Stage 1.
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
  return buildCloudinaryUrl(
    asset.publicId,
    transforms,
    asset.resourceType === "video" ? "video" : "image",
  );
}

function placeholderDataUri(
  label: string,
  width = 1600,
  height = 1000,
): string {
  const w = width || 1600;
  const h = height || 1000;
  const safe = label.replace(/[<>&]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect fill="#DCD5C9" width="100%" height="100%"/>
    <rect fill="#777B65" x="0" y="${h - 80}" width="100%" height="80" opacity="0.35"/>
    <text x="48" y="${h - 36}" fill="#242320" font-family="Georgia, serif" font-size="28">[PLACEHOLDER] ${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

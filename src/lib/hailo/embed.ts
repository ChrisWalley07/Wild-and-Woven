/**
 * Hailo Studio embeds — only owner-supplied markup.
 * Do not invent Hailo APIs. Extend ALLOWED_HOSTS when the owner confirms domains.
 */

const DEFAULT_ALLOWED_HOSTS = [
  "hailostudio.com",
  "www.hailostudio.com",
  "embed.hailostudio.com",
  "player.hailostudio.com",
  "app.hailostudio.com",
];

export type HailoEmbedResult =
  | { ok: true; src: string; title: string }
  | { ok: false; reason: string };

function hostAllowed(hostname: string, allowed: string[]): boolean {
  return allowed.some(
    (host) => hostname === host || hostname.endsWith(`.${host}`),
  );
}

/** Extract and validate an iframe src from owner-pasted Hailo embed HTML. */
export function parseHailoEmbed(
  embedCode: string | null | undefined,
  allowedHosts: string[] = DEFAULT_ALLOWED_HOSTS,
): HailoEmbedResult {
  if (!embedCode || !embedCode.trim()) {
    return { ok: false, reason: "No embed code supplied." };
  }

  const trimmed = embedCode.trim();
  if (/<script/i.test(trimmed)) {
    return { ok: false, reason: "Script tags are not allowed in Hailo embeds." };
  }

  const srcMatch = trimmed.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i);
  if (!srcMatch?.[1]) {
    return {
      ok: false,
      reason: "Could not find an iframe src in the supplied embed code.",
    };
  }

  let url: URL;
  try {
    url = new URL(srcMatch[1]);
  } catch {
    return { ok: false, reason: "Embed iframe src is not a valid URL." };
  }

  if (url.protocol !== "https:") {
    return { ok: false, reason: "Hailo embed src must use HTTPS." };
  }

  if (!hostAllowed(url.hostname, allowedHosts)) {
    return {
      ok: false,
      reason: `Host "${url.hostname}" is not in the Hailo allowlist. Ask the owner to confirm official embed domains.`,
    };
  }

  const titleMatch = trimmed.match(/title=["']([^"']+)["']/i);
  return {
    ok: true,
    src: url.toString(),
    title: titleMatch?.[1] || "Hailo film",
  };
}

export function getDefaultHailoAllowedHosts(): string[] {
  return [...DEFAULT_ALLOWED_HOSTS];
}

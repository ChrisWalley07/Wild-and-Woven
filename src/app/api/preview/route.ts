import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Enable Next.js draft mode after validating PREVIEW_SECRET.
 * Usage: /api/preview?secret=…&slug=/work/my-story
 */
export async function GET(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const slug = request.nextUrl.searchParams.get("slug") || "/";
  const expected = process.env.PREVIEW_SECRET?.trim();

  if (!expected || secret !== expected) {
    return NextResponse.json({ message: "Invalid preview secret" }, { status: 401 });
  }

  const draft = await draftMode();
  draft.enable();

  const path = slug.startsWith("/") ? slug : `/${slug}`;
  return NextResponse.redirect(new URL(path, request.url));
}

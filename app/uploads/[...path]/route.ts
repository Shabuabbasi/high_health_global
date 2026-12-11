import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";

// Serves admin-uploaded public assets (product images, approved PDFs) from
// ./storage/public. Files added at runtime are not served from /public in
// production builds, so this route is used instead.
const ROOT = path.join(process.cwd(), "storage", "public");

const TYPES: Record<string, string> = {
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await ctx.params;
  if (
    segments.length !== 2 ||
    !["images", "documents"].includes(segments[0]) ||
    !/^[A-Za-z0-9._-]+$/.test(segments[1])
  ) {
    return new NextResponse("Not found", { status: 404 });
  }
  const ext = path.extname(segments[1]).toLowerCase();
  const type = TYPES[ext];
  if (!type) return new NextResponse("Not found", { status: 404 });

  try {
    const file = await readFile(path.join(ROOT, segments[0], segments[1]));
    return new NextResponse(new Uint8Array(file), {
      headers: {
        "Content-Type": type,
        "Content-Disposition": "inline",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}

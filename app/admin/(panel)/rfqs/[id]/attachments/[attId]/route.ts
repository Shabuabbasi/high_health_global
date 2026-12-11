import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { readPrivate } from "@/lib/storage";

export const runtime = "nodejs";

export async function GET(
  _req: NextRequest,
  ctx: { params: Promise<{ id: string; attId: string }> },
) {
  const user = await getUser();
  if (!user) return new NextResponse("Unauthorized", { status: 401 });

  const { id, attId } = await ctx.params;
  const att = await db.rfqAttachment.findFirst({
    where: { id: attId, rfqId: id },
  });
  if (!att) return new NextResponse("Not found", { status: 404 });

  try {
    const buf = await readPrivate(att.storedName);
    return new NextResponse(new Uint8Array(buf), {
      headers: {
        // Always download; never render user-supplied files in our origin.
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${att.fileName.replace(/"/g, "")}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return new NextResponse("File missing", { status: 404 });
  }
}

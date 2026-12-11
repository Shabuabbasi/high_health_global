import "server-only";
import sharp from "sharp";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

const sniff = (b: Buffer) =>
  (b[0] === 0xff && b[1] === 0xd8) || // jpeg
  (b[0] === 0x89 && b[1] === 0x50) || // png
  (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP");

/** Validates and converts an uploaded image to optimised WebP (max 1600px). */
export async function toWebp(
  file: File,
): Promise<{ ok: true; buffer: Buffer; name: string } | { ok: false; error: string }> {
  if (file.size === 0) return { ok: false, error: "The image file is empty." };
  if (file.size > MAX_IMAGE_BYTES)
    return { ok: false, error: "Images must be 10 MB or smaller." };
  const input = Buffer.from(await file.arrayBuffer());
  if (!sniff(input))
    return { ok: false, error: "Upload a JPG, PNG or WebP image." };
  try {
    const buffer = await sharp(input)
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    const base = file.name.replace(/\.[^.]+$/, "") || "image";
    return { ok: true, buffer, name: `${base}.webp` };
  } catch {
    return { ok: false, error: "The image could not be processed." };
  }
}

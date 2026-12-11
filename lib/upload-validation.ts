import "server-only";
import path from "node:path";
import { ALLOWED_UPLOADS, MAX_UPLOAD_BYTES } from "@/lib/site";
import { safeFileName } from "@/lib/storage";

export type ValidatedFile = {
  buffer: Buffer;
  fileName: string;
  mimeType: string;
  size: number;
};

const startsWith = (b: Buffer, sig: number[]) =>
  sig.every((v, i) => b[i] === v);

/** Content sniffing so a renamed executable cannot pass as a PDF/image. */
function magicOk(ext: string, b: Buffer): boolean {
  switch (ext) {
    case "pdf":
      return b.subarray(0, 1024).includes("%PDF-");
    case "jpg":
    case "jpeg":
      return startsWith(b, [0xff, 0xd8, 0xff]);
    case "png":
      return startsWith(b, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    case "docx":
    case "xlsx":
      return startsWith(b, [0x50, 0x4b, 0x03, 0x04]); // OOXML = zip
    case "dxf": {
      const head = b.subarray(0, 512).toString("latin1");
      return !head.includes("\0") && /\bSECTION\b|^\s*0\s*$/m.test(head);
    }
    case "step":
    case "stp":
      return b.subarray(0, 512).toString("latin1").includes("ISO-10303");
    default:
      return false;
  }
}

export async function validateUpload(
  file: File,
): Promise<{ ok: true; file: ValidatedFile } | { ok: false; message: string }> {
  const ext = path.extname(file.name).slice(1).toLowerCase();
  const allowedMimes = ALLOWED_UPLOADS[ext];
  if (!allowedMimes) {
    return {
      ok: false,
      message: `"${file.name}" is not an accepted file type. Use PDF, JPG, PNG, DOCX, XLSX, STEP or DXF.`,
    };
  }
  if (file.size === 0) {
    return { ok: false, message: `"${file.name}" is empty.` };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      ok: false,
      message: `"${file.name}" is larger than 10 MB.`,
    };
  }
  if (!allowedMimes.includes(file.type)) {
    return {
      ok: false,
      message: `"${file.name}" has an unexpected file type (${file.type || "unknown"}).`,
    };
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  if (!magicOk(ext, buffer)) {
    return {
      ok: false,
      message: `"${file.name}" does not look like a valid ${ext.toUpperCase()} file.`,
    };
  }
  return {
    ok: true,
    file: {
      buffer,
      fileName: safeFileName(file.name),
      mimeType: file.type || "application/octet-stream",
      size: file.size,
    },
  };
}

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const coversDir = path.join(process.cwd(), "data", "covers");
fs.mkdirSync(coversDir, { recursive: true });

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const MAX_SIZE = 5 * 1024 * 1024;

// Check the container signature as well as the browser-supplied MIME type.
// This is a format sanity check, not a full image decoder.
export function matchesImageSignature(buffer: Buffer, type: string): boolean {
  switch (type) {
    case "image/jpeg":
      return buffer.length >= 4 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case "image/png":
      return buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
    case "image/gif":
      return buffer.length >= 6 && ["GIF87a","GIF89a"].includes(buffer.toString("ascii",0,6));
    case "image/webp":
      return buffer.length >= 12 && buffer.toString("ascii",0,4) === "RIFF" && buffer.toString("ascii",8,12) === "WEBP";
    case "image/avif": {
      if (buffer.length < 16 || buffer.toString("ascii",4,8) !== "ftyp") return false;
      const size = buffer.readUInt32BE(0);
      if (size < 16 || size > buffer.length) return false;
      if (["avif","avis"].includes(buffer.toString("ascii",8,12))) return true;
      for (let offset = 16; offset + 4 <= size; offset += 4) {
        if (["avif","avis"].includes(buffer.toString("ascii",offset,offset+4))) return true;
      }
      return false;
    }
    default: return false;
  }
}

export async function saveCover(file: File): Promise<string | null> {
  if (!file || file.size === 0) return null;
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Cover image must be JPG, PNG, WebP, GIF, or AVIF.");
  }
  if (file.size > MAX_SIZE) {
    throw new Error("Cover image must be 5MB or smaller.");
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  if (!matchesImageSignature(buffer, file.type)) throw new Error("The file contents do not match a supported image format.");
  const ext = file.type.split("/")[1] === "jpeg" ? "jpg" : file.type.split("/")[1];
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;
  fs.writeFileSync(path.join(coversDir, filename), buffer);
  return `/covers/${filename}`;
}

export function deleteCover(coverUrl: string | null): void {
  if (!coverUrl || !coverUrl.startsWith("/covers/")) return;
  const filename = coverUrl.replace("/covers/", "");
  const safe = SAFE_COVER_NAME.test(filename);
  if (!safe) return;
  const filePath = path.join(coversDir, filename);
  try {
    fs.unlinkSync(filePath);
  } catch {
    // best effort — file may already be gone
  }
}

const SAFE_COVER_NAME = /^[a-f0-9]+-[a-f0-9]+\.(jpg|png|webp|gif|avif)$/i;

export function coverPath(filename: string): string | null {
  if (!SAFE_COVER_NAME.test(filename)) return null;
  const filePath = path.join(coversDir, filename);
  return fs.existsSync(filePath) ? filePath : null;
}
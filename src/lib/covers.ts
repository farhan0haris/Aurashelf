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

export async function saveCover(file: File): Promise<string | null> {
  if (!file || file.size === 0) return null;
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Cover image must be JPG, PNG, WebP, GIF, or AVIF.");
  }
  if (file.size > MAX_SIZE) {
    throw new Error("Cover image must be 5MB or smaller.");
  }
  const buffer = Buffer.from(await file.arrayBuffer());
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
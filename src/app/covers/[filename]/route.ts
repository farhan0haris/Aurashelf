import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { coverPath } from "@/lib/covers";

const MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> },
) {
  const { filename } = await context.params;
  const filePath = coverPath(filename);
  if (!filePath) {
    return new NextResponse("Not found", { status: 404 });
  }
  const ext = path.extname(filename).replace(".", "").toLowerCase();
  const body = fs.readFileSync(filePath);
  return new NextResponse(body, {
    headers: {
      "Content-Type": MIME[ext] ?? "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
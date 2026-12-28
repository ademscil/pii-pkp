import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db, ensureSchema } from "@/db/client";
import { mediaAssets } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { getStorageDriverLabel, storeUploadedFile } from "@/lib/storage";
import { writeAuditLog } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSchema();
  const items = await db
    .select()
    .from(mediaAssets)
    .orderBy(desc(mediaAssets.createdAt));

  return NextResponse.json({
    driver: getStorageDriverLabel(),
    items,
  });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Pilih file gambar (PNG/JPG/WebP/GIF) atau PDF untuk diunggah." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const stored = await storeUploadedFile(buffer, file.type);

    const record = {
      id: crypto.randomUUID(),
      filename: stored.filename,
      originalName: file.name.slice(0, 180),
      url: stored.url,
      mimeType: stored.mimeType,
      sizeBytes: stored.sizeBytes,
      storageDriver: stored.storageDriver,
      uploadedBy: user.email,
      createdAt: new Date().toISOString(),
    };

    await ensureSchema();
    await db.insert(mediaAssets).values(record);

    await writeAuditLog({
      userId: user.id,
      userEmail: user.email,
      action: "MEDIA_UPLOAD",
      target: record.filename,
      summary: `Mengunggah "${record.originalName}" (${Math.round(record.sizeBytes / 1024)} KB) ke ${record.storageDriver}`,
    });

    return NextResponse.json({ item: record }, { status: 201 });
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Gagal mengunggah file media.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

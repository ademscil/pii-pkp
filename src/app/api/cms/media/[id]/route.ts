import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureSchema } from "@/db/client";
import { mediaAssets } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { removeStoredFile } from "@/lib/storage";
import { writeAuditLog } from "@/lib/cms-service";

export async function DELETE(
  _request: Request,
  context: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureSchema();
  const rows = await db
    .select()
    .from(mediaAssets)
    .where(eq(mediaAssets.id, context.params.id))
    .limit(1);

  const asset = rows[0];
  if (!asset) {
    return NextResponse.json({ error: "File tidak ditemukan" }, { status: 404 });
  }

  try {
    await removeStoredFile(asset.filename, asset.storageDriver);
    await db.delete(mediaAssets).where(eq(mediaAssets.id, asset.id));

    await writeAuditLog({
      userId: user.id,
      userEmail: user.email,
      action: "MEDIA_DELETE",
      target: asset.filename,
      summary: `Menghapus file "${asset.originalName}"`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menghapus file" }, { status: 500 });
  }
}

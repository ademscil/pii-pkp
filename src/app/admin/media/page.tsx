import { desc } from "drizzle-orm";
import { db, ensureSchema } from "@/db/client";
import { mediaAssets } from "@/db/schema";
import { getStorageDriverLabel } from "@/lib/storage";
import { MediaManager } from "@/components/admin/media-manager";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  await ensureSchema();
  const items = await db
    .select()
    .from(mediaAssets)
    .orderBy(desc(mediaAssets.createdAt));

  return <MediaManager initialItems={items} driverLabel={getStorageDriverLabel()} />;
}

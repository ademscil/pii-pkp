import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { db, ensureSchema } from "@/db/client";
import { auditLogs } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (user.role !== "SUPERADMIN") {
    return NextResponse.json({ error: "Forbidden: khusus Superadmin" }, { status: 403 });
  }

  await ensureSchema();
  const logs = await db
    .select()
    .from(auditLogs)
    .orderBy(desc(auditLogs.createdAt))
    .limit(200);

  return NextResponse.json({ logs });
}

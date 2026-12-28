import { desc } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db, ensureSchema } from "@/db/client";
import { auditLogs } from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { AuditViewer } from "@/components/admin/audit-viewer";

export const dynamic = "force-dynamic";

export default async function AdminAuditPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "SUPERADMIN") redirect("/admin");

  await ensureSchema();
  const logs = await db
    .select({
      id: auditLogs.id,
      userEmail: auditLogs.userEmail,
      action: auditLogs.action,
      target: auditLogs.target,
      summary: auditLogs.summary,
      createdAt: auditLogs.createdAt,
    })
    .from(auditLogs)
    .orderBy(desc(auditLogs.createdAt))
    .limit(200);

  return <AuditViewer logs={logs} />;
}

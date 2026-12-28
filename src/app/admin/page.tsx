import { getCurrentUser } from "@/lib/auth";
import { getCmsSectionMetaList, getDashboardStats } from "@/lib/cms-service";
import { getDbDriverLabel } from "@/db/client";
import { getStorageDriverLabel } from "@/lib/storage";
import { AdminOverview } from "@/components/admin/admin-overview";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const [stats, metaList] = await Promise.all([
    getDashboardStats(user.role),
    getCmsSectionMetaList(),
  ]);

  const metaMap: Record<string, { updatedBy: string; updatedAt: string }> = {};
  metaList.forEach((m) => {
    metaMap[m.key] = { updatedBy: m.updatedBy, updatedAt: m.updatedAt };
  });

  return (
    <AdminOverview
      userName={user.name}
      role={user.role}
      dbDriver={getDbDriverLabel()}
      storageDriver={getStorageDriverLabel()}
      stats={stats}
      metaMap={metaMap}
    />
  );
}

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getCmsSection } from "@/lib/cms-service";
import { AdminShell } from "@/components/admin/admin-shell";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const site = await getCmsSection("site");

  return (
    <AdminShell user={user} brandName={site.brandName} logoUrl={site.logoUrl}>
      {children}
    </AdminShell>
  );
}

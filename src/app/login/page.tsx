import { redirect } from "next/navigation";
import { db, ensureSchema } from "@/db/client";
import { users } from "@/db/schema";
import { ensureInitialAdmin, getCurrentUser } from "@/lib/auth";
import { getCmsSection } from "@/lib/cms-service";
import { LoginForm } from "@/components/admin/login-form";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const currentUser = await getCurrentUser();
  if (currentUser) {
    redirect("/admin");
  }

  await ensureInitialAdmin();
  await ensureSchema();
  const existingUsers = await db.select({ id: users.id }).from(users).limit(1);
  const site = await getCmsSection("site");

  return (
    <LoginForm
      needsSetup={existingUsers.length === 0}
      brandName={site.brandName}
      logoUrl={site.logoUrl}
    />
  );
}

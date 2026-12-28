import { NextResponse } from "next/server";
import { clearSessionCookie, getCurrentUser } from "@/lib/auth";
import { writeAuditLog } from "@/lib/cms-service";

export async function POST() {
  try {
    const user = await getCurrentUser();
    if (user) {
      await writeAuditLog({
        userId: user.id,
        userEmail: user.email,
        action: "AUTH_LOGOUT",
        target: "session",
        summary: "Keluar dari dashboard CMS",
      });
    }
    await clearSessionCookie();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal logout" }, { status: 500 });
  }
}

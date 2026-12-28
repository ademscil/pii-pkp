import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db, ensureSchema } from "@/db/client";
import { users } from "@/db/schema";
import {
  createSession,
  ensureInitialAdmin,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { writeAuditLog } from "@/lib/cms-service";

const loginSchema = z.object({
  email: z.string().trim().email("Format email tidak valid"),
  password: z.string().min(1, "Password wajib diisi"),
});

export async function POST(request: Request) {
  try {
    await ensureInitialAdmin();
    await ensureSchema();

    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data login tidak valid" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    const user = rows[0];
    if (!user || !user.isActive || !verifyPassword(parsed.data.password, user.passwordHash)) {
      return NextResponse.json(
        { error: "Email atau password salah, atau akun tidak aktif." },
        { status: 401 }
      );
    }

    const { token, expiresAt } = await createSession(user.id);
    await setSessionCookie(token, expiresAt);

    await writeAuditLog({
      userId: user.id,
      userEmail: user.email,
      action: "AUTH_LOGIN",
      target: "session",
      summary: `Login berhasil sebagai ${user.role}`,
    });

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses login." },
      { status: 500 }
    );
  }
}

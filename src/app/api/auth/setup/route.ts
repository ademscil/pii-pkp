import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { db, ensureSchema } from "@/db/client";
import { users } from "@/db/schema";
import { createSession, hashPassword, setSessionCookie } from "@/lib/auth";
import { seedCmsDefaultsIfNeeded, writeAuditLog } from "@/lib/cms-service";

const setupSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(100),
  email: z.string().trim().email("Format email tidak valid").max(160),
  password: z
    .string()
    .min(10, "Password minimal 10 karakter")
    .max(128),
});

export async function POST(request: Request) {
  try {
    await ensureSchema();
    const existing = await db.select({ id: users.id }).from(users).limit(1);
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Setup awal sudah selesai. Silakan login menggunakan akun yang terdaftar." },
        { status: 409 }
      );
    }

    const body = await request.json();
    const parsed = setupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data tidak valid" },
        { status: 400 }
      );
    }

    const id = crypto.randomUUID();
    const email = parsed.data.email.toLowerCase();
    const now = new Date().toISOString();

    await db.insert(users).values({
      id,
      email,
      name: parsed.data.name,
      role: "SUPERADMIN",
      passwordHash: hashPassword(parsed.data.password),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });

    await seedCmsDefaultsIfNeeded();

    const { token, expiresAt } = await createSession(id);
    await setSessionCookie(token, expiresAt);

    await writeAuditLog({
      userId: id,
      userEmail: email,
      action: "AUTH_SETUP",
      target: "users",
      summary: "Membuat akun Superadmin pertama melalui setup awal",
    });

    return NextResponse.json(
      {
        user: {
          id,
          email,
          name: parsed.data.name,
          role: "SUPERADMIN",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Gagal menyelesaikan setup Superadmin awal." },
      { status: 500 }
    );
  }
}

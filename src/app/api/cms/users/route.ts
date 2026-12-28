import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { desc, eq } from "drizzle-orm";
import { db, ensureSchema } from "@/db/client";
import { users } from "@/db/schema";
import { getCurrentUser, hashPassword } from "@/lib/auth";
import { writeAuditLog } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

const createUserSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(100),
  email: z.string().trim().email("Format email tidak valid").max(160),
  role: z.enum(["SUPERADMIN", "EDITOR"]),
  password: z.string().min(10, "Password minimal 10 karakter").max(128),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (user.role !== "SUPERADMIN") {
    return NextResponse.json({ error: "Forbidden: khusus Superadmin" }, { status: 403 });
  }

  await ensureSchema();
  const list = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      isActive: users.isActive,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users)
    .orderBy(desc(users.createdAt));

  return NextResponse.json({ users: list });
}

export async function POST(request: Request) {
  const actor = await getCurrentUser();
  if (!actor) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (actor.role !== "SUPERADMIN") {
    return NextResponse.json({ error: "Forbidden: khusus Superadmin" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = createUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data pengguna tidak valid" },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    await ensureSchema();
    const dup = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
    if (dup.length > 0) {
      return NextResponse.json({ error: "Email sudah terdaftar" }, { status: 409 });
    }

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    await db.insert(users).values({
      id,
      email,
      name: parsed.data.name,
      role: parsed.data.role,
      passwordHash: hashPassword(parsed.data.password),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });

    await writeAuditLog({
      userId: actor.id,
      userEmail: actor.email,
      action: "USER_CREATE",
      target: email,
      summary: `Menambahkan akun ${parsed.data.role} "${parsed.data.name}"`,
    });

    return NextResponse.json(
      {
        user: {
          id,
          email,
          name: parsed.data.name,
          role: parsed.data.role,
          isActive: true,
          createdAt: now,
          updatedAt: now,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Gagal membuat akun pengguna." }, { status: 500 });
  }
}

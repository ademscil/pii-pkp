import { NextResponse } from "next/server";
import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { db, ensureSchema } from "@/db/client";
import { users } from "@/db/schema";
import { getCurrentUser, hashPassword } from "@/lib/auth";
import { writeAuditLog } from "@/lib/cms-service";

const updateUserSchema = z.object({
  name: z.string().trim().min(2).max(100).optional(),
  role: z.enum(["SUPERADMIN", "EDITOR"]).optional(),
  isActive: z.boolean().optional(),
  password: z.string().min(10, "Password minimal 10 karakter").max(128).optional(),
});

export async function PATCH(
  request: Request,
  context: { params: { id: string } }
) {
  const actor = await getCurrentUser();
  if (!actor) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (actor.role !== "SUPERADMIN") {
    return NextResponse.json({ error: "Forbidden: khusus Superadmin" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = updateUserSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Data tidak valid" },
        { status: 400 }
      );
    }

    await ensureSchema();
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.id, context.params.id))
      .limit(1);

    const target = rows[0];
    if (!target) {
      return NextResponse.json({ error: "Pengguna tidak ditemukan" }, { status: 404 });
    }

    // Prevent self-lockout / removing last Superadmin
    if (
      target.id === actor.id &&
      (parsed.data.isActive === false || parsed.data.role === "EDITOR")
    ) {
      return NextResponse.json(
        { error: "Anda tidak dapat menonaktifkan atau menurunkan role akun sendiri." },
        { status: 400 }
      );
    }

    const patch: Partial<typeof users.$inferInsert> = {
      updatedAt: new Date().toISOString(),
    };
    if (parsed.data.name !== undefined) patch.name = parsed.data.name;
    if (parsed.data.role !== undefined) patch.role = parsed.data.role;
    if (parsed.data.isActive !== undefined) patch.isActive = parsed.data.isActive;
    if (parsed.data.password) patch.passwordHash = hashPassword(parsed.data.password);

    await db.update(users).set(patch).where(eq(users.id, target.id));

    await writeAuditLog({
      userId: actor.id,
      userEmail: actor.email,
      action: "USER_UPDATE",
      target: target.email,
      summary: `Memperbarui akun "${target.email}"`,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui pengguna." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: { id: string } }
) {
  const actor = await getCurrentUser();
  if (!actor) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (actor.role !== "SUPERADMIN") {
    return NextResponse.json({ error: "Forbidden: khusus Superadmin" }, { status: 403 });
  }

  if (context.params.id === actor.id) {
    return NextResponse.json(
      { error: "Anda tidak dapat menghapus akun sendiri." },
      { status: 400 }
    );
  }

  await ensureSchema();
  const rows = await db
    .select()
    .from(users)
    .where(eq(users.id, context.params.id))
    .limit(1);

  const target = rows[0];
  if (!target) {
    return NextResponse.json({ error: "Pengguna tidak ditemukan" }, { status: 404 });
  }

  if (target.role === "SUPERADMIN") {
    const activeAdmins = await db
      .select({ id: users.id })
      .from(users)
      .where(and(eq(users.role, "SUPERADMIN"), eq(users.isActive, true)));
    if (activeAdmins.length <= 1) {
      return NextResponse.json(
        { error: "Minimal harus ada satu Superadmin aktif." },
        { status: 400 }
      );
    }
  }

  await db.delete(users).where(eq(users.id, target.id));

  await writeAuditLog({
    userId: actor.id,
    userEmail: actor.email,
    action: "USER_DELETE",
    target: target.email,
    summary: `Menghapus akun "${target.email}"`,
  });

  return NextResponse.json({ ok: true });
}

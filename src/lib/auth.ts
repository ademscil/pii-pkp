import crypto from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { eq, lt } from "drizzle-orm";
import { db, ensureSchema, isDbConfiguredForRuntime } from "@/db/client";
import { users, sessions, type UserRole } from "@/db/schema";

const SESSION_COOKIE_NAME = "pii_cms_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

const globalForAuth = globalThis as unknown as {
  __piiAdminExists?: boolean;
};

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hashHex] = parts;
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(hashHex, "hex");
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function ensureInitialAdmin(): Promise<void> {
  if (!isDbConfiguredForRuntime()) return;
  if (globalForAuth.__piiAdminExists) return;

  await ensureSchema();
  const existing = await db.select({ id: users.id }).from(users).limit(1);
  if (existing.length > 0) {
    globalForAuth.__piiAdminExists = true;
    return;
  }

  const email = (process.env.CMS_ADMIN_EMAIL?.trim() || "admin@piipkp.or.id").toLowerCase();
  const name = process.env.CMS_ADMIN_NAME?.trim() || "Superadmin PII Pangkalpinang";
  const envPass = process.env.CMS_ADMIN_PASSWORD?.trim();

  if (!envPass) {
    return;
  }

  const now = new Date().toISOString();
  await db
    .insert(users)
    .values({
      id: crypto.randomUUID(),
      email,
      name,
      role: "SUPERADMIN",
      passwordHash: hashPassword(envPass),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    })
    .onConflictDoNothing();
  globalForAuth.__piiAdminExists = true;
}

export async function createSession(userId: string): Promise<{ token: string; expiresAt: Date }> {
  await ensureSchema();
  const nowIso = new Date().toISOString();
  await db.delete(sessions).where(lt(sessions.expiresAt, nowIso));

  const token = crypto.randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(sessions).values({
    id: crypto.randomUUID(),
    tokenHash: hashToken(token),
    userId,
    expiresAt: expiresAt.toISOString(),
    createdAt: nowIso,
  });

  return { token, expiresAt };
}

export async function setSessionCookie(token: string, expiresAt: Date): Promise<void> {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && process.env.ALLOW_INSECURE_COOKIE !== "true",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    await ensureSchema();
    await db.delete(sessions).where(eq(sessions.tokenHash, hashToken(token)));
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  if (!isDbConfiguredForRuntime()) return null;
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    await ensureSchema();
  } catch {
    return null;
  }

  const tokenHash = hashToken(token);
  const rows = await db
    .select({
      sessionId: sessions.id,
      expiresAt: sessions.expiresAt,
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      isActive: users.isActive,
    })
    .from(sessions)
    .innerJoin(users, eq(sessions.userId, users.id))
    .where(eq(sessions.tokenHash, tokenHash))
    .limit(1);

  const row = rows[0];
  if (!row) return null;

  if (Date.parse(row.expiresAt) <= Date.now() || !row.isActive) {
    await db.delete(sessions).where(eq(sessions.id, row.sessionId));
    return null;
  }

  return {
    id: row.id,
    email: row.email,
    name: row.name,
    role: row.role,
    isActive: row.isActive,
  };
});

import crypto from "node:crypto";
import { eq, desc, sql } from "drizzle-orm";
import { db, ensureSchema, isDbConfiguredForRuntime } from "@/db/client";
import { cmsSections, mediaAssets, auditLogs, users, type UserRole } from "@/db/schema";
import { cmsDefaults } from "@/lib/cms-defaults";
import { cmsSectionSchemas, type CmsDataMap, type CmsSectionKey } from "@/lib/cms-schema";

const ALL_KEYS = Object.keys(cmsSectionSchemas) as CmsSectionKey[];

export async function seedCmsDefaultsIfNeeded(): Promise<void> {
  await ensureSchema();
  const now = new Date().toISOString();

  for (const key of ALL_KEYS) {
    await db
      .insert(cmsSections)
      .values({
        key,
        data: JSON.stringify(cmsDefaults[key]),
        updatedBy: "system",
        updatedAt: now,
      })
      .onConflictDoNothing();
  }
}

export async function getCmsSection<K extends CmsSectionKey>(key: K): Promise<CmsDataMap[K]> {
  if (!isDbConfiguredForRuntime()) return cmsDefaults[key];
  try {
    await seedCmsDefaultsIfNeeded();
    const rows = await db
      .select({ data: cmsSections.data })
      .from(cmsSections)
      .where(eq(cmsSections.key, key))
      .limit(1);

    if (!rows[0]) return cmsDefaults[key];
    const parsed = JSON.parse(rows[0].data);
    const validated = cmsSectionSchemas[key].safeParse(parsed);
    if (validated.success) {
      return validated.data as CmsDataMap[K];
    }
    return cmsDefaults[key];
  } catch {
    // Graceful fallback if DB is temporarily unreachable during static build
    return cmsDefaults[key];
  }
}

export async function getAllCmsSections(): Promise<CmsDataMap> {
  if (!isDbConfiguredForRuntime()) return cmsDefaults;
  try {
    await seedCmsDefaultsIfNeeded();
    const rows = await db.select().from(cmsSections);
    const map = { ...cmsDefaults };

    for (const row of rows) {
      const key = row.key as CmsSectionKey;
      if (!(key in cmsSectionSchemas)) continue;
      try {
        const parsed = JSON.parse(row.data);
        const validated = cmsSectionSchemas[key].safeParse(parsed);
        if (validated.success) {
          (map as Record<string, unknown>)[key] = validated.data;
        }
      } catch {
        // Keep default on malformed row
      }
    }

    return map;
  } catch {
    return cmsDefaults;
  }
}

export async function getCmsSectionMetaList(): Promise<
  Array<{ key: string; updatedBy: string; updatedAt: string }>
> {
  await seedCmsDefaultsIfNeeded();
  return db
    .select({
      key: cmsSections.key,
      updatedBy: cmsSections.updatedBy,
      updatedAt: cmsSections.updatedAt,
    })
    .from(cmsSections);
}

export async function saveCmsSection<K extends CmsSectionKey>(
  key: K,
  rawData: unknown,
  actor: { id: string; email: string }
): Promise<CmsDataMap[K]> {
  await ensureSchema();
  const validated = cmsSectionSchemas[key].parse(rawData) as CmsDataMap[K];
  const now = new Date().toISOString();

  await db
    .insert(cmsSections)
    .values({
      key,
      data: JSON.stringify(validated),
      updatedBy: actor.email,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: cmsSections.key,
      set: {
        data: JSON.stringify(validated),
        updatedBy: actor.email,
        updatedAt: now,
      },
    });

  await writeAuditLog({
    userId: actor.id,
    userEmail: actor.email,
    action: "SECTION_UPDATE",
    target: key,
    summary: `Memperbarui konten modul "${key}"`,
  });

  return validated;
}

export async function writeAuditLog(entry: {
  userId: string;
  userEmail: string;
  action: string;
  target: string;
  summary: string;
}): Promise<void> {
  await ensureSchema();
  await db.insert(auditLogs).values({
    id: crypto.randomUUID(),
    userId: entry.userId,
    userEmail: entry.userEmail,
    action: entry.action,
    target: entry.target,
    summary: entry.summary,
    createdAt: new Date().toISOString(),
  });
}

export async function getDashboardStats(role: UserRole) {
  const all = await getAllCmsSections();
  const [{ count: mediaCount }] = await db
    .select({ count: sql<number>`count(*)` })
    .from(mediaAssets);

  const boardMembersCount = all.about.boardSections.reduce(
    (sum, s) => sum + s.people.length,
    0
  );

  const inventory = [
    { label: "Berita", count: all.news.items.length },
    { label: "Agenda", count: all.agenda.items.length },
    { label: "Dokumen", count: all.documents.items.length },
    { label: "Mitra", count: all.partners.items.length },
    { label: "Pengurus", count: boardMembersCount },
    { label: "Sertifikasi", count: all.services.tracks.length },
    { label: "Program", count: all.programs.items.length },
    { label: "Media", count: Number(mediaCount ?? 0) },
  ];

  let adminOnly:
    | {
        usersCount: number;
        recentAudits: Array<{
          id: string;
          userEmail: string;
          action: string;
          target: string;
          summary: string;
          createdAt: string;
        }>;
      }
    | undefined;

  if (role === "SUPERADMIN") {
    const [{ count: usersCount }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(users);
    const recentAudits = await db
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
      .limit(8);

    adminOnly = {
      usersCount: Number(usersCount ?? 0),
      recentAudits,
    };
  }

  return {
    inventory,
    counts: {
      news: all.news.items.length,
      agenda: all.agenda.items.length,
      documents: all.documents.items.length,
      partners: all.partners.items.length,
      boardMembers: boardMembersCount,
      media: Number(mediaCount ?? 0),
      sections: ALL_KEYS.length,
    },
    adminOnly,
  };
}

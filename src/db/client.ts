import fs from "node:fs";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "@/db/schema";

const globalForDb = globalThis as unknown as {
  __piiLibsql?: Client;
  __piiSchemaReady?: Promise<void>;
};

export function isCloudDbConfigured(): boolean {
  return Boolean(process.env.TURSO_DATABASE_URL?.trim());
}

export function getDbDriverLabel(): string {
  return isCloudDbConfigured() ? "Turso / libSQL Cloud" : "SQLite Lokal (Fallback)";
}

function createLibsqlClient(): Client {
  const cloudUrl = process.env.TURSO_DATABASE_URL?.trim();
  if (cloudUrl) {
    return createClient({
      url: cloudUrl,
      authToken: process.env.TURSO_AUTH_TOKEN?.trim() || undefined,
    });
  }

  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const dbPath = path.join(dataDir, "pii-cms.db");
  return createClient({
    url: `file:${dbPath.replace(/\\/g, "/")}`,
  });
}

export const libsqlClient: Client = globalForDb.__piiLibsql ?? createLibsqlClient();
if (!globalForDb.__piiLibsql) {
  globalForDb.__piiLibsql = libsqlClient;
}

export const db = drizzle(libsqlClient, { schema });

export async function ensureSchema(): Promise<void> {
  if (!globalForDb.__piiSchemaReady) {
    globalForDb.__piiSchemaReady = (async () => {
      await libsqlClient.executeMultiple(`
        PRAGMA busy_timeout = 5000;
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY NOT NULL,
          email TEXT NOT NULL UNIQUE,
          name TEXT NOT NULL,
          role TEXT NOT NULL DEFAULT 'EDITOR',
          password_hash TEXT NOT NULL,
          is_active INTEGER NOT NULL DEFAULT 1,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS sessions (
          id TEXT PRIMARY KEY NOT NULL,
          token_hash TEXT NOT NULL UNIQUE,
          user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          expires_at TEXT NOT NULL,
          created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS cms_sections (
          key TEXT PRIMARY KEY NOT NULL,
          data TEXT NOT NULL,
          updated_by TEXT NOT NULL DEFAULT 'system',
          updated_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS media_assets (
          id TEXT PRIMARY KEY NOT NULL,
          filename TEXT NOT NULL,
          original_name TEXT NOT NULL,
          url TEXT NOT NULL,
          mime_type TEXT NOT NULL,
          size_bytes INTEGER NOT NULL,
          storage_driver TEXT NOT NULL,
          uploaded_by TEXT NOT NULL,
          created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS audit_logs (
          id TEXT PRIMARY KEY NOT NULL,
          user_id TEXT NOT NULL,
          user_email TEXT NOT NULL,
          action TEXT NOT NULL,
          target TEXT NOT NULL,
          summary TEXT NOT NULL,
          created_at TEXT NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
        CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_logs(created_at);
      `);
    })();
  }
  await globalForDb.__piiSchemaReady;
}

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { isServerlessRuntime } from "@/db/client";

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "application/pdf": "pdf",
};

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export function isS3Configured(): boolean {
  return Boolean(
    process.env.S3_BUCKET?.trim() &&
      process.env.S3_ACCESS_KEY_ID?.trim() &&
      process.env.S3_SECRET_ACCESS_KEY?.trim() &&
      process.env.S3_PUBLIC_BASE_URL?.trim()
  );
}

export function getStorageDriverLabel(): string {
  return isS3Configured() ? "S3 / R2 / MinIO Cloud" : "Folder Lokal (public/uploads)";
}

function createS3Client(): S3Client {
  return new S3Client({
    region: process.env.S3_REGION?.trim() || "auto",
    endpoint: process.env.S3_ENDPOINT?.trim() || undefined,
    forcePathStyle: Boolean(process.env.S3_ENDPOINT?.trim()),
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID!.trim(),
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!.trim(),
    },
  });
}

export interface StoredFileResult {
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  storageDriver: "s3" | "local";
}

export function validateUploadMeta(mimeType: string, sizeBytes: number): {
  ext: string;
} {
  const ext = ALLOWED_MIME_TO_EXT[mimeType];
  if (!ext) {
    throw new Error("Tipe file tidak didukung. Gunakan PNG, JPG, WebP, GIF, atau PDF.");
  }
  if (sizeBytes <= 0 || sizeBytes > MAX_UPLOAD_BYTES) {
    throw new Error("Ukuran file melebihi batas maksimal 10 MB.");
  }
  return { ext };
}

export async function storeUploadedFile(
  buffer: Buffer,
  mimeType: string
): Promise<StoredFileResult> {
  const { ext } = validateUploadMeta(mimeType, buffer.byteLength);
  const filename = `${Date.now()}-${crypto.randomUUID().slice(0, 12)}.${ext}`;

  if (isS3Configured()) {
    const client = createS3Client();
    const bucket = process.env.S3_BUCKET!.trim();
    const baseUrl = process.env.S3_PUBLIC_BASE_URL!.trim().replace(/\/+$/, "");

    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: `cms/${filename}`,
        Body: buffer,
        ContentType: mimeType,
        CacheControl: "public, max-age=31536000, immutable",
      })
    );

    return {
      filename,
      url: `${baseUrl}/cms/${filename}`,
      mimeType,
      sizeBytes: buffer.byteLength,
      storageDriver: "s3",
    };
  }

  if (isServerlessRuntime()) {
    throw new Error(
      "Penyimpanan file cloud belum dikonfigurasi. Atur S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, dan S3_PUBLIC_BASE_URL di environment variables Netlify."
    );
  }

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  const target = path.join(uploadsDir, filename);
  await fs.writeFile(target, buffer);

  return {
    filename,
    url: `/uploads/${filename}`,
    mimeType,
    sizeBytes: buffer.byteLength,
    storageDriver: "local",
  };
}

export async function removeStoredFile(
  filename: string,
  storageDriver: "s3" | "local"
): Promise<void> {
  const safeName = path.basename(filename);
  if (safeName !== filename || safeName.includes("..")) {
    throw new Error("Nama file tidak valid");
  }

  if (storageDriver === "s3" && isS3Configured()) {
    const client = createS3Client();
    await client.send(
      new DeleteObjectCommand({
        Bucket: process.env.S3_BUCKET!.trim(),
        Key: `cms/${safeName}`,
      })
    );
    return;
  }

  const target = path.join(process.cwd(), "public", "uploads", safeName);
  try {
    await fs.unlink(target);
  } catch {
    // Already removed on disk
  }
}

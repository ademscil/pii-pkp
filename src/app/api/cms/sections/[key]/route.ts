import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { cmsSectionSchemas, type CmsSectionKey } from "@/lib/cms-schema";
import { CMS_CACHE_TAG, getCmsSectionFresh, saveCmsSection } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

function isValidKey(key: string): key is CmsSectionKey {
  return key in cmsSectionSchemas;
}

export async function GET(
  _request: Request,
  context: { params: { key: string } }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { key } = context.params;
  if (!isValidKey(key)) {
    return NextResponse.json({ error: "Modul CMS tidak ditemukan" }, { status: 404 });
  }

  const data = await getCmsSectionFresh(key);
  return NextResponse.json({ key, data });
}

export async function PUT(
  request: Request,
  context: { params: { key: string } }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { key } = context.params;
  if (!isValidKey(key)) {
    return NextResponse.json({ error: "Modul CMS tidak ditemukan" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const parsed = cmsSectionSchemas[key].safeParse(body?.data ?? body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      const fieldPath = firstIssue?.path?.join(".") || "data";
      return NextResponse.json(
        {
          error: `Validasi gagal pada "${fieldPath}": ${firstIssue?.message ?? "format tidak valid"}`,
          issues: parsed.error.issues.slice(0, 8),
        },
        { status: 400 }
      );
    }

    const saved = await saveCmsSection(key, parsed.data, {
      id: user.id,
      email: user.email,
    });

    revalidateTag(CMS_CACHE_TAG);
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/tentang/sejarah");
    revalidatePath("/tentang/visi-misi");
    revalidatePath("/tentang/struktur");

    return NextResponse.json({ key, data: saved, ok: true });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan konten CMS." },
      { status: 500 }
    );
  }
}

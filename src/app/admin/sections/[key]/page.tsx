import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { CMS_SECTION_META, cmsSectionSchemas, type CmsSectionKey } from "@/lib/cms-schema";
import { getCmsSection } from "@/lib/cms-service";
import { SectionEditor } from "@/components/admin/section-editor";

export const dynamic = "force-dynamic";

export default async function AdminSectionPage({
  params,
}: {
  params: { key: string };
}) {
  const user = await getCurrentUser();
  if (!user) return null;

  const { key } = params;
  if (!(key in cmsSectionSchemas)) {
    notFound();
  }

  const sectionKey = key as CmsSectionKey;
  const meta = CMS_SECTION_META.find((m) => m.key === sectionKey);
  if (!meta) {
    notFound();
  }

  const data = await getCmsSection(sectionKey);

  return (
    <SectionEditor
      sectionKey={sectionKey}
      title={meta.title}
      description={meta.description}
      initialData={data}
      userRole={user.role}
    />
  );
}

import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { adminGetExperience } from "@/lib/content";
import ExperienceEditor from "@/components/admin/ExperienceEditor";

export const dynamic = "force-dynamic";

export default async function EditExperience({ params }: { params: { id: string } }) {
  await requireAdmin();
  const item = params.id === "new" ? null : await adminGetExperience(params.id);
  if (params.id !== "new" && !item) notFound();
  return <ExperienceEditor key={params.id} item={item} />;
}

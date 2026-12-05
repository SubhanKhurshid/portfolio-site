import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { adminGetProject } from "@/lib/content";
import ProjectEditor from "@/components/admin/ProjectEditor";

export const dynamic = "force-dynamic";

export default async function EditProject({ params }: { params: { id: string } }) {
  await requireAdmin();
  const project = params.id === "new" ? null : await adminGetProject(params.id);
  if (params.id !== "new" && !project) notFound();
  return <ProjectEditor key={params.id} project={project} />;
}

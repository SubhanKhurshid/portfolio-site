import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { adminListProjects } from "@/lib/content";
import { Badge, EmptyState, PageHeader } from "@/components/admin/ui";
import { Row, Rows, ViewLink } from "@/components/admin/Rows";

export const dynamic = "force-dynamic";

export default async function Projects() {
  await requireAdmin();
  const projects = await adminListProjects();
  return (
    <>
      <PageHeader title="Projects" description="Featured projects show on the home page, lowest order first." action={<Link href="/admin/projects/new" className="btn-primary">New project</Link>} />
      {projects.length ? (
        <Rows>
          {projects.map((p) => (
            <Row key={p.id} href={`/admin/projects/${p.id}`} title={p.name} sub={p.summary || p.tech.join(", ") || "No summary"}>
              {p.featured && <Badge tone="sky">Featured</Badge>}
              <Badge tone={p.published ? "green" : "amber"}>{p.published ? "Live" : "Draft"}</Badge>
              {p.published && <ViewLink href={`/projects/${p.slug}`} />}
            </Row>
          ))}
        </Rows>
      ) : (
        <EmptyState title="No projects yet" text="Add something you built, with a short write-up, links and tech." action={<Link href="/admin/projects/new" className="btn-primary">Add a project</Link>} />
      )}
    </>
  );
}

import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getExperience } from "@/lib/content";
import { Badge, EmptyState, PageHeader } from "@/components/admin/ui";
import { Row, Rows } from "@/components/admin/Rows";

export const dynamic = "force-dynamic";

export default async function ExperienceList() {
  await requireAdmin();
  const items = await getExperience();
  return (
    <>
      <PageHeader title="Experience" description="Jobs first, then education. Each group is sorted by order." action={<Link href="/admin/experience/new" className="btn-primary">New entry</Link>} />
      {items.length ? (
        <Rows>
          {items.map((e) => (
            <Row key={e.id} href={`/admin/experience/${e.id}`} title={<>{e.role} <span className="font-normal text-zinc-500">· {e.org}</span></>} sub={e.summary || "No summary"}>
              <span className="hidden font-mono text-xs text-zinc-500 sm:inline">{e.period}</span>
              <Badge tone={e.kind === "education" ? "sky" : "zinc"}>{e.kind === "education" ? "Education" : "Work"}</Badge>
            </Row>
          ))}
        </Rows>
      ) : (
        <EmptyState title="No entries yet" text="Add your jobs and education. They show on the home page in this order." action={<Link href="/admin/experience/new" className="btn-primary">Add an entry</Link>} />
      )}
    </>
  );
}

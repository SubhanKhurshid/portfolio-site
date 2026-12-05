import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { adminCounts, adminListPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Badge, EmptyState, PageHeader } from "@/components/admin/ui";
import { Row, Rows, ViewLink } from "@/components/admin/Rows";

export const dynamic = "force-dynamic";

export default async function Overview() {
  await requireAdmin();
  const [c, posts] = await Promise.all([adminCounts(), adminListPosts()]);
  const stats = [
    { label: "Published posts", value: c.posts - c.drafts, href: "/admin/posts" },
    { label: "Drafts", value: c.drafts, href: "/admin/posts" },
    { label: "Projects", value: c.projects, href: "/admin/projects" },
    { label: "Experience entries", value: c.experience, href: "/admin/experience" },
  ];

  return (
    <>
      <PageHeader
        title="Overview"
        description="Write something, then share the public link."
        action={
          <div className="flex gap-2">
            <Link href="/admin/projects/new" className="btn">New project</Link>
            <Link href="/admin/posts/new" className="btn-primary">New post</Link>
          </div>
        }
      />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card p-5 transition hover:border-zinc-300 dark:hover:border-zinc-700">
            <p className="text-xs font-medium text-zinc-500">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums tracking-tight text-zinc-900 dark:text-zinc-100">{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="mb-4 mt-12 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Recently edited</h2>
        <Link href="/admin/posts" className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">All posts →</Link>
      </div>
      {posts.length ? (
        <Rows>
          {posts.slice(0, 5).map((p) => (
            <Row key={p.id} href={`/admin/posts/${p.id}`} title={p.title} sub={`${formatDate(p.date)} · ${p.readingMinutes} min read`}>
              <Badge tone={p.published ? "green" : "amber"}>{p.published ? "Live" : "Draft"}</Badge>
              {p.published && <ViewLink href={`/blog/${p.slug}`} />}
            </Row>
          ))}
        </Rows>
      ) : (
        <EmptyState title="No posts yet" text="Your first post is one click away. Drafts stay private until you publish." action={<Link href="/admin/posts/new" className="btn-primary">Write a post</Link>} />
      )}
    </>
  );
}

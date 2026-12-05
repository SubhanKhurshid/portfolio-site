import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { adminListPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { Badge, EmptyState, PageHeader } from "@/components/admin/ui";
import { Row, Rows, ViewLink } from "@/components/admin/Rows";

export const dynamic = "force-dynamic";

export default async function Posts() {
  await requireAdmin();
  const posts = await adminListPosts();
  return (
    <>
      <PageHeader title="Posts" description="Markdown posts. Drafts are only visible here." action={<Link href="/admin/posts/new" className="btn-primary">New post</Link>} />
      {posts.length ? (
        <Rows>
          {posts.map((p) => (
            <Row
              key={p.id}
              href={`/admin/posts/${p.id}`}
              title={p.title}
              sub={`${formatDate(p.date)} · /blog/${p.slug}${p.tags.length ? ` · ${p.tags.join(", ")}` : ""}`}
            >
              <Badge tone={p.published ? "green" : "amber"}>{p.published ? "Live" : "Draft"}</Badge>
              {p.published && <ViewLink href={`/blog/${p.slug}`} />}
            </Row>
          ))}
        </Rows>
      ) : (
        <EmptyState title="No posts yet" text="Write about something you built or learned. It stays a draft until you publish." action={<Link href="/admin/posts/new" className="btn-primary">Write a post</Link>} />
      )}
    </>
  );
}

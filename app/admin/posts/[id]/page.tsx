import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { adminGetPost } from "@/lib/content";
import PostEditor from "@/components/admin/PostEditor";

export const dynamic = "force-dynamic";

export default async function EditPost({ params }: { params: { id: string } }) {
  await requireAdmin();
  const post = params.id === "new" ? null : await adminGetPost(params.id);
  if (params.id !== "new" && !post) notFound();
  return <PostEditor key={params.id} post={post} />;
}

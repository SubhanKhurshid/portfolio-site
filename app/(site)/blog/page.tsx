import type { Metadata } from "next";
import { getPosts } from "@/lib/content";
import { PostCards } from "@/components/Cards";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Writing", description: "Notes on AI engineering and the problems I work on." };

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Writing</h1>
      <p className="mt-2 text-zinc-500">Notes on AI engineering and the problems I work on.</p>
      <div className="mt-10">
        <PostCards posts={posts} />
      </div>
    </>
  );
}

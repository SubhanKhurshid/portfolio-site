import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getPost } from "@/lib/content";
import { formatDate } from "@/lib/format";
import Markdown from "@/components/Markdown";
import { Pills } from "@/components/Cards";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";
type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date, tags: post.tags },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost(params.slug);
  if (!post) notFound();
  if (post.slug !== params.slug) permanentRedirect(`/blog/${post.slug}`); // old /blog/<id> links

  return (
    <article>
      <Link href="/blog" className="text-sm text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100">
        ← All writing
      </Link>
      <header className="mt-8">
        <p className="font-mono text-xs uppercase tracking-wide text-zinc-500">
          <time dateTime={post.date}>{formatDate(post.date, "long")}</time> · {post.readingMinutes} min read
        </p>
        <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">{post.title}</h1>
        {post.summary && <p className="mt-3 leading-relaxed text-zinc-500">{post.summary}</p>}
        <Pills items={post.tags} />
      </header>
      {post.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverImage} alt="" className="mt-10 w-full rounded-xl border border-zinc-200 dark:border-zinc-800" />
      )}
      <div className="mt-10 border-t border-zinc-200 pt-10 dark:border-zinc-800">
        <Markdown>{post.content}</Markdown>
      </div>
      <div className="mt-16 rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
        <p className="font-medium text-zinc-900 dark:text-zinc-100">Thanks for reading.</p>
        <p className="mt-1 text-sm text-zinc-500">
          Questions or thoughts? <a href={`mailto:${site.links.email}`} className="link">Email me</a> or find me on{" "}
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>.
        </p>
      </div>
    </article>
  );
}

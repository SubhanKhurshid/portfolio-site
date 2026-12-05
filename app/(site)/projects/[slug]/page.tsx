import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getProject } from "@/lib/content";
import Markdown from "@/components/Markdown";
import { Pills } from "@/components/Cards";

export const dynamic = "force-dynamic";
type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject(params.slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: p.name, description: p.summary, ...(p.image && { images: [p.image] }) },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = await getProject(params.slug);
  if (!p) notFound();
  if (p.slug !== params.slug) permanentRedirect(`/projects/${p.slug}`);

  return (
    <article>
      <Link href="/projects" className="text-sm text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100">
        ← All projects
      </Link>
      <header className="mt-8">
        <h1 className="text-3xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">{p.name}</h1>
        {p.summary && <p className="mt-3 leading-relaxed text-zinc-500">{p.summary}</p>}
        <Pills items={p.tech} />
        {(p.liveSite || p.github) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.liveSite && <a className="btn-primary" href={p.liveSite} target="_blank" rel="noopener noreferrer">Visit site ↗</a>}
            {p.github && <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">Source code ↗</a>}
          </div>
        )}
      </header>
      {p.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt="" className="mt-10 w-full rounded-xl border border-zinc-200 dark:border-zinc-800" />
      )}
      {p.content && (
        <div className="mt-10 border-t border-zinc-200 pt-10 dark:border-zinc-800">
          <Markdown>{p.content}</Markdown>
        </div>
      )}
    </article>
  );
}

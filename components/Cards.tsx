import Link from "next/link";
import type { Experience, Post, ProjectItem } from "@/lib/content";
import { formatDate } from "@/lib/format";

// Lists shared by the home page and the /blog and /projects pages: rows divided by thin rules.
const rows = "divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800";
const link = "group flex items-baseline justify-between gap-6 py-3.5 transition-colors";
const title = "text-zinc-900 decoration-zinc-300 underline-offset-[5px] group-hover:underline dark:text-zinc-100 dark:decoration-zinc-600";
const muted = "text-[15px] leading-relaxed text-zinc-500 dark:text-zinc-400";
const meta = "shrink-0 text-[15px] tabular-nums text-zinc-500";

export const Pills = ({ items }: { items: string[] }) =>
  items.length ? (
    <ul className="mt-4 flex flex-wrap gap-1.5 font-sans" aria-label="Topics">
      {items.map((t) => (
        <li key={t} className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">{t}</li>
      ))}
    </ul>
  ) : null;

const Empty = ({ children }: { children: React.ReactNode }) => <p className="text-zinc-500">{children}</p>;

export function ExperienceList({ items }: { items: Experience[] }) {
  return (
    <ul className={rows}>
      {items.map((e) => (
        <li key={e.id} className="py-4">
          <div className="flex items-baseline justify-between gap-6">
            <span>
              {e.url ? (
                <a href={e.url} target="_blank" rel="noopener noreferrer" className="text-zinc-900 underline decoration-zinc-300 underline-offset-[5px] hover:decoration-zinc-600 dark:text-zinc-100 dark:decoration-zinc-700">{e.role}</a>
              ) : (
                <span className="text-zinc-900 dark:text-zinc-100">{e.role}</span>
              )}
              <span className="text-zinc-500">, {e.org}</span>
            </span>
            <span className={meta}>{e.period}</span>
          </div>
          {e.summary && <p className={`mt-1 ${muted}`}>{e.summary}</p>}
        </li>
      ))}
    </ul>
  );
}

export function ProjectCards({ projects }: { projects: ProjectItem[] }) {
  if (!projects.length) return <Empty>No projects yet.</Empty>;
  return (
    <ul className={rows}>
      {projects.map((p) => (
        <li key={p.id}>
          <Link href={`/projects/${p.slug}`} className={`${link} flex-col gap-1 sm:flex-col`}>
            <span className={title}>{p.name}</span>
            {p.summary && <span className={muted}>{p.summary}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function PostCards({ posts }: { posts: Post[] }) {
  if (!posts.length) return <Empty>No posts yet.</Empty>;
  return (
    <ul className={rows}>
      {posts.map((p) => (
        <li key={p.id}>
          <Link href={`/blog/${p.slug}`} className={link}>
            <span className={title}>{p.title}</span>
            <time className={meta} dateTime={p.date}>{formatDate(p.date, "long-month")}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}

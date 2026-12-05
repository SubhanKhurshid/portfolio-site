import Link from "next/link";

// A list of items inside one card: the title links to the editor, extras sit on the right.
export function Rows({ children }: { children: React.ReactNode }) {
  return <ul className="card divide-y divide-zinc-100 overflow-hidden dark:divide-zinc-800">{children}</ul>;
}

export function Row({ href, title, sub, children }: { href: string; title: React.ReactNode; sub?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <li className="group relative flex items-center gap-4 px-5 py-4 transition hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
      <div className="min-w-0 flex-1">
        <Link href={href} className="block truncate font-medium text-zinc-900 dark:text-zinc-100">
          <span className="absolute inset-0" aria-hidden />
          {title}
        </Link>
        {sub && <div className="mt-1 truncate text-xs text-zinc-500">{sub}</div>}
      </div>
      {/* sits above the stretched link so its own links stay clickable */}
      <div className="relative z-10 flex shrink-0 items-center gap-2">{children}</div>
    </li>
  );
}

export const ViewLink = ({ href }: { href: string }) => (
  <a href={href} target="_blank" className="rounded-md px-2 py-1 text-xs text-zinc-500 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:hover:bg-zinc-700 dark:hover:text-zinc-100">
    View ↗
  </a>
);

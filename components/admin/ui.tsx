"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { SaveStatus } from "./useSave";

export function PageHeader({ title, description, action }: { title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{title}</h1>
        {description && <p className="mt-1 text-sm text-zinc-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}

const tones: Record<string, string> = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20",
  amber: "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/20",
  zinc: "bg-zinc-100 text-zinc-600 ring-zinc-500/20 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700",
  sky: "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-500/10 dark:text-sky-300 dark:ring-sky-500/20",
};
export const Badge = ({ tone = "zinc", children }: { tone?: keyof typeof tones; children: React.ReactNode }) => (
  <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${tones[tone]}`}>{children}</span>
);

export function EmptyState({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <p className="font-medium text-zinc-900 dark:text-zinc-100">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-zinc-500">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Field({ label, hint, children, className = "" }: { label: string; hint?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="label">{label}</span>
      {children}
      {hint && <span className="hint block">{hint}</span>}
    </label>
  );
}

export function Panel({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="card p-5 sm:p-6">
      {title && <h2 className="mb-5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</h2>}
      {children}
    </section>
  );
}

const statusTone: Record<SaveStatus["tone"], string> = {
  idle: "text-zinc-500",
  dirty: "text-amber-600 dark:text-amber-400",
  saving: "text-zinc-500",
  ok: "text-emerald-600 dark:text-emerald-400",
  error: "text-red-600 dark:text-red-400",
};

// Sticky bar on top of every editor: back link (asks before dropping unsaved edits), save status and actions.
export function EditorBar({ back, dirty, status, children }: { back: { href: string; label: string }; dirty: boolean; status: SaveStatus; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <div className="sticky top-0 z-20 -mx-4 mb-8 border-b border-zinc-200 bg-zinc-50/85 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8 dark:border-zinc-800 dark:bg-zinc-950/85">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (!dirty || confirm("You have unsaved changes. Leave anyway?")) && router.push(back.href)}
          className="text-sm text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          ← {back.label}
        </button>
        <div className="flex items-center gap-3">
          {status.text && <span role="status" className={`max-w-xs truncate text-xs ${statusTone[status.tone]}`} title={status.text}>{status.text}</span>}
          {children}
        </div>
      </div>
    </div>
  );
}

const nav = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/posts", label: "Posts" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/experience", label: "Experience" },
];

export function AdminNav({ counts }: { counts: Record<string, number> }) {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto md:flex-col">
      {nav.map((n) => {
        const on = n.exact ? path === n.href : path.startsWith(n.href);
        const count = counts[n.href];
        return (
          <Link
            key={n.href}
            href={n.href}
            className={`flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
              on ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900" : "text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            }`}
          >
            {n.label}
            {count !== undefined && <span className={`text-xs tabular-nums ${on ? "opacity-70" : "text-zinc-400"}`}>{count}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

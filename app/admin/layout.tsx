import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { logout } from "@/lib/actions";
import { adminCounts } from "@/lib/content";
import { AdminNav } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) return <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">{children}</div>; // login page

  const c = await adminCounts();
  return (
    <div className="min-h-screen bg-zinc-50 md:flex dark:bg-zinc-950">
      <aside className="border-b border-zinc-200 bg-white md:sticky md:top-0 md:flex md:h-screen md:w-60 md:shrink-0 md:flex-col md:border-b-0 md:border-r dark:border-zinc-800 dark:bg-zinc-900/40">
        <div className="flex items-center justify-between px-4 py-4 md:px-5 md:py-6">
          <Link href="/admin" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-zinc-900 text-xs font-bold text-emerald-400 dark:bg-zinc-100 dark:text-emerald-600">SK</span>
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Admin</span>
          </Link>
          <form action={logout} className="md:hidden">
            <button className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">Sign out</button>
          </form>
        </div>
        <div className="px-3 pb-3 md:flex-1 md:px-3">
          <AdminNav counts={{ "/admin/posts": c.posts, "/admin/projects": c.projects, "/admin/experience": c.experience }} />
        </div>
        <div className="hidden space-y-1 border-t border-zinc-200 p-3 md:block dark:border-zinc-800">
          <Link href="/" target="_blank" className="block rounded-lg px-3 py-2 text-sm text-zinc-600 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100">
            View site ↗
          </Link>
          <form action={logout}>
            <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-zinc-600 transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 pb-24 pt-8 sm:px-8 md:pt-10">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  );
}

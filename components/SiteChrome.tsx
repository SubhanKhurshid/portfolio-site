"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";
import Landscape from "./Landscape";

const nav = [
  { href: "/blog", label: "Writing" },
  { href: "/projects", label: "Projects" },
];

// Serif reading layout for every public page: a 600px text column plus the sticky illustration on large screens.
// Same on every page, so nothing shifts when navigating.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const home = path === "/";
  return (
    <div className="mx-auto max-w-7xl px-6 font-serif text-[17px] sm:px-10 lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,440px)] lg:justify-between lg:gap-16">
      <div className="flex min-h-screen min-w-0 flex-col">
      <header className="flex items-center justify-between py-8">
        {/* the home page already shows the name as its big heading */}
        <Link href="/" className={`whitespace-nowrap text-lg font-semibold tracking-tight text-zinc-900 transition-opacity hover:opacity-70 dark:text-zinc-100 ${home ? "invisible" : ""}`}>
          {site.name}
        </Link>
        <nav className="flex items-center gap-1 font-sans text-sm">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-md px-2.5 py-1.5 transition-colors ${path.startsWith(n.href) ? "text-zinc-900 dark:text-zinc-100" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`}
            >
              {n.label}
            </Link>
          ))}
          <a href={site.links.resume} target="_blank" className="hidden rounded-md px-2.5 py-1.5 sm:inline text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            Resume
          </a>
          <span className="ml-1"><ThemeToggle /></span>
        </nav>
      </header>
      <main className="flex-1 pb-20 pt-6 sm:pt-10">{children}</main>
      <footer className={`flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 py-8 text-sm text-zinc-500 dark:border-zinc-800`}>
        <span>© {new Date().getFullYear()} {site.name}</span>
        <div className="flex gap-5">
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">GitHub</a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">LinkedIn</a>
          <a href={`mailto:${site.links.email}`} className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">Email</a>
        </div>
      </footer>
      </div>
      <aside className="hidden lg:block">
        <div className="sticky top-8 mt-8 overflow-hidden rounded-2xl border border-zinc-200 shadow-sm dark:border-zinc-800">
          <Landscape className="block h-[min(800px,calc(100vh-4rem))] w-full dark:brightness-[.85]" />
        </div>
      </aside>
    </div>
  );
}

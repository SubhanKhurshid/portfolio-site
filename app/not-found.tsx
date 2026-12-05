import Link from "next/link";

// Every unknown URL and every notFound() lands here.
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-emerald-600 dark:text-emerald-400">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Page not found</h1>
      <p className="mt-3 max-w-sm text-zinc-500">The link may be old, or the page was moved or unpublished.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">Go home</Link>
        <Link href="/blog" className="btn">Read the blog</Link>
      </div>
    </main>
  );
}

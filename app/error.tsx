"use client";

import Link from "next/link";
import { useEffect } from "react";

// Shown when a page throws, e.g. the database is unreachable. The real error stays in the server logs.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-red-600 dark:text-red-400">Error</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Something went wrong</h1>
      <p className="mt-3 max-w-sm text-zinc-500">
        This is on my side, not yours. Try again in a moment.
        {error.digest && <span className="mt-2 block font-mono text-xs">Ref: {error.digest}</span>}
      </p>
      <div className="mt-8 flex gap-3">
        <button onClick={reset} className="btn-primary">Try again</button>
        <Link href="/" className="btn">Go home</Link>
      </div>
    </main>
  );
}

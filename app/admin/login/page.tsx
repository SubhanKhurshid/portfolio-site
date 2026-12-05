"use client";

import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { login } from "@/lib/actions";

function Submit() {
  const { pending } = useFormStatus();
  return <button className="btn-primary w-full py-2.5" disabled={pending}>{pending ? "Signing in..." : "Sign in"}</button>;
}

export default function Login() {
  const [error, action] = useFormState(login, null);
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-zinc-900 text-sm font-bold text-emerald-400 dark:bg-zinc-100 dark:text-emerald-600">SK</span>
          <h1 className="mt-5 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Welcome back</h1>
          <p className="mt-1 text-sm text-zinc-500">Sign in to write and manage the site.</p>
        </div>
        <form action={action} className="card space-y-4 p-6">
          <label className="block">
            <span className="label">Password</span>
            <input name="password" type="password" autoFocus required className="input" autoComplete="current-password" aria-invalid={!!error} />
          </label>
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">{error}</p>}
          <Submit />
        </form>
        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">← Back to site</Link>
        </p>
      </div>
    </main>
  );
}

"use client";

import { useState } from "react";

// Public link with a copy button, for sharing a post or project.
export default function CopyLink({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center gap-2">
      <a href={path} target="_blank" className="min-w-0 flex-1 truncate rounded-lg bg-zinc-100 px-3 py-2 font-mono text-xs text-zinc-700 hover:underline dark:bg-zinc-800 dark:text-zinc-300" title="Open in a new tab">
        {path}
      </a>
      <button
        type="button"
        className="btn shrink-0 px-2.5 py-1.5 text-xs"
        onClick={async () => {
          await navigator.clipboard.writeText(window.location.origin + path).catch(() => {});
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import Markdown from "@/components/Markdown";

export async function uploadImage(file: File): Promise<string> {
  if (file.size > 4 * 1024 * 1024) throw new Error(`${file.name} is over 4 MB`);
  const body = new FormData();
  body.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", body });
  if (res.status === 401) throw new Error("Signed out: sign in again, your text is still here");
  const data = await res.json().catch(() => ({})); // a proxy error page is not JSON
  if (!res.ok || !data.url) throw new Error(data.error ?? `Upload failed (${res.status})`);
  return data.url;
}

// Markdown editor with Write / Preview tabs. Paste, drop or pick images to upload them and insert ![](url) at the cursor.
export default function MarkdownField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  async function insertImages(files: File[]) {
    const images = files.filter((f) => f.type.startsWith("image/"));
    if (!images.length) return;
    const at = ref.current?.selectionStart ?? value.length; // read before the await: the cursor may move
    setBusy(true);
    setError("");
    try {
      const urls = await Promise.all(images.map(uploadImage));
      const snippet = urls.map((u) => `\n![](${u})\n`).join("");
      onChange(value.slice(0, at) + snippet + value.slice(at));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const tabClass = (t: string) =>
    `rounded-md px-3 py-1 text-sm font-medium transition ${tab === t ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"}`;

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-3 py-2 dark:border-zinc-800">
        <div className="flex rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
          <button type="button" className={tabClass("write")} onClick={() => setTab("write")}>Write</button>
          <button type="button" className={tabClass("preview")} onClick={() => setTab("preview")}>Preview</button>
        </div>
        <div className="flex min-w-0 items-center gap-3 text-xs text-zinc-500">
          {error && <span className="truncate text-red-600 dark:text-red-400" title={error}>{error}</span>}
          <button type="button" disabled={busy} className="btn px-2.5 py-1 text-xs" onClick={() => fileRef.current?.click()}>
            {busy ? "Uploading..." : "Add image"}
          </button>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => { insertImages(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
        </div>
      </div>
      {tab === "write" ? (
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onPaste={(e) => {
            const files = Array.from(e.clipboardData.files);
            if (files.some((f) => f.type.startsWith("image/"))) {
              e.preventDefault();
              insertImages(files);
            }
          }}
          onDrop={(e) => {
            const files = Array.from(e.dataTransfer.files);
            if (files.length) {
              e.preventDefault();
              insertImages(files);
            }
          }}
          placeholder={"Start writing in Markdown...\n\n## A heading\n\nPaste or drop an image to upload it."}
          className="block min-h-[32rem] w-full resize-y bg-transparent px-5 py-4 font-mono text-sm leading-7 text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-200"
        />
      ) : (
        <div className="min-h-[32rem] px-5 py-4">
          {value.trim() ? <Markdown>{value}</Markdown> : <p className="text-sm text-zinc-500">Nothing to preview yet.</p>}
        </div>
      )}
      <div className="flex justify-between border-t border-zinc-200 px-4 py-2 text-xs text-zinc-500 dark:border-zinc-800">
        <span>Markdown · **bold**, ## heading, ```code```, | tables |</span>
        <span className="tabular-nums">{words} words · {Math.max(1, Math.round(words / 220))} min</span>
      </div>
    </div>
  );
}

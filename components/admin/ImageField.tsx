"use client";

import { useState } from "react";
import { uploadImage } from "./MarkdownField";

// Upload (click or drop) or paste a URL. Shows a preview with a remove button.
export default function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);

  async function upload(f?: File) {
    if (!f) return;
    if (!f.type.startsWith("image/")) return setError("That file is not an image");
    setBusy(true);
    setError("");
    try {
      onChange(await uploadImage(f));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      {value ? (
        <div className="group relative overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="aspect-video w-full object-cover" onError={() => setError("This image URL doesn't load")} />
          <button type="button" onClick={() => { onChange(""); setError(""); }} className="absolute right-2 top-2 rounded-md bg-black/60 px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100 focus:opacity-100">
            Remove
          </button>
        </div>
      ) : (
        <label
          onDragOver={(e) => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files[0]); }}
          className={`flex aspect-video cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed text-center text-sm transition ${over ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10" : "border-zinc-300 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800/40"}`}
        >
          <span className="font-medium text-zinc-700 dark:text-zinc-300">{busy ? "Uploading..." : "Click or drop an image"}</span>
          <span className="mt-1 text-xs text-zinc-500">PNG, JPG, WebP or GIF, up to 4 MB</span>
          <input type="file" accept="image/*" hidden disabled={busy} onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ""; }} />
        </label>
      )}
      <input className="input text-xs" value={value} onChange={(e) => { onChange(e.target.value); setError(""); }} placeholder="or paste an image URL" />
      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}

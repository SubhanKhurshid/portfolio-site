"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { SaveResult } from "@/lib/actions";

export type SaveStatus = { tone: "idle" | "dirty" | "saving" | "ok" | "error"; text: string; at?: string };

const FLASH = "admin-just-saved";
const savedStatus = (): SaveStatus => ({ tone: "ok", text: `Saved ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` });

// Shared save flow for the editors: status, Ctrl/Cmd+S, an unsaved-changes guard, and moving /new to the saved item's URL.
export function useSave<O>(
  kind: "posts" | "projects" | "experience",
  id: string | undefined,
  value: object,
  save: (override?: O) => Promise<SaveResult>
) {
  const router = useRouter();
  const current = JSON.stringify(value);
  const [saved, setSaved] = useState(id ? current : "{}"); // a new item starts unsaved
  const [status, setStatus] = useState<SaveStatus>({ tone: "idle", text: "" });
  const [busy, setBusy] = useState(false);
  const dirty = current !== saved;

  async function run(override?: O) {
    if (busy) return;
    // what is being sent: edits typed while the request is in flight stay "unsaved"
    const sent = JSON.stringify(override ? { ...value, ...override } : value);
    setBusy(true);
    setStatus({ tone: "saving", text: "Saving..." });
    let r: SaveResult;
    try {
      r = await saveRef.current(override);
    } catch {
      r = { ok: false, error: "Could not reach the server. Your changes are still here." };
    }
    setBusy(false);
    if (!r.ok) return setStatus({ tone: "error", text: r.error, at: current });
    setSaved(sent);
    setStatus(savedStatus());
    if (!id) {
      sessionStorage.setItem(FLASH, r.id); // the editor remounts at its new URL; keep the "Saved" note across that
      router.replace(`/admin/${kind}/${r.id}`);
    } else router.refresh();
  }

  useEffect(() => {
    if (id && sessionStorage.getItem(FLASH) === id) {
      sessionStorage.removeItem(FLASH);
      setStatus(savedStatus());
    }
  }, [id]);
  const saveRef = useRef(save);
  saveRef.current = save;
  const runRef = useRef(run);
  runRef.current = run;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        runRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // closing the tab or reloading with unsaved edits asks first
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // an error stays until the next edit; after that the form just shows it has unsaved changes
  const errorShown = status.tone === "error" && status.at === current;
  const shown: SaveStatus =
    dirty && status.tone !== "saving" && !errorShown ? { tone: "dirty", text: "Unsaved changes" } : status;
  return { status: shown, busy, dirty, run };
}

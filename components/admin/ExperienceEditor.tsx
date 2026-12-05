"use client";

import { useState } from "react";
import { deleteExperience, saveExperience } from "@/lib/actions";
import type { Experience } from "@/lib/content";
import { useSave } from "./useSave";
import { EditorBar, Field, Panel } from "./ui";

export default function ExperienceEditor({ item }: { item: Experience | null }) {
  const [f, setF] = useState({
    kind: item?.kind ?? ("work" as "work" | "education"),
    role: item?.role ?? "",
    org: item?.org ?? "",
    url: item?.url ?? "",
    period: item?.period ?? "",
    summary: item?.summary ?? "",
    tech: item?.tech.join(", ") ?? "",
    order: item?.order ?? 0,
  });
  const set = (k: keyof typeof f) => (v: string | number) => setF((s) => ({ ...s, [k]: v }));
  const { status, busy, dirty, run } = useSave("experience", item?.id, f, () => saveExperience({ id: item?.id, ...f }));
  const edu = f.kind === "education";

  return (
    <>
      <EditorBar back={{ href: "/admin/experience", label: "Experience" }} dirty={dirty} status={status}>
        <button className="btn-primary" disabled={busy} onClick={() => run()}>Save</button>
      </EditorBar>

      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          {item ? `${item.role} · ${item.org}` : "New entry"}
        </h1>

        <Panel>
          <div className="space-y-5">
            <div>
              <span className="label">Type</span>
              <div className="inline-flex rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
                {(["work", "education"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => set("kind")(k)}
                    className={`rounded-md px-4 py-1.5 text-sm font-medium capitalize transition ${f.kind === k ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100" : "text-zinc-500"}`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label={edu ? "Degree" : "Role"}>
                <input className="input" maxLength={120} value={f.role} onChange={(e) => set("role")(e.target.value)} placeholder={edu ? "BS Artificial Intelligence" : "AI Engineer"} />
              </Field>
              <Field label={edu ? "School" : "Company"}>
                <input className="input" maxLength={120} value={f.org} onChange={(e) => set("org")(e.target.value)} placeholder={edu ? "FAST National University" : "Folio3"} />
              </Field>
              <Field label="Period" hint="Free text, e.g. 2024 – now">
                <input className="input" maxLength={60} value={f.period} onChange={(e) => set("period")(e.target.value)} placeholder="2024 – now" />
              </Field>
              <Field label="Order" hint="Lower shows first">
                <input type="number" className="input" value={f.order} onChange={(e) => set("order")(Number(e.target.value) || 0)} />
              </Field>
            </div>
            <Field label="What you did" hint={`One or two sentences. ${f.summary.length}/600`}>
              <textarea className="input" rows={3} maxLength={600} value={f.summary} onChange={(e) => set("summary")(e.target.value)} />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Tech" hint="Comma separated, optional">
                <input className="input" value={f.tech} onChange={(e) => set("tech")(e.target.value)} placeholder="Python, vLLM, AWS" />
              </Field>
              <Field label="Link" hint="Optional, e.g. the company site">
                <input className="input" type="url" value={f.url} onChange={(e) => set("url")(e.target.value)} placeholder="https://" />
              </Field>
            </div>
          </div>
        </Panel>

        {item && (
          <div className="flex justify-end">
            <button className="btn-danger" onClick={() => confirm("Delete this entry? This can't be undone.") && deleteExperience(item.id)}>
              Delete entry
            </button>
          </div>
        )}
      </div>
    </>
  );
}

"use client";

import { useState } from "react";
import { deleteProject, saveProject } from "@/lib/actions";
import type { ProjectItem } from "@/lib/content";
import MarkdownField from "./MarkdownField";
import ImageField from "./ImageField";
import CopyLink from "./CopyLink";
import { useSave } from "./useSave";
import { Badge, EditorBar, Field, Panel } from "./ui";

export default function ProjectEditor({ project }: { project: ProjectItem | null }) {
  const [f, setF] = useState({
    name: project?.name ?? "",
    slug: project && project.slug !== project.id ? project.slug : "",
    summary: project?.summary ?? "",
    content: project?.content ?? "",
    tech: project?.tech.join(", ") ?? "",
    liveSite: project?.liveSite ?? "",
    github: project?.github ?? "",
    image: project?.image ?? "",
    featured: project?.featured ?? false,
    published: project?.published ?? false,
    order: project?.order ?? 0,
  });
  const set = (k: keyof typeof f) => (v: string | boolean | number) => setF((s) => ({ ...s, [k]: v }));

  const { status, busy, dirty, run } = useSave<{ published: boolean }>("projects", project?.id, f, async (o) => {
    const next = { ...f, ...o };
    const r = await saveProject({ id: project?.id, ...next });
    if (o && r.ok) setF(next); // flip live/draft only once the save landed
    return r;
  });

  return (
    <>
      <EditorBar back={{ href: "/admin/projects", label: "Projects" }} dirty={dirty} status={status}>
        <button className="btn" disabled={busy} onClick={() => run()}>Save</button>
        <button className="btn-primary" disabled={busy} onClick={() => run({ published: !f.published })}>
          {f.published ? "Unpublish" : "Publish"}
        </button>
      </EditorBar>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="space-y-4">
          <input
            value={f.name}
            onChange={(e) => set("name")(e.target.value)}
            placeholder="Project name"
            maxLength={120}
            aria-label="Name"
            className="w-full bg-transparent text-3xl font-semibold tracking-tight text-zinc-900 outline-none placeholder:text-zinc-300 dark:text-zinc-100 dark:placeholder:text-zinc-700"
          />
          <input
            value={f.summary}
            onChange={(e) => set("summary")(e.target.value)}
            placeholder="One line on what it does"
            maxLength={300}
            aria-label="Summary"
            className="w-full bg-transparent text-lg text-zinc-600 outline-none placeholder:text-zinc-300 dark:text-zinc-400 dark:placeholder:text-zinc-700"
          />
          <MarkdownField value={f.content} onChange={set("content")} />
        </div>

        <aside className="space-y-4">
          <Panel title="Publishing">
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">Status</span>
                <Badge tone={f.published ? "green" : "amber"}>{f.published ? "Live" : "Draft"}</Badge>
              </div>
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-zinc-700 dark:text-zinc-300">Show on home page</span>
                <input type="checkbox" className="h-4 w-4 accent-emerald-600" checked={f.featured} onChange={(e) => set("featured")(e.target.checked)} />
              </label>
              <Field label="Order" hint="Lower shows first">
                <input type="number" className="input" value={f.order} onChange={(e) => set("order")(Number(e.target.value) || 0)} />
              </Field>
              {project?.published ? <CopyLink path={`/projects/${project.slug}`} /> : <p className="text-xs text-zinc-500">Publish to get a link you can share.</p>}
            </div>
          </Panel>

          <Panel title="Links & tech">
            <div className="space-y-4">
              <Field label="Live site"><input className="input" type="url" value={f.liveSite} onChange={(e) => set("liveSite")(e.target.value)} placeholder="https://" /></Field>
              <Field label="Source code"><input className="input" type="url" value={f.github} onChange={(e) => set("github")(e.target.value)} placeholder="https://github.com/..." /></Field>
              <Field label="Tech" hint="Comma separated"><input className="input" value={f.tech} onChange={(e) => set("tech")(e.target.value)} placeholder="Python, vLLM, AWS" /></Field>
              <Field label="URL slug" hint="Made from the name if empty"><input className="input font-mono text-xs" maxLength={100} value={f.slug} onChange={(e) => set("slug")(e.target.value)} /></Field>
            </div>
          </Panel>

          <Panel title="Image">
            <ImageField value={f.image} onChange={set("image")} />
          </Panel>

          {project && (
            <button className="btn-danger w-full" onClick={() => confirm("Delete this project for good? This can't be undone.") && deleteProject(project.id)}>
              Delete project
            </button>
          )}
        </aside>
      </div>
    </>
  );
}

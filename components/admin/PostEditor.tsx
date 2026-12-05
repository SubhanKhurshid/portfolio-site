"use client";

import { useState } from "react";
import { deletePost, savePost } from "@/lib/actions";
import type { Post } from "@/lib/content";
import MarkdownField from "./MarkdownField";
import ImageField from "./ImageField";
import CopyLink from "./CopyLink";
import { useSave } from "./useSave";
import { Badge, EditorBar, Field, Panel } from "./ui";

export default function PostEditor({ post }: { post: Post | null }) {
  const [f, setF] = useState({
    title: post?.title ?? "",
    slug: post && post.slug !== post.id ? post.slug : "",
    summary: post?.summary ?? "",
    content: post?.content ?? "",
    tags: post?.tags.join(", ") ?? "",
    coverImage: post?.coverImage ?? "",
    published: post?.published ?? false,
  });
  const set = (k: keyof typeof f) => (v: string | boolean) => setF((s) => ({ ...s, [k]: v }));

  const { status, busy, dirty, run } = useSave<{ published: boolean }>("posts", post?.id, f, async (o) => {
    const next = { ...f, ...o };
    const r = await savePost({ id: post?.id, ...next });
    if (o && r.ok) setF(next); // flip live/draft only once the save landed
    return r;
  });

  return (
    <>
      <EditorBar back={{ href: "/admin/posts", label: "Posts" }} dirty={dirty} status={status}>
        <button className="btn" disabled={busy} onClick={() => run()}>Save</button>
        <button className="btn-primary" disabled={busy} onClick={() => run({ published: !f.published })}>
          {f.published ? "Unpublish" : "Publish"}
        </button>
      </EditorBar>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="space-y-4">
          <input
            value={f.title}
            onChange={(e) => set("title")(e.target.value)}
            placeholder="Post title"
            maxLength={200}
            aria-label="Title"
            className="w-full bg-transparent text-3xl font-semibold tracking-tight text-zinc-900 outline-none placeholder:text-zinc-300 dark:text-zinc-100 dark:placeholder:text-zinc-700"
          />
          <MarkdownField value={f.content} onChange={set("content")} />
        </div>

        <aside className="space-y-4">
          <Panel title="Publishing">
            <div className="mb-4 flex items-center justify-between text-sm">
              <span className="text-zinc-500">Status</span>
              <Badge tone={f.published ? "green" : "amber"}>{f.published ? "Live" : "Draft"}</Badge>
            </div>
            {post?.published ? (
              <CopyLink path={`/blog/${post.slug}`} />
            ) : (
              <p className="text-xs text-zinc-500">Publish to get a link you can share.</p>
            )}
          </Panel>

          <Panel title="Details">
            <div className="space-y-4">
              <Field label="Summary" hint={`Shown in lists and link previews. ${f.summary.length}/300`}>
                <textarea className="input" rows={3} maxLength={300} value={f.summary} onChange={(e) => set("summary")(e.target.value)} />
              </Field>
              <Field label="Tags" hint="Comma separated">
                <input className="input" value={f.tags} onChange={(e) => set("tags")(e.target.value)} placeholder="llm, inference" />
              </Field>
              <Field label="URL slug" hint="Made from the title if empty">
                <input className="input font-mono text-xs" maxLength={100} value={f.slug} onChange={(e) => set("slug")(e.target.value)} placeholder="my-post" />
              </Field>
            </div>
          </Panel>

          <Panel title="Cover image">
            <ImageField value={f.coverImage} onChange={set("coverImage")} />
          </Panel>

          {post && (
            <button className="btn-danger w-full" onClick={() => confirm("Delete this post for good? This can't be undone.") && deletePost(post.id)}>
              Delete post
            </button>
          )}
        </aside>
      </div>
    </>
  );
}

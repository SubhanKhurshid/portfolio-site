"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { connectToDatabase } from "./database";
import Blog from "./database/models/blog.model";
import Project from "./database/models/project.model";
import ExperienceModel from "./database/models/experience.model";
import { requireAdmin } from "./auth";
import { SESSION_COOKIE, createSession, passwordMatches } from "./session";
import { slugify } from "./content";

export type SaveResult = { ok: true; id: string; slug: string } | { ok: false; error: string };

// ---- auth
export async function login(_: string | null, form: FormData): Promise<string | null> {
  if (!process.env.ADMIN_PASSWORD || (process.env.SESSION_SECRET ?? "").length < 32) {
    return "Login isn't set up: add ADMIN_PASSWORD and SESSION_SECRET (32+ characters) to the environment.";
  }
  if (!(await passwordMatches(String(form.get("password") ?? "")))) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return "Wrong password";
  }
  const { value, expires } = await createSession();
  cookies().set(SESSION_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
  redirect("/admin");
}

export async function logout() {
  cookies().delete(SESSION_COOKIE);
  redirect("/");
}

// ---- helpers
const url = z.string().trim().url().or(z.literal(""));
const list = (s: string) => s.split(",").map((t) => t.trim()).filter(Boolean);

async function uniqueSlug(model: any, wanted: string, id?: string) {
  const base = slugify(wanted) || "untitled";
  for (let i = 1; ; i++) {
    const slug = i === 1 ? base : `${base}-${i}`;
    const hit = await model.findOne({ slug }).select("_id").lean();
    if (!hit || String(hit._id) === id) return slug;
  }
}

function refresh() {
  revalidatePath("/", "layout");
}

// ---- posts
const postInput = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(1, "Title is required").max(200),
  slug: z.string().trim().max(100).default(""),
  summary: z.string().trim().max(300).default(""),
  content: z.string().max(200_000).default(""),
  tags: z.string().default(""),
  coverImage: url.default(""),
  published: z.boolean(),
});

export async function savePost(input: z.input<typeof postInput>): Promise<SaveResult> {
  await requireAdmin();
  const p = postInput.safeParse(input);
  if (!p.success) return { ok: false, error: p.error.issues[0].message };
  const { id, title, summary, content, tags, coverImage, published } = p.data;
  try {
    await connectToDatabase();
    const existing = id ? await Blog.findById(id) : null;
    if (id && !existing) return { ok: false, error: "Post not found" };
    const slug = await uniqueSlug(Blog, p.data.slug || title, id);
    const doc = {
      title, slug, summary, content, tags: list(tags), imageUrl: coverImage, published,
      publishedAt: existing?.publishedAt ?? (published ? new Date() : undefined),
    };
    const saved = existing ? await Object.assign(existing, doc).save() : await Blog.create(doc);
    refresh();
    return { ok: true, id: String(saved._id), slug };
  } catch (e) {
    console.error("savePost", e);
    return { ok: false, error: (e as any)?.code === 11000 ? "Another post already has this title" : "Could not save" };
  }
}

export async function deletePost(id: string) {
  await requireAdmin();
  await connectToDatabase();
  await Blog.findByIdAndDelete(id);
  refresh();
  redirect("/admin/posts");
}

// ---- projects
const projectInput = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(1, "Name is required").max(120),
  slug: z.string().trim().max(100).default(""),
  summary: z.string().trim().max(300).default(""),
  content: z.string().max(200_000).default(""),
  tech: z.string().default(""),
  liveSite: url.default(""),
  github: url.default(""),
  image: url.default(""),
  featured: z.boolean(),
  published: z.boolean(),
  order: z.coerce.number().int().default(0),
});

export async function saveProject(input: z.input<typeof projectInput>): Promise<SaveResult> {
  await requireAdmin();
  const p = projectInput.safeParse(input);
  if (!p.success) return { ok: false, error: `${p.error.issues[0].path.join(".")}: ${p.error.issues[0].message}` };
  const { id, name, summary, content, tech, liveSite, github, image, featured, published, order } = p.data;
  try {
    await connectToDatabase();
    const existing = id ? await Project.findById(id) : null;
    if (id && !existing) return { ok: false, error: "Project not found" };
    const slug = await uniqueSlug(Project, p.data.slug || name, id);
    const doc = {
      name, slug, description: summary, content, techStack: list(tech), liveSite, github, imageUrl: image,
      featured, published, order,
      // the write-up now lives in content; drop the old fields so they don't come back
      achieved: undefined, implementation: undefined,
    };
    const saved = existing ? await Object.assign(existing, doc).save() : await Project.create(doc);
    refresh();
    return { ok: true, id: String(saved._id), slug };
  } catch (e) {
    console.error("saveProject", e);
    return { ok: false, error: "Could not save" };
  }
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await connectToDatabase();
  await Project.findByIdAndDelete(id);
  refresh();
  redirect("/admin/projects");
}

// ---- experience
const experienceInput = z.object({
  id: z.string().optional(),
  kind: z.enum(["work", "education"]),
  role: z.string().trim().min(1, "Role is required").max(120),
  org: z.string().trim().min(1, "Company or school is required").max(120),
  url: url.default(""),
  period: z.string().trim().max(60).default(""),
  summary: z.string().trim().max(600).default(""),
  tech: z.string().default(""),
  order: z.coerce.number().int().default(0),
});

export async function saveExperience(input: z.input<typeof experienceInput>): Promise<SaveResult> {
  await requireAdmin();
  const p = experienceInput.safeParse(input);
  if (!p.success) return { ok: false, error: `${p.error.issues[0].path.join(".")}: ${p.error.issues[0].message}` };
  const { id, tech, ...rest } = p.data;
  try {
    await connectToDatabase();
    const doc = { ...rest, tech: list(tech) };
    const saved = id
      ? await ExperienceModel.findByIdAndUpdate(id, doc, { new: true })
      : await ExperienceModel.create(doc);
    if (!saved) return { ok: false, error: "Entry not found" };
    refresh();
    return { ok: true, id: String(saved._id), slug: "" };
  } catch (e) {
    console.error("saveExperience", e);
    return { ok: false, error: "Could not save" };
  }
}

export async function deleteExperience(id: string) {
  await requireAdmin();
  await connectToDatabase();
  await ExperienceModel.findByIdAndDelete(id);
  refresh();
  redirect("/admin/experience");
}

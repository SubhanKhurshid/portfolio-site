import "server-only";
import { isValidObjectId } from "mongoose";
import { connectToDatabase } from "./database";
import Blog from "./database/models/blog.model";
import Project from "./database/models/project.model";
import ExperienceModel from "./database/models/experience.model";

export type Post = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  coverImage: string;
  published: boolean;
  featured: boolean;
  date: string; // ISO
  readingMinutes: number;
};

export type ProjectItem = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  content: string;
  tech: string[];
  liveSite: string;
  github: string;
  image: string;
  featured: boolean;
  published: boolean;
  order: number;
};

export type Experience = {
  id: string;
  kind: "work" | "education";
  role: string;
  org: string;
  url: string;
  period: string;
  summary: string;
  tech: string[];
  order: number;
};

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

const plain = (md: string) =>
  md.replace(/```[\s\S]*?```/g, "").replace(/[#>*_`[\]()!-]/g, "").replace(/\s+/g, " ").trim();

type Doc = Record<string, any>;

function toPost(d: Doc): Post {
  const content: string = d.content || d.description || ""; // old posts kept their body in description
  const text = plain(content);
  return {
    id: String(d._id),
    slug: d.slug || String(d._id), // old posts have no slug: their id works as one
    title: d.title,
    summary: d.summary || (text.length > 160 ? text.slice(0, 157) + "..." : text),
    content,
    tags: d.tags ?? [],
    coverImage: d.imageUrl ?? "",
    published: d.published !== false,
    featured: !!d.featured,
    date: new Date(d.publishedAt ?? d.createdAt ?? Date.now()).toISOString(),
    readingMinutes: Math.max(1, Math.round(text.split(" ").length / 220)),
  };
}

function toProject(d: Doc): ProjectItem {
  const tech = Array.isArray(d.techStack)
    ? d.techStack
    : String(d.techStack ?? "").split(",").map((t) => t.trim()).filter(Boolean);
  const oldContent = [d.achieved && `## What it does\n\n${d.achieved}`, d.implementation && `## How it works\n\n${d.implementation}`]
    .filter(Boolean)
    .join("\n\n");
  const url = (u?: string) => (u && !/^https?:\/\/none\/?$/i.test(u) ? u : "");
  return {
    id: String(d._id),
    slug: d.slug || String(d._id),
    name: d.name,
    summary: d.description ?? "",
    content: d.content || oldContent,
    tech,
    liveSite: url(d.liveSite),
    github: url(d.github),
    image: d.imageUrl ?? "",
    featured: !!d.featured,
    published: d.published !== false,
    order: d.order ?? 0,
  };
}

const PUBLIC = { published: { $ne: false } }; // old documents have no "published" field

async function bySlug(model: typeof Blog, slug: string, onlyPublic: boolean) {
  await connectToDatabase();
  const filter = onlyPublic ? PUBLIC : {};
  return (
    (await model.findOne({ slug, ...filter }).lean()) ??
    (isValidObjectId(slug) ? await model.findOne({ _id: slug, ...filter }).lean() : null)
  ) as Doc | null;
}

// ---- public
export async function getPosts(limit?: number): Promise<Post[]> {
  await connectToDatabase();
  const q = Blog.find(PUBLIC).sort({ publishedAt: -1, createdAt: -1 });
  if (limit) q.limit(limit);
  return ((await q.lean()) as Doc[]).map(toPost);
}

export async function getPost(slug: string): Promise<Post | null> {
  const d = await bySlug(Blog, slug, true);
  return d ? toPost(d) : null;
}

export async function getProjects(opts: { featured?: boolean } = {}): Promise<ProjectItem[]> {
  await connectToDatabase();
  const filter = opts.featured ? { ...PUBLIC, featured: true } : PUBLIC;
  const docs = (await Project.find(filter).sort({ order: 1, createdAt: -1 }).lean()) as Doc[];
  return docs.map(toProject);
}

export async function getProject(slug: string): Promise<ProjectItem | null> {
  const d = await bySlug(Project as typeof Blog, slug, true);
  return d ? toProject(d) : null;
}

const toExperience = (d: Doc): Experience => ({
  id: String(d._id),
  kind: d.kind === "education" ? "education" : "work",
  role: d.role,
  org: d.org,
  url: d.url ?? "",
  period: d.period ?? "",
  summary: d.summary ?? "",
  tech: d.tech ?? [],
  order: d.order ?? 0,
});

// work first, then education; each by order (also used by the admin list)
export async function getExperience(): Promise<Experience[]> {
  await connectToDatabase();
  const docs = (await ExperienceModel.find().sort({ order: 1, createdAt: 1 }).lean()) as Doc[];
  return docs.map(toExperience).sort((a, b) => Number(a.kind === "education") - Number(b.kind === "education"));
}

export async function adminGetExperience(id: string): Promise<Experience | null> {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  const d = (await ExperienceModel.findById(id).lean()) as Doc | null;
  return d ? toExperience(d) : null;
}

// ---- admin (drafts included)
export async function adminCounts() {
  await connectToDatabase();
  const [posts, drafts, projects, experience] = await Promise.all([
    Blog.countDocuments(),
    Blog.countDocuments({ published: false }),
    Project.countDocuments(),
    ExperienceModel.countDocuments(),
  ]);
  return { posts, drafts, projects, experience };
}

export async function adminListPosts(): Promise<Post[]> {
  await connectToDatabase();
  return ((await Blog.find().sort({ updatedAt: -1 }).lean()) as Doc[]).map(toPost);
}

export async function adminListProjects(): Promise<ProjectItem[]> {
  await connectToDatabase();
  return ((await Project.find().sort({ order: 1, createdAt: -1 }).lean()) as Doc[]).map(toProject);
}

export async function adminGetPost(id: string): Promise<Post | null> {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  const d = (await Blog.findById(id).lean()) as Doc | null;
  return d ? toPost(d) : null;
}

export async function adminGetProject(id: string): Promise<ProjectItem | null> {
  if (!isValidObjectId(id)) return null;
  await connectToDatabase();
  const d = (await Project.findById(id).lean()) as Doc | null;
  return d ? toProject(d) : null;
}

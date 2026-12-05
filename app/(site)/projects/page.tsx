import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { ProjectCards } from "@/components/Cards";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects", description: "Things I've built." };

export default async function Projects() {
  const projects = await getProjects();
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Projects</h1>
      <p className="mt-2 text-zinc-500">Things I&apos;ve built, at work and on my own.</p>
      <div className="mt-10">
        <ProjectCards projects={projects} />
      </div>
    </>
  );
}

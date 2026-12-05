import Link from "next/link";
import { site } from "@/lib/site";
import { getExperience, getPosts, getProjects } from "@/lib/content";
import { ExperienceList, PostCards, ProjectCards } from "@/components/Cards";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import Landscape from "@/components/Landscape";

export const dynamic = "force-dynamic";

function Section({ title, more, children }: { title: string; more?: { href: string; label: string }; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{title}</h2>
        {more && (
          <Link href={more.href} className="font-sans text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100">
            {more.label} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

const social = "group inline-flex items-center gap-2 text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white";
const underline = "underline decoration-zinc-300 decoration-1 underline-offset-[5px] transition-colors group-hover:decoration-zinc-600 dark:decoration-zinc-700 dark:group-hover:decoration-zinc-400";

export default async function Home() {
  const [posts, projects, experience] = await Promise.all([getPosts(5), getProjects({ featured: true }), getExperience()]);

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,600px)_minmax(0,440px)] lg:justify-between lg:gap-16">
      <div>
        <section>
          <h1 className="text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{site.name}</h1>
          <p className="mt-3 text-xl italic text-zinc-500">{site.title}</p>
          <div className="mt-8 space-y-5 leading-[1.7] text-zinc-800 dark:text-zinc-300">
            {site.intro.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <li><a href={site.links.github} target="_blank" rel="noopener noreferrer" className={social}><GitHubIcon className="h-[18px] w-[18px]" /><span className={underline}>GitHub</span></a></li>
            <li><a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={social}><LinkedInIcon className="h-[18px] w-[18px]" /><span className={underline}>LinkedIn</span></a></li>
            <li><a href={`mailto:${site.links.email}`} className={social}><MailIcon className="h-[18px] w-[18px]" /><span className={underline}>Email</span></a></li>
            <li><a href={site.links.resume} target="_blank" className={social}><FileIcon className="h-[18px] w-[18px]" /><span className={underline}>Resume</span></a></li>
          </ul>
        </section>

        {posts.length > 0 && (
          <Section title="Writing" more={{ href: "/blog", label: "All posts" }}>
            <PostCards posts={posts} />
          </Section>
        )}

        {experience.length > 0 && (
          <Section title="Experience">
            <ExperienceList items={experience} />
          </Section>
        )}

        {projects.length > 0 && (
          <Section title="Projects" more={{ href: "/projects", label: "All projects" }}>
            <ProjectCards projects={projects} />
          </Section>
        )}

      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-8 overflow-hidden rounded-2xl border border-zinc-200 shadow-sm dark:border-zinc-800">
          <Landscape className="block h-[min(800px,calc(100vh-4rem))] w-full dark:brightness-[.85]" />
        </div>
      </aside>
    </div>
  );
}

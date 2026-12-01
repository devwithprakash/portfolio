import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface Project {
  title: string;
  description: string;
  tags: string[];
  href: string;
  repo: string;
}

const projects: Project[] = [
  {
    title: "Recallry",
    description:
      "AI-powered knowledge assistant with advanced RAG, enabling users to chat with their workspace sources and get context-aware answers.",
    tags: ["RAG", "OpenAI", "Pinecone", "TypeScript"],
    href: "https://recallry.prakashjangid.in",
    repo: "https://github.com/devwithprakash/recallry",
  },
  {
    title: "Kanso",
    description:
      "Modern form builder built with a monorepo and tRPC, offering a clean, intuitive interface to create forms with customizable themes.",
    tags: ["Next.js", "PostgreSQL", "TypeScript", "tRPC"],
    href: "https://kanso.prakashjangid.in",
    repo: "https://github.com/devwithprakash/kanso",
  },
  {
    title: "Miraivote",
    description:
      "Real-time polling application built with WebSockets for instant vote updates and seamless user interaction.",
    tags: ["React", "Node.js", "MongoDB", "Socket.IO"],
    href: "https://miraivote.vercel.app",
    repo: "https://github.com/devwithprakash/miraivote",
  },
  {
    title: "Orion",
    description:
      "AI-powered productivity workspace integrating Gmail and Google Calendar to manage emails, schedule events, and chat with an AI agent.",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Corsair"],
    href: "https://orion.prakashjangid.in",
    repo: "https://github.com/devwithprakash/Orion",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="w-full py-6"
      aria-label="Projects section"
    >
      <div className="max-w-2xl mx-auto px-6">
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="text-lg sm:text-xl font-bold font-heading tracking-tight text-neutral-950 dark:text-neutral-50">
            Projects
          </h2>
          <Link
            href="/projects"
            className="text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-100 transition-colors"
          >
            View all →
          </Link>
        </div>

        <div className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
          {projects.map((project) => (
            <article key={project.title} className="group py-4 first:pt-2 last:pb-2">
              <div className="flex items-center justify-between gap-3">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[15px] font-semibold font-heading text-neutral-950 dark:text-neutral-100 hover:underline underline-offset-4 decoration-neutral-400 dark:decoration-neutral-600"
                >
                  {project.title}
                  <ArrowUpRight
                    size={14}
                    className="text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>

                <div className="flex items-center gap-1 shrink-0">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} repository`}
                    className="w-7 h-7 flex items-center justify-center rounded-md text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <FaGithub size={14} />
                  </a>
                </div>
              </div>

              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {project.description}
              </p>

              <p className="mt-2 text-xs font-mono text-neutral-500 dark:text-neutral-500">
                {project.tags.join(" · ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const skillGroups = [
  {
    label: "Languages",
    skills: ["TypeScript", "JavaScript", "SQL"],
  },
  {
    label: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "shadcn/ui"],
  },
  {
    label: "Backend & APIs",
    skills: [
      "Node.js",
      "Express.js",
      "tRPC",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    label: "Databases",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Drizzle",
      "Mongoose",
      "Pinecone",
    ],
  },
  {
    label: "AI",
    skills: ["RAG", "OpenAI"],
  },
  {
    label: "Tools",
    skills: ["Docker", "Git", "GitHub", "Postman", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="w-full py-6" aria-label="Skills section">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-lg sm:text-xl font-bold font-heading tracking-tight text-neutral-950 dark:text-neutral-50 mb-4">
          Skills
        </h2>

        <div className="space-y-3">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4"
            >
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 sm:w-28 shrink-0">
                {group.label}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-neutral-900 text-neutral-50 dark:bg-neutral-100 dark:text-neutral-900 select-none"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

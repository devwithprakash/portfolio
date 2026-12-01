import { ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Web Dev Cohort 2026",
    issuer: "ChaiCode",
    date: "Jul 2026",
    href: "/images/web-dev-cohort.png",
  },
  {
    title: "Gen AI Cohort 2026",
    issuer: "ChaiCode",
    date: "Sep 2026",
    href: "/images/genai-cohort.png",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="w-full py-6"
      aria-label="Certificates section"
    >
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-base font-semibold font-heading tracking-tight text-neutral-950 dark:text-neutral-50 mb-2">
          Certificates
        </h2>

        <div className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
          {certificates.map((cert) => (
            <a
              key={cert.title}
              href={cert.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-2.5 flex items-center justify-between gap-4 text-sm hover:opacity-80 transition-opacity"
            >
              <div className="flex items-baseline gap-2 min-w-0 truncate">
                <span className="font-medium text-neutral-900 dark:text-neutral-100 truncate">
                  {cert.title}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 shrink-0">
                  · {cert.issuer}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0 text-xs text-neutral-500 dark:text-neutral-400">
                <span>{cert.date}</span>
                <ExternalLink
                  size={12}
                  className="text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

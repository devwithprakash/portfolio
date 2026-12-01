import Image from "next/image";
import { Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-14 sm:pt-20 pb-8 w-full"
      aria-label="Hero section"
    >
      <div className="max-w-2xl mx-auto px-6">
        <div className="flex items-center justify-between gap-6">
          <div className="min-w-0 flex-1">
            <h1 className="text-3xl sm:text-5xl font-bold font-heading tracking-tight text-neutral-950 dark:text-neutral-50 leading-[1.1]">
              Hi, I&apos;m Prakash
            </h1>
            <p className="mt-2.5 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-md">
              Building scalable full-stack systems and AI-powered web apps.
            </p>
            <a
              href="mailto:prakashjangid7357@gmail.com"
              className="mt-3.5 inline-flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <Mail size={15} className="shrink-0" />
              <span>prakashjangid7357@gmail.com</span>
            </a>
          </div>

          <div className="shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 ring-1 ring-neutral-200 dark:ring-neutral-800">
              <Image
                src="/me.jpeg"
                alt="Prakash Jangid"
                width={112}
                height={112}
                className="w-full h-full object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-lg sm:text-xl font-bold font-heading tracking-tight text-neutral-950 dark:text-neutral-50 mb-2.5">
            About
          </h2>
          <p className="text-sm sm:text-[15px] text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Full-Stack &amp; Backend Engineer from Rajasthan, India, passionate
            about clean architecture and intuitive user experiences. Currently
            building{" "}
            <a
              href="https://recallry.prakashjangid.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-900 dark:text-neutral-100 underline underline-offset-4 decoration-neutral-400 dark:decoration-neutral-600 hover:decoration-neutral-900 dark:hover:decoration-neutral-100 transition-colors"
            >
              Recallry
            </a>
            , an AI-powered knowledge assistant with RAG. I specialise in
            TypeScript, React, Next.js, Node.js, and PostgreSQL.
          </p>
        </div>
      </div>
    </section>
  );
}

import Hero from "@/components/landing/hero";
import Skills from "@/components/landing/skills";
import Projects from "@/components/landing/projects";
import GithubContributions from "@/components/landing/github";
import Certificates from "@/components/landing/certificates";
import FloatingDock from "@/components/landing/floating-dock";
import BlurFade from "@/components/landing/blur-fade";

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0a0a0a] pb-24 transition-colors">
      <BlurFade delay={0.1}>
        <Hero />
      </BlurFade>
      <BlurFade delay={0.3}>
        <Skills />
      </BlurFade>
      <BlurFade delay={0.5}>
        <Projects />
      </BlurFade>
      <BlurFade delay={0.7}>
        <GithubContributions />
      </BlurFade>
      <BlurFade delay={0.9}>
        <Certificates />
      </BlurFade>
      <FloatingDock />
    </main>
  );
}

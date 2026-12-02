"use client";

import { GitHubCalendar } from "react-github-calendar";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const GITHUB_USERNAME = "devwithprakash";

const darkTheme = {
  light: ["#171717", "#404040", "#737373", "#a3a3a3", "#f5f5f5"],
  dark: ["#171717", "#404040", "#737373", "#a3a3a3", "#f5f5f5"],
};

const lightTheme = {
  light: ["#efefef", "#b4b4b4", "#737373", "#404040", "#171717"],
  dark: ["#efefef", "#b4b4b4", "#737373", "#404040", "#171717"],
};

const emptySubscribe = () => () => {};

export default function GithubContributions() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const isDark = resolvedTheme === "dark";

  return (
    <section
      id="github"
      className="w-full py-6"
      aria-label="GitHub contributions section"
    >
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-lg sm:text-xl font-bold font-heading tracking-tight text-neutral-950 dark:text-neutral-50">
          Proof of curiosity
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5 mb-4">
          A little look at what I&apos;ve been building, fixing and exploring
        </p>

        <div className="github-calendar-wrap w-full no-scrollbar min-h-[130px] text-neutral-700 dark:text-neutral-300">
          {mounted && (
            <GitHubCalendar
              username={GITHUB_USERNAME}
              theme={isDark ? darkTheme : lightTheme}
              colorScheme={isDark ? "dark" : "light"}
              blockSize={10}
              blockMargin={3}
              fontSize={12}
              labels={{ totalCount: "{{count}} contributions in the last year" }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

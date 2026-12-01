"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Home, FileText, Sun, Moon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { ReactNode } from "react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/devwithprakash",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/devwithprakash",
    icon: FaLinkedin,
  },
  {
    label: "X",
    href: "https://x.com/risewithprakash",
    icon: FaXTwitter,
  },
  {
    label: "Resume",
    href: "/my-resume.pdf",
    icon: FileText,
  },
];

const emptySubscribe = () => () => {};

interface DockItemProps {
  mouseX: MotionValue<number>;
  label: string;
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
}

function DockItem({
  mouseX,
  label,
  children,
  href,
  external,
  onClick,
}: DockItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-100, 0, 100], [36, 46, 36]);
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 180,
    damping: 14,
  });

  const inner = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-center rounded-full text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-900 dark:bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-50 dark:text-neutral-900 shadow-sm"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
      {children}
    </motion.div>
  );

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
      >
        {inner}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} aria-label={label}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="cursor-pointer"
    >
      {inner}
    </button>
  );
}

export default function FloatingDock() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const mouseX = useMotionValue(Infinity);

  const isDark = resolvedTheme === "dark";
  const themeLabel = mounted ? (isDark ? "Light mode" : "Dark mode") : "Theme";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        delay: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50"
    >
      <nav
        aria-label="Primary dock navigation"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-center h-14 gap-1 px-2.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.45)]"
      >
        <DockItem mouseX={mouseX} label="Home" href="/">
          <Home size={16} />
        </DockItem>

        <span
          aria-hidden="true"
          className="self-center h-5 w-px bg-neutral-200 dark:bg-neutral-800 mx-0.5"
        />

        {socialLinks.map(({ label, href, icon: Icon }) => (
          <DockItem
            key={label}
            mouseX={mouseX}
            label={label}
            href={href}
            external
          >
            <Icon size={16} />
          </DockItem>
        ))}

        <span
          aria-hidden="true"
          className="self-center h-5 w-px bg-neutral-200 dark:bg-neutral-800 mx-0.5"
        />

        <DockItem
          mouseX={mouseX}
          label={themeLabel}
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          {mounted ? (
            isDark ? (
              <Sun size={16} />
            ) : (
              <Moon size={16} />
            )
          ) : (
            <span className="w-4 h-4" />
          )}
        </DockItem>
      </nav>
    </motion.div>
  );
}

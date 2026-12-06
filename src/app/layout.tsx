import type { Metadata } from "next";
import {
  Caveat,
  Geist,
  Geist_Mono,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const logoFont = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-logo",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.prakashjangid.in"),

  verification: {
    google: "8pEOD20ro-b_tPryztY8owbMuUIR_-A8wKk2Bq1u7WM",
  },

  title: "Prakash Jangid — Full Stack Web Developer",

  description:
    "Portfolio of Prakash Jangid, a Backend Engineer from Rajasthan, India. Building scalable web applications with clean architecture.",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${logoFont.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-[#0a0a0a] text-neutral-950 dark:text-neutral-50 transition-colors">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

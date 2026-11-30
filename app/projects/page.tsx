import type { Metadata } from "next";
import Link from "next/link";
import { ProjectsBrowser } from "@/components/projects-browser";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Projects | Justine Nicolao",
  description:
    "Open-source contributions, personal builds and client websites by Justine Nicolao, each with a link to the source or the live site.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-100 dark:bg-slate-950 px-4 pt-2 transition-colors duration-500">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-start justify-between gap-4 mt-5 mb-6">
          <div>
            <Link
              href="/"
              className="text-sm font-medium text-indigo-700 dark:text-indigo-400 underline-offset-4 hover:underline font-sans transition-colors duration-200"
            >
              <span aria-hidden="true">←</span> Justine Nicolao
            </Link>
            <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight md:tracking-normal leading-tight text-slate-950 dark:text-slate-50 transition-colors duration-500 font-sans">
              Projects
            </h1>
            <p className="mt-2 max-w-2xl text-sm md:text-base leading-relaxed text-slate-700 dark:text-slate-300 transition-colors duration-500 font-sans">
              Open-source contributions, personal builds and client websites,
              each with a link to the source or the live site.
            </p>
          </div>
          <ThemeToggle />
        </div>

        <ProjectsBrowser />

        <div className="py-6">
          <p className="text-center text-sm text-gray-800 dark:text-gray-300 transition-colors duration-300">
            &copy; {new Date().getFullYear()} • Justine Nicolao • All Rights
            Reserved
          </p>
        </div>
      </div>
    </main>
  );
}

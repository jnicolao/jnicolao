"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { projectCategories, projects } from "@/lib/projects";

const filters = ["All", ...projectCategories] as const;
type Filter = (typeof filters)[number];

const inCategory = (filter: Filter) =>
  filter === "All"
    ? projects
    : projects.filter((project) => project.category === filter);

export function ProjectsBrowser() {
  const [active, setActive] = useState<Filter>("All");
  const visible = inCategory(active);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-6 flex gap-1 overflow-x-auto border-b border-slate-200 dark:border-slate-800 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className="shrink-0 border-b-2 border-transparent px-3 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white aria-pressed:border-indigo-600 dark:aria-pressed:border-indigo-400 aria-pressed:text-slate-950 dark:aria-pressed:text-white font-sans transition-colors duration-200"
          >
            {filter}
            <span className="ml-1.5 text-xs font-normal text-slate-600 dark:text-slate-400">
              {inCategory(filter).length}
            </span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li key={project.title}>
            <ProjectCard {...project} headingLevel="h2" eager={index < 3} />
          </li>
        ))}
      </ul>
    </>
  );
}

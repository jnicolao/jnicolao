import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="mb-8">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white font-sans transition-colors duration-500">
          Selected Work
        </h2>
        <Link
          href="/projects"
          className="text-sm font-medium text-indigo-700 dark:text-indigo-400 underline-offset-4 hover:underline font-sans transition-colors duration-200"
        >
          All projects <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <ProjectCard
              key={project.title}
              {...project}
              description={project.description.slice(0, 1)}
            />
          ))}
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github, Play } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/lib/projects";

// One colour per technology. Every shade keeps white text above 4.5:1.
const chipColors: Record<string, string> = {
  "Next.js": "bg-slate-950 text-white dark:bg-white dark:text-slate-950",
  React: "bg-sky-700",
  TypeScript: "bg-blue-700",
  "Tailwind CSS": "bg-cyan-700",
  Supabase: "bg-emerald-700",
  Zod: "bg-indigo-700",
  Vitest: "bg-lime-700",
  Vite: "bg-purple-700",
  Express: "bg-stone-600",
  Nodemailer: "bg-green-700",
  Recharts: "bg-red-700",
  "Framer Motion": "bg-pink-700",
  PostgreSQL: "bg-blue-800",
  pgvector: "bg-sky-800",
  Python: "bg-amber-700",
  FastAPI: "bg-teal-700",
  Pillow: "bg-rose-700",
  Ollama: "bg-zinc-600",
  Whisper: "bg-orange-700",
  Qwen3: "bg-violet-700",
  Kokoro: "bg-fuchsia-700",
  "bge-m3": "bg-yellow-700",
};

const button =
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-semibold bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-200 dark:text-slate-950 dark:hover:bg-slate-300 transition-colors duration-200";

function StackChips({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {stack.map((item) => (
        <li
          key={item}
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white font-sans ${chipColors[item] ?? "bg-slate-600"}`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({
  title,
  live,
  repo,
}: Pick<Project, "title" | "live" | "repo">) {
  return (
    <div className="grid grid-cols-2 gap-2 font-sans">
      {live && (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live site for ${title}`}
          className={`${button} ${repo ? "" : "col-span-2"}`}
        >
          Live site
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
      {repo && (
        <a
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Source code for ${title} on GitHub`}
          className={`${button} ${live ? "" : "col-span-2"}`}
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          Source
        </a>
      )}
    </div>
  );
}

interface ProjectCardProps extends Project {
  headingLevel?: "h2" | "h3";
  // For cards visible on first paint: skip lazy loading.
  eager?: boolean;
}

export function ProjectCard({
  title,
  description,
  stack,
  image,
  video,
  repo,
  live,
  headingLevel: Heading = "h3",
  eager = false,
}: ProjectCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // The recording plays on hover or keyboard focus, never on touch screens
  // and never for visitors who asked for reduced motion.
  const play = () => {
    const el = videoRef.current;
    const allowed = window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!el || !allowed) return;
    el.play()
      .then(() => setPlaying(true))
      .catch(() => {});
  };
  const stop = () => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
    setPlaying(false);
  };

  return (
    <Card
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) stop();
      }}
      className="group flex h-full flex-col overflow-hidden bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-none transition-colors duration-300"
    >
      {image && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
          />
          {video && (
            <>
              <video
                ref={videoRef}
                src={video}
                muted
                loop
                playsInline
                preload="none"
                tabIndex={-1}
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
              />
              <span
                aria-hidden="true"
                className={`absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/80 text-white transition-opacity duration-300 [@media(hover:none)]:hidden motion-reduce:hidden ${playing ? "opacity-0" : "opacity-100"}`}
              >
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
            </>
          )}
        </div>
      )}

      <CardContent className="flex flex-1 flex-col p-6">
        <Heading className="text-xl font-semibold tracking-tight text-slate-950 dark:text-white font-sans">
          {title}
        </Heading>

        <div className="mt-3">
          <StackChips stack={stack} />
        </div>

        <div className="mt-4 mb-5 space-y-2 text-sm leading-snug text-slate-700 dark:text-slate-300 font-sans">
          {description.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-auto">
          <ProjectLinks title={title} live={live} repo={repo} />
        </div>
      </CardContent>
    </Card>
  );
}

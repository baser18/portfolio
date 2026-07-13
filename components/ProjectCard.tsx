import Link from "next/link";
import type { Project } from "@/content/types";
import StatusBadge from "./StatusBadge";

/** Compact project summary used on the home page. */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-900/20">
      {/* Subtle gradient glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(400px at 50% 0%, rgba(139,92,246,0.06), transparent 70%)",
        }}
      />

      <div className="relative flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>
        <StatusBadge status={project.status} />
      </div>

      <p className="relative mt-2.5 text-sm leading-relaxed text-muted">
        {project.summary}
      </p>

      <ul
        className="relative mt-4 flex flex-wrap gap-1.5"
        aria-label="Technologies"
      >
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-violet-500/20 bg-violet-500/5 px-2.5 py-0.5 text-xs text-violet-300/80"
          >
            {tag}
          </li>
        ))}
      </ul>

      <Link
        href={`/projects#${project.slug}`}
        className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
      >
        Read case study
        <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5">
          →
        </span>
        <span className="sr-only"> for {project.name}</span>
      </Link>
    </article>
  );
}

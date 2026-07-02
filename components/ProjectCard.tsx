import Link from "next/link";
import type { Project } from "@/content/types";
import StatusBadge from "./StatusBadge";

/** Compact project summary used on the home page. */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold tracking-tight">{project.name}</h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-2 text-sm text-muted">{project.summary}</p>
      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded border border-border px-2 py-0.5 text-xs text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>
      <Link
        href={`/projects#${project.slug}`}
        className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
      >
        Read the case study<span className="sr-only"> for {project.name}</span>{" "}
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

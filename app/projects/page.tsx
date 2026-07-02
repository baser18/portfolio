import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import StatusBadge from "@/components/StatusBadge";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies of projects I've built, and what I learned from each.",
};

export default function ProjectsPage() {
  return (
    <Container className="space-y-12">
      <header className="space-y-3">
        <SectionHeading as="h1">Projects</SectionHeading>
        <p className="max-w-2xl text-muted">
          A few things I&apos;ve built, written up as short case studies — the
          problem, the decisions I made, and what I took away. These repositories
          are private, so they&apos;re available on request.
        </p>
      </header>

      <div className="space-y-12">
        {projects.map((project) => (
          <article
            key={project.slug}
            id={project.slug}
            className="scroll-mt-24 space-y-5 border-t border-border pt-10 first:border-t-0 first:pt-0"
          >
            <div className="flex flex-wrap items-center gap-3">
              <SectionHeading as="h2">{project.name}</SectionHeading>
              <StatusBadge status={project.status} />
            </div>

            <p className="max-w-2xl text-muted">{project.description}</p>

            {/* Screenshot placeholder — swap in an image under /public later. */}
            <div
              className="flex aspect-[16/9] w-full items-center justify-center rounded-lg border border-dashed border-border bg-card text-sm text-muted"
              role="img"
              aria-label={project.imageAlt}
            >
              Screenshot coming soon
            </div>

            <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded border border-border px-2 py-0.5 text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {project.caseStudy && (
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold">The problem</h3>
                  <p className="text-sm text-muted">
                    {project.caseStudy.problem}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold">Decisions</h3>
                  <ul className="space-y-1.5 text-sm text-muted">
                    {project.caseStudy.decisions.map((decision) => (
                      <li key={decision}>{decision}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold">What I learned</h3>
                  <p className="text-sm text-muted">
                    {project.caseStudy.learned}
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {project.links.length > 0 ? (
                <ul className="flex flex-wrap items-center gap-4">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-accent hover:underline"
                      >
                        {link.label}{" "}
                        <span aria-hidden="true">↗</span>
                      </a>
                      {link.note && (
                        <span className="block text-xs text-muted">
                          {link.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : null}
              <p className="text-xs text-muted">
                Source code: private repository — available on request.
              </p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}

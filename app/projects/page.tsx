import type { Metadata } from "next";
import Image from "next/image";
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
    <Container className="space-y-16">
      <header className="space-y-4">
        <SectionHeading as="h1" gradient>
          Projects
        </SectionHeading>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          A few things I&apos;ve built, written up as short case studies: the
          problem, the decisions I made, and what I took away. Repositories are
          private and available on request.
        </p>
      </header>

      <div className="space-y-16">
        {projects.map((project) => (
          <article
            key={project.slug}
            id={project.slug}
            className="scroll-mt-24 space-y-6"
          >
            {/* Divider line with gradient */}
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-violet-500/30 via-border to-transparent"
            />

            <div className="flex flex-wrap items-center gap-3">
              <SectionHeading as="h2">{project.name}</SectionHeading>
              <StatusBadge status={project.status} />
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-muted">
              {project.description}
            </p>

            {project.image ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 42rem"
                  placeholder="blur"
                  className="object-cover"
                />
              </div>
            ) : (
              /* Screenshot placeholder until a real image is added */
              <div
                className="flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-dashed border-border bg-card text-sm text-muted"
                role="img"
                aria-label={project.imageAlt}
              >
                Screenshot coming soon
              </div>
            )}

            {/* Tags */}
            <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-violet-500/20 bg-violet-500/5 px-3 py-0.5 text-xs text-violet-300/80"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {/* Case study grid */}
            {project.caseStudy && (
              <div className="grid gap-6 rounded-xl border border-border bg-card p-6 sm:grid-cols-3">
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
                    The problem
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {project.caseStudy.problem}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
                    Decisions
                  </h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-muted">
                    {project.caseStudy.decisions.map((decision) => (
                      <li key={decision} className="flex gap-2">
                        <span aria-hidden="true" className="mt-1 text-violet-500">▸</span>
                        {decision}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
                    What I learned
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {project.caseStudy.learned}
                  </p>
                </div>
              </div>
            )}

            {/* Links */}
            <div className="space-y-2">
              {project.links.length > 0 && (
                <ul className="flex flex-wrap items-center gap-4">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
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
              )}
              <p className="text-xs text-muted">
                Source code: private repository, available on request.
              </p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  );
}

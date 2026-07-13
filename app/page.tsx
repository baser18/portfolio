import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";
import SkillList from "@/components/SkillList";
import { profile, skillGroups, socials } from "@/content/profile";
import { featuredProjects } from "@/content/projects";

export default function Home() {
  const github = socials.find((s) => s.label === "GitHub");

  return (
    <div className="space-y-32">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="relative py-8 sm:py-16"
      >
        <Container className="space-y-8">
          {/* Eyebrow */}
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-300">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-violet-400"
            />
            {profile.role} · {profile.location}
          </p>

          {/* Headline */}
          <SectionHeading as="h1" gradient>
            <span id="hero-heading">{profile.tagline}</span>
          </SectionHeading>

          {/* Intro */}
          <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted">
            {profile.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/projects">View my work</Button>
            {github && (
              <Button href={github.href} variant="secondary" external>
                GitHub ↗
              </Button>
            )}
          </div>
        </Container>
      </section>

      {/* ── Featured projects ────────────────────────────────────── */}
      <section aria-labelledby="projects-heading">
        <Container className="space-y-8">
          <div className="flex items-baseline justify-between gap-4">
            <SectionHeading>
              <span id="projects-heading">Featured projects</span>
            </SectionHeading>
            <Link
              href="/projects"
              className="text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
            >
              All projects <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* ── Skills ───────────────────────────────────────────────── */}
      <section aria-labelledby="skills-heading">
        <Container className="space-y-8">
          {/* Section label */}
          <div className="flex items-center gap-4">
            <SectionHeading>
              <span id="skills-heading">Skills</span>
            </SectionHeading>
            <div
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-border to-transparent"
            />
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 text-xs">
            {(
              [
                { label: "Confident", cls: "border-violet-500/30 bg-violet-500/10 text-violet-300" },
                { label: "Working knowledge", cls: "border-blue-500/30 bg-blue-500/10 text-blue-300" },
                { label: "Learning", cls: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300" },
              ] as const
            ).map(({ label, cls }) => (
              <span
                key={label}
                className={`rounded-full border px-2.5 py-0.5 font-medium ${cls}`}
              >
                {label}
              </span>
            ))}
          </div>

          <SkillList groups={skillGroups} />
        </Container>
      </section>
    </div>
  );
}

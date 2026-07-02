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
    <Container className="space-y-20">
      {/* Hero */}
      <section aria-labelledby="hero-heading" className="space-y-5">
        <p className="text-sm font-medium text-accent">
          {profile.role} · {profile.location}
        </p>
        <SectionHeading as="h1">
          <span id="hero-heading">{profile.tagline}</span>
        </SectionHeading>
        <div className="max-w-2xl space-y-4 text-muted">
          {profile.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button href="/projects">View my work</Button>
          {github && (
            <Button href={github.href} variant="secondary" external>
              GitHub
            </Button>
          )}
        </div>
      </section>

      {/* Featured projects */}
      <section aria-labelledby="projects-heading" className="space-y-6">
        <div className="flex items-baseline justify-between gap-4">
          <SectionHeading>
            <span id="projects-heading">Featured projects</span>
          </SectionHeading>
          <Link
            href="/projects"
            className="text-sm font-medium text-accent hover:underline"
          >
            All projects <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-heading" className="space-y-6">
        <SectionHeading>
          <span id="skills-heading">Skills</span>
        </SectionHeading>
        <SkillList groups={skillGroups} />
      </section>
    </Container>
  );
}

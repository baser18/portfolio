import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import SkillList from "@/components/SkillList";
import Button from "@/components/Button";
import { profile, skillGroups, aiPractices } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name} — background, skills, and how I use AI in my work.`,
};

export default function AboutPage() {
  return (
    <Container className="space-y-16">
      <header className="space-y-5">
        <SectionHeading as="h1">About me</SectionHeading>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          {/* Photo placeholder — swap in a headshot under /public later. */}
          <div
            className="flex h-28 w-28 flex-none items-center justify-center rounded-full border border-dashed border-border bg-card text-xs text-muted"
            role="img"
            aria-label={`Placeholder for a photo of ${profile.name}`}
          >
            Photo soon
          </div>
          <div className="max-w-2xl space-y-4 text-muted">
            {profile.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>
        {profile.cvAvailable ? (
          <Button href="/basiru-andrew-cv.pdf" variant="secondary" external>
            Download CV (PDF)
          </Button>
        ) : (
          <p className="text-sm text-muted">CV available on request.</p>
        )}
      </header>

      <section aria-labelledby="skills-heading" className="space-y-6">
        <SectionHeading>
          <span id="skills-heading">Skills</span>
        </SectionHeading>
        <SkillList groups={skillGroups} />
      </section>

      <section aria-labelledby="ai-heading" className="space-y-6">
        <SectionHeading>
          <span id="ai-heading">How I use AI in my work</span>
        </SectionHeading>
        <p className="max-w-2xl text-muted">
          I treat AI as a tool for understanding, not a shortcut around it. Here
          is what that actually looks like day to day — the emphasis is on
          judgement and owning my decisions.
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {aiPractices.map((practice) => (
            <div
              key={practice.title}
              className="rounded-lg border border-border bg-card p-5"
            >
              <h3 className="font-semibold">{practice.title}</h3>
              <p className="mt-2 text-sm text-muted">{practice.body}</p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import SkillList from "@/components/SkillList";
import Button from "@/components/Button";
import { profile, skillGroups, aiPractices } from "@/content/profile";
import photo from "@/content/images/basHeadshoot.jpg"

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}: background, skills, and how I use AI in my work.`,
};

export default function AboutPage() {
  return (
    <Container className="space-y-20">
      {/* ── Header ───────────────────────────────────────────────── */}
      <header className="space-y-6">
        <SectionHeading as="h1" gradient>
          About me
        </SectionHeading>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
          {photo ? (
            <div className="relative h-60 w-60 flex-none overflow-hidden rounded-2xl border border-violet-500/30">
              <Image
                src={photo}
                alt={`Photo of ${profile.name}`}
                fill
                sizes="15rem"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          ) : (
            /* Photo placeholder until a headshot is added */
            <div
              className="flex h-28 w-28 flex-none items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-xs text-violet-300"
              role="img"
              aria-label={`Placeholder for a photo of ${profile.name}`}
            >
              Photo soon
            </div>
          )}
          <div className="max-w-2xl space-y-4 text-base leading-relaxed text-muted">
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

      {/* ── Skills ───────────────────────────────────────────────── */}
      <section aria-labelledby="skills-heading" className="space-y-8">
        <div className="flex items-center gap-4">
          <SectionHeading>
            <span id="skills-heading">Skills</span>
          </SectionHeading>
          <div
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-border to-transparent"
          />
        </div>
        <SkillList groups={skillGroups} />
      </section>

      {/* ── AI practices ─────────────────────────────────────────── */}
      <section aria-labelledby="ai-heading" className="space-y-8">
        <div className="flex items-center gap-4">
          <SectionHeading>
            <span id="ai-heading">How I use AI in my work</span>
          </SectionHeading>
          <div
            aria-hidden="true"
            className="h-px flex-1 bg-gradient-to-r from-border to-transparent"
          />
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-muted">
          I treat AI as a tool for understanding, not a shortcut around it.
          Here&apos;s what that actually looks like day to day, with the emphasis
          on judgement and owning my decisions.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aiPractices.map((practice) => (
            <div
              key={practice.title}
              className="group rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-900/20"
            >
              <h3 className="font-semibold text-foreground">{practice.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {practice.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}

import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "How I built this",
  description:
    "The engineering behind this site: stack choices, accessibility, testing, CI/CD, and the decisions and trade-offs along the way.",
};

function Entry({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3 border-t border-border pt-8 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
      <div className="max-w-2xl space-y-3 text-muted">{children}</div>
    </section>
  );
}

export default function ColophonPage() {
  return (
    <Container className="space-y-10">
      <header className="space-y-3">
        <SectionHeading as="h1">How I built this</SectionHeading>
        <p className="max-w-2xl text-muted">
          This page is deliberate: a portfolio should show how you think, not
          just what you shipped. Here are the choices behind this site, the
          trade-offs I weighed, and the problems I hit along the way.
        </p>
      </header>

      <div className="space-y-8">
        <Entry heading="The stack, and why">
          <p>
            Built with <strong>Next.js (App Router) and TypeScript</strong>,
            styled with <strong>Tailwind CSS</strong>, deployed on{" "}
            <strong>Vercel</strong>. A portfolio is mostly content, so I lean on
            Next.js static rendering to keep it fast, and reserve client-side
            JavaScript for the few pieces that need it (like highlighting the
            current nav item).
          </p>
          <p>
            I chose TypeScript because even on a small project, types make
            refactors safer and document intent. The site&apos;s content lives in
            typed data files rather than being hard-coded into components — a
            small &quot;configuration-driven&quot; pattern that keeps content and
            presentation separate.
          </p>
        </Entry>

        <Entry heading="Accessibility (WCAG 2.2 AA)">
          <p>
            I built this to be usable by everyone, and to prove I take
            accessibility seriously. That meant semantic landmarks, a single{" "}
            <code>h1</code> per page, a skip-to-content link, visible keyboard
            focus styles, colour contrast checked against AA, and respecting{" "}
            <code>prefers-reduced-motion</code>.
          </p>
          <p>
            To stop accessibility slipping over time, <code>eslint-plugin-jsx-a11y</code>{" "}
            runs in CI — so an inaccessible pattern fails the build rather than
            reaching production.
          </p>
        </Entry>

        <Entry heading="Testing and CI/CD">
          <p>
            Every push and pull request runs a GitHub Actions pipeline: ESLint
            (including accessibility rules), a TypeScript type-check, a
            production build, and a Playwright end-to-end test that loads the
            site and checks navigation works. Vercel adds a preview deployment
            for each pull request.
          </p>
          <p>
            It&apos;s a small pipeline for a small site — but it&apos;s the same
            shape as a real team&apos;s workflow, and it means I never merge
            something that doesn&apos;t build, type-check, or pass its tests.
          </p>
        </Entry>

        <Entry heading="Git workflow">
          <p>
            I work in feature branches and merge via pull requests with clear
            descriptions, using{" "}
            <a
              href="https://www.conventionalcommits.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              Conventional Commits
            </a>{" "}
            (<code>feat:</code>, <code>fix:</code>, <code>docs:</code>). The
            history is meant to read like a story someone could follow.
          </p>
        </Entry>

        <Entry heading="A real decision: private projects">
          <p>
            My featured projects have private repositories — one of them, a
            wedding RSVP site, is live and handles real guests&apos; personal
            details. Rather than make those public just to look impressive, I
            present them as case studies and keep the source private, available
            on request.
          </p>
          <p>
            I&apos;d rather demonstrate that I understand why you don&apos;t
            expose production systems and user data than tick a box. Respecting
            that boundary is part of being trustworthy on a team.
          </p>
        </Entry>

        <Entry heading="How AI fitted in">
          <p>
            I used AI while building this — to explain unfamiliar Next.js 16
            behaviour, to talk through structure, and as a second pair of eyes on
            accessibility. I verified its suggestions against the official docs
            and rejected anything I couldn&apos;t explain. There&apos;s more on
            how I work with AI on the{" "}
            <a href="/about" className="text-accent hover:underline">
              about page
            </a>
            .
          </p>
        </Entry>
      </div>
    </Container>
  );
}

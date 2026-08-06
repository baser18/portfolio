import type { StaticImageData } from "next/image";
import type { AiPractice, SkillGroup, SocialLink } from "./types";

// TODO(basiru): tweak the copy, tagline, and skill levels below so they read
// exactly the way you'd say them in an interview. Everything here is honest and
// editable — this file is the single source of truth for the "about" content.

export const profile = {
  name: "Basiru Andrew",
  role: "Junior Software Developer",
  location: "United Kingdom",
  tagline:
    "Junior developer building fast, accessible web apps.",
  // Shown in the hero and about page. Keep it true to how you actually work.
  intro: [
    "I'm a UK-based junior developer focused on building web applications that are fast and accessible. A lot of my attention goes into the things users never really notice, like semantic markup, keyboard support, and sensible loading states, because that's what makes an app pleasant to actually use.",
    "I'm comfortable in TypeScript and like picking up new tools by building real things with them. I'm looking for a junior or mid role on a team I can learn from and contribute to.",
  ],
  // Public, safe contact. Update the email when you're ready to publish one.
  email: "", // TODO(basiru): add a contact email you're happy to make public.
  cvAvailable: false, // flip to true once you add public/basiru-andrew-cv.pdf
} as const;

// Headshot for the about page. Drop a file in content/images/ and wire it up:
//   import headshot from "./images/headshot.jpg";
//   export const photo: StaticImageData | null = headshot;
// Next.js optimises the import and generates a blur placeholder automatically.
// Leave it null and an accessible placeholder is shown instead.
export const photo: StaticImageData | null = null;

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/baser18" },
  // TODO(basiru): add LinkedIn / others when ready.
];

// Honest levelling — "confident" = used across projects, "working" = have
// shipped with it, "learning" = actively getting better at it.
export const skillGroups: SkillGroup[] = [
  {
    heading: "Building with",
    skills: [
      { name: "TypeScript", level: "confident" },
      { name: "JavaScript", level: "confident" },
      { name: "React", level: "working" },
      { name: "HTML", level: "working" },
      { name: "CSS / Tailwind", level: "working" },
      { name: "Git & GitHub", level: "working" },
    ],
  },
  {
    heading: "Also worked with",
    skills: [
      { name: "Java", level: "working" },
      { name: "Test automation", level: "working" },
      { name: "Node.js", level: "learning" },
    ],
  },
  {
    heading: "Currently learning",
    skills: [
      { name: "Next.js", level: "learning" },
      { name: "Web accessibility (WCAG)", level: "learning" },
      { name: "Automated testing (Playwright)", level: "learning" },
    ],
  },
];

// The differentiator: how AI actually fits into the work — framed to show
// judgement and ownership, not dependence.
export const aiPractices: AiPractice[] = [
  {
    title: "Understanding, not copying",
    body: "I use AI to explain unfamiliar concepts, like the boundary between Server and Client Components in Next.js, then check it against the official docs before deciding how to apply it.",
  },
  {
    title: "Debugging by reasoning",
    body: "When a test failed intermittently, I used AI as a thinking partner to reason about async render timing, which led me to replace a fixed delay with an explicit wait-for-element.",
  },
  {
    title: "Architecture as a rubber duck",
    body: "I talk trade-offs through with AI, like weighing React Context against a state library, but the decision is mine and I can explain why I made it.",
  },
  {
    title: "Learning faster",
    body: "When picking up something new, I ask AI for worked examples, adapt them, then re-explain the idea in my own words to check I actually understand it.",
  },
  {
    title: "A second pair of eyes",
    body: "I ask AI to critique my components for accessibility and readability, then decide deliberately which suggestions to accept and which to reject.",
  },
  {
    title: "The guardrail",
    body: "I don't merge code I can't explain. AI speeds up my understanding, it doesn't replace it. I check things against the docs, test them, and drop anything I don't fully grasp.",
  },
];

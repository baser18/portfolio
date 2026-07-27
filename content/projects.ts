import type { Project } from "./types";

// To add a screenshot: drop the file in content/images/, import it here, and
// set it as the project's `image` (replacing null). Next.js optimises it and
// generates a blur placeholder from the static import:
//   import getfivesShot from "./images/getfives.png";
//   ... image: getfivesShot,

// TODO(basiru): the case-study copy below is an honest starting draft based on
// what you told me. Edit it so every line is something you can confidently walk
// an interviewer through — these are YOUR talking points.
//
// All three repos are private, so we don't link source code. Each is marked
// "private — available on request", which is a normal and professional stance.

export const projects: Project[] = [
  {
    slug: "getfives",
    name: "GetFives",
    summary:
      "A cross-platform mobile app that connects basketball players with local pickup games.",
    description:
      "GetFives helps players find and organise pickup basketball nearby. It's a work in progress and the most ambitious thing I've built, because it means designing a whole product with a real data model rather than a single page.",
    status: "in-development",
    tags: ["TypeScript", "Mobile", "Cross-platform"],
    repoAccess: "private-on-request",
    links: [],
    featured: true,
    image: null,
    imageAlt: "GetFives app — screenshots coming soon.",
    caseStudy: {
      problem:
        "Pickup basketball is hard to organise: games come together over scattered group chats, and it's tough to know who's playing or where. I wanted a single place to find and join local games.",
      decisions: [
        "Built cross-platform so one codebase serves both iOS and Android, keeping a solo project maintainable.",
        "Used TypeScript for safer refactors as the app's data model grew.",
        "Started from the core user journey (find a game, join a game) before adding anything else.",
      ],
      learned:
        "Scoping a real product is harder than building features. Deciding what to leave out of the first version was the most valuable skill I practised here.",
    },
  },
  {
    slug: "big-bas-media",
    name: "Big Bas Media",
    summary: "A media portfolio website showcasing creative work.",
    description:
      "A live website presenting media and creative work in a clean, fast, mobile-friendly layout. It's real, shipped work that people visit today.",
    status: "live",
    tags: ["JavaScript", "Web", "Responsive"],
    repoAccess: "private-on-request",
    links: [
      { label: "Visit live site", href: "https://bigbasmedia.com/" },
    ],
    featured: true,
    image: null,
    imageAlt: "Big Bas Media website — screenshot coming soon.",
    caseStudy: {
      problem:
        "The work needed a professional home online: something quick to load, easy to browse on a phone, and simple to keep updated.",
      decisions: [
        "Kept the front end lightweight so the site loads fast on mobile connections.",
        "Prioritised a clear, responsive layout over heavy visual effects.",
      ],
      learned:
        "Shipping and maintaining a site that real people visit is different from a practice project. When someone actually relies on it, small changes have real consequences.",
    },
  },
  {
    slug: "wedding-rsvp",
    name: "Wedding RSVP",
    summary:
      "A premium, configuration-driven RSVP website built for a real wedding.",
    description:
      "A polished RSVP site for a real Indian wedding, in active use by actual guests. It's configuration-driven: the couple's details, events, and content are defined in data, so the site can be adapted without rewriting code.",
    status: "case-study",
    tags: ["TypeScript", "Web", "Configuration-driven"],
    repoAccess: "private-on-request",
    links: [
      {
        label: "View live site",
        href: "https://rajanreena2026.co.uk/",
        note: "Live production site in real use, so please don't submit the RSVP form.",
      },
    ],
    featured: true,
    image: null,
    imageAlt: "Indian Wedding RSVP website — screenshot coming soon.",
    caseStudy: {
      problem:
        "The couple needed an elegant way to collect RSVPs across multiple events, that felt premium and worked flawlessly for guests of all ages and devices.",
      decisions: [
        "Chose a configuration-driven design so all content lives in data, which means the same codebase could power a different wedding just by changing the config.",
        "Treated it as a real production system: because it handles guests' personal details, I keep the repository private and handle submissions with care.",
        "Focused on a simple, accessible form flow so guests could RSVP without confusion.",
      ],
      learned:
        "Building for real users changes how you work. Protecting guests' data and getting the details right mattered more than adding features, and that's also why I've kept this as a case study rather than a public repo.",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

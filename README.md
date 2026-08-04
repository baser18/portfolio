# Basiru Andrew — Developer Portfolio

**Live:** <https://portfolio-kappa-tan-dgmd44x6uv.vercel.app>

A personal portfolio site, built to be fast, accessible, and honest about how it
was made. It doubles as a working demonstration of team-ready engineering: typed
content, accessibility linting, end-to-end tests, and CI/CD.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Playwright** for end-to-end tests
- **ESLint** with `eslint-plugin-jsx-a11y` for accessibility linting
- **GitHub Actions** for CI; **Vercel** for hosting and per-PR previews

## What it demonstrates

- **Accessibility (WCAG 2.2 AA):** semantic landmarks, one `<h1>` per page,
  skip-to-content link, visible focus styles, AA colour contrast, and
  `prefers-reduced-motion` support. Accessibility rules run in CI.
- **Performance:** every page is statically rendered with minimal client-side
  JavaScript, targeting Lighthouse 90+.
- **Configuration-driven content:** page copy lives in typed data files, not
  hard-coded in components.

## How the repo is organised

```
app/            # Routes (App Router): home, projects, about, colophon
  layout.tsx    # Shared shell: skip link, nav, main landmark, footer
components/     # Reusable UI (Nav, Footer, ProjectCard, SkillList, Button…)
content/        # Typed, configuration-driven content
  types.ts      # Shared content types
  profile.ts    # Bio, skills, socials, "how I use AI" content
  projects.ts   # Project case studies
tests/e2e/      # Playwright end-to-end tests
.github/        # CI workflow + pull request template
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the dev server                          |
| `npm run build`     | Production build                              |
| `npm run start`     | Serve the production build                     |
| `npm run lint`      | ESLint, including accessibility rules          |
| `npm run typecheck` | TypeScript type-check (`tsc --noEmit`)         |
| `npm run test:e2e`  | Playwright end-to-end tests                     |

## Editing content

All personal content is in `content/`. To update the bio, skills, or projects,
edit `content/profile.ts` and `content/projects.ts` — no component changes
needed. Items marked `TODO(basiru)` are placeholders to personalise.

## Deployment

Hosted on Vercel at
<https://portfolio-kappa-tan-dgmd44x6uv.vercel.app>, connected to this
repository via the Vercel GitHub app. Pushing to `main` deploys to production;
every pull request gets its own preview URL. CI (lint, type-check, build, e2e)
runs on every push and pull request.

## Development workflow

Work happens on feature branches merged via pull requests, using
[Conventional Commits](https://www.conventionalcommits.org/)
(`feat:`, `fix:`, `docs:`…). See `.github/pull_request_template.md`.

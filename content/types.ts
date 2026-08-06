// Shared content types. The site is "configuration-driven": pages read from
// typed data in this folder rather than hard-coding copy into components.

import type { StaticImageData } from "next/image";

export type SkillLevel = "confident" | "working" | "learning";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  heading: string;
  skills: Skill[];
}

export interface SocialLink {
  label: string;
  href: string;
}

/** How a project's code is made available to visitors. */
export type RepoAccess = "public" | "private-on-request";

export type ProjectStatus = "live" | "in-development" | "case-study";

export interface ProjectLink {
  label: string;
  href: string;
  /** Optional caution shown next to the link (e.g. live production site). */
  note?: string;
}

export interface CaseStudy {
  problem: string;
  decisions: string[];
  learned: string;
}

export interface Project {
  slug: string;
  name: string;
  summary: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  repoAccess: RepoAccess;
  links: ProjectLink[];
  featured: boolean;
  caseStudy?: CaseStudy;
  /**
   * A statically imported screenshot (import it in projects.ts so Next.js can
   * optimise it and generate a blur placeholder); null renders an accessible
   * placeholder instead.
   */
  image: StaticImageData | null;
  imageAlt: string;
}

export interface AiPractice {
  title: string;
  body: string;
}

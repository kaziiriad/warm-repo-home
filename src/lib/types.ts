// Shared domain types for the portfolio.
// All copy derives from /home/poridhian/code/kaziiriad/README.md.
// Unverified metrics (e.g. uptime, years of experience) are intentionally
// omitted. The literal `verified: true` on TelemetryStat is a compile-time
// guard against fabricating metrics.

export type ProjectStatus = "shipping" | "building" | "private" | "archived";

export interface ProjectLinks {
  repo?: string;
  demo?: string;
  docs?: string;
}

export interface Project {
  slug: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  highlights?: string[];
  stack: string[];
  links?: ProjectLinks;
}

export interface Experience {
  slug: string;
  role: string;
  company: string;
  period: string;
  location: string;
  remote: boolean;
  kind: "work" | "education" | "program";
  bullets: string[];
  stack?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface TelemetryStat {
  label: string;
  value: string;
  context?: string;
  verified: true;
}

export interface SocialLink {
  label: string;
  href: string;
  kind: "email" | "github" | "linkedin" | "website" | "medium" | "youtube";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface WritingItem {
  title: string;
  publication: string;
  href: string;
  blurb?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  location: string;
  status: string;
  knowsAbout: string[];
}

export interface SiteMeta {
  name: string;
  url: string;
  description: string;
}
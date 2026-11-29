import type { Profile, SiteMeta, SocialLink } from "@/lib/types";

export const site: SiteMeta = {
  name: "Sultan Mahmud — Portfolio",
  url: "https://kaziiriad.github.io",
  description:
    "Backend, Platform & DevOps Engineer — distributed systems, legacy modernization, async AI services, Kubernetes, and AWS.",
};

export const profile: Profile = {
  name: "Sultan Mahmud",
  shortName: "SM",
  role: "Backend, Platform & DevOps Engineer",
  tagline:
    "I architect resilient backend systems, modernize production platforms, and automate the infrastructure that runs them.",
  location: "Dhaka, Bangladesh",
  status: "Dhaka-based · Open to on-site, hybrid, and remote · Backend / Platform / DevOps",
  knowsAbout: [
    "Distributed Systems",
    "Legacy Modernization",
    "AI Systems & LLM Orchestration",
    "Kubernetes",
    "AWS",
    "Cloudflare R2",
    "Nginx njs",
    "Python",
    "Go",
    "PHP",
    "TypeScript",
    "FastAPI",
    "Django",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Infrastructure as Code",
    "Observability",
  ],
};

export const social: SocialLink[] = [
  {
    label: "kaziiriad@gmail.com",
    href: "mailto:kaziiriad@gmail.com",
    kind: "email",
  },
  {
    label: "GitHub · kaziiriad",
    href: "https://github.com/kaziiriad",
    kind: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sultan-mahmud-b25b25130/",
    kind: "linkedin",
  },
  {
    label: "Medium · @kazisultanmahmud",
    href: "https://medium.com/@kazisultanmahmud",
    kind: "medium",
  },
  {
    label: "YouTube · I.T. Darshonik",
    href: "https://youtube.com/@itdarshonik",
    kind: "youtube",
  },
];

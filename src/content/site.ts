import type { Profile, SiteMeta, SocialLink } from "@/lib/types";

export const site: SiteMeta = {
  name: "Sultan Mahmud — Portfolio",
  url: "https://kaziiriad.github.io",
  description:
    "Backend & DevOps/Platform Engineer — distributed systems, Kubernetes, AWS, polyglot microservices.",
};

export const profile: Profile = {
  name: "Sultan Mahmud",
  shortName: "SM",
  role: "Backend & DevOps/Platform Engineer",
  tagline:
    "I design backend systems end-to-end — and I automate the infrastructure that runs them.",
  location: "Dhaka, Bangladesh",
  status: "Open to worldwide remote · Backend / DevOps / Platform roles",
  knowsAbout: [
    "Distributed Systems",
    "Kubernetes",
    "AWS",
    "Python",
    "Go",
    "FastAPI",
    "Django",
    "PostgreSQL",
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
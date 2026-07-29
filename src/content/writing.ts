import type { WritingItem } from "@/lib/types";

export const writing: WritingItem[] = [
  {
    title: "Building a Scalable URL Shortener: System Design to Production",
    publication: "Medium",
    href: "https://medium.com/@kazisultanmahmud/building-a-scalable-url-shortener-from-system-design-to-production-ready-microservice-b2ebf8790e84",
    blurb: "Architecture walk-through of Snipl — from system design through polyglot implementation.",
  },
  {
    title: "Scaling Database Connections: From SQLAlchemy Pools to PGBouncer in a Production URL Shortener",
    publication: "Medium",
    href: "https://medium.com/@kazisultanmahmud/scaling-database-connections-from-sqlalchemy-pools-to-pgbouncer-in-a-production-url-shortener-03b780a9467a",
    blurb:
      "How centralising pooling in PGBouncer (with SQLAlchemy NullPool on the app side) cut ~53% of PostgreSQL connections and improved p95 in production.",
  },
];

export const community = [
  {
    label: "Medium",
    detail: "System design and backend engineering articles.",
    href: "https://medium.com/@kazisultanmahmud",
  },
  {
    label: "I.T. Darshonik · YouTube",
    detail: "Bengali-language tech videos.",
    href: "https://youtube.com/@itdarshonik",
  },
  {
    label: "Quora · Bengali",
    detail: "Tech writing in Bengali — 200K+ readers, 200+ followers.",
    href: "https://bn.quora.com/profile/Kazi-Sultan-Mahmud-Riad",
  },
];
import { ArrowUpRight, Clock, Languages, Mail, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/section-heading";
import AnimatedSection from "@/components/animated-section";
import { social } from "@/content/site";

const iconMap = {
  email: Mail,
  github: ArrowUpRight,
  linkedin: ArrowUpRight,
  medium: ArrowUpRight,
  youtube: ArrowUpRight,
  website: ArrowUpRight,
} as const;

type MetaRow = {
  label: string;
  value: React.ReactNode;
  icon: LucideIcon;
};

const metaRows: MetaRow[] = [
  // {
  //   label: "timezone",
  //   value: (
  //     <>
  //       GMT+6 · base 09:00–17:00
  //       <span className="block text-muted-foreground">
  //         flexible shift for cross-region overlap
  //       </span>
  //     </>
  //   ),
  //   icon: Clock,
  // },
  // {
  //   label: "overlap",
  //   value: (
  //     <>
  //       EU + UK — ~4h
  //       <span className="block text-muted-foreground">
  //         US — async-first; ~1–2h on overlap days
  //       </span>
  //     </>
  //   ),
  //   icon: ArrowUpRight,
  // },
  {
    label: "comms",
    value: (
      <>
        Async-first
        <span className="block text-muted-foreground">
          Loom · written RFCs · EOD standups · GitHub PRs as the source of truth
        </span>
      </>
    ),
    icon: Languages,
  },
  {
    label: "languages",
    value: (
      <>
        English (working) · Bangla (native)
      </>
    ),
    icon: Languages,
  },
];

const Contact = () => (
  <section
    id="contact"
    aria-labelledby="contact-heading"
    className="py-24 bg-section-alt"
  >
    <div className="section-container">
      <SectionHeading
        id="contact-heading"
        eyebrow="$ ssh sultan@remote"
        title="Looking for an engineer who can"
        highlight="own infra end-to-end?"
        description="Dhaka-based · Open to on-site, hybrid, and remote · Backend / Platform / DevOps roles."
      />

      <AnimatedSection className="mx-auto max-w-2xl">
        <div className="rounded-lg border border-border bg-card p-6 shadow-card">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary mb-4">
            $ cat contact.json
          </p>
          <dl className="divide-y divide-border">
            {social.map(({ label, href, kind }) => {
              const Icon = iconMap[kind];
              return (
                <div
                  key={href}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {kind}
                  </dt>
                  <dd className="flex items-center gap-2 min-w-0">
                    <a
                      href={href}
                      target={kind === "email" ? undefined : "_blank"}
                      rel={kind === "email" ? undefined : "noopener noreferrer"}
                      className="truncate font-mono text-sm text-foreground hover:text-primary transition-colors"
                    >
                      {label}
                    </a>
                    <a
                      href={href}
                      target={kind === "email" ? undefined : "_blank"}
                      rel={kind === "email" ? undefined : "noopener noreferrer"}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label={`Open ${label}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </dd>
                </div>
              );
            })}
          </dl>

          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary mt-6 mb-3">
            $ cat working-preferences.json
          </p>
          <dl className="divide-y divide-border rounded-md border border-border bg-background/40">
            {metaRows.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-start justify-between gap-4 px-4 py-3"
              >
                <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground shrink-0">
                  <Icon className="h-3.5 w-3.5 text-primary" aria-hidden />
                  {label}
                </dt>
                <dd className="font-mono text-sm text-foreground text-right">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <Button asChild size="lg" className="mt-6 w-full font-mono shadow-glow">
            <a href="mailto:kaziiriad@gmail.com">
              <Mail aria-hidden /> Start a conversation
            </a>
          </Button>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default Contact;
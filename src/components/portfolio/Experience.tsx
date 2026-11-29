import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, GraduationCap, School } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/section-heading";
import { experience } from "@/content/experience";
import type { Experience as ExperienceEntry } from "@/lib/types";
import { cn } from "@/lib/utils";

const iconFor = (kind: ExperienceEntry["kind"]) => {
  if (kind === "work") return Briefcase;
  if (kind === "education") return GraduationCap;
  return School;
};

const ExperienceCard = ({
  entry,
  delay,
}: {
  entry: ExperienceEntry;
  delay: number;
}) => {
  const reduce = useReducedMotion();
  const Icon = iconFor(entry.kind);

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, x: -16 }}
      whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      className="relative pl-8 sm:pl-10"
    >
      <span
        aria-hidden
        className="absolute left-2 sm:left-3 top-3 h-3 w-3 rounded-full border-2 border-primary bg-background"
      />
      <span
        aria-hidden
        className="absolute left-3.5 sm:left-4.5 top-6 bottom-0 w-px bg-border -translate-x-1/2"
      />
      <Card className="border-border bg-card/80 card-hover shadow-card">
        <CardContent className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-primary/5 text-primary">
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{entry.role}</h3>
                <p className="text-sm text-muted-foreground">
                  {[entry.company, entry.location, entry.remote ? "Remote" : null]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            </div>
            <span
              className={cn(
                "font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded",
                "border border-border bg-background text-muted-foreground",
              )}
            >
              {entry.period}
            </span>
          </div>

          <ul className="space-y-2.5 text-sm text-muted-foreground leading-relaxed">
            {entry.bullets.map((bullet, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {entry.stack?.length ? (
            <div className="mt-5 border-t border-border pt-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {entry.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] px-2 py-1 rounded border border-border bg-background/60 text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>
    </motion.article>
  );
};

const Experience = () => (
  <section
    id="experience"
    aria-labelledby="experience-heading"
    className="py-24 bg-section-alt"
  >
    <div className="section-container">
        <SectionHeading
          id="experience-heading"
          eyebrow="$ cat ./resume.log"
          title="Experience &"
          highlight="education."
          description="Platform modernization, independent cloud architecture, and formal training — in chronological order."
        />

      <div className="mx-auto max-w-3xl space-y-6">
        {experience.map((entry, idx) => {
          const prev = experience[idx - 1];
          const dividerBefore =
            prev &&
            prev.kind !== entry.kind &&
            entry.kind !== "work";

          return (
            <Fragment key={entry.slug}>
              {dividerBefore && (
                <div className="relative flex items-center gap-4 py-2">
                  <span className="h-px flex-1 bg-border" />
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    {entry.kind === "education" ? "Education" : "Training"}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
              )}
              <ExperienceCard
                entry={entry}
                delay={idx * 0.05}
              />
            </Fragment>
          );
        })}
      </div>
    </div>
  </section>
);

export default Experience;
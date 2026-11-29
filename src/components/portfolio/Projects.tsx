import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock, Hammer } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeading from "@/components/section-heading";
import AnimatedSection from "@/components/animated-section";
import { projects } from "@/content/projects";
import type { Project, ProjectStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusLabel: Record<ProjectStatus, string> = {
  shipping: "shipping",
  building: "in progress",
  private: "private",
  archived: "archived",
};

const statusClass: Record<ProjectStatus, string> = {
  shipping: "border-primary/40 text-primary",
  building: "border-telemetry/40 text-telemetry",
  private: "border-muted-foreground/40 text-muted-foreground",
  archived: "border-border text-muted-foreground",
};

const StatusPill = ({ status }: { status: ProjectStatus }) => {
  const Icon = status === "private" ? Lock : status === "building" ? Hammer : null;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border bg-background/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider",
        statusClass[status],
      )}
    >
      {Icon ? <Icon className="h-3 w-3" aria-hidden /> : (
        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
      )}
      {statusLabel[status]}
    </span>
  );
};

const ProjectCard = ({ project, idx }: { project: Project; idx: number }) => {
  const reduce = useReducedMotion();
  const motionProps = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.4, delay: idx * 0.04 },
      };

  return (
    <motion.article {...motionProps} className="h-full">
      <Card className="group relative h-full border-border bg-card card-hover shadow-card">
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100"
        />
        <CardContent className="p-6 flex h-full flex-col">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold leading-tight text-foreground">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                /{project.slug}
              </p>
            </div>
            {project.links?.repo ? (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={`Open ${project.title} on GitHub`}
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            ) : null}
          </div>

          <div className="mb-4">
            <StatusPill status={project.status} />
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {project.summary}
          </p>

          {project.highlights?.length ? (
            <ul className="mb-4 space-y-1.5">
              {project.highlights.slice(0, 3).map((h) => (
                <li
                  key={h}
                  className="flex gap-2 text-xs text-muted-foreground"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                  <span className="leading-snug">{h}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-auto flex flex-wrap gap-1.5 pt-3 border-t border-border">
            {project.stack.slice(0, 6).map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] px-2 py-1 rounded border border-border bg-background/60 text-muted-foreground"
              >
                {t}
              </span>
            ))}
            {project.stack.length > 6 ? (
              <span className="font-mono text-[10px] px-2 py-1 rounded border border-border bg-background/60 text-muted-foreground">
                +{project.stack.length - 6}
              </span>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </motion.article>
  );
};

const Projects = () => (
  <section
    id="projects"
    aria-labelledby="projects-heading"
    className="py-24"
  >
    <div className="section-container">
      <SectionHeading
        id="projects-heading"
        eyebrow="$ ls ./projects"
        title="Featured"
        highlight="systems."
        description="Production systems across legacy modernization, AI orchestration, edge media delivery, cloud infrastructure, and distributed microservices."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((project, idx) => (
          <ProjectCard key={project.slug} project={project} idx={idx} />
        ))}
      </div>

      <AnimatedSection delay={0.2}>
        <p className="mt-10 text-center font-mono text-xs text-muted-foreground">
          $ git log --all --oneline | wc -l → more on github.com/kaziiriad
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default Projects;
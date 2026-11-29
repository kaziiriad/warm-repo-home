import { motion, useReducedMotion } from "framer-motion";
import { Container, Database, Network, Workflow } from "lucide-react";
import AnimatedSection from "@/components/animated-section";
import SectionHeading from "@/components/section-heading";
import { profile } from "@/content/site";
import { projects } from "@/content/projects";

const featured = projects
  .filter((p) => p.status !== "private" && p.status !== "building")
  .slice(0, 4);

const cards = [
  { icon: Workflow, title: "Monolith Modernization", detail: "300+ tables · 50+ repos · parity gates" },
  { icon: Network, title: "AI Orchestration", detail: "FastAPI · SSE · tool calling · PII redaction · OCR" },
  { icon: Database, title: "Edge LMS Gateway", detail: "Nginx njs + R2 · 400→1 calls · 90%+ offload" },
  { icon: Container, title: "ElastiKube & Snipl", detail: "60% AWS cost cut · 1.53ms Go P95" },
];

const About = () => {
  const reduce = useReducedMotion();
  const motionProps = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.45 },
      };

  return (
    <section id="about" aria-labelledby="about-heading" className="py-24">
      <div className="section-container">
        <SectionHeading
          id="about-heading"
          eyebrow="$ whoami"
          title="Platform engineer from"
          highlight={profile.location}
          description="Architecting and operating production systems end-to-end — from legacy monolith modernization, async AI orchestration services, and edge media gateways to multi-AZ AWS infrastructure. Dhaka-based, open to on-site, hybrid, and remote roles."
        />

        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] items-start">
          <AnimatedSection>
            <div className="rounded-lg border border-border bg-card/60 p-6 shadow-card">
              <p className="font-mono text-xs uppercase tracking-wider text-primary mb-4">
                recent_signals
              </p>
              <ul className="space-y-4">
                {cards.map(({ icon: Icon, title, detail }) => (
                  <li key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-primary/5 text-primary">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">{title}</p>
                      <p className="text-xs text-muted-foreground">{detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <motion.div {...motionProps} className="space-y-5">
            <p className="text-lg leading-relaxed text-foreground/90">
              I design backend systems end-to-end and I automate the
              infrastructure that runs them. Recent focus areas:
            </p>
            <ul className="space-y-3 text-muted-foreground leading-relaxed">
              {featured.map((p) => (
                <li key={p.slug} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  <span>
                    <a
                      href={p.links?.repo ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground font-medium hover:text-primary transition-colors"
                    >
                      {p.title}
                    </a>{" "}
                    — {p.summary.split(".")[0]}.
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
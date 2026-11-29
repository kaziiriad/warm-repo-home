import {
  Bot,
  GitBranch,
  Layers,
  Layout,
  Server,
  Zap,
} from "lucide-react";
import AnimatedSection from "@/components/animated-section";
import SectionHeading from "@/components/section-heading";

const items = [
  {
    icon: Layers,
    title: "Legacy modernization",
    desc: "Incremental strangler-fig refactors gated by automated SQL/DDL boundary probes and parity harnesses.",
  },
  {
    icon: Bot,
    title: "Production AI services",
    desc: "Async FastAPI LLM orchestration services with SSE streaming, tool calling, PII redaction, prompt guards, and audit logs.",
  },
  {
    icon: Zap,
    title: "Edge & performance",
    desc: "Sub-millisecond Go services (1.53ms P95) and Nginx njs + R2 gateways offloading 90%+ of media bandwidth.",
  },
  {
    icon: Server,
    title: "Infrastructure as Code",
    desc: "Multi-AZ AWS with Pulumi + Ansible — automated, reproducible, and rollback-safe.",
  },
  {
    icon: GitBranch,
    title: "DevOps & release gates",
    desc: "Containerized CI/CD pipelines with automated staging verification and approval-gated production deploys.",
  },
  {
    icon: Layout,
    title: "Contract-first full-stack",
    desc: "Typed React + TanStack SPAs backed by versioned REST contracts, CSRF rotation, and strict CI checks.",
  },
];

const Differentiators = () => (
  <section
    id="differentiators"
    aria-labelledby="why-heading"
    className="py-24 bg-section-alt"
  >
    <div className="section-container">
      <SectionHeading
        id="why-heading"
        eyebrow="$ what sets me apart"
        title="Operator first,"
        highlight="not just engineer."
        description="Every system I ship includes the operational layer: observability, rollback, and runbooks."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((d, i) => (
          <AnimatedSection key={d.title} delay={i * 0.05}>
            <article className="relative h-full rounded-lg border border-border bg-card p-6 card-hover shadow-card">
              <span
                aria-hidden
                className="absolute inset-y-4 left-0 w-0.5 bg-primary opacity-0 group-hover:opacity-100"
              />
              <d.icon className="h-6 w-6 text-primary mb-4" aria-hidden />
              <h3 className="text-base font-semibold text-foreground mb-1.5">{d.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
            </article>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default Differentiators;
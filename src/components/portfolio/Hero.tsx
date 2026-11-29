import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  BookOpen,
  Clock,
  Github,
  Linkedin,
  Mail,
  ServerCog,
  Waypoints,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroEyebrow, heroSummary } from "@/content/profile";
import { profile } from "@/content/site";

const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative min-h-screen overflow-hidden pt-16 flex items-center terminal-grid"
    >
      {/* A single warm ambient wash — no gradient text. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_15%,hsl(var(--primary)/0.10),transparent_42%)]"
      />

      <div className="section-container relative z-10 py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            {/* <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 font-mono text-xs text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" aria-hidden />
              {profile.status}
            </div> */}

            <p className="text-mono-eyebrow mb-4">&gt;_ {heroEyebrow}</p>

            <h1
              id="hero-title"
              className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.95]"
            >
              Sultan
              <br />
              <span className="text-primary">Mahmud.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="font-mono shadow-glow">
                <a href="mailto:kaziiriad@gmail.com">
                  <Mail aria-hidden /> Email me
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-mono glow-border">
                <a
                  href="https://github.com/kaziiriad"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github aria-hidden /> GitHub
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-mono glow-border">
                <a
                  href="https://www.linkedin.com/in/sultan-mahmud-b25b25130/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin aria-hidden /> LinkedIn
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg" className="font-mono text-muted-foreground">
                <a
                  href="https://medium.com/@kazisultanmahmud"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BookOpen aria-hidden /> Writing
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.aside
            initial={reduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            aria-label="Engineering profile"
            className="rounded-lg border border-border bg-card/80 p-5 shadow-card backdrop-blur"
          >
            <div className="flex items-center gap-2 border-b border-border pb-3 font-mono text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              engineer.profile
            </div>

            <dl className="mt-5 space-y-4 font-mono text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">role</dt>
                <dd className="mt-1 text-foreground">Backend · Platform · DevOps</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">current_focus</dt>
                <dd className="mt-1 text-primary">Modernization · AI Sidecar · Edge LMS</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">monitoring_stack</dt>
                <dd className="mt-1 text-foreground">Prometheus · Grafana · Tempo · Loki</dd>
              </div>
              {/* <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">availability</dt>
                <dd className="mt-1 flex items-center gap-2 text-foreground">
                  <Waypoints className="h-4 w-4 text-primary" aria-hidden />
                  Worldwide remote
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">timezone</dt>
                <dd className="mt-1 flex items-center gap-2 text-foreground">
                  <Clock className="h-4 w-4 text-primary" aria-hidden />
                  GMT+6 · flexible shift
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">overlap</dt>
                <dd className="mt-1 text-foreground">EU + UK ~4h · US async</dd>
              </div> */}
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">ownership</dt>
                <dd className="mt-1 flex items-center gap-2 text-foreground">
                  <ServerCog className="h-4 w-4 text-primary" aria-hidden />
                  Commit → production
                </dd>
              </div>
            </dl>
          </motion.aside>
        </div>

        <a
          href="#about"
          className="mt-16 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
        >
          Explore systems <ArrowDown className="h-4 w-4" aria-hidden />
        </a>
      </div>
    </section>
  );
};

export default Hero;
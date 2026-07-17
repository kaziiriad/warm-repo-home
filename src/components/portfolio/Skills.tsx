import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/content/skills";
import SectionHeading from "@/components/section-heading";
import { cn } from "@/lib/utils";

const Skills = () => {
  const reduce = useReducedMotion();
  const container = reduce
    ? {}
    : {
        initial: "hidden",
        whileInView: "show",
        viewport: { once: true },
        variants: {
          hidden: {},
          show: { transition: { staggerChildren: 0.06 } },
        },
      };

  const item = reduce
    ? {}
    : {
        variants: {
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
        },
      };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-24 bg-section-alt"
    >
      <div className="section-container">
        <SectionHeading
          id="skills-heading"
          eyebrow="$ cat ./tech_stack"
          title="Tools I"
          highlight="operate."
          description="The full surface of what I run day-to-day — language, framework, infrastructure, and observability."
        />

        <motion.div {...container} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group) => (
            <motion.div
              key={group.category}
              {...item}
              className="rounded-lg border border-border bg-card p-5 shadow-card"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary mb-4">
                {group.category}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className={cn(
                      "font-mono text-xs px-2.5 py-1 rounded",
                      "border border-border bg-background/60 text-foreground/85",
                      "hover:border-primary/50 hover:text-primary transition-colors",
                    )}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
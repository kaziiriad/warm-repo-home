import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { TelemetryStat } from "@/lib/types";
import { cn } from "@/lib/utils";

type Props = {
  stat: TelemetryStat;
  delay?: number;
};

const TelemetryStatTile = ({ stat, delay = 0 }: Props) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="border-l border-border pl-4">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={visible ? { opacity: 1, y: 0 } : undefined}
        transition={{ delay, duration: 0.4 }}
        className="font-mono text-2xl sm:text-3xl font-semibold text-telemetry tabular-nums"
      >
        {stat.value}
      </motion.div>
      <p className="mt-1 text-sm text-foreground">{stat.label}</p>
      {stat.context ? (
        <p className="mt-0.5 text-xs text-muted-foreground font-mono">{stat.context}</p>
      ) : null}
    </div>
  );
};

export const TelemetryGrid = ({ stats }: { stats: TelemetryStat[] }) => (
  <div
    className={cn(
      "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-10",
      "rounded-lg border border-border bg-card/40 p-6 sm:p-8",
    )}
  >
    {stats.map((s, i) => (
      <TelemetryStatTile key={s.label} stat={s} delay={i * 0.06} />
    ))}
  </div>
);

export default TelemetryStatTile;
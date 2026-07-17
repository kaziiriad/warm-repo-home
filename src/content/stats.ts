import type { TelemetryStat } from "@/lib/types";

// Every entry MUST carry `verified: true`. The literal type guard prevents
// adding a metric without confirming the underlying claim.
export const stats: TelemetryStat[] = [
  {
    label: "Go redirect P95",
    value: "1.53ms",
    context: "2–7× faster than Python baseline",
    verified: true,
  },
  {
    label: "AWS cost reduction",
    value: "60%",
    context: "ML-driven K3s autoscaling",
    verified: true,
  },
  {
    label: "Cache hit rate",
    value: "99.82%",
    context: "Snipl production · 1,000+ RPS",
    verified: true,
  },
  {
    label: "DASH size reduction",
    value: "60–80%",
    context: "480p → 4K transcoding",
    verified: true,
  },
  {
    label: "Workflow automation",
    value: "40%",
    context: "Cooking Station admin tooling",
    verified: true,
  },
  {
    label: "CloudWatch alarms",
    value: "17",
    context: "ElastiKube observability",
    verified: true,
  },
  {
    label: "Autoscaling layers",
    value: "4",
    context: "time-aware · flash-sale · Prophet ML · HPA",
    verified: true,
  },
  {
    label: "Production systems",
    value: "5",
    context: "messaging · streaming · infra · CRM · queue",
    verified: true,
  },
];
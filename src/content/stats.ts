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
    context: "4-layer ML-driven K3s autoscaling",
    verified: true,
  },
  {
    label: "Cache hit rate",
    value: "99.82%",
    context: "Snipl production · 1,000+ RPS",
    verified: true,
  },
  {
    label: "SCORM launch calls",
    value: "400 → 1",
    context: "Nginx njs + Cloudflare R2 gateway",
    verified: true,
  },
  {
    label: "Media offloaded",
    value: "90%+",
    context: "20+ GB SCORM assets direct from R2",
    verified: true,
  },
  {
    label: "Monolith modernized",
    value: "300+",
    context: "tables · 200+ routes · 50+ typed repos",
    verified: true,
  },
  {
    label: "DASH size reduction",
    value: "60–80%",
    context: "480p → 4K transcoding (StreamBuddy)",
    verified: true,
  },
  {
    label: "Production systems",
    value: "9+",
    context: "monolith · AI systems · LMS · AWS · K8s",
    verified: true,
  },
];

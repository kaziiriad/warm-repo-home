import SectionHeading from "@/components/section-heading";
import { TelemetryGrid } from "@/components/telemetry-stat";
import { stats } from "@/content/stats";

const Stats = () => (
  <section
    id="telemetry"
    aria-labelledby="stats-heading"
    className="py-24"
  >
    <div className="section-container">
      <SectionHeading
        id="stats-heading"
        eyebrow="$ tail -f /var/log/portfolio.metrics"
        title="Verified"
        highlight="telemetry."
        description="Numbers pulled from production systems — all verifiable. Cyan digits only here so they don't compete with content elsewhere on the page."
      />
      <TelemetryGrid stats={stats} />
    </div>
  </section>
);

export default Stats;
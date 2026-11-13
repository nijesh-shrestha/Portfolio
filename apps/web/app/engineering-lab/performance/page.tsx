"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useMemo, useState } from "react";
import { MotionSurface } from "@/components/motion-surface";

const benchmarkPresets = {
  steady: {
    label: "Steady-state",
    metrics: { latency: "118 ms", throughput: " 980 req/min", reliability: "99.2%" },
    bars: [45, 52, 68, 58, 62, 71, 76],
  },
  bursty: {
    label: "Bursty load",
    metrics: { latency: "214 ms", throughput: "1,360 req/min", reliability: "97.8%" },
    bars: [34, 58, 76, 69, 80, 91, 86],
  },
  resilient: {
    label: "Resilience mode",
    metrics: { latency: "162 ms", throughput: "1,050 req/min", reliability: "99.6%" },
    bars: [48, 61, 73, 84, 70, 78, 92],
  },
} as const;

type ScenarioKey = keyof typeof benchmarkPresets;

export default function PerformanceLabPage() {
  const [scenario, setScenario] = useState<ScenarioKey>("steady");
  const preset = benchmarkPresets[scenario];
  const chartLabels = useMemo(() => ["p50", "p90", "p95", "p99", "slo", "scale", "retries"], []);

  return (
    <div className="portfolio-shell">
      <main className="portfolio-page section-container lab-page">
        <Link href="/engineering-lab" className="back-link"><ArrowLeft size={14} /> Back to Engineering Lab</Link>

        <header className="lab-header">
          <div>
            <p className="eyebrow">ENGINEERING LAB / PERFORMANCE</p>
            <h1>Measured-like demos built for explanation, not claims.</h1>
          </div>
          <span className="simulated-tag">Simulated placeholder</span>
        </header>

        <p className="page-lede">
          This dashboard is intentionally labeled as a simulated sample. It shows how real performance evidence can be structured, but it does not represent production instrumentation or verified benchmark results.
        </p>

        <div className="scenario-selector" aria-label="Performance scenarios">
          {(Object.entries(benchmarkPresets) as [ScenarioKey, (typeof benchmarkPresets)[ScenarioKey]][]).map(([key, value]) => (
            <button
              key={key}
              type="button"
              className={scenario === key ? "is-active" : ""}
              onClick={() => setScenario(key)}
            >
              {value.label}
            </button>
          ))}
        </div>

        <div className="benchmark-overview">
          {Object.entries(preset.metrics).map(([key, value]) => (
            <MotionSurface key={key}>
              <div className="metric-card">
                <span className="mono">{key}</span>
                <strong>{value}</strong>
              </div>
            </MotionSurface>
          ))}
        </div>

        <div className="benchmark-board">
          <div className="performance-plot" aria-label="Sample benchmark chart">
            {preset.bars.map((height, index) => (
              <div key={`${scenario}-${index}`} className="bar-group">
                <span className="bar" style={{ height: `${height}%` }} aria-label={`${chartLabels[index]} value ${height}`} />
                <label>{chartLabels[index]}</label>
              </div>
            ))}
          </div>

          <aside className="lab-note">
            <p className="section-label"><span aria-hidden="true">/</span> Note</p>
            <p>
              The chart is illustrative only and meant to show the pattern of a benchmark dashboard. SLOs, throughput, and resilience targets should be replaced with measured data when the system is instrumented.
            </p>
          </aside>
        </div>
      </main>
    </div>
  );
}

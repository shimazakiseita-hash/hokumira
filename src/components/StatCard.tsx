import { futureDay } from "@/content/site";
import type { CSSProperties } from "react";
import CountUp from "./CountUp";
export default function StatCard({ value, unit, label, animate = true, planned = false }: { value: string; unit?: string; label: string; animate?: boolean; planned?: boolean }) {
  const progress = value === "8.9" ? .89 : value === "94.7" ? .947 : value === "12" ? 12 / 19 : null;
  return <dl style={{ "--progress": progress ?? 1 } as CSSProperties} className={`stat-card rounded-lg border border-line bg-white p-6 ${planned ? "border-dashed" : ""}`}>
    {planned && <dt className="-order-2 mb-3 self-start rounded-full bg-base px-3 py-0.5 text-xs text-muted">{futureDay.statBadge}</dt>}
    <dt className="mt-3 text-sm text-muted [text-wrap:pretty]">{label}</dt>
    {progress !== null && (value === "12" ? <div aria-hidden="true" className="stat-bar"><span /></div> : <svg aria-hidden="true" focusable="false" viewBox="0 0 80 80" className="stat-ring"><circle cx="40" cy="40" r="34" className="ring-track" /><circle cx="40" cy="40" r="34" pathLength="100" className="ring-fill" /></svg>)}
    <dd className={`-order-1 flex items-baseline gap-x-2 whitespace-nowrap ${planned ? "text-muted" : "text-primary"}`}><span className="text-4xl font-bold md:text-5xl">{animate ? <CountUp value={value} /> : value}</span>{unit && <span className="text-lg">{unit}</span>}</dd>
  </dl>;
}

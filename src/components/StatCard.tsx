import CountUp from "./CountUp";
export default function StatCard({ value, unit, label, animate = true }: { value: string; unit?: string; label: string; animate?: boolean }) {
  return <dl className="stat-card border border-line bg-white p-6">
    <dt className="mt-3 text-sm text-muted">{label}</dt>
    <dd className="-order-1 flex flex-wrap items-baseline gap-x-2 text-primary"><span className="text-4xl font-bold md:text-5xl">{animate ? <CountUp value={value} /> : value}</span>{unit && <span className="text-lg">{unit}</span>}</dd>
  </dl>;
}

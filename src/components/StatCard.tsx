import { futureDay } from "@/content/site";
export default function StatCard({ value, unit, label }: { value: string; unit?: string; label: string }) {
  return <dl className="stat-card rounded-lg border border-dashed border-line bg-white p-6">
    <dt className="-order-2 mb-3 self-start rounded-full bg-base px-3 py-0.5 text-xs text-muted">{futureDay.statBadge}</dt>
    <dt className="mt-3 text-sm leading-[1.75] text-muted">{label}</dt>
    <dd className="-order-1 flex flex-wrap items-baseline gap-x-2 text-muted"><span className="text-4xl font-bold md:text-5xl">{value}</span>{unit && <span className="text-[16px]">{unit}</span>}</dd>
  </dl>;
}

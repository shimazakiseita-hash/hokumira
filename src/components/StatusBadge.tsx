import type { Business } from "@/content/site";
export default function StatusBadge({
  status,
}: {
  status: Business["status"];
}) {
  return status ? (
    <span className="rounded-full bg-base px-3 py-1 text-sm text-primary">
      {status}
    </span>
  ) : null;
}

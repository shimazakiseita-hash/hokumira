import { ui } from "@/content/site";
export default function ImagePlaceholder() {
  return (
    <div className="relative mb-6 flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#e8eeeb]">
      <div
        aria-hidden="true"
        className="absolute inset-0 placeholder-pattern"
      />
      <span className="relative rounded bg-white/80 px-5 py-2 text-sm text-muted">
        {ui.placeholder}
      </span>
    </div>
  );
}

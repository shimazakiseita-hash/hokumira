export default function BrandArcs({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      className={`brand-arcs ${className ?? ""}`}
    >
      <g><path fill="var(--color-sub)" d="M-100 230C330 260 1020 185 1540 0C1110 230 370 300-100 230Z" /></g>
      <g><path fill="var(--color-accent)" d="M-100 232C390 300 1110 220 1540 70C1170 275 400 340-100 232Z" /></g>
      <g><path fill="var(--color-accent)" fillOpacity=".65" d="M-100 238C400 340 1150 270 1540 145C1220 320 460 380-100 238Z" /></g>
    </svg>
  );
}

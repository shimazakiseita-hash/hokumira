"use client";
import { useEffect, useRef } from "react";
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = ref.current;
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!element || !media.matches || !window.IntersectionObserver) return;
    const decimals = value.split(".")[1]?.length ?? 0;
    let frame = 0;
    const finish = () => { observer.disconnect(); cancelAnimationFrame(frame); element.textContent = value; };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !media.matches) return;
      observer.disconnect();
      element.closest(".stat-card")?.classList.add("stat-active");
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1200, 1);
        element.textContent = (Number(value) * (1 - (1 - progress) ** 3)).toFixed(decimals);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .15 });
    observer.observe(element);
    media.addEventListener("change", finish);
    return () => { observer.disconnect(); finish(); media.removeEventListener("change", finish); };
  }, [value]);
  return <><span className="sr-only">{value}</span><span aria-hidden="true" ref={ref} className="inline-block min-w-[1.3ch] tabular-nums">{value}</span></>;
}

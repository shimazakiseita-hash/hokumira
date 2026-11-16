"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
export default function Reveal({ children, as: Tag = "div", delay = 0, variant = "up", className = "" }: {
  children: ReactNode;
  as?: "div" | "section" | "article";
  delay?: number;
  variant?: "up" | "fade" | "zoom";
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!window.IntersectionObserver) { element.classList.add("is-visible"); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.classList.add("is-visible"); observer.disconnect(); }
    }, { threshold: .15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <Tag ref={ref as React.Ref<HTMLDivElement>} className={`reveal reveal-${variant} ${className}`} style={{ "--delay": `${delay}ms` } as CSSProperties}>{children}</Tag>;
}

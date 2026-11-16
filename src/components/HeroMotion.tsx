"use client";
import { useEffect } from "react";
export default function HeroMotion() {
  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const element = document.querySelector<HTMLElement>(".hero-parallax");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (element) element.style.transform = media.matches ? `translateY(${Math.min(window.scrollY, 900) * .15}px)` : "";
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", scroll, { passive: true });
    media.addEventListener("change", update);
    update();
    return () => { window.removeEventListener("scroll", scroll); media.removeEventListener("change", update); cancelAnimationFrame(frame); element?.style.removeProperty("transform"); };
  }, []);
  return null;
}

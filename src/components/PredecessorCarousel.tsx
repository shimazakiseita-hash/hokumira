"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { headings, ui, type PredecessorItem } from "@/content/site";

export default function PredecessorCarousel({ items, prev, next }: { items: PredecessorItem[]; prev: string; next: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const moveRef = useRef<(direction: number) => void>(() => {});
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    const root = rootRef.current;
    if (!track || !root || !items.length) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = motion.matches;
    let width = 0;
    let position = 0;
    let written = track.scrollLeft;
    let lastIndex = 0;
    let lastTime = 0;
    let idleUntil = 0;
    let hovering = false;
    let visible = false;
    const pointers = new Set<number>();
    const touches = new Map<number, { x: number; y: number }>();
    let offsets: number[] = [];
    let animation: { from: number; to: number; start: number } | null = null;
    let frame = 0;
    const cards = () => Array.from(track.children) as HTMLElement[];
    const updateIndex = () => {
      if (!width) return;
      const relative = ((position % width) + width) % width;
      let current = 0;
      for (let i = 1; i < items.length; i++) {
        if (offsets[i] <= relative + 0.5) current = i;
      }
      if (current !== lastIndex) {
        lastIndex = current;
        setIndex(current);
      }
    };
    const normalize = () => {
      if (!width) return;
      const shift = Math.floor(position / width) * width - width;
      position -= shift;
      if (animation) {
        animation.from -= shift;
        animation.to -= shift;
      }
    };
    const write = () => {
      track.scrollLeft = position;
      // ブラウザによる丸め後の値で、自動移動のスクロールイベントを判別する。
      written = track.scrollLeft;
      updateIndex();
    };
    const measure = () => {
      const children = cards();
      const nextWidth = children[items.length].offsetLeft - children[0].offsetLeft;
      if (!nextWidth) return;
      const relative = width ? ((position % width) + width) % width / width : 0;
      offsets = children.map((card) => card.offsetLeft - children[0].offsetLeft);
      width = nextWidth;
      position = width * (1 + relative);
      animation = null;
      write();
    };
    const onScroll = () => {
      if (Math.abs(track.scrollLeft - written) < 0.5) return;
      position = track.scrollLeft;
      touches.forEach((_, id) => pointers.add(id));
      animation = null;
      idleUntil = performance.now() + 800;
      updateIndex();
    };
    const onWheel = (event: WheelEvent) => {
      if (!event.deltaX) return;
      animation = null;
      idleUntil = performance.now() + 800;
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") return;
      touches.set(event.pointerId, { x: event.clientX, y: event.clientY });
    };
    const onPointerMove = (event: PointerEvent) => {
      const start = touches.get(event.pointerId);
      if (!start || Math.abs(event.clientX - start.x) <= Math.max(3, Math.abs(event.clientY - start.y))) return;
      pointers.add(event.pointerId);
      animation = null;
      idleUntil = performance.now() + 800;
    };
    const onPointerEnd = (event: PointerEvent) => {
      touches.delete(event.pointerId);
      if (!pointers.delete(event.pointerId)) return;
      idleUntil = performance.now() + 800;
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = false;
    };
    const onMotion = () => {
      reduced = motion.matches;
      if (reduced && animation) {
        position = animation.to;
        animation = null;
        normalize();
        write();
      }
    };
    moveRef.current = (direction) => {
      if (!width) return;
      position = track.scrollLeft;
      const origin = animation?.to ?? position;
      const target = direction > 0
        ? offsets.find((offset) => offset > origin + 0.5) ?? origin + width
        : [...offsets].reverse().find((offset) => offset < origin - 0.5) ?? origin - width;
      idleUntil = 0;
      animation = { from: position, to: target, start: performance.now() };
      normalize();
      if (reduced) {
        position = animation.to;
        animation = null;
        normalize();
      }
      write();
    };
    const tick = (time: number) => {
      const dt = lastTime ? Math.min(time - lastTime, 50) : 0;
      lastTime = time;
      if (!pointers.size && time >= idleUntil) {
        normalize();
        if (animation) {
          const progress = Math.min((time - animation.start) / 400, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          position = animation.from + (animation.to - animation.from) * eased;
          if (progress === 1) animation = null;
          normalize();
          write();
        } else if (!reduced && visible && !hovering && !root.querySelector(":focus-visible")) {
          position += 58 * dt / 1000;
          normalize();
          write();
        } else if (Math.abs(track.scrollLeft - position) >= 0.5) {
          write();
        }
      }
      frame = requestAnimationFrame(tick);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(track);
    cards().forEach((card) => resize.observe(card));
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    intersection.observe(track);
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("wheel", onWheel, { passive: true });
    track.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    track.addEventListener("pointerenter", onEnter);
    track.addEventListener("pointerleave", onLeave);
    motion.addEventListener("change", onMotion);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("wheel", onWheel);
      track.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      track.removeEventListener("pointerenter", onEnter);
      track.removeEventListener("pointerleave", onLeave);
      motion.removeEventListener("change", onMotion);
      moveRef.current = () => {};
    };
  }, [items.length]);

  return <div ref={rootRef} className="contents">
    <div className="mb-5 hidden items-center justify-end gap-3 md:flex">
      <p className="mr-3 text-[16px] font-medium tabular-nums">{String(items.length ? index + 1 : 0).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
      <button type="button" aria-label={prev} onClick={() => moveRef.current(-1)} className="flex size-11 items-center justify-center rounded-full border border-line"><span aria-hidden="true">←</span></button>
      <button type="button" aria-label={next} onClick={() => moveRef.current(1)} className="flex size-11 items-center justify-center rounded-full bg-primary text-white"><span aria-hidden="true">→</span></button>
    </div>
    <ul ref={trackRef} tabIndex={0} aria-label={headings.predecessor.title} className="predecessor-track flex gap-5 overflow-x-auto pb-4">
      {[0, 1, 2].map((group) => items.map((item, index) => <li key={`${group}-${item.text}`} aria-hidden={group !== 1 ? "true" : undefined} className="predecessor-card shrink-0 w-[82%] sm:w-[46%] lg:w-[calc((100%-40px)/3)] flex flex-col overflow-hidden rounded-lg border border-line bg-white">
        {item.image ? <div className="overflow-hidden"><Image {...item.image} alt={group === 1 ? item.image.alt : ""} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 46vw, 82vw" className="aspect-[4/3] w-full object-cover" /></div> : <div aria-hidden="true" className="predecessor-placeholder flex aspect-[4/3] items-end p-6"><span className="text-[56px] font-bold">{String(index + 1).padStart(2, "0")}</span></div>}
        <div className="flex flex-1 flex-col p-6"><p className="text-xs font-bold tracking-wide text-primary">{item.category}</p><p className="predecessor-text mt-3 text-[15px] leading-relaxed font-medium">{item.text}</p>{item.href && <div className="mt-auto pt-5"><a tabIndex={group === 1 ? undefined : -1} href={item.href} target="_blank" rel="noopener noreferrer" className="text-link">{item.hrefLabel ?? ui.more} ↗</a></div>}</div>
      </li>))}
    </ul>
  </div>;
}

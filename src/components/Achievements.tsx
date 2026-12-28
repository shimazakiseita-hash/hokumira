"use client";
import { useId, useState } from "react";
import { ui } from "@/content/site";
export default function Achievements({ heading, items }: { heading: string; items: readonly { title: string; description: string }[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <div>
    <h4 className="achievements-heading mb-4 text-lg font-bold">{heading}</h4>
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="achievements-toggle mb-4 min-h-11 w-full items-center justify-between gap-3 text-left text-lg font-bold">
      <span>{heading}{ui.achievementCount.replace("{count}", String(items.length))}</span><span aria-hidden="true">{open ? ui.collapse : ui.expand}</span>
    </button>
    <ul id={id} data-open={open} className="achievements-list grid gap-6 lg:grid-cols-2">
      {items.map((item) => <li key={item.title} className="min-w-0 border-t border-line pt-4"><p className="text-[15px] font-bold">{item.title}</p><p className="mt-2 text-sm leading-[1.75] text-muted">{item.description}</p></li>)}
    </ul>
  </div>;
}

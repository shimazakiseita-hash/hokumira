"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

type Logo = { kind: string; name: string; src: string; width: number; height: number };

export default function PartnerMarquee({ logos, pause, play }: { logos: Logo[]; pause: string; play: string }) {
  const [paused, setPaused] = useState(false);
  return <div className={paused ? "is-paused" : undefined}>
    <div className="flex justify-end"><button type="button" className="marquee-toggle rounded-full border border-line px-4 py-1.5 text-xs hover:border-primary" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? play : pause}<span aria-hidden="true" className="ml-2">{paused ? "▶" : "Ⅱ"}</span></button></div>
    {(["municipality", "company"] as const).map((kind) => <div key={kind} className={`partner-lane ${kind === "municipality" ? "partner-lane-right" : ""}`} style={{ "--dur": kind === "municipality" ? "45s" : "55s" } as CSSProperties}>
      <div className="partner-track">{[0, 1].map((group) => <div key={group} className="partner-group" aria-hidden={group === 1 ? true : undefined}>
        {Array.from({ length: kind === "municipality" ? 4 : 3 }, (_, copy) => logos.filter((logo) => logo.kind === kind).map((logo) => <div key={`${copy}-${logo.name}`} className="partner-item" aria-hidden={copy > 0 ? true : undefined}><Image src={logo.src} width={logo.width} height={logo.height} alt={group === 0 && copy === 0 ? logo.name : ""} sizes="240px" className="h-11 w-auto max-w-[140px] object-contain md:h-14 md:max-w-[180px]" /></div>))}
      </div>)}</div>
    </div>)}
  </div>;
}

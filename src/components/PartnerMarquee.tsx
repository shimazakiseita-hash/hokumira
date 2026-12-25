import Image from "next/image";
import { type CSSProperties } from "react";

type Logo = { kind: string; name: string; src?: string; width?: number; height?: number };

export default function PartnerMarquee({ logos }: { logos: Logo[] }) {
  const midpoint = Math.ceil(logos.length / 2);
  const lanes = [logos.slice(0, midpoint), logos.slice(midpoint)];

  return <div>
    {lanes.map((laneLogos, lane) => <div key={lane} className={`partner-lane ${lane === 0 ? "partner-lane-right" : ""}`} style={{ "--dur": `${laneLogos.length * 3 * 3.5}s` } as CSSProperties}>
      <div className="partner-track">{[0, 1].map((group) => <div key={group} className="partner-group" aria-hidden={group === 1 ? true : undefined}>
        {Array.from({ length: 3 }, (_, copy) => laneLogos.map((logo) => <div key={`${copy}-${logo.name}`} className="partner-item" aria-hidden={copy > 0 ? true : undefined}>{logo.src ? <Image src={logo.src} width={logo.width} height={logo.height} alt={group === 0 && copy === 0 ? logo.name : ""} sizes="240px" className="h-11 w-auto max-w-[140px] object-contain md:h-14 md:max-w-[180px]" /> : <span className="flex h-11 items-center whitespace-nowrap text-[17px] font-bold tracking-wide text-ink md:h-14 md:text-[20px]">{logo.name}</span>}</div>))}
      </div>)}</div>
    </div>)}
  </div>;
}

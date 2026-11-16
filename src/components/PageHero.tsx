import Image from "next/image";
import Reveal from "./Reveal";
import BrandArcs from "./BrandArcs";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
export default function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line bg-base py-12 md:py-16">
      <Image src="/brand/hokkaido-silhouette.png" alt="" width={1200} height={1125} className="page-silhouette" />
      <BrandArcs className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-20 w-[420px] opacity-90" />
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} as="h1" />
        {lead && <Reveal delay={120}><p className="max-w-3xl text-muted">{lead}</p></Reveal>}
      </Container>
    </header>
  );
}

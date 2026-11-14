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
    <header className="relative isolate overflow-hidden border-b border-line bg-base py-16 md:py-24">
      <BrandArcs className="pointer-events-none absolute -right-20 bottom-0 -z-10 h-20 w-[420px] opacity-90" />
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} as="h1" />
        {lead && <p className="max-w-3xl text-muted">{lead}</p>}
      </Container>
    </header>
  );
}

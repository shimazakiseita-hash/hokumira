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
    <header className="border-b border-line bg-base py-16 md:py-24">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} as="h1" />
        {lead && <p className="max-w-3xl text-muted">{lead}</p>}
      </Container>
    </header>
  );
}

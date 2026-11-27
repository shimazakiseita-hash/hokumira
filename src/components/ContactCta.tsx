import Link from "next/link";
import Reveal from "./Reveal";
import { contact, headings, inquiryTypes, ui } from "@/content/site";
import EyebrowMark from "./EyebrowMark";
import BrandArcs from "./BrandArcs";
import Container from "./Container";
import ButtonLink from "./ButtonLink";
export default function ContactCta() {
  return (
    <section className="section on-dark relative isolate overflow-hidden bg-primary text-white">
      <BrandArcs className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[70px] w-[50%] opacity-35 [&_path]:fill-white" />
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <Reveal>
          <p className="eyebrow !text-white">
            <EyebrowMark />{headings.contact.eyebrow}
          </p>
          <h2 className="text-2xl font-bold md:text-[34px]">{headings.contact.title}</h2>
          <p className="mt-4 max-w-2xl text-[15px] md:text-[16px]">{contact.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {inquiryTypes.filter((type) => type.value !== "other").map((type) => (
              <Link key={type.value} href={`/contact?type=${type.value}`} className="contact-chip inline-flex items-center gap-3 rounded-full border border-white/75 px-4 py-2 text-sm font-medium hover:bg-white hover:text-primary">{type.label}<span aria-hidden="true">→</span></Link>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}><ButtonLink href="/contact" variant="ghost">
          {ui.contact}
        </ButtonLink></Reveal>
      </Container>
    </section>
  );
}

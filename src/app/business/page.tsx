import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import {
  seo,
  headings,
  businesses,
  businessCopy,
  memberships,
  ui,
} from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import StatusBadge from "@/components/StatusBadge";
import ButtonLink from "@/components/ButtonLink";
import ContactCta from "@/components/ContactCta";
export const metadata: Metadata = {
  ...seo.pages.business,
  alternates: { canonical: "/business" },
};
export default function Business() {
  return (
    <>
      <PageHero {...headings.business} lead={businessCopy.note} />
      {businesses.map((b, i) => (
        <section
          key={b.id}
          id={b.id}
          className={`section scroll-mt-16 md:scroll-mt-20 ${i % 2 ? "bg-base" : ""}`}
        >
          <Container>
            <Reveal className="grid gap-8 md:grid-cols-2 md:gap-16">
            <div>
              <p className="text-5xl font-medium text-primary md:text-6xl">
              {b.number}
              </p>
              <StatusBadge status={b.status} />
              <h2 className="mb-6 text-2xl font-bold md:text-3xl">{b.title}</h2>
              <p className="max-w-3xl text-muted">{b.description}</p>
            </div>
            <div className="md:border-l md:border-line md:pl-10">
              <h3 className="mb-4 font-bold">{ui.mainItems}</h3>
              <ul className="space-y-3">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-3 size-1.5 shrink-0 rounded-full bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            </Reveal>
          </Container>
        </section>
      ))}
      <section id="membership" className="section scroll-mt-16 bg-base md:scroll-mt-20">
        <Container>
          <SectionHeading {...headings.membership} />
          <div className="grid gap-5 lg:grid-cols-3">
            {memberships.map((m, i) => (
              <Reveal as="article" delay={i * 80}
                key={m.title}
                className="flex flex-col border border-line bg-white p-7"
              >
                <h3 className="mb-6 text-xl font-bold text-primary">
                  {m.title}
                </h3>
                <p className="mb-6 text-sm text-muted">{m.benefit}</p>
                <ul className="mb-8 space-y-4 text-sm">
                  {m.items.map((item) => (
                    <li key={item} className="border-b border-line pb-4">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <ButtonLink href={m.href} variant="secondary">
                    {ui.contact}
                  </ButtonLink>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-7 text-sm text-muted">{businessCopy.feeNote}</p>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}

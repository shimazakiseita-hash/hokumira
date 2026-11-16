import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { seo, headings, about, intro } from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ContactCta from "@/components/ContactCta";
export const metadata: Metadata = {
  ...seo.pages.about,
  alternates: { canonical: "/about" },
};
export default function About() {
  return (
    <>
      <PageHero {...headings.about} />
      <section className="section">
        <Container>
          <SectionHeading {...headings.vision} />
          <Reveal className="border-l-4 border-accent bg-base p-7 md:p-12">
            <p className="max-w-4xl text-2xl leading-relaxed font-bold text-primary md:text-3xl">
              {about.vision}
            </p>
          </Reveal>
          <Reveal className="mt-12 max-w-[46rem] space-y-6">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </Container>
      </section>
      <section className="section bg-base">
        <Container>
          <SectionHeading {...headings.overview} />
          <Reveal><dl className="border-t border-line">
            {about.overview.map((o) => (
              <div
                key={o.label}
                className="grid gap-2 border-b border-line py-6 md:grid-cols-[200px_1fr]"
              >
                <dt className="font-bold text-primary">{o.label}</dt>
                <dd>{o.value}</dd>
              </div>
            ))}
          </dl></Reveal>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}

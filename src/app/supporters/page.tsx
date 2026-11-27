import ContactCta from "@/components/ContactCta";
import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { headings, seo, supporters, supportersCopy } from "@/content/site";

export const metadata: Metadata = {
  ...seo.pages.supporters,
  openGraph: { ...seo.openGraphBase, ...seo.pages.supporters, images: [seo.openGraphImage], url: "/supporters" },
  twitter: { card: "summary_large_image", images: [seo.openGraphImage], ...seo.pages.supporters },
  alternates: { canonical: "/supporters" },
};

export default function Supporters() {
  return (
    <>
      <PageHero {...headings.supporters} lead={supportersCopy.lead} />
      <section className="section">
        <Container className="space-y-20">
          {supporters.map((supporter) => (
            <Reveal as="article" key={supporter.name} className="grid items-center gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-12 lg:gap-20">
              <Image
                {...supporter.photo}
                alt={supporter.photo.alt}
                sizes="(min-width: 768px) 320px, (min-width: 392px) 360px, calc(100vw - 32px)"
                className="mx-auto aspect-[4/5] w-full max-w-[360px] rounded-lg object-cover md:max-w-[320px]"
              />
              <div>
                <p className="text-sm text-muted">{supporter.affiliation}</p>
                <h2 className="mt-2 text-3xl font-bold text-primary md:text-4xl">{supporter.name}</h2>
                <div aria-hidden="true" className="mt-6 h-1 w-12 bg-accent" />
                <blockquote className="relative isolate mt-8 px-3 pt-6">
                  <span aria-hidden="true" className="absolute -top-3 left-0 -z-10 font-serif text-[80px] leading-none text-accent/30">{supportersCopy.quoteMark}</span>
                  <p className="leading-[2.2] md:text-[18px]">{supporter.message}</p>
                </blockquote>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>
      <ContactCta />
    </>
  );
}

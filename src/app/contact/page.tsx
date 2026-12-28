import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { Suspense } from "react";
import { seo, headings, contact, CONTACT_EMAIL } from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import ContactForm from "./ContactForm";
export const metadata: Metadata = {
  ...seo.pages.contact,
  openGraph: { ...seo.openGraphBase, ...seo.pages.contact, images: [seo.openGraphImage], url: "/contact" },
  twitter: { card: "summary_large_image", images: [seo.openGraphImage], ...seo.pages.contact },
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return (
    <>
      <PageHero {...headings.contact} lead={contact.lead} />
      <section className="section bg-base">
        <Container className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <h2 className="mb-6 text-[18px] md:text-xl font-bold">{contact.topicsHeading}</h2>
              <ul className="space-y-5">
                {contact.topics.map((topic, i) => (
                  <li key={topic.label} className="flex gap-4">
                    <span aria-hidden="true" className={`w-[3px] shrink-0 self-stretch rounded-full ${i === 0 ? "bg-accent" : i === 2 ? "bg-sub" : "bg-primary"}`} />
                    <div><h3 className="text-[16px] font-bold text-primary">{topic.label}</h3><p className="mt-1 text-sm leading-[1.75] text-muted">{topic.text}</p></div>
                  </li>
                ))}
              </ul>
              {process.env.NEXT_PUBLIC_FORM_ENDPOINT && <div className="mt-8 border-t border-line pt-7">
                <h2 className="mb-5 text-[18px] md:text-xl font-bold">{contact.flowHeading}</h2>
                <ol>
                  {contact.flow.map((step, i) => (
                    <li key={step} className="relative flex items-start gap-3 pb-5 last:pb-0">
                      {i < contact.flow.length - 1 && <span aria-hidden="true" className="absolute top-7 bottom-0 left-3.5 border-l border-primary/25" />}
                      <span className="relative flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{i + 1}</span>
                      <span className="text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>}
              <div className="mt-8 border-t border-line pt-7">
                <h2 className="mb-2 text-[18px] md:text-xl font-bold">{contact.emailHeading}</h2>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">{CONTACT_EMAIL}</a>
              </div>
            </Reveal>
          </div>
          <Reveal className="order-1 min-w-0 overflow-hidden rounded-lg border border-line bg-white lg:order-2 lg:col-span-7">
            <div aria-hidden="true" className="h-1.5 bg-gradient-to-r from-primary via-sub to-accent" />
            <div className="p-6 md:p-10">
              <Suspense fallback={<p role="status">{contact.loading}</p>}>
                <ContactForm />
              </Suspense>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

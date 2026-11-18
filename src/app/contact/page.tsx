import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { Suspense } from "react";
import { seo, headings, contact, CONTACT_EMAIL } from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import ContactForm from "./ContactForm";
export const metadata: Metadata = {
  ...seo.pages.contact,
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
              <h2 className="mb-6 text-xl font-bold">{contact.topicsHeading}</h2>
              <ul className="space-y-5">
                {contact.topics.map((topic, i) => (
                  <li key={topic.label} className="flex gap-4">
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${i === 0 ? "bg-accent/10 text-accent" : i === 2 ? "bg-sub/10 text-sub" : "bg-primary/10 text-primary"}`}>
                      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        {i === 0 ? <><path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6M22 9v7" /></> :
                          i === 1 ? <><path d="M5 21V3h14v18M3 21h18M10 21v-4h4v4M9 7h1m4 0h1M9 11h1m4 0h1" /></> :
                          i === 2 ? <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></> :
                          <path d="M12 5v15M12 5C9 3 5 3 2 4v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z" />}
                      </svg>
                    </span>
                    <div><h3 className="text-sm font-bold text-primary">{topic.label}</h3><p className="mt-1 text-sm text-muted">{topic.text}</p></div>
                  </li>
                ))}
              </ul>
              {process.env.NEXT_PUBLIC_FORM_ENDPOINT && <div className="mt-8 border-t border-line pt-7">
                <h2 className="mb-5 text-lg font-bold">{contact.flowHeading}</h2>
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
                <h2 className="mb-2 text-sm font-bold">{contact.emailHeading}</h2>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">{CONTACT_EMAIL}</a>
              </div>
            </Reveal>
          </div>
          <Reveal className="order-1 min-w-0 overflow-hidden rounded-xl border border-line bg-white lg:order-2 lg:col-span-7">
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

import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { Suspense } from "react";
import { seo, headings, contact } from "@/content/site";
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
      <section className="section">
        <Container>
          <Reveal className="mx-auto max-w-2xl">
            <Suspense fallback={<p role="status">{contact.loading}</p>}>
              <ContactForm />
            </Suspense>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

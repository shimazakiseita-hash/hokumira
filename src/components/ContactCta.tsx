import { contact, headings, ui } from "@/content/site";
import Container from "./Container";
import ButtonLink from "./ButtonLink";
export default function ContactCta() {
  return (
    <section className="bg-primary py-16 text-white md:py-20">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="mb-3 text-xs tracking-[.2em]">
            {headings.contact.eyebrow}
          </p>
          <h2 className="text-2xl font-bold md:text-3xl">{contact.cta}</h2>
          <p className="mt-4 max-w-2xl text-sm">{contact.lead}</p>
        </div>
        <ButtonLink href="/contact" variant="ghost">
          {ui.contact}
        </ButtonLink>
      </Container>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  seo,
  home,
  headings,
  intro,
  businesses,
  results,
  audiences,
  ui,
} from "@/content/site";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import ContactCta from "@/components/ContactCta";
export const metadata: Metadata = {
  title: { absolute: seo.pages.home.title },
  description: seo.pages.home.description,
  alternates: { canonical: "/" },
};
export default function Home() {
  return (
    <>
      <section className="hero">
        <Container className="relative z-10 flex flex-col justify-center py-20 md:min-h-[76svh] md:py-28">
          <p className="eyebrow">{home.eyebrow}</p>
          <h1 className="max-w-[860px] text-3xl leading-snug font-bold md:text-5xl md:leading-snug">
            {home.catchcopy}
          </h1>
          <p className="mt-7 max-w-2xl text-muted">{home.lead}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/about">{headings.about.title}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              {ui.contact}
            </ButtonLink>
          </div>
        </Container>
      </section>
      <section className="section border-t border-line">
        <Container className="grid gap-6 md:grid-cols-[1fr_2fr]">
          <SectionHeading {...headings.about} />
          <div className="space-y-5">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-4">
              <ButtonLink href="/about" variant="secondary">
                {ui.more}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <section className="section bg-base">
        <Container>
          <SectionHeading {...headings.business} />
          <div className="grid gap-5 md:grid-cols-3">
            {businesses.map((b) => (
              <article
                key={b.id}
                className="flex flex-col border border-line bg-white p-7"
              >
                <p className="mb-6 text-sm font-bold tracking-widest text-primary">
                  {b.number}
                </p>
                <h3 className="mb-5 text-xl font-bold">{b.title}</h3>
                <p className="mb-8 text-sm text-muted">{b.summary}</p>
                <Link
                  href={`/business#${b.id}`}
                  aria-label={`${b.title} ${ui.more}`}
                  className="mt-auto flex items-center justify-between border-t border-line pt-5 text-sm font-bold text-primary"
                >
                  {ui.more}
                  <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <SectionHeading {...headings.results} />
          <p className="-mt-3 mb-10 text-sm text-muted">{home.resultsNote}</p>
          <div className="grid gap-10 md:grid-cols-2">
            {results.map((r) => (
              <article key={r.title}>
                {r.image ? (
                  <Image
                    src={r.image}
                    alt={r.title}
                    width={640}
                    height={480}
                    className="mb-6 aspect-[4/3] object-cover"
                  />
                ) : (
                  <ImagePlaceholder />
                )}
                <h3 className="mb-4 text-xl font-bold">{r.title}</h3>
                <p className="text-muted">{r.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section bg-base">
        <Container>
          <SectionHeading {...headings.audience} />
          <div className="grid gap-5 md:grid-cols-3">
            {audiences.map((a) => (
              <Link
                key={a.type}
                href={a.href}
                className="group flex flex-col border border-line bg-white p-7 transition-colors hover:border-primary"
              >
                <h3 className="mb-4 text-lg font-bold">{a.label}</h3>
                <p className="text-sm text-muted">{a.text}</p>
                <span
                  aria-hidden="true"
                  className="mt-8 self-end text-xl text-primary"
                >
                  ↗
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}

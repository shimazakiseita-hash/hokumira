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
  resultsPhoto,
  audiences,
  ui,
} from "@/content/site";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";
import BrandArcs from "@/components/BrandArcs";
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
        <Image src="/brand/hokkaido-silhouette.png" alt="" width={1200} height={1125} priority fetchPriority="high" sizes="(min-width: 768px) 650px, 90vw" className="hero-silhouette" />
        <Container className="hero-content relative z-10 flex flex-col justify-center pt-20 pb-12">
          <h1 className="hero-title text-[1.375rem] font-bold sm:text-3xl md:text-[3.25rem]">
            {home.catchcopy.map((line) => <span key={line} className="block">{line}</span>)}
          </h1>
          <p className="mt-7 max-w-xl text-muted md:text-[17px]">{home.lead}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/about">{headings.about.title}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">{ui.contact}</ButtonLink>
          </div>
        </Container>
        <BrandArcs className="hero-arcs" />
      </section>
      <section className="section home-intro border-t border-line">
        <Container className="grid gap-6 md:grid-cols-[1fr_2fr]">
          <SectionHeading {...headings.about} />
          <div className="space-y-5">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-4">
              <Link href="/about" className="text-link">{ui.more}</Link>
            </div>
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <SectionHeading {...headings.business} />
          <div>
            {businesses.map((b) => (
              <article key={b.id} className="grid grid-cols-[2rem_1fr] items-baseline gap-x-4 gap-y-5 border-t border-line py-8 last:border-b md:grid-cols-[48px_1fr_1.4fr_auto] lg:grid-cols-[80px_1fr_1.4fr_auto] md:gap-x-6">
                <p className="text-sm font-medium tracking-widest text-primary">{b.number}</p>
                <h3 className="text-lg font-bold">{b.title}</h3>
                <p className="col-span-2 text-[15px] text-muted md:text-[16px] md:col-span-1">{b.summary}</p>
                <Link href={`/business#${b.id}`} aria-label={`${b.title} ${ui.more}`} className="text-link col-span-2 justify-self-start whitespace-nowrap md:col-span-1">{ui.more}</Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section bg-base">
        <Container>
          <SectionHeading {...headings.results} />
          <p className="-mt-3 mb-10 text-sm text-muted">{home.resultsNote}</p>
          <Image
            {...resultsPhoto}
            alt={resultsPhoto.alt}
            sizes="(min-width: 1280px) 1120px, 100vw"
            className="mb-10 h-auto w-full rounded-[2px] object-cover"
          />
          <div className="grid gap-10 md:grid-cols-2">
            {results.map((r) => (
              <article key={r.text} className="bg-white p-7 md:p-10">
                {r.image && <Image src={r.image} alt="" width={640} height={480} className="mb-6 aspect-[4/3] object-cover" />}
                <dl className={`mb-8 grid gap-4 ${r.figures.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
                  {r.figures.map((figure) => (
                    <div key={figure.label} className="flex flex-col">
                      <dt className="order-2 mt-2 text-xs text-muted">{figure.label}</dt>
                      <dd className="text-primary"><span className="text-5xl font-bold md:text-6xl">{figure.value}</span><span className="ml-2 text-lg">{figure.unit}</span></dd>
                    </div>
                  ))}
                </dl>
                <p className="text-muted">{r.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <SectionHeading {...headings.audience} />
          <div className="grid gap-5 md:grid-cols-3">
            {audiences.map((a) => (
              <Link
                key={a.type}
                href={a.href}
                className={`group flex flex-col border-t-[3px] bg-white p-7 transition-colors hover:bg-base ${a.type === "student" ? "border-accent" : a.type === "company" ? "border-primary" : "border-sub"}`}
              >
                <h3 className="mb-4 text-lg font-bold">{a.label}</h3>
                <p className="text-[15px] text-muted md:text-[16px]">{a.text}</p>
                <span className="text-link mt-auto pt-8">{ui.contactLink}</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}

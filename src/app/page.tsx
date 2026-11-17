import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import HeroMotion from "@/components/HeroMotion";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  news, marquee, seo,
  home,
  headings,
  intro,
  businesses,
  memberships,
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
        <HeroMotion />
        <div className="hero-parallax">
        <Image src="/brand/hokkaido-silhouette.png" alt="" width={1200} height={1125} priority fetchPriority="high" sizes="(min-width: 768px) 650px, 90vw" className="hero-silhouette" /></div>
        <Container className="hero-content relative z-10 flex flex-col justify-center pt-20 pb-12">
          <h1 className="hero-title text-[1.375rem] font-bold sm:text-3xl md:text-[3.25rem]">
            {home.catchcopy.map((line, i) => <span key={line} className="hero-mask block"><span className="hero-line block" style={{ animationDelay: `${i * 120}ms` }}>{line}</span></span>)}
          </h1>
          <p className="hero-lead mt-7 max-w-xl text-muted md:text-[17px]">{home.lead}</p>
          <div className="hero-buttons mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/about">{headings.about.title}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">{ui.contact}</ButtonLink>
          </div>
        </Container>
        <BrandArcs className="hero-arcs" />
      </section>
      <section className="news-section border-t border-line">
        <Container className="grid gap-3 md:grid-cols-[1fr_2fr]">
          <SectionHeading {...headings.news} />
          <Reveal>{news.map((item) => <div key={item.date} className="grid gap-2 border-y border-line py-6 md:grid-cols-[120px_1fr] md:gap-6"><time dateTime={item.date} className="text-sm font-medium text-primary">{item.date.replaceAll("-", ".")}</time><p>{item.title}</p></div>)}</Reveal>
        </Container>
      </section>
      <section className="section home-intro border-t border-line">
        <Container className="grid gap-6 md:grid-cols-[1fr_2fr]">
          <SectionHeading {...headings.about} />
          <Reveal className="space-y-5">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-4">
              <Link href="/about" className="text-link">{ui.more}</Link>
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="section">
        <Container>
          <SectionHeading {...headings.business} />
          <div>
            {businesses.map((b, i) => (
              <Reveal as="article" delay={i * 80} key={b.id} className="business-row grid grid-cols-[2rem_1fr] items-baseline gap-x-4 gap-y-5 border-t border-line py-8 last:border-b md:grid-cols-[48px_1fr_1.4fr_auto] lg:grid-cols-[80px_1fr_1.4fr_auto] md:gap-x-6">
                <p className="text-sm font-medium tracking-widest text-primary">{b.number}</p>
                <h3 className="text-lg font-bold">{b.title}</h3>
                <p className="col-span-2 text-[15px] text-muted md:text-[16px] md:col-span-1">{b.summary}</p>
                <Link href={`/business#${b.id}`} aria-label={`${b.title} ${ui.more}`} className="text-link col-span-2 justify-self-start whitespace-nowrap md:col-span-1">{ui.more}</Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section border-t border-line bg-white">
        <Container>
          <SectionHeading {...headings.membership} />
          <div className="grid gap-5 lg:grid-cols-3">
            {memberships.map((m, i) => (
              <Reveal as="article" delay={i * 80} key={m.title}>
                <div className="membership-card flex h-full flex-col border border-line bg-white p-7 md:p-8">
                  <span aria-hidden="true" className={`mb-6 h-1 w-10 ${["bg-accent", "bg-primary", "bg-sub"][i]}`} />
                  <h3 className="mb-5 text-xl font-bold text-primary">{m.title}</h3>
                  <p className="mb-8 text-[15px] text-muted md:text-[16px]">{m.benefit}</p>
                  <div className="mt-auto">
                    <ButtonLink href={m.href} variant="secondary">{ui.contact}</ButtonLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/business#membership" className="text-link">{ui.membershipMore}</Link>
          </div>
        </Container>
      </section>
      <section className="section bg-base">
        <Container>
          <SectionHeading {...headings.results} />
          <p className="-mt-3 mb-10 text-sm text-muted">{home.resultsNote}</p>
          <div className="mb-10 overflow-hidden"><Reveal variant="zoom"><Image
            {...resultsPhoto}
            alt={resultsPhoto.alt}
            sizes="(min-width: 1280px) 1120px, 100vw"
            className="h-auto w-full rounded-[2px] object-cover"
          /></Reveal></div>
          <div className="grid gap-10 md:grid-cols-2">
            {results.map((r, i) => (
              <Reveal as="article" delay={i * 80} key={r.text} className="bg-white p-7 md:p-10">
                {r.image && <Image src={r.image} alt="" width={640} height={480} className="mb-6 aspect-[4/3] object-cover" />}
                <dl className={`mb-8 grid gap-4 ${r.figures.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
                  {r.figures.map((figure) => (
                    <div key={figure.label} className="flex flex-col">
                      <dt className="order-2 mt-2 text-xs text-muted">{figure.label}</dt>
                      <dd className="text-primary"><span className="text-5xl font-bold md:text-6xl"><CountUp value={figure.value} /></span><span className="ml-2 text-lg">{figure.unit}</span></dd>
                    </div>
                  ))}
                </dl>
                <p className="text-muted">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0, 1, 2, 3].map((i) => <span className="marquee-copy" key={i}>{marquee}<span className="marquee-dot">•</span></span>)}</div></div>
      <section className="section">
        <Container>
          <SectionHeading {...headings.audience} />
          <div className="grid gap-5 md:grid-cols-3">
            {audiences.map((a, i) => (
              <Reveal key={a.type} delay={i * 80} className="h-full"><Link
                href={a.href}
                className={`audience-card group flex h-full flex-col border-t-[3px] bg-white p-7 transition-colors hover:bg-base ${a.type === "student" ? "border-accent" : a.type === "company" ? "border-primary" : "border-sub"}`}
              >
                <h3 className="mb-4 text-lg font-bold">{a.label}</h3>
                <p className="text-[15px] text-muted md:text-[16px]">{a.text}</p>
                <span className="text-link mt-auto pt-8">{ui.contactLink}</span>
              </Link></Reveal>
            ))}
          </div>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}

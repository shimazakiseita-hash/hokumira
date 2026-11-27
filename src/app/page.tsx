import Reveal from "@/components/Reveal";
import StatCard from "@/components/StatCard";
import ResultImages from "@/components/ResultImages";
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
  activityResults,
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
                <Link href="/business" aria-label={`${b.title} ${ui.more}`} className="text-link col-span-2 justify-self-start whitespace-nowrap md:col-span-1">{ui.more}</Link>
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
          <div className="grid gap-8 md:grid-cols-2">
            {activityResults.map((result) => <Reveal as="article" key={result.id} className="flex flex-col border border-line bg-white">
              <ResultImages images={result.images} compact />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="text-xl font-bold">{result.title}</h3>
                <p className="mt-3 mb-6 text-sm text-muted">{result.meta}</p>
                <StatCard {...result.stats[0]} />
                <div className="mt-auto pt-7"><Link href={`/business#${result.id}`} className="text-link">{ui.more}</Link></div>
              </div>
            </Reveal>)}
          </div>
        </Container>
      </section>
      <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0, 1, 2, 3].map((i) => <span className="marquee-copy" key={i}>{marquee}<span className="marquee-dot">•</span></span>)}</div></div>
      <ContactCta />
    </>
  );
}

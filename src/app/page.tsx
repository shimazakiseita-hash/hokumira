import EyebrowMark from "@/components/EyebrowMark";
import MembershipCard from "@/components/MembershipCard";
import Reveal from "@/components/Reveal";
import StatCard from "@/components/StatCard";
import ResultImages from "@/components/ResultImages";
import ArcDivider from "@/components/ArcDivider";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  news, marquee, seo, directors, supporters,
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
  openGraph: { ...seo.openGraphBase, ...seo.pages.home, images: [seo.openGraphImage], url: "/" },
  twitter: { card: "summary_large_image", images: [seo.openGraphImage], ...seo.pages.home },
  alternates: { canonical: "/" },
};
export default function Home() {
  return (
    <>
      <section className="hero">
        <Container className="hero-content relative z-10 grid items-center gap-10 lg:grid-cols-[minmax(662px,1.6fr)_1fr] lg:gap-6">
          <div className="relative isolate">
            <div aria-hidden="true" className="hero-silhouette -z-10" />
          <h1 className="hero-title text-[30px] font-bold sm:text-[40px] md:text-[3.25rem]">
            {home.catchcopy.map((line, i) => <span key={line} className="hero-mask block"><span className="hero-line block" style={{ animationDelay: `${i * 120}ms` }}>{line}</span></span>)}
          </h1>
          <p className="hero-lead mt-7 max-w-xl text-muted md:text-[17px]">{home.lead}</p>
          <div className="hero-buttons mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/about">{headings.about.title}</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">{ui.contact}</ButtonLink>
          </div>
          </div>
          <div className="hero-visual relative min-w-0">
            <svg aria-hidden="true" className="absolute h-0 w-0"><defs><clipPath id="hero-curve" clipPathUnits="objectBoundingBox"><path d="M0,.18 C.12,-.04 .78,-.04 .96,.16 C1,.2 1,.25 1,.3 L1,.86 C.94,.98 .48,1 .12,.98 C.02,.97 0,.92 0,.86Z" /></clipPath></defs></svg>
            <div className="hero-main overflow-hidden"><Image {...activityResults[0].images[0]} alt={activityResults[0].images[0].alt} priority fetchPriority="high" sizes="(min-width: 1152px) 438px, (min-width: 1024px) calc(100vw - 714px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)" className="hero-photo h-full w-full object-cover" /></div>
            <div className="hero-secondary absolute -bottom-8 -left-8 hidden w-[52%] overflow-hidden rounded-lg border-[6px] border-white lg:block"><Image {...activityResults[1].images[0]} alt={activityResults[1].images[0].alt} loading="lazy" sizes="(min-width: 1152px) 228px, 160px" className="aspect-[4/3] w-full object-cover" /></div>
          </div>
        </Container>
        <BrandArcs className="hero-arcs" />
      </section>
      <section className="news-section border-t border-line">
        <Container className="grid gap-3 md:grid-cols-[1fr_2fr]">
          <SectionHeading {...headings.news} />
          <Reveal>{news.map((item) => <div key={item.date} className="grid gap-2 border-y border-line py-6 md:grid-cols-[120px_1fr] md:gap-6"><time dateTime={item.date} className="text-sm font-medium text-primary">{item.date.replaceAll("-", ".")}</time><p>{item.href ? <Link href={item.href} className="hover:text-primary">{item.title}<span aria-hidden="true" className="ml-2">→</span></Link> : item.title}</p></div>)}</Reveal>
        </Container>
      </section>
      <section className="section home-intro border-t border-line">
        <Container className="grid gap-6 md:grid-cols-[1fr_2fr]">
          <SectionHeading {...headings.about} />
          <Reveal className="space-y-5">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="flex items-center gap-5 pt-4">
              <Image {...directors.representative.photo} alt={directors.representative.photo.alt} sizes="120px" style={{ objectPosition: directors.representative.photo.position }} className="aspect-[4/5] w-[120px] shrink-0 rounded-lg object-cover" />
              <div><p className="text-sm text-primary">{directors.representative.shortRole}</p><h3 className="font-bold">{directors.representative.name}</h3><p className="mt-2 text-sm font-medium text-primary">{directors.representative.catch}</p><Link href="/about#members" className="text-link mt-3 inline-block">{ui.membersLink}</Link></div>
            </div>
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
      <section className="section border-t border-line bg-[#EEF6E3]">
        <Container>
          <SectionHeading {...headings.membership} />
          <div className="grid gap-5 lg:grid-cols-3">
            {memberships.map((m, i) => (
              <Reveal as="article" delay={i * 80} key={m.title}>
                <MembershipCard member={m} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/business#membership" className="text-link">{ui.membershipMore}</Link>
          </div>
        </Container>
      </section>
      <section className="section relative bg-base"><ArcDivider />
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
      <section className="border-y border-line bg-base py-10"><Container><Reveal className="max-w-3xl mx-auto"><p className="eyebrow"><EyebrowMark />{headings.supporters.eyebrow}</p><blockquote className="text-lg font-medium">{supporters[0].excerpt}</blockquote><div className="mt-5 flex items-center gap-4"><Image {...supporters[0].photo} alt={supporters[0].photo.alt} sizes="56px" className="size-14 rounded-full object-cover" /><div><p className="text-sm text-muted">{supporters[0].affiliation}</p><p className="font-bold">{supporters[0].name}</p></div></div><Link href="/supporters" className="text-link mt-5 inline-block">{ui.supportersLink}</Link></Reveal></Container></section>
      <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0, 1, 2, 3].map((i) => <span className="marquee-copy" key={i}>{marquee}<span className="marquee-dot">•</span></span>)}</div></div>
      <ContactCta />
    </>
  );
}

import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { seo, headings, businesses, businessCopy, memberships, educationMembership, activityResults, futureDay } from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import MembershipCard from "@/components/MembershipCard";
import ContactCta from "@/components/ContactCta";
import StatCard from "@/components/StatCard";
import ResultImages from "@/components/ResultImages";
export const metadata: Metadata = { ...seo.pages.business,
  openGraph: { ...seo.openGraphBase, ...seo.pages.business, images: [seo.openGraphImage], url: "/business" },
  twitter: { card: "summary_large_image", images: [seo.openGraphImage], ...seo.pages.business }, alternates: { canonical: "/business" } };
export default function Business() {
  return <>
    <PageHero {...headings.business} />
    {businesses.map((b, i) => {
      const result = activityResults[i];
      return <section key={b.id} id={b.id} className={`section scroll-mt-24 ${i % 2 ? "bg-base" : ""}`}>
        <Container>
          <Reveal className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-16">
            <div><p className="mb-4 text-5xl font-medium text-primary">{b.number}</p><h2 className="mb-6 text-2xl font-bold md:text-3xl">{b.title}</h2><div className="space-y-4 text-muted">{b.leads.map((lead) => <p key={lead}>{lead}</p>)}</div></div>
            {b.items.length > 0 && <ul className="business-goals space-y-4 self-center font-medium">{b.items.map((item) => <li key={item}>{item}</li>)}</ul>}
          </Reveal>
          <article id={result.id} className="mt-16 scroll-mt-24 border border-line bg-white p-5 md:p-8">
            <div className="grid items-start gap-8 lg:grid-cols-[5fr_7fr]"><Reveal variant="fade"><ResultImages images={result.images} /></Reveal><div className="min-w-0"><Reveal><p className="eyebrow">{businessCopy.result}</p><h3 className="text-xl font-bold md:text-2xl">{result.title}</h3><p className="mt-3 mb-8 text-sm text-muted">{result.meta}</p></Reveal>
            {result.facts.length > 0 && <Reveal className="mt-6 space-y-2">{result.facts.map((fact) => <p key={fact}>{fact}</p>)}</Reveal>}
            {result.caption && <p className="mt-8 mb-4 text-sm font-bold">{result.caption}</p>}
            {result.stats.length > 0 && <div className={`mt-6 grid gap-4 ${result.stats.length > 1 ? "grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]" : ""}`}>{result.stats.map((stat) => <Reveal key={stat.label}><StatCard {...stat} /></Reveal>)}</div>}
            <Reveal className="mt-8">{result.subheading && <h4 className="mb-4 text-lg font-bold text-primary">{result.subheading}</h4>}<p>{result.body}</p>{result.closing && <p className="result-closing mt-6 font-bold text-primary">{result.closing}</p>}{result.note && <p className="mt-5 text-xs text-muted">{result.note}</p>}</Reveal>
          </div></div></article>
        </Container>
      </section>;
    })}
    <section className="section"><Container>
      <Reveal><span className="inline-block rounded-full bg-base px-4 py-1 text-sm font-bold text-primary">{futureDay.badge}</span><h2 className="mt-5 text-2xl font-bold md:text-3xl">{futureDay.title}</h2><p className="mt-4 text-muted">{futureDay.sub}</p></Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2">{futureDay.stats.map((stat) => <Reveal key={stat.label}><StatCard {...stat} animate={false} planned /></Reveal>)}</div>
      <Reveal className="mt-12"><h3 className="mb-6 text-xl font-bold">{futureDay.flowHeading}</h3><ol className="day-timeline grid md:grid-cols-3">{futureDay.flow.map((step) => <li key={step.time} className="day-panel"><p className="day-time mb-3 font-bold">{step.time}</p><h4 className="mb-3 font-bold">{step.title}</h4><p className="text-sm">{step.body}</p></li>)}</ol></Reveal>
    </Container></section>
    <section id="membership" className="section scroll-mt-24 bg-[#EEF6E3]"><Container>
      <SectionHeading {...businessCopy.membership} /><p className="-mt-3 mb-10 text-muted">{businessCopy.membershipSub}</p>
      <div className="grid gap-5 md:grid-cols-2">{[...memberships, educationMembership].map((m, i) => <Reveal as="article" delay={i * 80} key={m.title} className="h-full"><MembershipCard member={m} detailed /></Reveal>)}</div>
      <p className="mt-7 text-sm text-muted">{businessCopy.feeNote}</p>
    </Container></section>
    <ContactCta />
  </>;
}

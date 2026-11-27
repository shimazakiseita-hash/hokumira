import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { seo, headings, businesses, businessCopy, memberships, educationMembership, activityResults, futureDay, ui } from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ButtonLink from "@/components/ButtonLink";
import ContactCta from "@/components/ContactCta";
import StatCard from "@/components/StatCard";
import ResultImages from "@/components/ResultImages";
export const metadata: Metadata = { ...seo.pages.business, alternates: { canonical: "/business" } };
export default function Business() {
  return <>
    <PageHero {...headings.business} />
    {businesses.map((b, i) => {
      const result = activityResults[i];
      return <section key={b.id} id={b.id} className={`section scroll-mt-24 ${i % 2 ? "bg-base" : ""}`}>
        <Container>
          <Reveal className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-16">
            <div><p className="mb-4 text-5xl font-medium text-primary">{b.number}</p><h2 className="mb-6 text-2xl font-bold md:text-3xl">{b.title}</h2><div className="space-y-4 text-muted">{b.leads.map((lead) => <p key={lead}>{lead}</p>)}</div></div>
            {b.items.length > 0 && <ul className="space-y-4 self-center border-l-2 border-accent pl-6">{b.items.map((item) => <li key={item}>{item}</li>)}</ul>}
          </Reveal>
          <article id={result.id} className="mt-16 scroll-mt-24 border border-line bg-white p-5 md:p-8">
            <Reveal><p className="eyebrow">{businessCopy.result}</p><h3 className="text-xl font-bold md:text-2xl">{result.title}</h3><p className="mt-3 mb-8 text-sm text-muted">{result.meta}</p></Reveal>
            <Reveal variant="fade"><ResultImages images={result.images} /></Reveal>
            {result.facts.length > 0 && <Reveal className="mt-6 space-y-2">{result.facts.map((fact) => <p key={fact}>{fact}</p>)}</Reveal>}
            {result.caption && <p className="mt-8 mb-4 text-sm font-bold">{result.caption}</p>}
            <div className={`mt-6 grid gap-4 ${result.stats.length > 1 ? "md:grid-cols-3" : ""}`}>{result.stats.map((stat) => <Reveal key={stat.label}><StatCard {...stat} /></Reveal>)}</div>
            <Reveal className="mt-8">{result.subheading && <h4 className="mb-4 text-lg font-bold text-primary">{result.subheading}</h4>}<p>{result.body}</p>{result.closing && <p className="mt-6 border-l-4 border-accent bg-base p-5 font-bold text-primary">{result.closing}</p>}{result.note && <p className="mt-5 text-xs text-muted">{result.note}</p>}</Reveal>
          </article>
        </Container>
      </section>;
    })}
    <section className="section"><Container>
      <Reveal><span className="inline-block rounded-full bg-base px-4 py-1 text-sm font-bold text-primary">{futureDay.badge}</span><h2 className="mt-5 text-2xl font-bold md:text-3xl">{futureDay.title}</h2><p className="mt-4 text-muted">{futureDay.sub}</p></Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2">{futureDay.stats.map((stat) => <Reveal key={stat.label}><StatCard {...stat} animate={false} /></Reveal>)}</div>
      <Reveal className="mt-12"><h3 className="mb-6 text-xl font-bold">{futureDay.flowHeading}</h3><ol className="grid gap-6 md:grid-cols-3">{futureDay.flow.map((step) => <li key={step.time} className="border-t-2 border-accent pt-5"><p className="mb-3 font-bold text-primary">{step.time}</p><h4 className="mb-3 font-bold">{step.title}</h4><p className="text-sm text-muted">{step.body}</p></li>)}</ol></Reveal>
    </Container></section>
    <section id="membership" className="section scroll-mt-24 bg-base"><Container>
      <SectionHeading {...businessCopy.membership} /><p className="-mt-3 mb-10 text-muted">{businessCopy.membershipSub}</p>
      <div className="grid gap-5 md:grid-cols-2">{[...memberships, educationMembership].map((m, i) => <Reveal as="article" delay={i * 80} key={m.title} className="flex flex-col border border-line bg-white p-7"><h3 className="mb-6 text-xl font-bold text-primary">{m.title}</h3><ul className="mb-8 list-disc space-y-4 pl-5 text-sm marker:text-accent">{m.items.map((item) => <li key={item}>{item}</li>)}</ul><div className="mt-auto"><ButtonLink href={m.href} variant="secondary">{ui.contact}</ButtonLink></div></Reveal>)}</div>
      <p className="mt-7 text-sm text-muted">{businessCopy.feeNote}</p>
    </Container></section>
    <ContactCta />
  </>;
}

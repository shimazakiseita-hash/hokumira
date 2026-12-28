import Image from "next/image";
import Achievements from "@/components/Achievements";
import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { seo, headings, about, intro, directors, advisors, supporters, supportersCopy, mvv, hokkaidoTeam, ui } from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ContactCta from "@/components/ContactCta";
export const metadata: Metadata = {
  ...seo.pages.about,
  openGraph: { ...seo.openGraphBase, ...seo.pages.about, images: [seo.openGraphImage], url: "/about" },
  twitter: { card: "summary_large_image", images: [seo.openGraphImage], ...seo.pages.about },
  alternates: { canonical: "/about" },
};
export default function About() {
  return (
    <>
      <PageHero {...headings.about} />
      <section className="section">
        <Container>
          <Reveal className="mb-12 max-w-[46rem] space-y-6">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <nav aria-label={ui.pageContents} className="flex flex-wrap gap-x-6 gap-y-3">
            {[{ id: "mvv", heading: headings.mvv }, { id: "overview", heading: headings.overview }, { id: "members", heading: headings.members }, { id: "hokkaido-team", heading: headings.hokkaidoTeam }, { id: "supporters", heading: headings.supporters }].map(({ id, heading }) => <a key={id} href={`#${id}`} className="text-link inline-flex min-h-11 items-center">{heading.title}</a>)}
          </nav>
          <div id="mvv" className="mt-12 scroll-mt-24 md:mt-20"><SectionHeading {...headings.mvv} /></div>
          <div className="space-y-10">
            <Reveal className="rounded-lg bg-primary p-7 text-white md:p-12">
              <h3 className="mb-4 text-[16px] font-bold md:text-lg">{mvv.mission.label}</h3>
              <p className="max-w-4xl text-2xl leading-relaxed font-bold md:text-[34px]">{mvv.mission.text}</p>
            </Reveal>
            <Reveal className="border-t border-line pt-7">
              <h3 className="mb-4 text-[16px] font-bold text-primary md:text-lg">{mvv.vision.label}</h3>
              <p className="max-w-4xl text-xl leading-relaxed [text-wrap:balance]! font-bold text-primary md:text-2xl">{mvv.vision.text}</p>
            </Reveal>
            <Reveal>
              <h3 className="mb-4 text-[16px] font-bold text-primary md:text-lg">{mvv.valueLabel}</h3>
              <ol className="grid gap-8 md:grid-cols-2">
                {mvv.values.map((value, index) => (
                  <li key={value.title} className="min-w-0 border-t border-line pt-5">
                    <span className="text-sm font-medium text-primary">{String(index + 1).padStart(2, "0")}</span>
                    <h4 className="mt-2 text-[18px] font-bold">{value.title}</h4>
                    <p className="mt-3 text-[15px] text-muted">{value.description}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </section>
      <section id="overview" className="section scroll-mt-24 bg-base">
        <Container>
          <SectionHeading {...headings.overview} />
          <Reveal><dl className="border-t border-line">
            {about.overview.map((o) => (
              <div
                key={o.label}
                className="grid gap-2 border-b border-line py-6 md:grid-cols-[200px_1fr]"
              >
                <dt className="font-bold text-primary">{o.label}</dt>
                <dd>{o.value}</dd>
              </div>
            ))}
          </dl></Reveal>
        </Container>
      </section>
      <section id="members" className="section scroll-mt-24 border-t border-line bg-white">
        <Container>
          <SectionHeading {...headings.members} />
          <article className="person-layout">
            <Reveal className="person-photo"><Image src={directors.representative.photo.src} width={directors.representative.photo.width} height={directors.representative.photo.height} alt={directors.representative.photo.alt} sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 120px" style={{ objectPosition: directors.representative.photo.position }} className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover" /></Reveal>
              <Reveal className="person-heading"><p className="mb-3 text-sm text-primary">{directors.representative.role}</p><h3 className="text-2xl font-bold md:text-3xl">{directors.representative.name}</h3><p className="mt-5 text-lg font-bold text-primary md:text-xl">{directors.representative.catch}</p></Reveal>
            <div className="person-body">
              <Reveal className="mt-8"><h4 className="mb-5 text-lg font-bold">{directors.messageHeading}</h4><div className="space-y-5">{directors.representative.paragraphs.map((segments, i) => <p key={i} data-representative-paragraph>{segments.map((segment, j) => segment.bold ? <strong key={j}>{segment.text}</strong> : <span key={j}>{segment.text}</span>)}</p>)}</div></Reveal>
              <Reveal className="mt-8"><h4 className="mb-4 text-lg font-bold">{directors.historyHeading}</h4><ul className="list-disc space-y-3 pl-5 text-sm leading-[1.75] marker:text-accent">{directors.representative.history.map((item) => <li key={item}>{item}</li>)}</ul><p className="result-closing mt-8 font-bold text-primary">{directors.representative.closing}</p></Reveal>
            </div>
          </article>
          <div id="advisor" className="mt-16 scroll-mt-24 rounded-lg bg-[color-mix(in_srgb,var(--color-sub)_6%,white)] p-6 md:p-10">
            {advisors.map((advisor) => (
              <article key={advisor.name} className="person-layout">
                <Reveal variant="fade" className="person-photo">
                  <Image src={advisor.photo.src} width={advisor.photo.width} height={advisor.photo.height} alt={advisor.photo.alt} sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 120px" style={{ objectPosition: advisor.photo.position, outline: "2px solid var(--color-sub)", outlineOffset: "2px" }} className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover" />
                </Reveal>
                  <Reveal className="person-heading">
                    <p className="mb-3 flex items-center gap-3 text-[color-mix(in_srgb,var(--color-sub)_70%,black)]"><span className="rounded-full bg-[color-mix(in_srgb,var(--color-sub)_12%,white)] px-3 py-1 text-sm font-bold">{headings.advisor.title}</span><span className="hidden text-xs tracking-[0.16em] md:inline">{headings.advisor.eyebrow}</span></p>
                    <h3 className="text-2xl font-bold md:text-3xl">{advisor.name}</h3>
                  </Reveal>
                <div className="person-body">
                  <Reveal><ul className="mt-5 space-y-2 text-sm leading-[1.75] text-muted">{advisor.roles.map((role) => <li key={role}>{role}</li>)}</ul>
                  </Reveal>
                  <Reveal className="mt-6">
                    <span aria-hidden="true" className="block h-12 font-serif text-7xl leading-none text-sub">{supportersCopy.quoteMark}</span>
                    <blockquote className="space-y-5 leading-loose">{advisor.message.map((paragraph) => <p key={paragraph} data-advisor-message>{paragraph}</p>)}</blockquote>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-16 space-y-12">{directors.others.map((member) => <article key={member.name} className="person-layout border-t border-line pt-12">
            <Reveal variant="fade" className="person-photo"><Image src={member.photo.src} width={member.photo.width} height={member.photo.height} alt={member.photo.alt} sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 120px" style={{ objectPosition: member.photo.position }} className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover" /></Reveal>
            <Reveal className="person-heading"><p className="mb-3 text-sm text-primary">{member.role}</p><h3 className="text-2xl font-bold md:text-3xl">{member.name}</h3></Reveal><Reveal className="person-body mt-6"><p data-director-message>{member.message}</p></Reveal>
          </article>)}</div>
        </Container>
      </section>
      <section id="hokkaido-team" className="section scroll-mt-24 border-t border-line bg-white">
        <Container>
          <SectionHeading {...headings.hokkaidoTeam} />
          <div className="space-y-12">
            {hokkaidoTeam.members.map((member) => (
              <article key={member.name} className="person-layout border-line not-first:border-t not-first:pt-12">
                <Reveal variant="fade" className="person-photo">
                  <Image src={member.photo.src} width={member.photo.width} height={member.photo.height} alt={member.photo.alt} sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 120px" className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover" />
                </Reveal>
                  <Reveal className="person-heading">
                    <p className="mb-3 text-sm text-primary">{member.role}</p>
                    <h3 className="text-2xl font-bold md:text-3xl">{member.name}</h3>
                    <p className="mt-5 text-lg font-bold text-primary md:text-xl">{member.catch}</p>
                  </Reveal>
                <div className="person-body">
                  <Reveal className="mt-6"><p className="text-[16px]">{member.message}</p></Reveal>
                  <Reveal className="mt-8">
                    <Achievements heading={hokkaidoTeam.achievementsHeading} items={member.achievements} />
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section id="supporters" className="section scroll-mt-24 bg-base">
        <Container>
          <SectionHeading {...headings.supporters} />
          <Reveal className="mb-12"><p>{supportersCopy.lead}</p></Reveal>
          <div className="space-y-20">
            {supporters.map((supporter) => (
              <article key={supporter.name} className="person-layout">
                <Reveal variant="fade" className="person-photo">
                  <Image
                    {...supporter.photo}
                    alt={supporter.photo.alt}
                    sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 120px"
                    className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover"
                  />
                </Reveal>
                <Reveal className="person-heading">
                  <p className="text-sm leading-[1.75] text-muted">{supporter.affiliation}</p>
                  <h3 className="mt-2 text-2xl font-bold text-primary md:text-3xl">{supporter.name}</h3>
                </Reveal>
                <Reveal className="person-body">
                  <div aria-hidden="true" className="mt-6 h-1 w-12 bg-accent" />
                  <blockquote className="relative isolate mt-8 px-3 pt-6">
                    <span aria-hidden="true" className="absolute -top-3 left-0 -z-10 font-serif text-[80px] leading-none text-accent/30">{supportersCopy.quoteMark}</span>
                    <p className="leading-[2.2] md:text-[18px]">{supporter.message}</p>
                  </blockquote>
                </Reveal>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}

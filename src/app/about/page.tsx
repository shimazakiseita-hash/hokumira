import Image from "next/image";
import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { seo, headings, about, intro, directors, advisors, supportersCopy, mvv, hokkaidoTeam } from "@/content/site";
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
      <section id="mvv" className="section scroll-mt-24">
        <Container>
          <Reveal className="mb-12 max-w-[46rem] space-y-6">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <SectionHeading {...headings.mvv} />
          <div className="space-y-10">
            {[mvv.mission, mvv.vision].map((item) => (
              <Reveal key={item.label}>
                <h3 className="mb-4 text-sm font-bold text-primary">{item.label}</h3>
                <div className="border-l-4 border-accent bg-base p-7 md:p-12">
                  <p className="max-w-4xl text-2xl leading-relaxed font-bold text-primary md:text-3xl">{item.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <h3 className="mb-4 text-sm font-bold text-primary">{mvv.valueLabel}</h3>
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
      <section id="members" className="section scroll-mt-24 border-t border-line bg-white">
        <Container>
          <SectionHeading {...headings.members} />
          <article className="grid gap-8 md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] lg:gap-12">
            <Reveal><Image src={directors.representative.photo.src} width={directors.representative.photo.width} height={directors.representative.photo.height} alt={directors.representative.photo.alt} sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 280px" style={{ objectPosition: directors.representative.photo.position }} className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover" /></Reveal>
            <div>
              <Reveal><p className="mb-3 text-sm text-primary">{directors.representative.role}</p><h3 className="text-3xl font-bold">{directors.representative.name}</h3><p className="mt-5 text-xl font-bold text-primary">{directors.representative.catch}</p></Reveal>
              <Reveal className="mt-8"><h4 className="mb-5 text-lg font-bold">{directors.messageHeading}</h4><div className="space-y-5">{directors.representative.paragraphs.map((segments, i) => <p key={i} data-representative-paragraph>{segments.map((segment, j) => segment.bold ? <strong key={j}>{segment.text}</strong> : <span key={j}>{segment.text}</span>)}</p>)}</div></Reveal>
              <Reveal className="mt-8"><h4 className="mb-4 text-lg font-bold">{directors.historyHeading}</h4><ul className="list-disc space-y-3 pl-5 text-sm marker:text-accent">{directors.representative.history.map((item) => <li key={item}>{item}</li>)}</ul><p className="result-closing mt-8 font-bold text-primary">{directors.representative.closing}</p></Reveal>
            </div>
          </article>
          <div id="advisor" className="mt-16 scroll-mt-24 rounded-lg bg-[color-mix(in_srgb,var(--color-sub)_6%,white)] p-6 md:p-10">
            {advisors.map((advisor) => (
              <article key={advisor.name} className="grid gap-8 md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] lg:gap-12">
                <Reveal variant="fade">
                  <Image src={advisor.photo.src} width={advisor.photo.width} height={advisor.photo.height} alt={advisor.photo.alt} sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 280px" style={{ objectPosition: advisor.photo.position, outline: "2px solid var(--color-sub)", outlineOffset: "2px" }} className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover" />
                </Reveal>
                <div className="min-w-0">
                  <Reveal>
                    <p className="mb-3 flex items-center gap-3 text-[color-mix(in_srgb,var(--color-sub)_70%,black)]"><span className="rounded-full bg-[color-mix(in_srgb,var(--color-sub)_12%,white)] px-3 py-1 text-sm font-bold">{headings.advisor.title}</span><span className="text-xs tracking-[0.16em]">{headings.advisor.eyebrow}</span></p>
                    <h3 className="text-3xl font-bold">{advisor.name}</h3>
                    <ul className="mt-5 space-y-2 text-sm text-muted">{advisor.roles.map((role) => <li key={role}>{role}</li>)}</ul>
                  </Reveal>
                  <Reveal className="mt-6">
                    <span aria-hidden="true" className="block h-12 font-serif text-7xl leading-none text-sub">{supportersCopy.quoteMark}</span>
                    <blockquote className="space-y-5 leading-loose">{advisor.message.map((paragraph) => <p key={paragraph} data-advisor-message>{paragraph}</p>)}</blockquote>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-16 space-y-12">{directors.others.map((member) => <article key={member.name} className="grid gap-8 border-t border-line pt-12 md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] lg:gap-12">
            <Reveal variant="fade"><Image src={member.photo.src} width={member.photo.width} height={member.photo.height} alt={member.photo.alt} sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 280px" style={{ objectPosition: member.photo.position }} className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover" /></Reveal>
            <Reveal><p className="mb-3 text-sm text-primary">{member.role}</p><h3 className="mb-6 text-2xl font-bold">{member.name}</h3><p data-director-message>{member.message}</p></Reveal>
          </article>)}</div>
        </Container>
      </section>
      <section id="hokkaido-team" className="section scroll-mt-24 border-t border-line bg-white">
        <Container>
          <SectionHeading {...headings.hokkaidoTeam} />
          <div className="space-y-12">
            {hokkaidoTeam.members.map((member) => (
              <article key={member.name} className="grid gap-8 border-line not-first:border-t not-first:pt-12 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
                <Reveal variant="fade">
                  <Image src={member.photo.src} width={member.photo.width} height={member.photo.height} alt={member.photo.alt} sizes="(min-width: 1024px) 280px, (min-width: 768px) 220px, 280px" className="aspect-[4/5] w-full max-w-[280px] rounded-lg object-cover" />
                </Reveal>
                <div className="min-w-0">
                  <Reveal>
                    <p className="mb-3 text-sm text-primary">{member.role}</p>
                    <h3 className="text-2xl font-bold">{member.name}</h3>
                    <p className="mt-5 text-lg font-bold text-primary">{member.catch}</p>
                    <p className="mt-6 text-[16px]">{member.message}</p>
                  </Reveal>
                  <Reveal className="mt-8">
                    <h4 className="mb-4 text-lg font-bold">{hokkaidoTeam.achievementsHeading}</h4>
                    <ul className="grid gap-6 lg:grid-cols-2">
                      {member.achievements.map((item) => (
                        <li key={item.title} className="min-w-0 border-t border-line pt-4">
                          <p className="text-[15px] font-bold">{item.title}</p>
                          <p className="mt-2 text-sm text-muted">{item.description}</p>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      <section className="section bg-base">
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
      <ContactCta />
    </>
  );
}

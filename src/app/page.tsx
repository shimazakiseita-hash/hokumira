import EyebrowMark from "@/components/EyebrowMark";
import MembershipCard from "@/components/MembershipCard";
import Reveal from "@/components/Reveal";
import PredecessorCarousel from "@/components/PredecessorCarousel";
import PartnerMarquee from "@/components/PartnerMarquee";
import ResultImages from "@/components/ResultImages";
import ArcDivider from "@/components/ArcDivider";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  news, marquee, seo, directors, advisors, supporters,
  home,
  headings,
  intro, mvv,
  businesses,
  memberships,
  activityResults,
  partners,
  predecessor,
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
        <Container className="hero-content relative isolate">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 1200 1125" className="hero-silhouette -z-10">
            <path d="M1104,322L1099,323L1098,328L1085,342L1077,358L1060,373L1048,380L1004,430L994,437L949,436L914,428L902,419L897,407L892,404L888,393L890,386L887,383L880,386L877,399L868,410L859,406L863,392L871,386L862,380L835,379L825,389L792,387L787,382L785,384L783,382L781,373L774,365L778,362L793,363L750,347L719,328L708,310L698,307L688,296L676,290L648,263L635,254L629,243L620,237L582,194L574,179L565,172L548,136L489,64L452,31L446,18L437,11L431,0L420,6L417,20L406,27L381,32L376,19L370,30L373,48L366,65L360,72L358,87L360,97L387,153L393,171L400,208L402,243L393,296L374,336L377,404L371,432L360,449L348,459L324,468L319,473L311,491L312,500L317,511L316,516L321,527L315,545L331,575L329,599L322,613L311,627L297,640L281,650L249,641L244,635L247,626L241,626L226,633L203,635L196,627L181,620L169,606L140,586L133,598L118,599L111,619L113,631L134,652L142,664L150,683L149,689L121,716L115,730L108,737L105,752L98,754L90,743L84,739L79,744L73,757L64,761L55,773L44,776L29,776L21,780L14,792L16,836L13,848L0,872L3,892L6,897L23,908L31,923L50,931L59,940L67,957L75,966L73,974L76,985L75,993L70,998L72,1001L71,1012L62,1016L60,1027L49,1045L47,1060L42,1072L43,1082L53,1112L63,1120L74,1119L87,1124L90,1114L97,1104L130,1090L133,1082L131,1057L135,1048L149,1043L163,1034L168,1027L172,1012L178,1007L185,1008L190,1012L191,1018L184,1026L186,1030L199,1023L209,1023L243,1039L252,1036L267,1021L283,1016L265,996L243,989L226,967L213,957L199,934L189,926L152,932L134,912L105,893L101,874L106,851L121,822L138,805L145,802L159,804L181,802L190,806L224,845L229,861L241,868L240,872L231,871L232,875L239,879L248,873L262,853L277,842L285,840L329,806L353,796L370,792L389,792L405,796L426,807L440,823L452,831L475,835L499,862L532,886L552,893L593,918L633,932L663,953L673,964L675,970L688,980L692,965L698,959L706,928L704,893L708,874L754,795L766,780L792,758L823,724L845,708L873,694L899,687L908,687L915,699L936,706L944,702L957,701L986,708L992,705L984,697L984,689L995,675L1004,676L1005,686L1013,692L1034,692L1041,688L1038,676L1052,678L1058,670L1068,668L1067,665L1061,665L1059,660L1060,656L1066,651L1085,648L1095,640L1116,640L1126,637L1132,641L1140,642L1139,639L1146,629L1149,617L1162,602L1171,603L1176,598L1186,596L1192,589L1197,589L1199,586L1186,581L1181,584L1166,585L1160,593L1153,595L1135,613L1140,622L1138,625L1129,619L1112,618L1100,613L1097,609L1099,606L1087,600L1089,593L1095,594L1107,605L1113,604L1104,597L1097,587L1088,553L1081,539L1079,526L1059,501L1050,481L1050,474L1059,453L1057,446L1061,434L1069,419L1088,395L1091,377L1109,348L1110,336Z" />
          </svg>
          <h1 className="hero-title text-[30px] font-bold sm:text-[40px] md:text-[3.25rem]">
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
          <Reveal>{news.map((item) => <div key={item.date} className="grid gap-2 border-y border-line py-6 md:grid-cols-[120px_1fr] md:gap-6"><time dateTime={item.date} className="text-sm font-medium text-primary">{item.date.replaceAll("-", ".")}</time><p>{item.href ? <Link href={item.href} className="hover:text-primary">{item.title}<span aria-hidden="true" className="news-arrow ml-2 inline-block">→</span></Link> : item.title}</p></div>)}</Reveal>
        </Container>
      </section>
      <section className="section home-intro border-t border-line">
        <Container className="grid gap-6 md:grid-cols-[1fr_2fr]">
          <SectionHeading {...headings.about} />
          <Reveal className="space-y-5">
            <p>{intro[0]}</p>
            <div className="py-4"><h3 className="mb-3 text-[16px] font-bold text-primary md:text-lg">{mvv.mission.label}</h3><p className="text-xl leading-relaxed [text-wrap:balance]! font-bold text-primary md:text-2xl">{mvv.mission.text}</p></div>
            <div className="flex items-center gap-5 border-t border-line pt-6">
              <Image {...directors.representative.photo} alt={directors.representative.photo.alt} sizes="120px" style={{ objectPosition: directors.representative.photo.position }} className="aspect-[4/5] w-[120px] shrink-0 rounded-lg object-cover" />
              <div className="min-w-0"><p className="text-sm text-primary">{directors.representative.shortRole}</p><h3 className="text-[18px] font-bold md:text-[22px]">{directors.representative.name}</h3><p className="mt-2 text-[15px] font-medium text-primary">{directors.representative.catch}</p><Link href="/about#members" className="text-link mt-3 inline-block">{ui.membersLink}</Link></div>
            </div>
            {advisors.map((advisor) => (
              <div key={advisor.name} className="flex items-center gap-5 border-t border-line pt-6">
                <Image src={advisor.photo.src} width={advisor.photo.width} height={advisor.photo.height} alt={advisor.photo.alt} sizes="120px" style={{ objectPosition: advisor.photo.position }} className="aspect-[4/5] w-[120px] shrink-0 rounded-lg object-cover" />
                <div className="min-w-0"><p className="text-sm text-primary">{headings.advisor.title}</p><h3 className="text-[18px] font-bold md:text-[22px]">{advisor.name}</h3><ul className="mt-2 space-y-1 text-sm leading-[1.75] text-muted">{advisor.roles.slice(0, 2).map((role) => <li key={role}>{role}</li>)}</ul><Link href="/about#advisor" className="text-link mt-3 inline-block">{ui.advisorLink}</Link></div>
              </div>
            ))}
            <div className="pt-4">
              <Link href="/about" className="text-link">{ui.more}</Link>
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="section border-t border-line">
        <Container>
          <SectionHeading {...headings.partners} />
          <PartnerMarquee logos={partners.logos} />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-line pt-6 text-sm leading-[1.75] text-muted md:mt-8">
            <p className="font-bold text-primary">【{partners.venue.label}】</p>
            <Image src={partners.venue.src} width={partners.venue.width} height={partners.venue.height} alt={partners.venue.name} sizes="40px" className="h-9 w-auto md:h-10" />
            <p className="font-medium text-ink">{partners.venue.name}</p>
          </div>
          <div className="mt-6 text-center"><Link href="#predecessor" className="text-link">{ui.predecessorMore}</Link></div>
        </Container>
      </section>

      <section className="section border-t border-line">
        <Container>
          <SectionHeading {...headings.business} />
          <div>
            {businesses.map((b, i) => (
              <Reveal as="article" delay={i * 80} key={b.id} className="business-row grid grid-cols-[2rem_1fr] items-baseline gap-x-4 gap-y-5 border-t border-line py-8 last:border-b md:grid-cols-[48px_1fr_1.4fr_auto] lg:grid-cols-[80px_1fr_1.4fr_auto] md:gap-x-6">
                <p className="text-sm font-medium tracking-widest text-primary">{b.number}</p>
                <h3 className="font-bold">{b.title}</h3>
                <p className="col-span-2 text-[15px] text-muted md:text-[16px] md:col-span-1">{b.summary}</p>
                <Link href={`/business#${b.id}`} aria-label={`${b.title} ${ui.more}`} className="text-link col-span-2 justify-self-start whitespace-nowrap md:col-span-1">{ui.more}</Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section bg-base">
        <Container>
          <SectionHeading {...headings.results} />
          <div className="grid gap-8 md:grid-cols-2">
            {activityResults.map((result) => <Reveal as="article" key={result.id} className="result-card flex flex-col border border-line bg-white">
              <ResultImages images={result.images} compact />
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-bold">{result.title}</h3>
                <p className="mt-3 mb-6 text-sm leading-[1.75] text-muted">{result.meta}</p>
                <p className="text-sm leading-[1.75] text-muted">{result.body}</p>
                {result.stats[0] && <p className="mt-4 text-sm leading-[1.75] text-muted">{result.caption} {result.stats[0].label} {result.stats[0].value} {result.stats[0].unit}</p>}
                {result.note && <p className="mt-4 text-xs text-muted">{result.note}</p>}
                <div className="mt-auto pt-7"><Link href={`/business#${result.id}`} className="text-link">{ui.more}</Link></div>
              </div>
            </Reveal>)}
          </div>
        </Container>
      </section>
      <section id="predecessor" className="section scroll-mt-24 bg-white"><Container><div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"><div><SectionHeading {...headings.predecessor} /><p className="mb-8 max-w-2xl text-muted">{predecessor.lead}</p></div></div><PredecessorCarousel items={predecessor.items} prev={predecessor.prev} next={predecessor.next} /><div className="mt-6"><a href={predecessor.link.href} target="_blank" rel="noopener noreferrer" className="text-link">{predecessor.link.label} ↗</a></div></Container></section>
      <section className="section bg-[#EEF6E3]">
        <Container>
          <SectionHeading {...headings.membership} />
          <div className="grid gap-5 lg:grid-cols-3">
            {memberships.map((m, i) => (
              <Reveal as="article" delay={i * 80} key={m.title}>
                <MembershipCard member={m} />
              </Reveal>
            ))}
          </div>
          <p className="mt-7 text-sm leading-[1.75] text-muted">{ui.membershipFeeNote}</p>
          <div className="mt-8">
            <Link href="/business#membership" className="text-link">{ui.membershipMore}</Link>
          </div>
        </Container>
      </section>

      <section className="section relative bg-base"><ArcDivider /><Container className="pt-6 md:pt-0"><Reveal className="max-w-3xl mx-auto"><p className="eyebrow"><EyebrowMark />{headings.supporters.eyebrow}</p><blockquote className="text-lg font-medium">{supporters[0].excerpt}</blockquote><div className="mt-5 flex items-center gap-4"><Image {...supporters[0].photo} alt={supporters[0].photo.alt} sizes="56px" className="size-14 rounded-full object-cover" /><div><p className="text-sm leading-[1.75] text-muted">{supporters[0].affiliation}</p><p className="font-bold">{supporters[0].name}</p></div></div><Link href="/about#supporters" className="text-link mt-5 inline-block">{ui.supportersLink}</Link></Reveal></Container></section>
      <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0, 1, 2, 3].map((i) => <span className="marquee-copy" key={i}>{marquee}<span className="marquee-dot">•</span></span>)}</div></div>
      <ContactCta />
    </>
  );
}

import Reveal from "@/components/Reveal";
import type { Metadata } from "next";
import { seo, headings, privacy, CONTACT_EMAIL } from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
export const metadata: Metadata = {
  ...seo.pages.privacy,
  openGraph: { ...seo.openGraphBase, ...seo.pages.privacy, images: [seo.openGraphImage], url: "/privacy" },
  twitter: { card: "summary_large_image", images: [seo.openGraphImage], ...seo.pages.privacy },
  alternates: { canonical: "/privacy" },
};
export default function Privacy() {
  return (
    <>
      {/* TODO: 協会確認待ち */}
      <PageHero {...headings.privacy} lead={privacy.lead} />
      <div className="section">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="mb-12 text-sm leading-[1.75] text-muted">{privacy.date}</p>
            {privacy.sections.map((s) => (
              <Reveal as="section" key={s.title} className="mb-10">
                <h2 className="mb-4 text-[18px] md:text-xl font-bold">{s.title}</h2>
                <p>{s.text}</p>
                {"showEmail" in s && (
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-3 inline-block break-all text-primary underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}

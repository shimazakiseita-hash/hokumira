import type { Metadata } from "next";
import { notFound, ui } from "@/content/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import ButtonLink from "@/components/ButtonLink";

export const metadata: Metadata = {
  title: notFound.title,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <PageHero {...notFound} />
      <div className="section">
        <Container className="flex flex-wrap gap-4">
          <ButtonLink href="/">{notFound.home}</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">{ui.contact}</ButtonLink>
        </Container>
      </div>
    </>
  );
}

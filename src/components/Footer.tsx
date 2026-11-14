import Image from "next/image";
import Link from "next/link";
import { LOGO, SITE_NAME, nav, ui, about } from "@/content/site";
import Container from "./Container";
export default function Footer() {
  return (
    <footer className="border-t border-line bg-base py-12 text-ink">
      <Container>
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <Link href="/" className="inline-block">
              <Image {...LOGO.full} alt={SITE_NAME} className="h-20 w-auto md:h-24" />
            </Link>
            <p className="mt-5 text-sm text-muted">{about.overview[3].value}</p>
          </div>
          <nav
            aria-label={ui.menu}
            className="flex flex-wrap items-start gap-x-7 gap-y-4 text-sm"
          >
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="text-ink hover:text-primary hover:underline">
                {n.label}
              </Link>
            ))}
            <Link href="/privacy" className="text-ink hover:text-primary hover:underline">
              {ui.privacy}
            </Link>
          </nav>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-xs text-muted">
          {ui.copyright}
        </p>
      </Container>
    </footer>
  );
}

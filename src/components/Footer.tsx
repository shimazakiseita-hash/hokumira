import Image from "next/image";
import Link from "next/link";
import { LOGO, SITE_NAME, nav, ui, about } from "@/content/site";
import Container from "./Container";
export default function Footer() {
  return (
    <footer className="bg-primary-dark py-12 text-white">
      <Container>
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <Link href="/" className="inline-block rounded bg-white p-3">
              <Image {...LOGO} alt={SITE_NAME} className="h-10 w-auto" />
            </Link>
            <p className="mt-5 text-sm">{about.overview[3].value}</p>
          </div>
          <nav
            aria-label={ui.menu}
            className="flex flex-wrap items-start gap-x-7 gap-y-4 text-sm"
          >
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="hover:underline">
                {n.label}
              </Link>
            ))}
            <Link href="/privacy" className="hover:underline">
              {ui.privacy}
            </Link>
          </nav>
        </div>
        <p className="mt-10 border-t border-white/20 pt-6 text-xs">
          {ui.copyright}
        </p>
      </Container>
    </footer>
  );
}

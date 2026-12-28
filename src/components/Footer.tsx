import Image from "next/image";
import Link from "next/link";
import { LOGO, SITE_NAME, nav, ui, about, brand } from "@/content/site";
import Container from "./Container";
export default function Footer() {
  return (
    <footer className="border-t border-line bg-base py-12 text-ink">
      <Container>
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <Link href="/" aria-label={SITE_NAME} className="inline-flex items-center gap-2 whitespace-nowrap">
              <Image {...LOGO.mark} alt="" sizes="(min-width: 768px) 53px, 45px" className="h-10 w-auto md:h-12" />
              <span>
                <span className="block text-[10px] tracking-wider text-primary md:text-xs">{brand.small}</span>
                <span className="block text-[16px] font-bold leading-tight tracking-wide text-primary md:text-lg">{brand.name}</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-[1.75] text-muted">{about.overview.find((o) => o.label === "所在地")?.value}</p>
          </div>
          <nav
            aria-label={ui.menu}
            className="grid grid-cols-2 gap-x-7 text-sm md:flex md:flex-wrap md:items-start md:gap-y-4"
          >
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="flex min-h-11 items-center text-ink hover:text-primary hover:underline">
                {n.label}
              </Link>
            ))}
            <Link href="/privacy" className="flex min-h-11 items-center text-ink hover:text-primary hover:underline">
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

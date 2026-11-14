"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOGO, SITE_NAME, nav, ui } from "@/content/site";
import Container from "./Container";
import ButtonLink from "./ButtonLink";
export default function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (value: boolean) => setOpenPath(value ? pathname : null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpenPath(null);
  }
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" aria-label={SITE_NAME} onClick={() => setOpen(false)}>
          <Image
            {...LOGO}
            alt={SITE_NAME}
            priority
            className="h-9 w-auto md:h-10"
          />
        </Link>
        <nav aria-label={ui.menu} className="hidden items-center gap-7 md:flex">
          {nav
            .filter((n) => n.href !== "/contact")
            .map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className="nav-link"
              >
                {n.label}
              </Link>
            ))}
          <ButtonLink href="/contact" current={pathname === "/contact"}>{ui.contact}</ButtonLink>
        </nav>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? ui.close : ui.menu}
          onClick={() => setOpen(!open)}
          className="flex size-11 flex-col items-center justify-center gap-1.5 rounded border border-line md:hidden"
        >
          <span
            className={`h-px w-5 bg-primary transition-transform ${open ? "translate-y-1 rotate-45" : ""}`}
          />
          <span
            className={`h-px w-5 bg-primary transition-transform ${open ? "-translate-y-1 -rotate-45" : ""}`}
          />
        </button>
      </Container>
      <MobileMenu
        key={pathname}
        open={open}
        pathname={pathname}
        close={() => setOpen(false)}
      />
    </header>
  );
}
function MobileMenu({
  open,
  pathname,
  close,
}: {
  open: boolean;
  pathname: string;
  close: () => void;
}) {
  return (
    <nav
      id="mobile-menu"
      aria-label={ui.menu}
      hidden={!open}
      className="absolute top-full max-h-[calc(100svh-5rem)] w-full overflow-y-auto border-b border-line bg-white p-6 shadow-lg md:hidden"
    >
      {nav.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          onClick={close}
          aria-current={pathname === n.href ? "page" : undefined}
          className="block border-b border-line py-4 font-medium text-primary"
        >
          {n.label}
        </Link>
      ))}
    </nav>
  );
}

"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LOGO, SITE_NAME, brand, nav, ui } from "@/content/site";
import Container from "./Container";
import ButtonLink from "./ButtonLink";
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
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
    // PC幅になったらメニューを閉じる
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setOpenPath(null);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);
  return (
    <header className={`site-header sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur ${scrolled ? "is-scrolled" : ""}`}>
      <Container className="header-inner flex h-16 items-center md:h-20 justify-between gap-4">
        <Link href="/" aria-label={SITE_NAME} onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <Image
            {...LOGO.mark}
            alt=""
            loading="eager"
            sizes="(min-width: 768px) 53px, 45px"
            className="logo-mark h-10 w-auto md:h-12"
          />
          <span>
            <span className="block text-[10px] tracking-wider text-primary md:text-xs">{brand.small}</span>
            <span className="block text-[16px] font-bold leading-tight tracking-wide text-primary md:text-lg">{brand.name}</span>
          </span>
        </Link>
        <nav aria-label={ui.menu} className="hidden shrink-0 items-center gap-4 whitespace-nowrap md:flex lg:gap-7">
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
          className="flex size-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded border border-line md:hidden"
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
      className="absolute top-full max-h-[calc(100svh-4rem)] w-full overflow-y-auto border-b border-line bg-white p-6 shadow-lg md:hidden"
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

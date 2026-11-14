import Link from "next/link";
import type { ReactNode } from "react";
export default function ButtonLink({
  href,
  children,
  variant = "primary",
  current = false,
}: {
  href: string;
  current?: boolean;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <Link href={href} aria-current={current ? "page" : undefined} className={`button button-${variant}`}>
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function HomeCredit() {
  const pathname = usePathname();
  return pathname === "/" ? (
    <>
      {" · Ce site a été créé par "}
      <a href="https://www.alizee-web.com/" target="_blank" rel="noopener">
        Alizée Web
      </a>
    </>
  ) : null;
}

export function LegalFooterLink() {
  const pathname = usePathname();
  return (
    <Link href="/cgv" className={pathname === "/cgv" ? "active" : undefined}>
      CGV &amp; Mentions Légales
    </Link>
  );
}

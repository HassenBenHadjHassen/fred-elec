"use client";

import { usePathname } from "next/navigation";
import PhoneIcon from "./PhoneIcon";

export default function FloatingContact() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <aside className="floating-contact" aria-label="Demande de devis">
      {/* Use native fragment navigation to move keyboard focus to the form. */}
      <a href={pathname === "/contact" ? "#devis" : "/contact#devis"} className="contact-pill">
        <PhoneIcon />
        Demander un devis
      </a>
    </aside>
  );
}

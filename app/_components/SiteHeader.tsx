"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import HeaderNavigation, { type HeaderLinks } from "./HeaderNavigation";

function subscribeToScroll(update: () => void) {
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

function hasScrolled() {
  return window.scrollY > 40;
}

function initialScroll() {
  return false;
}

export default function SiteHeader({ links }: { links: HeaderLinks }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const drawerPhone = useRef<HTMLAnchorElement>(null);
  const scrolled = useSyncExternalStore(subscribeToScroll, hasScrolled, initialScroll);
  const headerClass = scrolled ? "site-header scrolled" : "site-header";
  const drawerClass = open ? "mobile-drawer open" : "mobile-drawer";

  function openDrawer() {
    setOpen(true);
  }

  function closeDrawer() {
    setOpen(false);
    openButton.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus({ preventScroll: true });

    function onResize() {
      if (window.innerWidth > 768) closeDrawer();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeDrawer();
      if (event.key !== "Tab") return;

      const first = closeButton.current;
      const last = drawerPhone.current;
      if (event.shiftKey && document.activeElement === first && last) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last && first) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className={headerClass}>
        <div className="wrap header-inner">
          <Link
            href="/"
            className="nav-logo"
            aria-label={pathname === "/contact" ? "Fred ELEC — Accueil" : "Fred' ELEC — Accueil"}
          >
            <Image
              src="/assets/logo.png"
              alt="Fred&#x27; ELEC"
              width="90"
              height="34"
              loading="eager"
              unoptimized
            />
          </Link>
          <nav className="nav-desktop" aria-label="Navigation principale">
            <HeaderNavigation key={pathname} links={links} />
          </nav>
          <div className="nav-actions">
            <Link href="/contact" className="btn-nav-cta">
              Devis Gratuit
            </Link>
            <button
              className="nav-ham"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              aria-controls="mobileDrawer"
              type="button"
              onClick={openDrawer}
              ref={openButton}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>
      <div
        id="mobileDrawer"
        className={drawerClass}
        inert={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu mobile"
      >
        <div className="drawer-inner">
          <div className="drawer-header">
            <Image
              src="/assets/dark_logo.svg"
              alt="Fred&#x27; ELEC"
              width="110"
              height="30"
              loading="eager"
              unoptimized
            />
            <button
              className="drawer-close"
              aria-label="Fermer le menu"
              type="button"
              onClick={closeDrawer}
              ref={closeButton}
            >
              <svg
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="drawer-nav" aria-label="Navigation mobile">
            <HeaderNavigation
              key={`${pathname}-${open}`}
              links={links}
              inDrawer
              onNavigate={closeDrawer}
            />
          </nav>
          <div className="drawer-footer">
            <a
              href="tel:0685277580"
              className="btn-drawer-phone"
              onClick={closeDrawer}
              ref={drawerPhone}
            >
              <svg
                width="18"
                height="18"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>{" "}
              06 85 27 75 80
            </a>
            <p className="drawer-meta">Brive-la-Gaillarde et 40 km alentour</p>
          </div>
        </div>
      </div>
    </>
  );
}

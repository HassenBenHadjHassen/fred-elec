"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react";

type NavLink = { href: string; label: string };
type GroupName = "services" | "zones";
export type HeaderLinks = Record<GroupName, readonly NavLink[]>;

type LinkProps = {
  pathname: string;
  onNavigate: () => void;
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void;
};

function NavigationItem({ link, pathname, onNavigate, onKeyDown }: LinkProps & { link: NavLink }) {
  const active = pathname === link.href;

  return (
    <li>
      <Link
        href={link.href}
        className={active ? "active" : undefined}
        aria-current={active ? "page" : undefined}
        onNavigate={onNavigate}
        onKeyDown={onKeyDown}
      >
        {link.label}
      </Link>
    </li>
  );
}

function NavigationGroup({
  label,
  links,
  overviewPath,
  expanded,
  onToggle,
  onDismiss,
  pathname,
  onNavigate,
}: LinkProps & {
  label: string;
  links: readonly NavLink[];
  overviewPath?: string;
  expanded: boolean;
  onToggle: () => void;
  onDismiss: () => void;
}) {
  const panelId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const active = pathname === overviewPath || links.some(({ href }) => href === pathname);

  function dismissOnEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== "Escape" || !expanded) return;
    event.preventDefault();
    event.stopPropagation();
    onDismiss();
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <li className="nav-group">
      <button
        type="button"
        ref={trigger}
        className={active ? "nav-trigger active" : "nav-trigger"}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
        onKeyDown={dismissOnEscape}
      >
        {label}
        <svg
          className="nav-chevron"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul className="nav-submenu" id={panelId} role="list" hidden={!expanded}>
        {links.map((link) => (
          <NavigationItem
            key={link.href}
            link={link}
            pathname={pathname}
            onNavigate={onNavigate}
            onKeyDown={dismissOnEscape}
          />
        ))}
      </ul>
    </li>
  );
}

export default function HeaderNavigation({
  links,
  inDrawer = false,
  onNavigate,
}: {
  links: HeaderLinks;
  inDrawer?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<GroupName | null>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!expanded) return;

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !list.current?.contains(event.target)) {
        setExpanded(null);
      }
    }

    const mobile = window.matchMedia("(max-width: 768px)");
    function dismissOnResize() {
      if (!inDrawer) setExpanded(null);
    }

    document.addEventListener("pointerdown", dismissOutside);
    mobile.addEventListener("change", dismissOnResize);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      mobile.removeEventListener("change", dismissOnResize);
    };
  }, [expanded, inDrawer]);

  function navigate() {
    setExpanded(null);
    onNavigate?.();
  }

  const itemProps = { pathname, onNavigate: navigate };

  return (
    <ul
      className={inDrawer ? "drawer-links" : "nav-links"}
      role="list"
      ref={list}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(null);
      }}
    >
      <NavigationItem link={{ href: "/", label: "Accueil" }} {...itemProps} />
      {(["services", "zones"] as const).map((group) => (
        <NavigationGroup
          key={group}
          label={group === "services" ? "Services" : "Zones"}
          links={links[group]}
          overviewPath={group === "services" ? "/services" : undefined}
          expanded={expanded === group}
          onToggle={() => setExpanded((current) => (current === group ? null : group))}
          onDismiss={() => setExpanded(null)}
          {...itemProps}
        />
      ))}
      <NavigationItem link={{ href: "/realisations", label: "Réalisations" }} {...itemProps} />
      <NavigationItem
        link={{ href: "/contact", label: inDrawer ? "Contact & Devis" : "Contact" }}
        {...itemProps}
      />
      {inDrawer && <NavigationItem link={{ href: "/cgv", label: "CGV" }} {...itemProps} />}
    </ul>
  );
}

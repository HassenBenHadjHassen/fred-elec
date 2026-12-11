import Image from "next/image";
import Link from "next/link";
import { HomeCredit, LegalFooterLink } from "./FooterDetails";

export function SiteFooter() {
  return (
    <footer className="site-footer" aria-label="Pied de page">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <Link href="/" aria-label="Fred&#x27; ELEC — Accueil">
                <Image
                  src="/assets/dark_logo.svg"
                  alt="Fred&#x27; ELEC"
                  width="120"
                  height="32"
                  loading="eager"
                  unoptimized
                />
              </Link>
            </div>
            <p className="footer-tagline">
              Artisan électricien indépendant intervenant à Brive-la-Gaillarde (19) et dans un rayon
              de 40 km. Prestations professionnelles, respect des normes de sécurité et devis
              gratuit.
            </p>
            <div className="footer-badges">
              <span className="footer-badge-tag">NF C 15-100</span>
              <span className="footer-badge-tag">Garantie Décennale</span>
            </div>
          </div>
          <div className="footer-col">
            <h3>Nos Prestations</h3>
            <ul>
              <li>
                <Link href="/depannage-electrique-urgence">Dépannage électrique d’urgence</Link>
              </li>
              <li>
                <Link href="/installations-electriques-neuves-extensions">Installations électriques neuves</Link>
              </li>
              <li>
                <Link href="/renovation-electrique">Rénovation électrique</Link>
              </li>
              <li>
                <Link href="/mise-en-conformite-electrique">Mise aux normes électriques</Link>
              </li>
              <li>
                <Link href="/courant-fort-courant-faible">Courant fort et courant faible</Link>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Navigation</h3>
            <ul>
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li>
                <Link href="/services">Prestations</Link>
              </li>
              <li>
                <Link href="/realisations">Nos Réalisations</Link>
              </li>
              <li>
                <Link href="/contact">Contact &amp; Devis</Link>
              </li>
              <li>
                <Link href="/contact#faq">Foire Aux Questions</Link>
              </li>
              <li>
                <LegalFooterLink />
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Coordonnées</h3>
            <ul className="footer-contact-list">
              <li className="contact-item">
                <svg className="footer-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>
                  12 rue Abbé Charles Lair,
                  <br />
                  19100 Brive-la-Gaillarde
                </span>
              </li>
              <li className="contact-item">
                <svg className="footer-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a href="tel:0685277580" className="hover-glow">
                  06 85 27 75 80
                </a>
              </li>
              <li className="contact-item">
                <svg className="footer-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a href="mailto:contact@fredelec.pro" className="hover-glow">
                  contact@fredelec.pro
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-meta">
            <span className="footer-copy">
              © 2026 Fred&apos; ELEC. Tous droits réservés.
              <HomeCredit />
            </span>
            <span className="footer-siret">
              SIRET : 104 045 182 R.C.S. Brive · SASU au capital de 1 000 €
            </span>
          </div>
          <nav className="footer-legal" aria-label="Liens juridiques">
            <Link href="/cgv">CGV</Link>
            <Link href="/cgv#mentions">Mentions Légales</Link>
            <Link href="/cgv#confidentialite">Confidentialité</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";
import ServiceLink from "../_components/ServiceLink";

export default function Hero() {
  return (
    <section className="hero" aria-label="Accueil Fred&#x27; ELEC">
      <Image
        src="/assets/Maison_neuve.jpg"
        alt=""
        className="hero-bg-img"
        width={2346}
        height={2346}
        sizes="(max-width: 580px) 680px, 100vw"
        loading="eager"
        fetchPriority="high"
      />
      <div className="hero-overlay-v"></div>
      <div className="hero-overlay-h"></div>
      <div className="wrap hero-content">
        <span className="eyebrow hero-eyebrow">
          Dépannage urgent 24/7 · Artisan Électricien Brive &amp; Alentours
        </span>
        <h1 className="hero-h1">
          Fred&apos; ELEC
          <br />{" "}
          <span className="hero-italic">
            Électricien Brive-la-Gaillarde Toujours là quand ça disjoncte.
          </span>
        </h1>
        <p className="hero-sub">
          À Brive et dans un rayon de 40 km, je réalise vos{" "}
          <ServiceLink service="installations-electriques-neuves-extensions">
            installations électriques neuves
          </ServiceLink>
          , vos rénovations et vos mises aux normes. En cas de panne, j’interviens{" "}
          <em>rapidement, 24 h/24 et 7 j/7</em>.
        </p>
        <div className="hero-actions">
          <a href="tel:0685277580" className="btn-primary-light">
            <svg
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>{" "}
            Urgence 06 85 27 75 80
          </a>
          <Link href="/services" className="btn-outline-light">
            Nos prestations
          </Link>
        </div>
        <div className="hero-credentials">
          <span>Dépannage Urgence 24h/7j</span>
          <span className="cred-sep"></span>
          <span>Rénovation Complète</span>
          <span className="cred-sep"></span>
          <span>Norme NF C 15-100</span>
          <span className="cred-sep"></span>
          <span>Garantie Décennale</span>
        </div>
      </div>
    </section>
  );
}

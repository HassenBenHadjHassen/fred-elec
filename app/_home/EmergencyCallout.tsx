import Image from "next/image";
import Link from "next/link";
import ServiceLink from "../_components/ServiceLink";

export default function EmergencyCallout() {
  return (
    <section className="urg-cta-section" aria-label="Contact urgence">
      <Image
        src="/assets/urgence_depannage.jpg"
        alt=""
        className="urg-bg-img"
        loading="lazy"
        width={1024}
        height={1024}
        sizes="100vw"
      />
      <div className="urg-overlay"></div>
      <div className="wrap urg-content reveal">
        <span className="eyebrow" style={{ color: "var(--accent-yel)" }}>
          Urgence 24h/7j
        </span>
        <h2 className="urg-h2">Besoin d&apos;un dépannage électrique immédiat ?</h2>
        <p className="urg-p">
          Une coupure de courant, un court-circuit ou un tableau qui fume ? Pour un{" "}
          <ServiceLink service="depannage-electrique-urgence">
            dépannage électrique en urgence
          </ServiceLink>
          , appelez-moi directement. J’interviens au plus vite à Brive-la-Gaillarde et dans les environs.
        </p>
        <div className="urg-actions">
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
            Appeler le 06 85 27 75 80
          </a>
          <Link href="/contact" className="btn-outline-light">
            Demander un Devis
          </Link>
        </div>
      </div>
    </section>
  );
}

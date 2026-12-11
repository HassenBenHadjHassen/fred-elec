import Link from "next/link";
import StructuredData from "@/app/_components/structured-data";
import { pageImages } from "@/app/_lib/page-images";
import { pageStructuredData } from "@/app/_lib/page-structured-data";
import ProjectGallery from "./ProjectGallery";
import styles from "./gallery.module.css";

export { metadata } from "./metadata";

const structuredData = pageStructuredData({
  path: "/realisations",
  name: "Réalisations",
  type: "CollectionPage",
  image: pageImages.projects.url,
});

export default function ProjectsPage() {
  return (
    <main>
      <StructuredData data={structuredData} />
      <ProjectsHeader />
      <ProjectGallery />
      <ProjectsEmergency />
    </main>
  );
}

function ProjectsHeader() {
  return (
    <section className={styles.intro}>
      <div className={`wrap services-header-section ${styles.introContent}`}>
        <span className="eyebrow">Réalisations</span>
        <h1 className="h2">
          Nos Réalisations &amp; Chantiers Électriques à Brive-la-Gaillarde et en Corrèze.
        </h1>
        <p className="lead-p" style={{ margin: "0 auto" }}>
          Découvrez quelques exemples de travaux récents effectués chez nos clients particuliers et
          professionnels à Brive-la-Gaillarde et dans toute la Corrèze.
        </p>
      </div>
    </section>
  );
}

function ProjectsEmergency() {
  return (
    <section className="section" aria-label="Contact urgence">
      <div className="wrap reveal">
        <div className="urg-cta-box">
          <div className="glow-blur glow-blue"></div>
          <div className="urg-info">
            <span className="eyebrow" style={{ color: "var(--accent-yel)" }}>
              Projets &amp; Devis
            </span>
            <h2>Vous avez un projet similaire ?</h2>
            <p>
              Contactez-moi pour obtenir une étude gratuite et détaillée pour votre maison,
              appartement ou local professionnel.
            </p>
          </div>
          <Link href="/contact" className="urg-link-card">
            <span className="urg-lbl-top">Demander mon étude</span>
            <span
              className="urg-phone-num"
              style={{ fontSize: "1.5rem", color: "var(--accent-yel)" }}
            >
              Devis Gratuit
            </span>
            <span className="urg-lbl-bot">Réponse sous 24h</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

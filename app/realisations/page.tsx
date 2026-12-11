import Link from "next/link";
import StructuredData from "@/app/_components/structured-data";
import ServiceLink from "@/app/_components/ServiceLink";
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
          Du{" "}
          <ServiceLink service="installations-electriques-neuves-extensions">
            câblage d’une maison neuve
          </ServiceLink>{" "}
          au{" "}
          <ServiceLink service="renovation-electrique">
            remplacement d’une installation vétuste
          </ServiceLink>
          , découvrez des chantiers récents chez des particuliers et des professionnels à Brive-la-Gaillarde
          et en Corrèze.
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
              Vous souhaitez{" "}
              <ServiceLink service="mise-en-conformite-electrique">
                sécuriser votre tableau électrique
              </ServiceLink>{" "}
              ou{" "}
              <ServiceLink service="eclairage-led-interieur-exterieur">
                revoir l’éclairage de vos extérieurs
              </ServiceLink>
              {" ?"} Contactez-moi pour une étude gratuite et détaillée.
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

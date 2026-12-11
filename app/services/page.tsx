import StructuredData from "@/app/_components/structured-data";
import { pageImages } from "@/app/_lib/page-images";
import { pageStructuredData } from "@/app/_lib/page-structured-data";
import ServicesGrid from "./ServicesGrid";

export { metadata } from "./metadata";

const structuredData = pageStructuredData({
  path: "/services",
  name: "Services",
  type: "CollectionPage",
  image: pageImages.services.url,
});

export default function ServicesPage() {
  return (
    <main>
      <StructuredData data={structuredData} />
      <ServicesHeader />
      <ServicesGrid />
      <ServicesEmergency />
    </main>
  );
}

function ServicesHeader() {
  return (
    <section className="section-inner" style={{ paddingBottom: "0" }}>
      <div className="wrap services-header-section reveal">
        <span className="eyebrow">Mes prestations</span>{" "}
        <h1 className="h2">
          Nos Services d&apos;Électricité <br />
          <span className="text-blue italic font-normal">
            à Brive-la-Gaillarde : Dépannage, Rénovation &amp; Installations
          </span>
        </h1>{" "}
        {"// "}
        <p className="lead-p" style={{ margin: "0 auto" }}>
          Que ce soit pour un dépannage urgent, une rénovation complète ou le déploiement de
          technologies connectées, j&apos;interviens avec rigueur et professionnalisme.
        </p>
      </div>
    </section>
  );
}

function ServicesEmergency() {
  return (
    <section className="section" aria-label="Contact urgence">
      <div className="wrap reveal">
        <div className="urg-cta-box">
          <div className="glow-blur glow-blue"></div>
          <div className="urg-info">
            <span className="eyebrow" style={{ color: "var(--accent-yel)" }}>
              Dépannages express
            </span>
            <h2>Une urgence électrique à Brive ?</h2>
            <p>
              J&apos;interviens dans l&apos;heure pour sécuriser vos équipements et rétablir
              l&apos;électricité à votre domicile ou commerce.
            </p>
          </div>
          <a href="tel:0685277580" className="urg-link-card">
            <span className="urg-lbl-top">Appeler Fred&apos; ELEC</span>
            <span className="urg-phone-num">06 85 27 75 80</span>
            <span className="urg-lbl-bot">Intervention rapide en Corrèze</span>
          </a>
        </div>
      </div>
    </section>
  );
}

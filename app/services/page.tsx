import Image from "next/image";
import Link from "next/link";
import StructuredData from "@/app/_components/structured-data";
import structuredData from "./structured-data.json";

export { metadata } from "./metadata";

export default function ServicesPage() {
  return (
    <>
      <StructuredData data={structuredData} />
      <ServicesHeader />
      <ServiceDetails />
      <ServicesEmergency />
    </>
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

function ServiceDetails() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="services-grid-list">
          <div className="service-detail-row reveal" id="depannage">
            <div className="service-detail-visual">
              <div className="service-visual-frame">
                <Image
                  src="/assets/urgence_depannage.jpg"
                  alt="Dépannage électrique d&#x27;urgence Brive-la-Gaillarde"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  unoptimized
                />
              </div>
            </div>
            <div className="service-detail-text">
              <span className="eyebrow" style={{ color: "var(--accent-yel)" }}>
                Disponible 24h/7j
              </span>
              <h2>01. Dépannage Électrique d&apos;Urgence</h2>
              <p>
                Une panne de courant à la maison, un disjoncteur qui saute de manière inexpliquée,
                ou une prise qui surchauffe ? J&apos;interviens dans un délai maximum de 2 heures
                autour de Brive-la-Gaillarde pour diagnostiquer et résoudre vos problèmes en toute
                sécurité.
              </p>
              <div className="service-sublist">
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Recherche de panne et court-circuit</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Remplacement de matériel défectueux</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Remise sous tension sécurisée</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Urgence disjonctions générales</span>
                </div>
              </div>
              <div style={{ marginTop: "2.5rem" }}>
                <a href="tel:0685277580" className="btn-primary">
                  Appeler immédiatement
                </a>
              </div>
            </div>
          </div>
          <div className="service-detail-row reveal" id="neuves">
            <div className="service-detail-visual">
              <div className="service-visual-frame">
                <Image
                  src="/assets/Maison_neuve.jpg"
                  alt="Installation électrique neuve"
                  loading="lazy"
                  width={2346}
                  height={2346}
                  unoptimized
                />
              </div>
            </div>
            <div className="service-detail-text">
              <span className="eyebrow">Neuf &amp; Extension</span>
              <h2>02. Installations Neuves &amp; Extensions</h2>
              <p>
                Vous construisez votre future maison ou vous réalisez une extension (garage,
                dépendance, combles) ? Je conçois et réalise l&apos;intégralité du réseau électrique
                en garantissant une intégration soignée et des performances optimales.
              </p>
              <div className="service-sublist">
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Schéma d&apos;implantation électrique</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Tirage de câbles et raccordement</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Obtention du Consuel</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Extensions de réseaux électriques</span>
                </div>
              </div>
              <div style={{ marginTop: "2.5rem" }}>
                <Link href="/contact?subject=Neuf" className="btn-outline">
                  Demander un devis
                </Link>
              </div>
            </div>
          </div>
          <div className="service-detail-row reveal" id="renovations">
            <div className="service-detail-visual">
              <div className="service-visual-frame">
                <Image
                  src="/assets/renovation_electricite.jpg"
                  alt="Rénovation électrique Brive"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  unoptimized
                />
              </div>
            </div>
            <div className="service-detail-text">
              <span className="eyebrow">Rénovation globale</span>
              <h2>03. Rénovations Complètes ou Partielles</h2>
              <p>
                Rénover l&apos;électricité d&apos;un logement ancien est indispensable pour sa
                sécurité et son confort. Je remplace les circuits vétustes, ajoute des prises
                modernes, intègre de nouveaux interrupteurs et redonne vie à votre installation de
                manière esthétique.
              </p>
              <div className="service-sublist">
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Dépose des réseaux obsolètes</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Création de saignées ou pose sous goulottes</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Modernisation globale de l&apos;appareillage</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Mise en sécurité réglementaire</span>
                </div>
              </div>
              <div style={{ marginTop: "2.5rem" }}>
                <Link href="/contact?subject=Renovation" className="btn-outline">
                  Estimer mon projet
                </Link>
              </div>
            </div>
          </div>
          <div className="service-detail-row reveal" id="mise-en-conformite">
            <div className="service-detail-visual">
              <div className="service-visual-frame">
                <Image
                  src="/assets/Maison_neuve2.jpg"
                  alt="Remplacement tableau électrique"
                  loading="lazy"
                  width={2674}
                  height={4000}
                  unoptimized
                />
              </div>
            </div>
            <div className="service-detail-text">
              <span className="eyebrow" style={{ color: "var(--accent-yel)" }}>
                Norme NF C 15-100
              </span>
              <h2>04. Mise en Conformité &amp; Sécurisation</h2>
              <p>
                Un tableau électrique ancien ou une mauvaise mise à la terre présente des risques
                importants d&apos;électrisation ou de départ d&apos;incendie. J&apos;effectue le
                remplacement complet de vos vieux tableaux à fusibles par des modules modernes
                équipés de disjoncteurs différentiels.
              </p>
              <div className="service-sublist">
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Audit complet de votre installation</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Pose de différentiels 30mA (Type A / AC)</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Vérification de la prise de terre</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Mise en sécurité des pièces d&apos;eau</span>
                </div>
              </div>
              <div style={{ marginTop: "2.5rem" }}>
                <Link href="/contact?subject=Conformite" className="btn-outline">
                  Faire tester mon réseau
                </Link>
              </div>
            </div>
          </div>
          <div className="service-detail-row reveal" id="eclairage">
            <div className="service-detail-visual">
              <div className="service-visual-frame">
                <Image
                  src="/assets/eclairage_led.jpg"
                  alt="Éclairage LED salon intérieur moderne"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  unoptimized
                />
              </div>
            </div>
            <div className="service-detail-text">
              <span className="eyebrow">Lumière &amp; Énergie</span>
              <h2>05. Éclairage LED Intérieur &amp; Extérieur</h2>
              <p>
                Optimisez l&apos;éclairage de votre domicile ou de vos locaux professionnels tout en
                réduisant votre facture d&apos;électricité. Je conçois des ambiances lumineuses
                personnalisées, durables et élégantes pour vos pièces de vie, bureaux, terrasses ou
                jardins.
              </p>
              <div className="service-sublist">
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Installation de spots LED encastrés</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Rubans LED décoratifs et rétro-éclairage</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Projecteurs extérieurs à détection</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Éclairage intelligent à intensité variable</span>
                </div>
              </div>
              <div style={{ marginTop: "2.5rem" }}>
                <Link href="/contact?subject=Eclairage" className="btn-outline">
                  Étudier mon projet LED
                </Link>
              </div>
            </div>
          </div>
          <div className="service-detail-row reveal" id="reseaux">
            <div className="service-detail-visual">
              <div className="service-visual-frame">
                <Image
                  src="/assets/TGBT.jpg"
                  alt="Tableau de communication réseau"
                  loading="lazy"
                  width={4000}
                  height={2252}
                  unoptimized
                />
              </div>
            </div>
            <div className="service-detail-text" id="domotique">
              <span className="eyebrow">Réseau &amp; Connectique</span>
              <h2>06. Courant Fort &amp; Courant Faible</h2>
              <p>
                Je gère à la fois l&apos;alimentation de puissance (chauffage, plaques, prises de
                force, TGBT) et la distribution des réseaux de communication (prises RJ45 de
                catégorie 6/7, baies de brassage, câblage internet haut débit et systèmes
                d&apos;alarme/interphonie).
              </p>
              <div className="service-sublist">
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Baies de brassage et coffret VDI</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Prises de communication haut débit (RJ45)</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Câblage interphone, visiophone et caméras</span>
                </div>
                <div className="service-sublist-item">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>TGBT industriel et lignes dédiées</span>
                </div>
              </div>
              <div style={{ marginTop: "2.5rem" }}>
                <Link href="/contact?subject=VDI" className="btn-outline">
                  Demander conseil
                </Link>
              </div>
            </div>
          </div>
        </div>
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

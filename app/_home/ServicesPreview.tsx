import Image from "next/image";
import Link from "next/link";
import ServiceLink from "../_components/ServiceLink";

const imageSizes =
  "(max-width: 580px) calc(100vw - 5rem), (max-width: 1024px) calc(50vw - 4rem), (max-width: 1200px) calc(33vw - 3.5rem), 356px";

export default function ServicesPreview() {
  return (
    <>
      <section className="section" aria-labelledby="srv-h">
        <div className="wrap">
          <div className="section-header reveal">
            <div>
              <span className="eyebrow">Prestations</span>
              <h2 className="h2" id="srv-h">
                Nos Prestations d&apos;Électricité Générale à Brive-la-Gaillarde.
              </h2>
            </div>
            <p className="lead-p">
              Je dépanne les disjoncteurs, rénove les installations électriques et pose des{" "}
              <ServiceLink service="eclairage-led-interieur-exterieur">
                éclairages LED à l’intérieur comme à l’extérieur
              </ServiceLink>
              .
            </p>
          </div>
          <div className="grid-3 stagger">
            <div className="card-premium">
              <div className="card-img-wrap">
                <Image
                  src="/assets/urgence_depannage.jpg"
                  alt="Électricien à la lampe frontale devant un tableau électrique ouvert"
                  loading="lazy"
                  width={1024}
                  height={1024}
                  sizes={imageSizes}
                />
                <span className="card-num">01 / 06</span>
                <span className="card-arrow" aria-hidden="true">→</span>
              </div>
              <div className="card-body">
                <h3>
                  <Link href="/depannage-electrique-urgence" className="card-link">
                    Dépannage électrique d’urgence
                  </Link>
                </h3>
                <p>
                  Panne de courant, court-circuit ou disjoncteur défectueux ? J&apos;interviens
                  24h/7j pour sécuriser votre installation.
                </p>
                <div className="card-bullets">
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Recherche de panne rapide
                  </span>
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Remplacement de disjoncteur
                  </span>
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Sécurisation immédiate
                  </span>
                </div>
              </div>
            </div>
            <div className="card-premium">
              <div className="card-img-wrap">
                <Image
                  src="/assets/Maison_neuve2.jpg"
                  alt="Tableau électrique ouvert avec des gaines apparentes au bas du mur"
                  loading="lazy"
                  width={2674}
                  height={4000}
                  sizes={imageSizes}
                />
                <span className="card-num">02 / 06</span>
                <span className="card-arrow" aria-hidden="true">→</span>
              </div>
              <div className="card-body">
                <h3>
                  <Link href="/installations-electriques-neuves-extensions" className="card-link">
                    Installations électriques neuves
                  </Link>
                </h3>
                <p>
                  Câblage électrique complet pour vos projets de construction de maisons ou
                  d&apos;extensions de bâtiments résidentiels et tertiaires.
                </p>
                <div className="card-bullets">
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Câblage complet
                  </span>
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Consuel &amp; conformité
                  </span>
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Extensions de pièces
                  </span>
                </div>
              </div>
            </div>
            <div className="card-premium">
              <div className="card-img-wrap">
                <Image
                  src="/assets/renovation_electricite.jpg"
                  alt=""
                  loading="lazy"
                  width={1024}
                  height={1024}
                  sizes={imageSizes}
                />
                <span className="card-num">03 / 06</span>
                <span className="card-arrow" aria-hidden="true">→</span>
              </div>
              <div className="card-body">
                <h3>
                  <Link href="/renovation-electrique" className="card-link">
                    Rénovation électrique
                  </Link>
                </h3>
                <p>
                  Remplacement complet ou partiel de câblages anciens, prises cassées et mise en
                  conformité globale de l&apos;habitat.
                </p>
                <div className="card-bullets">
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Rénovation complète/partielle
                  </span>
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Remplacement appareillages
                  </span>
                  <span className="bullet-item">
                    <span className="bullet-dot"></span>Mise en sécurité
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }} className="reveal">
            <Link href="/services" className="btn-outline">
              Voir toutes nos prestations
            </Link>
          </div>
        </div>
      </section>
      <hr className="rule" />
    </>
  );
}

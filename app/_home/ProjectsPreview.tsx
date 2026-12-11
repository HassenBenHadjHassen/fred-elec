import Image from "next/image";
import Link from "next/link";
import { portfolioImageSizes } from "../_lib/page-images";

export default function ProjectsPreview() {
  return (
    <>
      <section className="section" aria-labelledby="portfolio-h">
        <div className="wrap">
          <div className="section-header reveal">
            <div>
              <span className="eyebrow">Nos Réalisations</span>
              <h2 className="h2" id="portfolio-h">
                Chantiers récents,
                <br />
                <span className="text-blue italic font-normal">finitions de qualité.</span>
              </h2>
            </div>
            <Link href="/realisations" className="btn-outline">
              Voir tout le portfolio
            </Link>
          </div>
          <div className="portfolio-grid stagger">
            <div className="portfolio-card aspect-3-4">
              <Image
                src="/assets/Réno.jpg"
                alt="Tableau électrique ouvert avec des rangées de disjoncteurs et un compteur en dessous"
                loading="lazy"
                width={1126}
                height={2000}
                sizes={portfolioImageSizes}
              />
              <div className="portfolio-overlay">
                <span className="portfolio-cat">Dépannage</span>
                <h3 className="portfolio-title">Mise en sécurité tableau</h3>
              </div>
            </div>
            <div className="portfolio-card aspect-3-4">
              <Image
                src="/assets/Maison_neuve.jpg"
                alt="Gros plan sur les disjoncteurs et les câbles d’un tableau électrique ouvert"
                loading="lazy"
                width={2346}
                height={2346}
                sizes={portfolioImageSizes}
              />
              <div className="portfolio-overlay">
                <span className="portfolio-cat">Neuf</span>
                <h3 className="portfolio-title">Installation villa contemporaine</h3>
              </div>
            </div>
            <div className="portfolio-card aspect-3-4">
              <Image
                src="/assets/renovation_electricite.jpg"
                alt="Mains gantées manipulant des fils à la sortie d’un mur ouvert"
                loading="lazy"
                width={1024}
                height={1024}
                sizes={portfolioImageSizes}
              />
              <div className="portfolio-overlay">
                <span className="portfolio-cat">Rénovation</span>
                <h3 className="portfolio-title">Rénovation câblage complet</h3>
              </div>
            </div>
          </div>
        </div>
      </section>
      <hr className="rule" />
    </>
  );
}

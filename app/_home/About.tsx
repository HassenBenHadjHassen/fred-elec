import Image from "next/image";
import Link from "next/link";
import ServiceLink from "../_components/ServiceLink";

export default function About() {
  return (
    <>
      <section className="section" aria-labelledby="about-h">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-visual reveal">
              <div className="about-bg-char">F</div>
              <div className="about-img-frame">
                <Image
                  src="/assets/electricien_artisan.jpg"
                  alt="Électricien travaillant sur le câblage d’un tableau ouvert"
                  width={1024}
                  height={1024}
                  sizes="(max-width: 580px) calc(100vw - 5rem), (max-width: 1024px) calc(100vw - 6rem), 480px"
                />
              </div>
              <div className="about-badge-card">
                <div className="num">25</div>
                <div className="lbl">
                  ans
                  <br />
                  d&apos;excellence
                </div>
              </div>
            </div>
            <div className="about-text-content reveal">
              <span className="eyebrow">Qui suis-je ?</span>
              <h2 className="h2" id="about-h">
                Un artisan électricien
                <br /> <span className="text-blue italic font-normal">engagé</span> pour votre
                sécurité.
              </h2>
              <p className="about-desc">
                Basé à <strong>Brive-la-Gaillarde</strong>, j’accompagne les particuliers et les
                professionnels dans leurs travaux d’électricité, notamment pour{" "}
                <ServiceLink service="mise-en-conformite-electrique">
                  mettre en sécurité une installation ancienne
                </ServiceLink>
                . Je dispose des habilitations nécessaires et d’une{" "}
                <strong>assurance décennale</strong>. Mes interventions respectent les exigences
                de la norme <strong>NF C 15-100</strong>.
              </p>
              <div className="about-bullets-list">
                <div className="about-bullet-li">
                  <span className="bullet-icon">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <span>Norme NF C 15-100 respectée</span>
                </div>
                <div className="about-bullet-li">
                  <span className="bullet-icon">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <span>Garantie décennale et RC Pro</span>
                </div>
                <div className="about-bullet-li">
                  <span className="bullet-icon">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <span>Matériel professionnel certifié</span>
                </div>
                <div className="about-bullet-li">
                  <span className="bullet-icon">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <span>Devis gratuit sous 24 heures</span>
                </div>
              </div>
              <div className="about-actions">
                <Link href="/contact" className="btn-secondary">
                  Me contacter
                </Link>
                <Link href="/realisations" className="btn-outline">
                  Découvrir mes travaux
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <hr className="rule" />
    </>
  );
}

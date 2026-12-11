import StructuredData from "@/app/_components/structured-data";
import structuredData from "./structured-data.json";
import ContactForm from "./ContactForm";
import FaqAccordion from "./FaqAccordion";
import faqItems from "./faq-items.json";

export { metadata } from "./metadata";

const subjectOptions = new Map([
  ["Neuf", "Installation Neuve"],
  ["Renovation", "Rénovation"],
  ["Conformite", "Mise en conformité"],
  ["Eclairage", "Autre"],
  ["VDI", "Autre"],
]);

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { subject } = await searchParams;
  const firstSubject = Array.isArray(subject) ? subject[0] : subject;
  const initialSubject = subjectOptions.get(firstSubject ?? "") ?? "";

  return (
    <>
      <StructuredData data={structuredData} />
      <ContactHeader />
      <ContactDetails initialSubject={initialSubject} />
      <ContactFaq />
    </>
  );
}

function ContactHeader() {
  return (
    <section className="section-inner" style={{ paddingBottom: "0" }}>
      <div className="wrap services-header-section reveal">
        <span className="eyebrow">Contact &amp; Devis</span>
        <h1 className="h2">
          Une question ?<br />
          Un projet électrique ?
        </h1>
        <p className="lead-p" style={{ margin: "0 auto" }}>
          N&apos;hésitez pas à nous contacter par téléphone pour un dépannage ou à nous envoyer
          votre demande de devis via le formulaire ci-dessous.
        </p>
      </div>
    </section>
  );
}

function ContactDetails({ initialSubject }: { initialSubject: string }) {
  return (
    <section className="section" style={{ paddingTop: "5rem" }}>
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-details reveal">
            <h2 className="h2" style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>
              Coordonnées &amp;
              <br />
              <span className="text-blue italic font-normal">Zone d&apos;intervention</span>.
            </h2>
            <p className="contact-intro">
              Basé à Brive-la-Gaillarde, j&apos;interviens rapidement sur site pour tous vos
              chantiers résidentiels, tertiaires et industriels.
            </p>
            <div className="contact-info-list" style={{ marginBottom: "3.5rem" }}>
              <div className="contact-item-box">
                <div className="contact-icon-wrap">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div className="contact-item-content">
                  <h3>Téléphone</h3>
                  <p>
                    <a
                      href="tel:0685277580"
                      className="hover-glow text-blue"
                      style={{ fontWeight: "700" }}
                    >
                      06 85 27 75 80
                    </a>{" "}
                    (Dépannages 24h/7j)
                  </p>
                </div>
              </div>
              <div className="contact-item-box">
                <div className="contact-icon-wrap">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="contact-item-content">
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:contact@fredelec.pro" className="hover-glow text-blue">
                      contact@fredelec.pro
                    </a>
                  </p>
                </div>
              </div>
              <div className="contact-item-box">
                <div className="contact-icon-wrap">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                </div>
                <div className="contact-item-content">
                  <h3>Adresse de l&apos;atelier</h3>
                  <p>
                    12 rue Abbé Charles Lair,
                    <br />
                    19100 Brive-la-Gaillarde
                  </p>
                </div>
              </div>
            </div>
            <div className="map-visual-box">
              <div className="map-placeholder">
                <div className="map-radar">
                  <div className="map-radar-circle"></div>
                  <div className="map-radar-circle"></div>
                  <div className="map-radar-circle"></div>
                  <div className="map-pin"></div>
                </div>
                <div className="map-meta-title">Zone d&apos;intervention</div>
                <div className="map-meta-subtitle">Brive-la-Gaillarde et 40 km alentours</div>
              </div>
            </div>
          </div>
          <div className="contact-form-wrap reveal" id="devis" tabIndex={-1}>
            <div className="contact-card-form">
              <ContactForm key={initialSubject} initialSubject={initialSubject} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactFaq() {
  return (
    <section
      className="section"
      id="faq"
      aria-labelledby="faq-h"
      style={{ borderTop: "1px solid var(--border)", background: "#050912" }}
    >
      <div className="wrap">
        <div className="services-header-section reveal">
          <span className="eyebrow">Foire Aux Questions</span>
          <h2 className="h2" id="faq-h">
            Des réponses à vos
            <br />
            <span className="text-blue italic font-normal">questions</span>.
          </h2>
          <p className="lead-p" style={{ margin: "0 auto" }}>
            Retrouvez les réponses aux questions les plus fréquentes concernant nos interventions
            électriques.
          </p>
        </div>
        <div className="faq-wrap stagger">
          <FaqAccordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ServiceText } from "@/app/_components/ServiceLink";
import StructuredData from "@/app/_components/structured-data";
import FaqAccordion from "@/app/contact/FaqAccordion";
import { services } from "@/app/services/_lib/catalog";
import business from "@/app/structured-data.json";
import type { LandingSubject, ServiceLandingContent } from "../_content/types";
import ServiceIcon from "./ServiceIcon";
import { serviceHeroPath, serviceStructuredData } from "./service-seo";
import styles from "./service-landing.module.css";

type Props = { service: LandingSubject; content: ServiceLandingContent };
type ContactOptions = { quoteHref: string; emergency: boolean };
const phoneHref = `tel:${business.telephone}`;

function ServiceHero({ service, content, emergency, quoteHref }: Props & ContactOptions) {
  return (
    <section className={styles.hero} aria-labelledby="service-heading">
      <div className="wrap">
        <nav className={styles.breadcrumb} aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <Link href="/services">Services</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{service.title}</span>
        </nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <span className="eyebrow">
              {service.locality
                ? `${service.locality.name} · ${service.locality.postalCode}`
                : "Brive-la-Gaillarde et alentours"}
            </span>
            <h1 id="service-heading">{content.heading}</h1>
            <p>{content.intro}</p>
            <div className={styles.actions}>
              {emergency ? (
                <>
                  <a className={`btn-primary ${styles.primary}`} href={phoneHref}>
                    <ServiceIcon name="phone" /> Appeler le 06 85 27 75 80
                  </a>
                  <Link className="btn-outline" href={quoteHref}>
                    Décrire la panne
                  </Link>
                </>
              ) : (
                <>
                  <Link className={`btn-primary ${styles.primary}`} href={quoteHref}>
                    {service.action.label}
                  </Link>
                  <a className="btn-outline" href={phoneHref}>
                    <ServiceIcon name="phone" /> Appeler Fred’ ELEC
                  </a>
                </>
              )}
            </div>
            <ul className={styles.benefits} role="list">
              {content.benefits.map((benefit) => (
                <li key={benefit}>
                  <ServiceIcon name="check" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <figure className={styles.heroImage}>
            <Image
              src={serviceHeroPath(service)}
              alt={content.heroAlt}
              fill
              preload
              sizes="(max-width: 580px) calc(100vw - 2.5rem), (max-width: 820px) calc(100vw - 4rem), (max-width: 1200px) 44vw, 525px"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

function ServiceOverview({ presentation }: Pick<ServiceLandingContent, "presentation">) {
  return (
    <section className={styles.section} aria-labelledby="prestation">
      <div className="wrap">
        <div className={styles.overviewIntro}>
          <h2 className="h2" id="prestation">
            {presentation.title}
          </h2>
          <div className={styles.overviewCopy}>
            {presentation.paragraphs.map((paragraph, index) => (
              <p key={index}>
                <ServiceText text={paragraph} />
              </p>
            ))}
          </div>
        </div>
        <ul className={styles.topics} role="list">
          {presentation.topics.map((topic) => (
            <li key={topic.title} className={styles.topic}>
              <h3>{topic.title}</h3>
              <p><ServiceText text={topic.description} /></p>
            </li>
          ))}
        </ul>
        {presentation.references && (
          <ul className={styles.localReferences} aria-label="Ressources locales" role="list">
            {presentation.references.map(({ href, name }) => (
              <li key={href}>
                <a href={href}>{name}</a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function LocalCoverage({ coverage }: { coverage: NonNullable<ServiceLandingContent["coverage"]> }) {
  return (
    <section className={styles.section} aria-labelledby="zones-intervention">
      <div className="wrap">
        <div className={styles.sectionHeading}>
          <h2 className="h2" id="zones-intervention">{coverage.title}</h2>
          <p><ServiceText text={coverage.introduction} /></p>
        </div>
        <ul className={styles.coverageGrid} role="list">
          {coverage.areas.map((area) => (
            <li key={area} className={styles.topic}>{area}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ServicePricing({
  pricing,
  quoteHref,
}: Pick<ServiceLandingContent, "pricing"> & Pick<ContactOptions, "quoteHref">) {
  return (
    <section className={`${styles.section} ${styles.pricing}`} aria-labelledby="tarifs">
      <div className="wrap">
        <div className={styles.sectionHeading}>
          <h2 className="h2" id="tarifs">
            {pricing.title}
          </h2>
          <p><ServiceText text={pricing.explanation} /></p>
        </div>
        <div className={styles.priceCard}>
          <table className={styles.priceTable} role="table" aria-labelledby="tarifs">
            <thead role="rowgroup">
              <tr role="row">
                <th scope="col" role="columnheader">
                  Intervention
                </th>
                <th scope="col" role="columnheader">
                  À prendre en compte
                </th>
                <th scope="col" role="columnheader">
                  Repère indicatif
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {pricing.rows.map(({ intervention, scope, estimate }) => (
                <tr role="row" key={intervention}>
                  <th scope="row" role="rowheader">
                    {intervention}
                  </th>
                  <td role="cell" className={styles.priceScope}>
                    {scope}
                  </td>
                  <td role="cell" className={styles.priceAmount}>
                    {estimate ?? "Sur devis"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={styles.priceFoot}>
            <div>
              <p>
                Les montants publiés sont des repères externes. Le devis de Fred’ ELEC précise le
                prix de votre intervention.
              </p>
              {pricing.source && (
                <p className={styles.reference}>
                  {pricing.source.context} <a href={pricing.source.href}>{pricing.source.name}</a>
                </p>
              )}
            </div>
            <Link href={quoteHref} className={`btn-primary ${styles.primary}`}>
              Demander un devis personnalisé
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceProcess({ process }: Pick<ServiceLandingContent, "process">) {
  return (
    <section className={styles.section} aria-labelledby="deroulement">
      <div className="wrap">
        <h2 className="h2" id="deroulement">
          {process.title}
        </h2>
        <ol className={styles.steps} role="list">
          {process.steps.map((step, index) => (
            <li key={step.title}>
              <div className={styles.stepMarker} aria-hidden="true">
                <ServiceIcon name={step.icon} />
                <span>{index + 1}</span>
              </div>
              <div className={styles.stepCopy}>
                <h3>
                  <span className="sr-only">Étape {index + 1}. </span>
                  {step.title}
                </h3>
                <p><ServiceText text={step.description} /></p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ServiceQuestions({ faq }: Pick<ServiceLandingContent, "faq">) {
  return (
    <section className={`${styles.section} ${styles.questions}`} aria-labelledby="questions">
      <div className={`wrap ${styles.faqGrid}`}>
        <h2 className="h2" id="questions">
          Questions fréquentes
        </h2>
        <div className={styles.faqPanel}>
          <FaqAccordion items={faq} />
        </div>
      </div>
    </section>
  );
}

function RelatedServices({ related, nearby }: Pick<ServiceLandingContent, "related" | "nearby">) {
  return (
    <section className={`wrap ${styles.related}`} aria-labelledby="autres-prestations">
      <h2 id="autres-prestations">
        {nearby ? "Prestations et zone d’intervention" : "Prestations complémentaires"}
      </h2>
      <ul role="list">
        {related.map((slug) => {
          const service = services.find((item) => item.slug === slug);
          if (!service) return null;

          return (
            <li key={slug}>
              <Link href={`/${slug}`}>
                {service.title}
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          );
        })}
        {nearby && (
          <li>
            <Link href={`/${nearby.slug}`}>
              {nearby.title}
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        )}
      </ul>
    </section>
  );
}

function ServiceConversion({
  conversion,
  quoteHref,
  emergency,
}: Pick<ServiceLandingContent, "conversion"> & ContactOptions) {
  return (
    <section className={`wrap ${styles.final}`} aria-labelledby="demande">
      <div className={styles.finalCard}>
        <div>
          <h2 id="demande">{conversion.title}</h2>
          <p><ServiceText text={conversion.description} /></p>
        </div>
        <div className={styles.finalActions}>
          <Link href={quoteHref} className={`btn-primary ${styles.primary}`}>
            {emergency ? "Envoyer une demande" : "Demander un devis"}
          </Link>
          <a href={phoneHref} className="btn-outline-light">
            <ServiceIcon name="phone" /> 06 85 27 75 80
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ServiceLanding({ service, content }: Props) {
  const emergency = service.action.href.startsWith("tel:");
  const quoteHref = emergency ? "/contact" : service.action.href;

  return (
    <main className={styles.landing}>
      <StructuredData data={serviceStructuredData(service, content)} />
      <ServiceHero {...{ service, content, emergency, quoteHref }} />
      <nav className={styles.sectionNav} aria-label="Dans cette page">
        <div className="wrap">
          <a href="#prestation">La prestation</a>
          <a href="#tarifs">Tarifs</a>
          <a href="#deroulement">Déroulement</a>
          <a href="#questions">Questions fréquentes</a>
          {content.coverage && <a href="#zones-intervention">Zones d’intervention</a>}
        </div>
      </nav>
      <ServiceOverview presentation={content.presentation} />
      <ServicePricing pricing={content.pricing} quoteHref={quoteHref} />
      <ServiceProcess process={content.process} />
      <ServiceQuestions faq={content.faq} />
      {content.coverage && <LocalCoverage coverage={content.coverage} />}
      <RelatedServices related={content.related} nearby={content.nearby} />
      <ServiceConversion conversion={content.conversion} {...{ quoteHref, emergency }} />
    </main>
  );
}

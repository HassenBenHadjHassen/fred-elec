import Image from "next/image";
import Link from "next/link";
import { ServiceText } from "@/app/_components/ServiceLink";
import { services } from "./_lib/catalog";
import styles from "./services.module.css";

export default function ServicesGrid() {
  return (
    <section className={`section ${styles.gridSection}`} aria-label="Prestations électriques">
      <div className="wrap">
        <ul className={`grid-3 ${styles.grid}`} role="list">
          {services.map((service, index) => (
            <li key={service.slug} id={service.anchor} className={styles.item}>
              <article id={service.alternateAnchor} className={`card-premium ${styles.card}`}>
                <div className="card-img-wrap">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 580px) calc(100vw - 5rem), (max-width: 767px) calc(100vw - 6rem), (max-width: 1024px) calc(50vw - 4rem), (max-width: 1200px) calc(33vw - 3.5rem), 356px"
                    loading={index === 0 ? "eager" : undefined}
                    fetchPriority={index === 0 ? "high" : undefined}
                  />
                </div>
                <div className="card-body">
                  <h2 className={styles.cardTitle}>{service.title}</h2>
                  <p><ServiceText text={service.summary} /></p>
                  <Link href={`/${service.slug}`} className={`card-link ${styles.cardCta}`}>
                    {service.detailsLabel}
                    <span className={styles.cardCtaArrow} aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

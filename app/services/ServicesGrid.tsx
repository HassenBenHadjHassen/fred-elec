import Image from "next/image";
import Link from "next/link";
import { services } from "./_lib/catalog";
import styles from "./services.module.css";

export default function ServicesGrid() {
  return (
    <section className={`section ${styles.gridSection}`} aria-label="Prestations électriques">
      <div className="wrap">
        <ul className={`grid-3 ${styles.grid}`} role="list">
          {services.map((service) => (
            <li key={service.slug} id={service.anchor} className={styles.item}>
              <article id={service.alternateAnchor} className={`card-premium ${styles.card}`}>
                <div className="card-img-wrap">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1024px) 46vw, (max-width: 1200px) 30vw, 360px"
                  />
                </div>
                <div className="card-body">
                  <h2 className={styles.cardTitle}>{service.title}</h2>
                  <p>{service.summary}</p>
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

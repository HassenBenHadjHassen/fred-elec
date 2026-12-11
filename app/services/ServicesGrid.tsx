import Image from "next/image";
import Link from "next/link";
import { services } from "./_lib/catalog";
import styles from "./services.module.css";

export default function ServicesGrid() {
  return (
    <section className={`section ${styles.gridSection}`} aria-label="Prestations électriques">
      <div className="wrap">
        <ul className={`grid-3 ${styles.grid}`} role="list">
          {services.map((service) => {
            const titleId = `${service.anchor}-title`;
            const descriptionId = `${service.anchor}-description`;
            const ctaId = `${service.anchor}-cta`;

            return (
              <li key={service.slug} id={service.anchor} className={styles.item}>
                <Link
                  id={service.alternateAnchor}
                  href={`/${service.slug}`}
                  className={`card-premium ${styles.card}`}
                  aria-labelledby={`${titleId} ${ctaId}`}
                  aria-describedby={descriptionId}
                >
                  <div className="card-img-wrap">
                    <Image
                      src={service.image.src}
                      alt=""
                      fill
                      sizes="(max-width: 767px) calc(100vw - 3rem), (max-width: 1024px) 46vw, (max-width: 1200px) 30vw, 360px"
                    />
                  </div>
                  <div className="card-body">
                    <h2 className={styles.cardTitle} id={titleId}>
                      {service.title}
                    </h2>
                    <p id={descriptionId}>{service.summary}</p>
                    <span className={styles.cardCta} id={ctaId}>
                      Découvrir le service
                      <span className={styles.cardCtaArrow} aria-hidden="true">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

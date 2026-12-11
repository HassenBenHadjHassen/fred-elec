"use client";

import Image from "next/image";
import { useState } from "react";
import ServiceLink from "../_components/ServiceLink";
import { portfolioImageSizes } from "../_lib/page-images";
import { filters, projects } from "./gallery-items.json";
import styles from "./gallery.module.css";

export default function ProjectGallery() {
  const [filter, setFilter] = useState("all");
  const visibleProjects =
    filter === "all" ? projects : projects.filter(({ category }) => category === filter);
  const projectCount = visibleProjects.length;

  return (
    <section className={`section ${styles.gallery}`} aria-label="Galerie des réalisations">
      <div className="wrap">
        <div className={styles.filters} role="group" aria-label="Filtrer les réalisations">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              className={styles.filter}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {projectCount === 1 ? "1 réalisation affichée" : `${projectCount} réalisations affichées`}
        </p>
        <ul className="portfolio-grid" role="list" aria-label="Photos des chantiers">
          {visibleProjects.map(({ src, alt, size, label, title, city }, index) => (
            <li className={styles.project} key={src}>
              <div className="portfolio-card">
                <Image
                  src={src}
                  alt={alt}
                  width={size[0]}
                  height={size[1]}
                  sizes={portfolioImageSizes}
                  loading={index === 0 ? "eager" : undefined}
                  fetchPriority={index === 0 ? "high" : undefined}
                />
                <div className={`portfolio-overlay ${styles.caption}`}>
                  <span className="portfolio-cat">{label}</span>
                  <h2 className="portfolio-title">{title}</h2>
                  {src === "/assets/TGBT.jpg" ? (
                    <p className={styles.city}>
                      {city}. Ce tableau dessert les{" "}
                      <ServiceLink service="courant-fort-courant-faible">
                        circuits de puissance
                      </ServiceLink>
                      .
                    </p>
                  ) : (
                    <span className={styles.city}>{city}</span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

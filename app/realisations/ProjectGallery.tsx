"use client";

import Image from "next/image";
import { useState } from "react";
import { filters, projects } from "./gallery-items.json";

export default function ProjectGallery() {
  const [filter, setFilter] = useState("all");

  return (
    <section className="section">
      <div className="wrap">
        <div className="filter-bar reveal">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              data-filter={value}
              aria-pressed={filter === value}
              className={filter === value ? "btn-filter active" : "btn-filter"}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="portfolio-grid stagger">
          {projects.map(({ src, alt, size, category, label, title, city }) => (
            <div
              className="portfolio-card-wrap"
              data-category={category}
              data-filter-hidden={filter !== "all" && filter !== category}
              key={src}
            >
              <div className="portfolio-card">
                <Image
                  src={src}
                  alt={alt}
                  width={size[0]}
                  height={size[1]}
                  loading="lazy"
                  unoptimized
                />
                <div className="portfolio-overlay">
                  <span className="portfolio-cat">{label}</span>
                  <h2 className="portfolio-title">{title}</h2>
                  <span
                    className="portfolio-cat"
                    style={{ color: "var(--gray)", fontSize: "0.6rem", marginTop: "0.25rem" }}
                  >
                    {city}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

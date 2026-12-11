import type { MetadataRoute } from "next";
import { localElectricians } from "./(service-details)/_content/localities";
import { siteUrl } from "./_lib/page-metadata";
import { services } from "./services/_lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, lastModified: "2026-05-27", changeFrequency: "monthly", priority: 1 },
    ...["services", "realisations", "contact"].map((path) => ({
      url: `${siteUrl}/${path}`,
      lastModified: "2026-05-27",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/cgv`, lastModified: "2026-05-29", changeFrequency: "yearly", priority: 0.3 },
    ...services.map(({ slug }) => ({ url: `${siteUrl}/${slug}` })),
    ...localElectricians.map(({ slug }) => ({ url: `${siteUrl}/${slug}` })),
  ];
}

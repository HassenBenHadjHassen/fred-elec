import type { MetadataRoute } from "next";
import { localElectricians } from "./(service-details)/_content/localities";
import { siteUrl } from "./_lib/page-metadata";
import { services } from "./services/_lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...["services", "realisations", "contact"].map((path) => ({ url: `${siteUrl}/${path}` })),
    ...services.map(({ slug }) => ({ url: `${siteUrl}/${slug}` })),
    ...localElectricians.map(({ slug }) => ({ url: `${siteUrl}/${slug}` })),
  ];
}

import type { Metadata } from "next";
import { pageMetadata, siteUrl } from "@/app/_lib/page-metadata";
import { businessReference, pageStructuredData } from "@/app/_lib/page-structured-data";
import business from "@/app/structured-data.json";
import type { LandingSubject, ServiceLandingContent } from "../_content/types";

export function serviceHeroPath(service: LandingSubject) {
  return service.heroImage ?? `/assets/services/${service.slug}-equipement.webp`;
}

export function serviceMetadata(service: LandingSubject, content: ServiceLandingContent): Metadata {
  return pageMetadata({
    path: `/${service.slug}`,
    title: content.metaTitle,
    description: content.metaDescription,
    openGraphTitle: content.metaTitle,
    openGraphDescription: content.metaDescription,
    image: { url: serviceHeroPath(service), alt: content.heroAlt },
    index: true,
  });
}

export function serviceStructuredData(service: LandingSubject, content: ServiceLandingContent) {
  const path = `/${service.slug}`;
  const url = new URL(path, siteUrl).href;
  const image = serviceHeroPath(service);
  const serviceArea = service.locality
    ? [{ "@type": "City", name: service.locality.name }]
    : business.areaServed;

  return pageStructuredData({
    path,
    name: service.title,
    image,
    parent: { path: "/services", name: "Services" },
    service: {
      "@type": "Service",
      "@id": `${url}#service`,
      url,
      name: content.heading,
      description: content.intro,
      serviceType: service.locality ? "Dépannage et travaux électriques" : service.title,
      image: new URL(image, siteUrl).href,
      provider: businessReference,
      areaServed: serviceArea,
    },
  });
}

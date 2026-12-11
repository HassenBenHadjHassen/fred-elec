import type { Metadata } from "next";
import { pageMetadata, siteUrl } from "@/app/_lib/page-metadata";
import business from "@/app/structured-data.json";
import type { LandingSubject, ServiceLandingContent } from "../_content/types";

export function serviceHeroPath(service: LandingSubject) {
  return service.heroImage ?? `/assets/services/${service.slug}-equipement.webp`;
}

export function serviceMetadata(service: LandingSubject, content: ServiceLandingContent): Metadata {
  const metadata = pageMetadata({
    path: `/${service.slug}`,
    title: content.metaTitle,
    description: content.metaDescription,
    openGraphTitle: content.metaTitle,
    openGraphDescription: content.metaDescription,
    index: true,
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      images: [{ url: serviceHeroPath(service), alt: content.heroAlt }],
    },
  };
}

export function serviceStructuredData(service: LandingSubject, content: ServiceLandingContent) {
  const url = `${siteUrl}/${service.slug}`;
  const providerId = `${siteUrl}/#fred-elec`;
  const serviceArea = service.locality
    ? [
        {
          "@type": "City",
          name: service.locality.name,
          containedInPlace: { "@type": "AdministrativeArea", name: business.address.addressRegion },
        },
      ]
    : business.areaServed;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ElectricalContractor",
        "@id": providerId,
        name: business.name,
        url: business.url,
        logo: business.logo,
        telephone: business.telephone,
        email: business.email,
        address: business.address,
        areaServed: business.areaServed,
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        url,
        name: content.heading,
        description: content.metaDescription,
        serviceType: service.locality ? "Dépannage et travaux électriques" : service.title,
        image: `${siteUrl}${serviceHeroPath(service)}`,
        provider: { "@id": providerId },
        areaServed: serviceArea,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
    ],
  };
}

import type { Metadata } from "next";
import business from "@/app/structured-data.json";
import { businessLogo } from "./page-images";

export const siteUrl = "https://fredelec.pro";

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  openGraphTitle: string;
  openGraphDescription: string;
  image?: { url: string; alt: string };
  index: boolean;
};

export function pageMetadata(page: PageMetadata): Metadata {
  const image = page.image ?? businessLogo;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    robots: { index: page.index, follow: true },
    openGraph: {
      title: page.openGraphTitle,
      description: page.openGraphDescription,
      url: page.path,
      siteName: business.name,
      locale: "fr_FR",
      images: [image],
      type: "website",
    },
    twitter: {
      card: page.image ? "summary_large_image" : "summary",
      images: [image],
    },
  };
}

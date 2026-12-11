import type { Metadata } from "next";

export const siteUrl = "https://fredelec.pro";

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  openGraphTitle: string;
  openGraphDescription: string;
  index: boolean;
};

export function pageMetadata(page: PageMetadata): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    robots: { index: page.index, follow: true },
    openGraph: {
      title: page.openGraphTitle,
      description: page.openGraphDescription,
      images: ["/assets/logo.png"],
      type: "website",
    },
  };
}

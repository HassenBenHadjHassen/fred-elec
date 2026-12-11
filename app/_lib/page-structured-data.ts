import business from "@/app/structured-data.json";
import { businessLogo, pageImages } from "./page-images";
import { siteUrl } from "./page-metadata";

const homeUrl = `${siteUrl}/`;
export const businessReference = { "@id": `${homeUrl}#fred-elec` };
const websiteReference = { "@id": `${homeUrl}#website` };

const businessEntity = {
  ...business,
  ...businessReference,
  url: homeUrl,
  logo: new URL(businessLogo.url, siteUrl).href,
  image: new URL(pageImages.home.url, siteUrl).href,
};

const website = {
  "@type": "WebSite",
  ...websiteReference,
  url: homeUrl,
  name: business.name,
  inLanguage: "fr-FR",
  publisher: businessReference,
};

type Breadcrumb = { path: string; name: string };
type Entity = { "@id": string; "@type": string; [key: string]: unknown };
type PageSchemaOptions = Breadcrumb & {
  type?: "WebPage" | "CollectionPage" | "ContactPage";
  image?: string;
  parent?: Breadcrumb;
  service?: Entity;
};

export function pageStructuredData({
  path,
  name,
  type = "WebPage",
  image,
  parent,
  service,
}: PageSchemaOptions) {
  const url = new URL(path, siteUrl).href;
  const home = path === "/";
  const breadcrumbs = [{ path: "/", name: "Accueil" }, ...(parent ? [parent] : []), { path, name }];
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).href,
    })),
  };
  const page = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    inLanguage: "fr-FR",
    isPartOf: websiteReference,
    publisher: businessReference,
    ...(image && {
      primaryImageOfPage: { "@type": "ImageObject", contentUrl: new URL(image, siteUrl).href },
    }),
    ...(!home && { breadcrumb: { "@id": breadcrumb["@id"] } }),
    ...((home || type === "ContactPage") && { mainEntity: businessReference }),
    ...(service && { mainEntity: { "@id": service["@id"] } }),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      businessEntity,
      ...(home ? [website] : [breadcrumb]),
      page,
      ...(service ? [service] : []),
    ],
  };
}

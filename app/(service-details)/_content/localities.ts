import type { LandingSubject } from "./types";

export const localElectricians = [
  {
    slug: "electricien-malemort",
    title: "Électricien à Malemort",
    heroImage: "/assets/services/electricien-malemort-tableau.webp",
    locality: { name: "Malemort", postalCode: "19360" },
    action: { label: "Demander un devis à Malemort", href: "/contact" },
  },
  {
    slug: "electricien-saint-pantaleon-de-larche",
    title: "Électricien à Saint-Pantaléon-de-Larche",
    heroImage: "/assets/services/electricien-saint-pantaleon-de-larche-garage.webp",
    locality: { name: "Saint-Pantaléon-de-Larche", postalCode: "19600" },
    action: { label: "Chiffrer mon projet", href: "/contact" },
  },
] as const satisfies readonly LandingSubject[];

export type LocalElectricianSlug = (typeof localElectricians)[number]["slug"];

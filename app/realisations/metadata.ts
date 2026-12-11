import { pageMetadata } from "@/app/_lib/page-metadata";
import { pageImages } from "@/app/_lib/page-images";

export const metadata = pageMetadata({
  path: "/realisations",
  title: "Réalisations électriques à Brive-la-Gaillarde – photos de chantiers",
  description:
    "Découvrez nos réalisations électriques à Brive-la-Gaillarde en photos, des tableaux aux rénovations. Parlez de votre projet au 06 85 27 75 80.",
  openGraphTitle: "Nos Réalisations — Fred' ELEC | Chantiers Électriques Brive",
  openGraphDescription:
    "Découvrez en images nos chantiers d'électricité générale à Brive-la-Gaillarde et ses alentours : tableaux électriques, installations neuves, rénovations.",
  image: pageImages.projects,
  index: true,
});

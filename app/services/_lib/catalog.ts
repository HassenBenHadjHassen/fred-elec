export type ServiceSlug =
  | "depannage-electrique-urgence"
  | "installations-electriques-neuves-extensions"
  | "renovation-electrique"
  | "mise-en-conformite-electrique"
  | "eclairage-led-interieur-exterieur"
  | "courant-fort-courant-faible";

export type ServiceCopy = string | readonly (string | { service: ServiceSlug; label: string })[];

export type Service = {
  slug: ServiceSlug;
  anchor: string;
  alternateAnchor?: string;
  title: string;
  detailsLabel: string;
  summary: ServiceCopy;
  image: { src: string; alt: string };
  action: { label: string; href: string };
};

export const services: readonly Service[] = [
  {
    slug: "depannage-electrique-urgence",
    anchor: "depannage",
    title: "Dépannage Électrique d’Urgence",
    detailsLabel: "Découvrir le dépannage électrique d’urgence",
    summary:
      "Panne de courant, court-circuit ou disjoncteur qui saute ? J’interviens 24h/7j à Brive-la-Gaillarde et aux alentours.",
    image: {
      src: "/assets/services/depannage-electrique-urgence-equipement.webp",
      alt: "Testeur de tension sous un tableau électrique",
    },
    action: { label: "Appeler immédiatement", href: "tel:0685277580" },
  },
  {
    slug: "installations-electriques-neuves-extensions",
    anchor: "neuves",
    title: "Installations Neuves & Extensions",
    detailsLabel: "Découvrir les installations électriques neuves",
    summary: [
      "À Brive et aux alentours, je réalise le réseau électrique de votre maison neuve ou de votre extension, du schéma au raccordement. C’est aussi le moment de prévoir le ",
      { service: "courant-fort-courant-faible", label: "câblage des prises réseau et de l’interphone" },
      ".",
    ],
    image: {
      src: "/assets/Maison_neuve.jpg",
      alt: "Disjoncteurs et câbles dans un tableau électrique ouvert",
    },
    action: { label: "Demander un devis", href: "/contact?subject=Neuf" },
  },
  {
    slug: "renovation-electrique",
    anchor: "renovations",
    title: "Rénovations Complètes ou Partielles",
    detailsLabel: "Découvrir la rénovation électrique",
    summary: [
      "À Brive et aux alentours, je remplace les circuits, prises et interrupteurs vétustes, pièce par pièce ou dans tout le logement. Si vous repensez une pièce, nous pouvons aussi revoir son ",
      { service: "eclairage-led-interieur-exterieur", label: "éclairage et ses commandes" },
      ".",
    ],
    image: {
      src: "/assets/services/renovation-electrique-equipement.webp",
      alt: "Prise double et interrupteur à côté d’un encadrement en pierre",
    },
    action: { label: "Estimer mon projet", href: "/contact?subject=Renovation" },
  },
  {
    slug: "mise-en-conformite-electrique",
    anchor: "mise-en-conformite",
    title: "Mise en Conformité & Sécurisation",
    detailsLabel: "Découvrir la mise aux normes électriques",
    summary:
      "À Brive et aux alentours, je vérifie votre mise à la terre et sécurise votre tableau électrique selon la norme NF C 15-100.",
    image: {
      src: "/assets/Maison_neuve2.jpg",
      alt: "Tableau électrique ouvert avec des gaines apparentes au bas du mur",
    },
    action: { label: "Faire tester mon réseau", href: "/contact?subject=Conformite" },
  },
  {
    slug: "eclairage-led-interieur-exterieur",
    anchor: "eclairage",
    title: "Éclairage LED Intérieur & Extérieur",
    detailsLabel: "En savoir plus sur l’éclairage LED",
    summary:
      "Spots encastrés, rubans LED et projecteurs à détection pour vos pièces, bureaux, terrasses et jardins à Brive et aux alentours.",
    image: {
      src: "/assets/eclairage_led.jpg",
      alt: "Spots encastrés au plafond et étagères éclairées dans un salon",
    },
    action: { label: "Étudier mon projet LED", href: "/contact?subject=Eclairage" },
  },
  {
    slug: "courant-fort-courant-faible",
    anchor: "reseaux",
    alternateAnchor: "domotique",
    title: "Courant Fort & Courant Faible",
    detailsLabel: "Découvrir les réseaux de courant fort et faible",
    summary:
      "À Brive et aux alentours, j’installe les circuits de puissance, les prises RJ45 et le câblage d’alarme ou d’interphonie.",
    image: {
      src: "/assets/TGBT.jpg",
      alt: "Armoire électrique de puissance à plusieurs panneaux avec pictogrammes de danger",
    },
    action: { label: "Demander conseil", href: "/contact?subject=VDI" },
  },
];

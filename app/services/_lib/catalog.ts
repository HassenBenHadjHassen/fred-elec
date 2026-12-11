type Service = {
  slug: string;
  anchor: string;
  alternateAnchor?: string;
  title: string;
  summary: string;
  eyebrow: string;
  highlighted?: boolean;
  image: { src: string; alt: string };
  description: string;
  features: readonly string[];
  action: { label: string; href: string };
};

export const services: readonly Service[] = [
  {
    slug: "depannage-electrique-urgence",
    anchor: "depannage",
    title: "Dépannage Électrique d’Urgence",
    summary:
      "Panne de courant, court-circuit ou disjoncteur qui saute ? J’interviens 24h/7j à Brive-la-Gaillarde et aux alentours.",
    eyebrow: "Disponible 24h/7j",
    highlighted: true,
    image: {
      src: "/assets/urgence_depannage.jpg",
      alt: "Dépannage électrique d'urgence Brive-la-Gaillarde",
    },
    description:
      "Une panne de courant à la maison, un disjoncteur qui saute de manière inexpliquée, ou une prise qui surchauffe ? J'interviens dans un délai maximum de 2 heures autour de Brive-la-Gaillarde pour diagnostiquer et résoudre vos problèmes en toute sécurité.",
    features: [
      "Recherche de panne et court-circuit",
      "Remplacement de matériel défectueux",
      "Remise sous tension sécurisée",
      "Urgence disjonctions générales",
    ],
    action: { label: "Appeler immédiatement", href: "tel:0685277580" },
  },
  {
    slug: "installations-electriques-neuves-extensions",
    anchor: "neuves",
    title: "Installations Neuves & Extensions",
    summary:
      "À Brive et aux alentours, je réalise le réseau électrique de votre maison neuve ou de votre extension, du schéma au raccordement.",
    eyebrow: "Neuf & Extension",
    image: { src: "/assets/Maison_neuve.jpg", alt: "Installation électrique neuve" },
    description:
      "Vous construisez votre future maison ou vous réalisez une extension (garage, dépendance, combles) ? Je conçois et réalise l'intégralité du réseau électrique en garantissant une intégration soignée et des performances optimales.",
    features: [
      "Schéma d'implantation électrique",
      "Tirage de câbles et raccordement",
      "Obtention du Consuel",
      "Extensions de réseaux électriques",
    ],
    action: { label: "Demander un devis", href: "/contact?subject=Neuf" },
  },
  {
    slug: "renovation-electrique",
    anchor: "renovations",
    title: "Rénovations Complètes ou Partielles",
    summary:
      "À Brive et aux alentours, je remplace les circuits, prises et interrupteurs vétustes de votre logement, pièce par pièce ou en totalité.",
    eyebrow: "Rénovation globale",
    image: { src: "/assets/renovation_electricite.jpg", alt: "Rénovation électrique Brive" },
    description:
      "Rénover l'électricité d'un logement ancien est indispensable pour sa sécurité et son confort. Je remplace les circuits vétustes, ajoute des prises modernes, intègre de nouveaux interrupteurs et redonne vie à votre installation de manière esthétique.",
    features: [
      "Dépose des réseaux obsolètes",
      "Création de saignées ou pose sous goulottes",
      "Modernisation globale de l'appareillage",
      "Mise en sécurité réglementaire",
    ],
    action: { label: "Estimer mon projet", href: "/contact?subject=Renovation" },
  },
  {
    slug: "mise-en-conformite-electrique",
    anchor: "mise-en-conformite",
    title: "Mise en Conformité & Sécurisation",
    summary:
      "À Brive et aux alentours, je vérifie votre mise à la terre et sécurise votre tableau électrique selon la norme NF C 15-100.",
    eyebrow: "Norme NF C 15-100",
    highlighted: true,
    image: { src: "/assets/Maison_neuve2.jpg", alt: "Remplacement tableau électrique" },
    description:
      "Un tableau électrique ancien ou une mauvaise mise à la terre présente des risques importants d'électrisation ou de départ d'incendie. J'effectue le remplacement complet de vos vieux tableaux à fusibles par des modules modernes équipés de disjoncteurs différentiels.",
    features: [
      "Audit complet de votre installation",
      "Pose de différentiels 30mA (Type A / AC)",
      "Vérification de la prise de terre",
      "Mise en sécurité des pièces d'eau",
    ],
    action: { label: "Faire tester mon réseau", href: "/contact?subject=Conformite" },
  },
  {
    slug: "eclairage-led-interieur-exterieur",
    anchor: "eclairage",
    title: "Éclairage LED Intérieur & Extérieur",
    summary:
      "Spots encastrés, rubans LED et projecteurs à détection pour vos pièces, bureaux, terrasses et jardins à Brive et aux alentours.",
    eyebrow: "Lumière & Énergie",
    image: { src: "/assets/eclairage_led.jpg", alt: "Éclairage LED salon intérieur moderne" },
    description:
      "Optimisez l'éclairage de votre domicile ou de vos locaux professionnels tout en réduisant votre facture d'électricité. Je conçois des ambiances lumineuses personnalisées, durables et élégantes pour vos pièces de vie, bureaux, terrasses ou jardins.",
    features: [
      "Installation de spots LED encastrés",
      "Rubans LED décoratifs et rétro-éclairage",
      "Projecteurs extérieurs à détection",
      "Éclairage intelligent à intensité variable",
    ],
    action: { label: "Étudier mon projet LED", href: "/contact?subject=Eclairage" },
  },
  {
    slug: "courant-fort-courant-faible",
    anchor: "reseaux",
    alternateAnchor: "domotique",
    title: "Courant Fort & Courant Faible",
    summary:
      "À Brive et aux alentours, j’installe les circuits de puissance, les prises RJ45 et le câblage d’alarme ou d’interphonie.",
    eyebrow: "Réseau & Connectique",
    image: { src: "/assets/TGBT.jpg", alt: "Tableau de communication réseau" },
    description:
      "Je gère à la fois l'alimentation de puissance (chauffage, plaques, prises de force, TGBT) et la distribution des réseaux de communication (prises RJ45 de catégorie 6/7, baies de brassage, câblage internet haut débit et systèmes d'alarme/interphonie).",
    features: [
      "Baies de brassage et coffret VDI",
      "Prises de communication haut débit (RJ45)",
      "Câblage interphone, visiophone et caméras",
      "TGBT industriel et lignes dédiées",
    ],
    action: { label: "Demander conseil", href: "/contact?subject=VDI" },
  },
];

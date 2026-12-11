import type { ServiceLandingContent } from "./types";

export const renovation: ServiceLandingContent = {
  heading: "Rénovation électrique de maison ou d’appartement à Brive",
  metaTitle: "Rénovation électrique à Brive | Fred’ ELEC",
  metaDescription:
    "Rénovez l’électricité de votre logement à Brive et alentours avec Fred’ ELEC. Circuits, tableau, prises et rénovation par pièce. Demandez un devis détaillé.",
  intro:
    "Vous rénovez une cuisine, remaniez un appartement ou souhaitez remplacer des circuits vétustes ? J’examine ce qui peut être conservé, les protections à reprendre et les options de passage des câbles avant de chiffrer les travaux.",
  heroAlt: "Électricien remplaçant une prise murale dans une maison ancienne en rénovation",
  benefits: [
    "Rénovation complète ou par zone",
    "Choix du passage des câbles",
    "Travaux planifiés en logement occupé",
  ],
  presentation: {
    title: "Rénover l’électricité sans multiplier les reprises",
    paragraphs: [
      "Dans une maison ancienne à Brive ou dans un logement à Malemort, le devis dépend autant des murs et des gaines réutilisables que du nombre de prises à ajouter. Une cuisine avec une nouvelle implantation peut nécessiter plusieurs circuits dédiés, même si les autres pièces restent en place.",
      "La visite sert à distinguer les défauts de sécurité des améliorations de confort. Pour un logement occupé, nous convenons des zones accessibles et des périodes de coupure. Si des murs doivent être ouverts, les reprises de finition sont précisées avant le chantier.",
    ],
    topics: [
      {
        title: "Rénover une pièce",
        description:
          "Déplacement des prises et des commandes, circuits dédiés aux nouveaux appareils et raccordement aux protections existantes si elles conviennent.",
      },
      {
        title: "Reprendre tout le logement",
        description:
          "Repérage des circuits, dépose des éléments obsolètes, remplacement des lignes retenues et mise à jour du tableau.",
      },
      {
        title: "Choisir les finitions",
        description:
          "Je compare avec vous les cheminements encastrés et sous goulotte selon le bâti, les possibilités d’accès et le niveau de finition souhaité.",
      },
    ],
  },
  pricing: {
    title: "Budget d’une rénovation électrique",
    explanation:
      "Le coût dépend de la surface réellement touchée, de l’état du réseau et des reprises de finition. Une cuisine ou une salle d’eau se chiffre par poste, car les besoins varient trop pour appliquer une moyenne au m² à la pièce.",
    rows: [
      {
        intervention: "Rénovation partielle",
        scope: "Repère pour les zones reprises, selon les circuits et les équipements concernés.",
        estimate: "100 à 130 € TTC/m²",
      },
      {
        intervention: "Rénovation complète sans chauffage",
        scope:
          "Repère portant sur l’installation électrique, avec fourniture et pose selon le guide.",
        estimate: "130 à 160 € TTC/m²",
      },
      {
        intervention: "Cuisine, salle d’eau ou pièce isolée",
        scope:
          "Nombre de points, ventilation, raccordement au tableau et travaux de finition à préciser.",
      },
    ],
    source: {
      name: "Travaux.com, repères pour la rénovation électrique",
      href: "https://www.travaux.com/electricite/guide-des-prix/prix-dune-installation-electrique-neuve",
      context:
        "Fourchettes nationales TTC avec fourniture et pose, hors système de chauffage. Guide consulté le 11 décembre 2026.",
    },
  },
  process: {
    title: "Organiser la rénovation dans le bon ordre",
    steps: [
      {
        icon: "request",
        title: "Listez les pièces",
        description: "Décrivez sur le site les pièces à rénover et les équipements à ajouter.",
      },
      {
        icon: "phone",
        title: "Parlons de l’existant",
        description: "Je vous contacte pour comprendre l’état du logement et vos priorités.",
      },
      {
        icon: "calendar",
        title: "Planifiez la visite",
        description: "Nous fixons une visite pour repérer les circuits et les passages.",
      },
      {
        icon: "tools",
        title: "Faites rénover les zones prévues",
        description:
          "Je reprends les circuits convenus et coordonne les coupures avec le chantier.",
      },
      {
        icon: "check",
        title: "Contrôlez les nouveaux points",
        description:
          "Nous testons les prises et les commandes. Vous confirmez que l’implantation vous convient.",
      },
    ],
  },
  faq: [
    {
      question: "Puis-je rester dans mon logement pendant la rénovation ?",
      answer:
        "C’est possible sur certains chantiers organisés par zone. Il faut prévoir des périodes de coupure et dégager les pièces concernées. Je vous indique les contraintes lors de la visite.",
    },
    {
      question: "Quels éléments font monter le prix ?",
      answer:
        "Les travaux sont généralement plus importants si les gaines existantes sont inutilisables, si le tableau est à reprendre ou si le passage de câbles exige des saignées. Le devis précise aussi qui effectue les finitions.",
    },
    {
      question: "Combien de temps prend une rénovation par rapport à une reprise complète ?",
      answer:
        "Une reprise limitée peut se concentrer sur une zone. Une rénovation complète nécessite souvent plusieurs passages, notamment si les câbles doivent être posés avant les travaux de plâtrerie puis les appareils installés après.",
    },
    {
      question: "Pouvez-vous garder une partie des circuits existants ?",
      answer:
        "Oui, lorsque leur état et les protections en place conviennent aux équipements prévus. La visite permet de préciser quels circuits conserver et quels éléments remplacer.",
    },
    {
      question: "Faut-il avoir terminé le plan de cuisine avant la visite ?",
      answer:
        "Un plan, même provisoire, aide à situer les appareils et les commandes. Signalez les emplacements encore à décider afin que le devis prévoie les points à valider avant la pose.",
    },
    {
      question: "La remise en peinture est-elle incluse après l’ouverture des murs ?",
      answer:
        "Les reprises de finition sont à préciser au devis. Si vous avez déjà un peintre ou un plaquiste, indiquez son planning pour organiser la pose des réseaux avant ses travaux.",
    },
  ],
  related: ["mise-en-conformite-electrique", "eclairage-led-interieur-exterieur"],
  conversion: {
    title: "Chiffrons les pièces que vous souhaitez rénover.",
    description:
      "Décrivez les zones à reprendre, ce que vous souhaitez conserver et votre calendrier. Indiquez si le logement sera occupé pendant les travaux.",
  },
};

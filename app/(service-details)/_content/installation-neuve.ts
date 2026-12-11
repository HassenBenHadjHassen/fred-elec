import type { ServiceLandingContent } from "./types";

export const installationNeuve: ServiceLandingContent = {
  heading: "Installation électrique neuve et extensions à Brive-la-Gaillarde",
  metaTitle: "Installation électrique neuve à Brive – maisons et extensions",
  metaDescription:
    "Pour une installation électrique neuve à Brive, faites poser vos circuits, prises et tableau. Demandez un devis au 06 85 27 75 80.",
  intro:
    "Une maison neuve, des combles aménagés ou un garage ont chacun leurs besoins électriques. J’établis l’implantation à partir de vos plans et de vos usages, puis je réalise le tableau, les circuits et les raccordements intérieurs en coordination avec le chantier.",
  heroAlt: "Gaines et boîtiers électriques dans une ossature en bois sous une fenêtre",
  benefits: [
    "Plan des prises et points lumineux",
    "Circuits adaptés à vos équipements",
    "Coordination avec votre chantier",
  ],
  presentation: {
    title: "Prévoir les circuits avant de fermer les cloisons",
    paragraphs: [
      "Le bon moment pour établir le plan électrique est celui où la cuisine, les pièces d’eau et les équipements sont déjà définis. Sur un chantier à Brive, à Ussac ou à Larche, préparez vos plans et indiquez quand les cloisons seront fermées. Je peux ainsi réserver les passages accessibles et caler les interventions avec le plaquiste ou le constructeur.",
      [
        "Pour une extension, je vérifie si le tableau existant peut accueillir les nouveaux circuits ou s’il faut d’abord ",
        { service: "mise-en-conformite-electrique", label: "remplacer les protections du tableau" },
        ". Les protections et le passage des câbles diffèrent selon qu’il s’agit d’ajouter des prises dans une chambre ou d’alimenter un atelier extérieur.",
      ],
    ],
    topics: [
      {
        title: "Maison neuve",
        description:
          "Plan d’implantation, tableau, circuits d’éclairage et de prises, puis raccordement des équipements prévus au devis.",
      },
      {
        title: "Garage, dépendance ou combles",
        description:
          "Vérification de la capacité du tableau, choix de l’alimentation de l’extension et repérage des contraintes de distance et de passage.",
      },
      {
        title: "Contrôles avant mise en service",
        description:
          "Je vérifie et repère les circuits, puis je précise avec vous les démarches d’attestation et de raccordement qui concernent votre projet.",
      },
    ],
  },
  pricing: {
    title: "Budget indicatif d’une installation neuve",
    explanation: [
      "La surface donne un premier repère. Le nombre de prises et de points lumineux, les circuits spécialisés, les équipements et l’accès aux gaines déterminent le montant du devis. Si le chantier comprend aussi une ",
      { service: "renovation-electrique", label: "rénovation électrique de la partie existante" },
      ", l’état des circuits à reprendre entre en jeu. Les démarches de raccordement se prévoient séparément.",
    ],
    rows: [
      {
        intervention: "Maison neuve sans chauffage électrique",
        scope: "Repère au m² pour l’installation intérieure, matériel et pose selon le guide.",
        estimate: "100 à 150 € TTC/m²",
      },
      {
        intervention: "Maison neuve avec circuits de chauffage",
        scope:
          "Installation intérieure et circuits prévus pour le chauffage, hors système de chauffage.",
        estimate: "130 à 180 € TTC/m²",
      },
      {
        intervention: "Extension ou dépendance",
        scope:
          "Distance au tableau, capacité disponible, passage de la liaison et équipements prévus.",
      },
    ],
    source: {
      name: "Travaux.com, guide de l’installation électrique neuve",
      href: "https://www.travaux.com/electricite/guide-des-prix/prix-dune-installation-electrique-neuve",
      context:
        "Repères nationaux TTC, fourniture et pose, hors système de chauffage. Guide consulté le 11 décembre 2026.",
    },
  },
  process: {
    title: "Du plan électrique à la mise en service",
    steps: [
      {
        icon: "request",
        title: "Présentez votre chantier",
        description:
          "Décrivez votre construction ou extension sur le site et indiquez la date des travaux.",
      },
      {
        icon: "phone",
        title: "Précisez vos équipements",
        description: [
          "Nous listons les besoins de chaque pièce et les circuits dédiés. C’est le moment de définir ",
          { service: "eclairage-led-interieur-exterieur", label: "l’emplacement des luminaires et leurs commandes" },
          " avant de fermer les cloisons.",
        ],
      },
      {
        icon: "calendar",
        title: "Calez le chantier",
        description: "La visite et les passages s’organisent selon l’avancement des cloisons.",
      },
      {
        icon: "tools",
        title: "Faites installer le réseau",
        description: "Je pose le tableau, les gaines, les circuits et les appareillages prévus.",
      },
      {
        icon: "check",
        title: "Prenez en main l’installation",
        description:
          "Nous parcourons le tableau et les commandes, puis vous validez les points prévus.",
      },
    ],
  },
  faq: [
    {
      question: "Quand faut-il contacter l’électricien pour une construction ?",
      answer:
        "Dès que vous avez un plan exploitable et une idée de l’implantation de la cuisine et des équipements. Fixer la visite avant le cloisonnement permet de coordonner les passages et d’éviter des reprises.",
    },
    {
      question: "Le prix au mètre carré suffit-il pour préparer le budget ?",
      answer:
        "Il donne un ordre de grandeur. Deux maisons de même surface peuvent avoir des besoins différents en circuits spécialisés, points lumineux, prises et alimentations extérieures. Les plans permettent de chiffrer ces différences.",
    },
    {
      question: "Combien de temps dure une installation neuve ?",
      answer:
        "La durée dépend de la taille et de l’avancement du chantier. Le passage des gaines et la pose des appareillages interviennent souvent à des moments distincts. Nous convenons des étapes après examen du planning.",
    },
    {
      question: "Une extension impose-t-elle de remplacer le tableau existant ?",
      answer:
        "Je vérifie son état, la place disponible et la puissance dont l’extension aura besoin. Selon le résultat, il peut être possible d’ajouter un départ adapté ou d’installer un tableau divisionnaire.",
    },
    {
      question: "Quelles informations indiquer dans la demande de devis ?",
      answer: [
        "Indiquez la commune, le type de construction, les équipements prévus et les dates du chantier. Si vous souhaitez un ",
        { service: "courant-fort-courant-faible", label: "réseau de prises RJ45" },
        ", signalez les pièces à desservir. Si vous avez un plan coté, gardez-le à portée de main pour notre échange.",
      ],
    },
    {
      question: "Qui s’occupe de préparer la mise en service ?",
      answer:
        "Nous distinguons les contrôles de l’installation intérieure, l’attestation de conformité lorsque nécessaire et le raccordement au réseau. Le devis précise les étapes que Fred’ ELEC prend en charge.",
    },
  ],
  related: ["courant-fort-courant-faible", "eclairage-led-interieur-exterieur"],
  conversion: {
    title: "Votre plan est prêt ? Préparons le devis électrique.",
    description:
      "Indiquez la commune, la surface, les équipements et l’étape actuelle du chantier. Nous pourrons préciser les passages et les besoins pièce par pièce.",
  },
};

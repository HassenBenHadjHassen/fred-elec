import type { ServiceLandingContent } from "./types";

export const depannage: ServiceLandingContent = {
  heading: "Dépannage électrique d’urgence à Brive-la-Gaillarde",
  metaTitle: "Dépannage électrique d’urgence à Brive-la-Gaillarde 24 h/24",
  metaDescription:
    "Dépannage électrique d’urgence à Brive-la-Gaillarde pour une panne, une prise qui chauffe ou un disjoncteur qui saute. Appelez le 06 85 27 75 80.",
  intro:
    "Une partie du logement n’a plus de courant, le disjoncteur retombe ou une prise chauffe ? Appelez Fred’ ELEC pour décrire la panne. Je vérifie le circuit en cause, je vous explique les travaux nécessaires et je rétablis l’alimentation dès que les conditions le permettent.",
  heroAlt: "Testeur de tension posé sous un tableau électrique résidentiel",
  benefits: ["Dépannage 24h/7j", "Recherche de la cause de la panne", "Brive et communes alentour"],
  presentation: {
    title: "Du premier symptôme à la remise en service",
    paragraphs: [
      "Une coupure dans une seule pièce, sur plusieurs circuits ou dans tout le quartier ne se traite pas de la même façon. À Brive-la-Gaillarde, Malemort et Ussac, indiquez dès l’appel ce qui fonctionne encore et depuis quand. Je peux ainsi distinguer une panne à rechercher dans le logement d’un incident qui relève du réseau public.",
      [
        "Sur place, je contrôle les protections, les prises et le circuit concerné. Si la réparation exige un autre passage, je vous explique ce qui peut rester en service et vous indique si une ",
        { service: "mise-en-conformite-electrique", label: "mise en sécurité du tableau ou des circuits" },
        " est à prévoir.",
      ],
    ],
    topics: [
      {
        title: "Disjoncteur qui retombe",
        description:
          "Je recherche une surcharge, un appareil défectueux ou un défaut du circuit. Le diagnostic sert à traiter la cause avant de remettre l’installation sous tension.",
      },
      {
        title: "Prise chaude ou odeur inhabituelle",
        description:
          "Ces signes justifient un appel rapide. Cessez d’utiliser l’équipement concerné et décrivez précisément ce que vous avez constaté.",
      },
      {
        title: "Coupure limitée au logement",
        description:
          "Je vérifie le tableau et les circuits touchés. Si la rue ou plusieurs logements sont également privés de courant, consultez les informations de votre gestionnaire de réseau.",
      },
    ],
  },
  pricing: {
    title: "Combien coûte un dépannage électrique à Brive ?",
    explanation: [
      "Le devis dépend du déplacement, du créneau, du temps de recherche et des pièces nécessaires. Un défaut sur une prise accessible se repère généralement plus vite qu’une panne intermittente au tableau. Si plusieurs circuits sont vétustes, je distingue le coût du dépannage de celui d’une éventuelle ",
      { service: "renovation-electrique", label: "rénovation des circuits concernés" },
      ".",
    ],
    rows: [
      {
        intervention: "Recherche de panne",
        scope: "Localiser le circuit ou le défaut à l’origine de la coupure.",
        estimate: "120 à 150 €",
      },
      {
        intervention: "Réparation d’une prise murale",
        scope: "Vérifier le point concerné et déterminer si la prise ou le câblage est en cause.",
        estimate: "110 à 140 €",
      },
      {
        intervention: "Réparation du tableau",
        scope:
          "Contrôler la protection en cause et chiffrer le remplacement éventuel d’un élément.",
        estimate: "130 à 200 €",
      },
    ],
    source: {
      name: "Depanneo, tableau des prix à Brive-la-Gaillarde",
      href: "https://www.depanneo.com/electricien/correze/brive-la-gaillarde/",
      context:
        "Fourchettes locales consultées le 11 décembre 2026. TVA et détail des pièces non précisés dans ce tableau.",
    },
  },
  process: {
    title: "Les étapes d’un dépannage",
    steps: [
      {
        icon: "request",
        title: "Décrivez la panne",
        description: [
          "Indiquez la commune, les pièces touchées et ce que vous avez constaté. Si la coupure concerne ",
          { service: "courant-fort-courant-faible", label: "l’alimentation électrique d’un atelier" },
          ", précisez quelles machines se sont arrêtées.",
        ],
      },
      {
        icon: "phone",
        title: "Échangez avec l’électricien",
        description: "Je vous rappelle pour situer la panne et évaluer son urgence.",
      },
      {
        icon: "clock",
        title: "Confirmez le créneau",
        description: "Nous convenons de l’heure de passage et des modalités d’accès.",
      },
      {
        icon: "bolt",
        title: "Faites contrôler le circuit",
        description: "Je localise le défaut, explique le coût et effectue la réparation acceptée.",
      },
      {
        icon: "check",
        title: "Vérifiez la remise en service",
        description: "Nous contrôlons les équipements concernés et vous confirmez le résultat.",
      },
    ],
  },
  faq: [
    {
      question: "Quel délai pour un dépannage à Brive ?",
      answer:
        "Le dépannage est joignable 24h/7j. Le créneau dépend des interventions en cours, de votre commune et du symptôme signalé. Appelez directement en cas d’urgence pour connaître la disponibilité.",
    },
    {
      question: "Comment le prix est-il établi si la cause de la panne est inconnue ?",
      answer:
        "Le déplacement et la recherche du défaut sont à distinguer d’un remplacement de pièce. Je vous explique ce qui peut être chiffré dès le départ et ce qui devra être confirmé après les contrôles.",
    },
    {
      question: "Combien de temps dure la recherche d’une panne ?",
      answer:
        "Un défaut présent en permanence sur un circuit se repère généralement plus vite qu’une coupure aléatoire sur plusieurs circuits. Le temps de visite dépend aussi de l’accessibilité du tableau et du besoin de pièces.",
    },
    {
      question: "Que préparer avant l’arrivée de l’électricien ?",
      answer: [
        "Dégagez l’accès au tableau. Notez l’heure de la panne, les pièces touchées et les appareils en marche à ce moment-là. Si seul votre ",
        { service: "eclairage-led-interieur-exterieur", label: "éclairage de jardin" },
        " est concerné, indiquez si le défaut apparaît après la pluie.",
      ],
    },
    {
      question: "Le courant sera-t-il rétabli dès la première visite ?",
      answer:
        "Cela dépend du défaut, de la sécurité du circuit et des pièces disponibles. Si une réparation définitive exige un autre passage, je précise ce qui a été sécurisé et ce qu’il reste à faire.",
    },
    {
      question: "Qui appeler si la rue ou plusieurs logements sont aussi sans courant ?",
      answer:
        "Une coupure qui touche plusieurs adresses peut venir du réseau public. Consultez l’information de votre gestionnaire de réseau. Si le défaut est limité à votre logement ou à un circuit, contactez Fred’ ELEC.",
    },
  ],
  related: ["mise-en-conformite-electrique", "renovation-electrique"],
  conversion: {
    title: "Votre installation disjoncte ou une prise chauffe ?",
    description:
      "Indiquez votre commune, les pièces touchées et ce que vous observez. En cas d’urgence à Brive ou dans les environs, contactez directement Fred’ ELEC par téléphone.",
  },
};

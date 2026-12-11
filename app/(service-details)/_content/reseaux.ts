import type { ServiceLandingContent } from "./types";

export const reseaux: ServiceLandingContent = {
  heading: "Courant fort, courant faible et réseau RJ45 à Brive",
  metaTitle: "Courant fort et courant faible à Brive – circuits et réseau RJ45",
  metaDescription:
    "Travaux de courant fort et courant faible à Brive pour vos circuits dédiés, prises RJ45 et interphones. Demandez un devis au 06 85 27 75 80.",
  intro:
    "Vous aménagez un bureau, équipez un atelier ou reprenez un réseau existant ? J’installe, selon le projet, les circuits qui alimentent vos équipements et les liaisons qui acheminent les données, l’interphonie ou les signaux d’alarme.",
  heroAlt: "Tableau électrique à côté d’un coffret de communication câblé en RJ45",
  benefits: [
    "Circuits de puissance adaptés aux équipements",
    "Prises RJ45 et coffrets de communication",
    "Liaisons repérées et testées",
  ],
  presentation: {
    title: "Distinguer ce qui alimente et ce qui communique",
    paragraphs: [
      "Dans un atelier à Brive ou un bureau aménagé à Ussac, une machine, la box et un poste de travail n’ont pas les mêmes besoins. Une liaison de puissance se dimensionne à partir des équipements. Un point réseau se planifie en fonction du trajet jusqu’au coffret et des postes à raccorder.",
      [
        "Pour ",
        { service: "installations-electriques-neuves-extensions", label: "équiper un bâtiment neuf ou agrandi" },
        ", je repère les passages de câbles avant la fermeture des cloisons. Dans un logement terminé, réutiliser une gaine accessible peut éviter d’ouvrir les murs. Si le local reste occupé, nous convenons d’un créneau où le réseau et les prises sont moins sollicités.",
      ],
    ],
    topics: [
      {
        title: "Courant fort",
        description:
          "Création ou adaptation d’une alimentation pour un équipement, une zone de travail ou des prises supplémentaires. Les caractéristiques du matériel déterminent le circuit à prévoir.",
      },
      {
        title: "Prises RJ45 et brassage",
        description:
          "Passage des liaisons entre le coffret de communication et les postes, raccordement, repérage et vérification des points concernés.",
      },
      {
        title: "Interphone et alarme",
        description:
          "Étude des liaisons entre les équipements et les accès, de leur compatibilité et des passages disponibles.",
      },
    ],
  },
  pricing: {
    title: "Prix indicatifs des liaisons électriques et réseau",
    explanation: [
      "Le prix dépend principalement du trajet des câbles, du nombre de prises et des équipements à raccorder. Le devis distingue la pose d’une seule liaison, la reprise d’une baie complète et les travaux qui relèvent d’une ",
      { service: "renovation-electrique", label: "rénovation des circuits électriques existants" },
      ".",
    ],
    rows: [
      {
        intervention: "Contrôle d’accès avec liaison RJ45",
        scope:
          "Exemple publié à Brive pour un système de contrôle d’accès avec câblage Ethernet et bouton poussoir.",
        estimate: "236 € TTC, exemple publié",
      },
      {
        intervention: "Prises réseau et coffret VDI",
        scope: "Nombre de prises, distances, passages et matériel de brassage.",
      },
      {
        intervention: "Circuit de puissance dédié",
        scope: "Équipement alimenté, capacité du tableau, protection et longueur de liaison.",
      },
      {
        intervention: "Interphonie ou alarme",
        scope:
          "Nombre d’accès, disponibilité des liaisons et compatibilité avec le matériel existant.",
      },
    ],
    source: {
      name: "Depanneo, exemple d’intervention publié à Brive-la-Gaillarde",
      href: "https://www.depanneo.com/electricien/correze/brive-la-gaillarde/",
      context:
        "Cas TTC publié le 26 juillet 2026 à Brive, consulté le 11 décembre 2026. Le prix correspond à ce seul exemple.",
    },
  },
  process: {
    title: "Préparer les points et vérifier chaque liaison",
    steps: [
      {
        icon: "request",
        title: "Listez vos équipements",
        description:
          "Indiquez la disposition des postes, les prises existantes et les appareils à alimenter.",
      },
      {
        icon: "phone",
        title: "Définissons les liaisons",
        description: "Je vous appelle pour distinguer alimentation, réseau et accès.",
      },
      {
        icon: "calendar",
        title: "Convenons d’un créneau",
        description: [
          "La visite permet de repérer le tableau, le coffret et les passages disponibles. Avant d’ajouter un circuit de puissance, je vérifie si les protections en place conviennent ou si le ",
          { service: "mise-en-conformite-electrique", label: "tableau électrique doit être sécurisé" },
          ".",
        ],
      },
      {
        icon: "network",
        title: "Faites câbler et repérer",
        description: "Je pose les circuits et liaisons prévus, puis je teste les points concernés.",
      },
      {
        icon: "check",
        title: "Validez les raccordements",
        description:
          "Nous repérons les prises et vérifions que les équipements convenus fonctionnent.",
      },
    ],
  },
  faq: [
    {
      question: "Une prise RJ45 améliore-t-elle ma connexion Internet ?",
      answer:
        "Elle permet de raccorder un équipement en filaire jusqu’à la box ou au réseau local. Le débit dépend aussi de l’abonnement, de la box et des équipements. Le câblage local et la connexion de l’opérateur sont deux sujets distincts.",
    },
    {
      question: "Peut-on réutiliser les gaines existantes ?",
      answer:
        "Je vérifie leur cheminement, leur état et la place disponible, ainsi que les conditions de séparation entre puissance et communication. Selon le résultat, nous pouvons conserver certains passages ou prévoir un autre trajet.",
    },
    {
      question: "Quel budget prévoir pour plusieurs bureaux ?",
      answer:
        "Il dépend du nombre de prises, de la distance à la baie, des passages traversés et du matériel de brassage. Un plan des postes permet de chiffrer une installation correspondant à vos besoins réels.",
    },
    {
      question: "Combien de temps dure la pose d’un réseau filaire ?",
      answer:
        "Une liaison avec un passage disponible est plus rapide qu’un réseau réparti sur plusieurs étages. Le nombre de points, la possibilité de les tester et les éventuelles coupures convenues déterminent la durée du chantier.",
    },
    {
      question: "Comment organiser l’intervention si le local reste ouvert ?",
      answer:
        "Signalez les postes qui doivent rester actifs et les horaires à éviter. Nous fixons, selon les disponibilités, un créneau qui tient compte de vos périodes d’activité et des accès techniques.",
    },
    {
      question: "Quelles informations joindre pour un nouveau circuit de puissance ?",
      answer:
        "Indiquez l’emplacement et la référence de l’équipement, sa puissance prévue si vous la connaissez, ainsi que la distance approximative au tableau. Ces détails aident à préparer le rendez-vous.",
    },
  ],
  related: ["installations-electriques-neuves-extensions", "mise-en-conformite-electrique"],
  conversion: {
    title: "Prévoyons vos circuits à partir des équipements réels.",
    description: [
      "Décrivez les postes, les machines ou les accès à raccorder. Si le projet comprend aussi un ",
      { service: "eclairage-led-interieur-exterieur", label: "éclairage LED pour vos locaux ou leurs accès" },
      ", indiquez-le sur le plan pour que je puisse prévoir les liaisons et les commandes à chiffrer.",
    ],
  },
};

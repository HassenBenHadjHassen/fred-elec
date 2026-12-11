import type { ServiceLandingContent } from "./types";

export const conformite: ServiceLandingContent = {
  heading: "Mise en sécurité et conformité électrique à Brive-la-Gaillarde",
  metaTitle: "Mise en conformité électrique à Brive | Fred’ ELEC",
  metaDescription:
    "Tableau à fusibles, terre absente ou anomalies sur un diagnostic à Brive ? Fred’ ELEC vérifie les protections et chiffre les travaux de mise en sécurité.",
  intro:
    "Un tableau ancien ou un diagnostic qui signale des anomalies ne vous dit pas toujours quels travaux engager. Je vérifie les protections, la mise à la terre et les circuits concernés, puis je vous indique les corrections à traiter en priorité.",
  heroAlt: "Disjoncteurs et protections différentielles dans un tableau électrique résidentiel",
  benefits: [
    "Anomalies classées par priorité",
    "Vérification des protections et de la terre",
    "Périmètre des travaux détaillé au devis",
  ],
  presentation: {
    title: "Commencer par les risques mis en évidence",
    paragraphs: [
      "À Brive-la-Gaillarde et dans les communes alentour, je peux prendre comme point de départ un diagnostic de vente, un tableau à fusibles ou une anomalie découverte pendant des travaux. Apportez le rapport si vous l’avez. Il aide à cibler les contrôles, même si une visite reste nécessaire pour chiffrer les corrections.",
      "Une mise en sécurité et une rénovation complète ont des périmètres différents. Par exemple, le remplacement du tableau peut améliorer les protections, alors qu’un défaut de terre ou un circuit dégradé demande des travaux supplémentaires. Le devis indique les points repris et les éléments qui nécessitent un projet distinct.",
    ],
    topics: [
      {
        title: "Tableau et protections",
        description:
          "Vérification du coffret, repérage des circuits et étude du remplacement des protections en fonction de l’installation existante.",
      },
      {
        title: "Mise à la terre",
        description:
          "Contrôle du réseau de terre et des liaisons accessibles, puis chiffrage des corrections selon les défauts constatés.",
      },
      {
        title: "Pièces d’eau et zones sensibles",
        description:
          "Examen des équipements et des protections autour de la salle d’eau. Les travaux tiennent compte de l’implantation et des contraintes du logement.",
      },
    ],
  },
  pricing: {
    title: "Prix indicatifs d’un changement de tableau",
    explanation:
      "La taille du coffret, le nombre de circuits à repérer et l’état du réseau influencent le coût. Les exemples ci-dessous concernent le remplacement d’un tableau. La reprise de terre ou le remplacement de circuits se chiffrent séparément selon le constat.",
    rows: [
      {
        intervention: "Tableau 2 rangées",
        scope: "Exemple de coffret pour un T1 ou T2, matériel et main-d’œuvre compris.",
        estimate: "À partir de 1 500 € TTC",
      },
      {
        intervention: "Tableau 3 rangées",
        scope: "Exemple de coffret pour un T3 ou T4, matériel et main-d’œuvre compris.",
        estimate: "À partir de 2 000 € TTC",
      },
      {
        intervention: "Contrôle et reprise de terre",
        scope:
          "Mesures, accès au réseau de terre et corrections rendues nécessaires par les résultats.",
      },
      {
        intervention: "Mise en sécurité ciblée",
        scope:
          "Défauts relevés dans le rapport ou à la visite, protections à reprendre et pièces concernées.",
      },
    ],
    source: {
      name: "IZI by EDF, remplacement de tableau électrique",
      href: "https://izi-by-edf.fr/offre/remplacement-de-tableau-electrique",
      context:
        "Exemples d’offre en France, matériel et pose compris. Source consultée le 11 décembre 2026.",
    },
  },
  process: {
    title: "Du diagnostic aux contrôles après travaux",
    steps: [
      {
        icon: "request",
        title: "Indiquez les anomalies",
        description: "Décrivez via le site l’âge du tableau et les observations de votre rapport.",
      },
      {
        icon: "phone",
        title: "Précisons les priorités",
        description:
          "Nous faisons le point sur les anomalies, le logement et les travaux déjà prévus.",
      },
      {
        icon: "clipboard",
        title: "Fixez la visite de contrôle",
        description: "Nous convenons d’un rendez-vous pour examiner les protections et la terre.",
      },
      {
        icon: "shield",
        title: "Faites réaliser les corrections",
        description: "Je reprends les éléments chiffrés et vérifie les circuits concernés.",
      },
      {
        icon: "check",
        title: "Validez les travaux effectués",
        description:
          "Je vous présente le tableau et les contrôles réalisés. Vous confirmez la réception.",
      },
    ],
  },
  faq: [
    {
      question: "Faut-il tout refaire après un diagnostic électrique défavorable ?",
      answer:
        "Chaque anomalie doit être lue dans son contexte. Je vérifie les défauts signalés et distingue les corrections prioritaires des éventuels travaux plus larges. Un tableau neuf peut ne pas résoudre un défaut situé dans les circuits.",
    },
    {
      question: "Que comprend le prix annoncé pour un tableau ?",
      answer:
        "Le devis identifie le coffret, les protections, la dépose et le repérage prévus. La reprise de terre, les lignes à remplacer et les adaptations de l’emplacement sont chiffrées selon leur nécessité.",
    },
    {
      question: "Quel délai prévoir après avoir reçu le rapport ?",
      answer:
        "Indiquez la date souhaitée, par exemple si une vente ou une rénovation est en cours. Je vous communique les disponibilités de visite et de travaux une fois les anomalies identifiées.",
    },
    {
      question: "Combien de temps le logement restera-t-il sans courant ?",
      answer:
        "Une coupure doit être prévue lorsque les travaux concernent le tableau. Sa durée dépend du nombre de circuits et de leur repérage. Signalez à l’avance tout équipement qui doit rester alimenté.",
    },
    {
      question: "Que dois-je préparer pour le rendez-vous ?",
      answer:
        "Gardez le tableau accessible et préparez le rapport de diagnostic. Si vous connaissez l’emplacement de la prise de terre ou si le tableau a déjà été modifié, indiquez-le lors du rendez-vous.",
    },
    {
      question: "Une intervention vaut-elle attestation de conformité ?",
      answer:
        "Le devis précise le périmètre des corrections et la prestation de contrôle. Si une attestation est requise pour votre projet, nous vérifions séparément les démarches nécessaires.",
    },
  ],
  related: ["renovation-electrique", "depannage-electrique-urgence"],
  conversion: {
    title: "Vous avez un rapport ou un tableau à vérifier ?",
    description:
      "Précisez les anomalies, la commune et votre échéance. Je vous indique les contrôles à faire et les travaux à chiffrer en priorité.",
  },
};

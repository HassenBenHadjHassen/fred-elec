import type { ServiceCopy } from "@/app/services/_lib/catalog";

const faqItems: { question: string; answer: ServiceCopy }[] = [
  {
    question: "Quels sont vos délais d'intervention en cas d'urgence ?",
    answer: "Pour toute urgence électrique (panne de courant générale, court-circuit suspect, disjoncteur défectueux), nous intervenons dans un délai maximum de 2 heures à Brive-la-Gaillarde et ses alentours. Nos services de dépannage sont disponibles 24h/24 et 7j/7.",
  },
  {
    question: "Vos devis sont-ils gratuits ?",
    answer: [
      "Oui, mes devis sont gratuits et sans engagement, qu’il s’agisse d’une rénovation, d’une mise aux normes ou d’une ",
      { service: "installations-electriques-neuves-extensions", label: "installation électrique pour une maison neuve ou une extension" },
      ". Je vous adresse une estimation détaillée sous 24 heures après la visite ou l’évaluation de vos besoins.",
    ],
  },
  {
    question: "Quelle est votre zone d'intervention ?",
    answer: "Notre atelier est basé à Brive-la-Gaillarde (19100). Nous intervenons dans un rayon de 40 km tout autour, englobant des communes telles que Malemort, Ussac, Tulle, Donzenac, Objat, Larche, Terrasson-Lavilledieu, et Nespouls.",
  },
  {
    question: "Quelles garanties offrez-vous sur vos travaux ?",
    answer: [
      "Mes installations et rénovations électriques sont couvertes par une assurance responsabilité civile professionnelle et une garantie décennale. Je respecte les exigences de la norme NF C 15-100 et j’utilise du matériel professionnel certifié, notamment pour les travaux de ",
      { service: "mise-en-conformite-electrique", label: "mise en sécurité d’une installation existante" },
      ".",
    ],
  },
];

export default faqItems;

import { localElectricians, type LocalElectricianSlug } from "./localities";
import type { ServiceLandingContent } from "./types";

const [malemort, saintPantaleon] = localElectricians;

export const localContent: Record<LocalElectricianSlug, ServiceLandingContent> = {
  [malemort.slug]: {
    heading: "Électricien à Malemort",
    metaTitle: "Électricien à Malemort – dépannage, tableaux et prises",
    metaDescription:
      "Électricien à Malemort, Fred’ ELEC dépanne vos circuits, sécurise votre tableau et ajoute des prises pour vos locaux. Appelez le 06 85 27 75 80.",
    intro:
      "Un disjoncteur retombe dans votre logement ou votre commerce a besoin de prises et de circuits supplémentaires ? Depuis Brive, j’interviens à Malemort-sur-Corrèze et à Venarsal pour rechercher une panne, sécuriser un tableau ou adapter votre installation.",
    heroAlt: "Tableau électrique et deux prises murales côte à côte",
    benefits: [
      "Déplacement à Malemort-sur-Corrèze et à Venarsal",
      "Dépannage 24h/7j",
      "Travaux planifiés selon l’accès au logement ou au local",
    ],
    presentation: {
      title: "Adapter l’électricité au logement ou à l’activité",
      paragraphs: [
        "La commune de Malemort réunit Malemort-sur-Corrèze et Venarsal. Le code postal 19360 peut apparaître avec l’un de ces noms. Indiquez la rue, le secteur et les modalités d’accès dans votre demande, surtout si le tableau se trouve dans une partie commune ou en arrière-boutique.",
        [
          "Si vous réaménagez un commerce avenue Marie et Pierre Curie, listez les équipements qui doivent rester en service pendant les travaux. Une coupure n’a pas les mêmes conséquences pour la caisse, le froid commercial ou ",
          { service: "eclairage-led-interieur-exterieur", label: "l’éclairage de votre surface de vente" },
          ". Cette liste aide à choisir les circuits à reprendre et le créneau des travaux.",
        ],
      ],
      topics: [
        {
          title: "Panne dans un logement",
          description:
            "Je recherche le défaut selon les pièces et les appareils touchés. Une prise chaude, une protection qui retombe et une coupure générale exigent des contrôles différents.",
        },
        {
          title: "Tableau ancien ou logement repris",
          description:
            "La visite sert à distinguer les défauts de protection, les circuits réutilisables et les modifications utiles avant une remise en location ou une rénovation.",
        },
        {
          title: "Prises et éclairage pour un commerce",
          description:
            "Nous définissons les postes à alimenter, les commandes d’éclairage et les périodes où le tableau peut être coupé. Le devis précise les travaux de reprise retenus.",
        },
      ],
      references: [
        {
          name: "Malemort et ses communes déléguées · Insee",
          href: "https://www.insee.fr/fr/statistiques/2011101?geo=COM-19123",
        },
        {
          name: "Avenue Marie et Pierre Curie · Action Cœur de Ville",
          href: "https://www.brive.fr/wp-content/uploads/2024/08/delpj10948.pdf#page=25",
        },
      ],
    },
    coverage: {
      title: "Nos zones d’intervention à Malemort",
      introduction: [
        "De Malemort-sur-Corrèze à Venarsal, j’interviens dans les logements et les commerces pour dépanner une installation, ",
        { service: "mise-en-conformite-electrique", label: "sécuriser un tableau ancien" },
        " ou ajouter des prises. Indiquez les horaires de votre commerce dès la demande de devis pour que nous puissions prévoir la coupure au moment le moins gênant pour votre activité.",
      ],
      // PLU de Malemort-sur-Corrèze, rapport de présentation (bourg élargi) et règlement graphique, planche 1.
      areas: [
        "Le bourg de Malemort-sur-Corrèze",
        "Palisse",
        "Sérignac",
        "Puymaret",
        "Font-Croze",
        "Saint-Xantin",
      ],
    },
    pricing: {
      title: "Repères de prix pour vos travaux à Malemort",
      explanation: [
        "Le prix d’un ",
        { service: "depannage-electrique-urgence", label: "dépannage après une coupure ou un court-circuit" },
        " dépend du temps nécessaire pour trouver la panne et des pièces à remplacer. Pour un aménagement, le devis tient compte du nombre de prises ou de points lumineux, du passage des câbles, des protections disponibles et de la durée de la coupure.",
      ],
      rows: [
        {
          intervention: "Recherche d’un défaut électrique",
          scope: "Déplacement, diagnostic de la panne, accès au circuit et pièces éventuelles.",
          estimate: "120 à 150 €",
        },
        {
          intervention: "Réparation d’une prise murale",
          scope:
            "Fourchette publiée pour une réparation. Le devis précise si le défaut vient de la prise ou du circuit.",
          estimate: "110 à 140 €",
        },
        {
          intervention: "Reprise du tableau ou d’un commerce",
          scope:
            "État du tableau, circuits à distinguer, nouveaux équipements et coupures à planifier.",
        },
      ],
      source: {
        name: "Depanneo, tableau des prix pour Malemort-sur-Corrèze",
        href: "https://www.depanneo.com/electricien/correze/malemort-sur-correze/",
        context:
          "Fourchettes affichées par un réseau de dépannage pour Malemort-sur-Corrèze, consultées le 11 décembre 2026. TVA et détail des pièces non précisés dans ce tableau.",
      },
    },
    process: {
      title: "De votre demande à la remise en service",
      steps: [
        {
          icon: "request",
          title: "Décrivez le besoin",
          description: "Indiquez sur le site l’adresse, la panne ou les modifications souhaitées.",
        },
        {
          icon: "phone",
          title: "Précisons les contraintes",
          description:
            "Je vous contacte pour connaître les équipements touchés et les conditions d’accès.",
        },
        {
          icon: "clock",
          title: "Choisissez un créneau",
          description: "Nous convenons d’une visite et, si nécessaire, d’une période de coupure.",
        },
        {
          icon: "bolt",
          title: "Faites réaliser les travaux",
          description: [
            "Je répare le circuit concerné ou réalise les modifications validées ensemble si vous avez choisi de ",
            { service: "renovation-electrique", label: "rénover l’électricité pièce par pièce" },
            ".",
          ],
        },
        {
          icon: "check",
          title: "Vérifiez les points repris",
          description:
            "Nous testons les prises ou commandes concernées et vous confirmez le résultat.",
        },
      ],
    },
    faq: [
      {
        question:
          "Mon adresse indique Malemort-sur-Corrèze ou Venarsal. Puis-je faire la même demande ?",
        answer:
          "Oui. Indiquez le nom utilisé pour votre adresse et la rue ou le lieu-dit. Ajoutez le bâtiment, l’étage ou l’accès au local technique si cela aide à trouver le tableau.",
      },
      {
        question: "Peut-on programmer une coupure en dehors de l’ouverture du commerce ?",
        answer:
          "Signalez vos horaires et les appareils qui doivent rester alimentés. Nous voyons, selon les disponibilités et les travaux convenus, si la coupure peut être limitée à un circuit ou planifiée sur un créneau adapté.",
      },
      {
        question: "Comment obtenir un prix pour plusieurs prises à ajouter ?",
        answer:
          "Indiquez le nombre de prises, leur emplacement et l’usage prévu. Je vérifie si le circuit existant peut accueillir les nouveaux points. La longueur du cheminement et les éventuelles reprises de finition sont précisées au devis.",
      },
      {
        question: "Quel délai pour une panne électrique à Malemort ?",
        answer:
          "Appelez directement en cas d’urgence et précisez votre secteur ainsi que les pièces ou équipements touchés. Le créneau est confirmé lors de l’échange selon les interventions en cours.",
      },
      {
        question: "Le tableau est dans une partie commune. Quel accès faut-il prévoir ?",
        answer:
          "Avant le rendez-vous, identifiez qui détient la clé et qui décide des travaux dans cette partie du bâtiment. Si le défaut touche un équipement collectif, signalez-le lors de l’appel afin de déterminer le bon interlocuteur.",
      },
      {
        question: "Une visite suffit-elle pour équiper un local existant ?",
        answer:
          "Un défaut accessible peut être traité lors du premier passage si la pièce est disponible. La création de plusieurs circuits demande souvent une visite de repérage puis un créneau de travaux convenu au devis.",
      },
    ],
    related: [
      "depannage-electrique-urgence",
      "mise-en-conformite-electrique",
      "renovation-electrique",
    ],
    nearby: saintPantaleon,
    conversion: {
      title: "Une panne ou un réaménagement à Malemort ?",
      description:
        "Précisez le secteur, les appareils concernés et vos contraintes d’accès. Si un commerce doit rester ouvert, indiquez aussi les créneaux compatibles avec une coupure.",
    },
  },
  [saintPantaleon.slug]: {
    heading: "Électricien à Saint-Pantaléon-de-Larche",
    metaTitle: "Électricien à Saint-Pantaléon-de-Larche – garage et éclairage",
    metaDescription:
      "Électricien à Saint-Pantaléon-de-Larche pour équiper un garage, éclairer une allée ou réparer un circuit extérieur. Appelez le 06 85 27 75 80.",
    intro:
      "Vous aménagez un garage à Bernou, ajoutez un éclairage extérieur au Roc ou constatez une panne dans le bourg ? Basé à Brive, j’interviens à Saint-Pantaléon-de-Larche pour contrôler vos circuits et préparer les liaisons adaptées à votre projet.",
    heroAlt: "Coffret électrique et conduits apparents sur le mur d’un garage",
    benefits: [
      "Maisons, extensions et dépendances",
      "Étude de l’alimentation et du parcours des câbles",
      "Devis selon l’équipement, le terrain et l’accès",
    ],
    presentation: {
      title: "Prévoir l’alimentation du tableau jusqu’à la dépendance",
      paragraphs: [
        "Du bourg à Bernou et au Roc, donnez l’adresse exacte et, pour une annexe, indiquez où se trouvent le tableau principal et le bâtiment à alimenter. La distance, les passages déjà disponibles et l’usage du garage ou de l’atelier déterminent les possibilités. Une lumière au-dessus d’une porte et plusieurs machines n’impliquent pas la même liaison.",
        "Pour un projet près de la Vézère, le plan de prévention du risque d’inondation permet de vérifier si la parcelle est concernée. Si votre terrain figure dans le zonage, signalez-le avant la visite pour que l’emplacement des équipements soit étudié avec le projet.",
      ],
      topics: [
        {
          title: "Garage, atelier ou extension",
          description: [
            "Avant d’",
            { service: "installations-electriques-neuves-extensions", label: "équiper un garage ou une dépendance" },
            ", je vérifie la capacité du tableau principal et le trajet jusqu’au bâtiment. Nous listons les prises, les points lumineux et les appareils à prévoir avant de chiffrer la liaison.",
          ],
        },
        {
          title: "Éclairage de l’entrée ou d’une allée",
          description:
            "Nous repérons les marches, passages et accès à éclairer, puis le trajet des câbles et la commande souhaitée. Un éclairage ciblé peut suffire pour circuler sans éclairer tout le jardin.",
        },
        {
          title: "Coupure sur un circuit extérieur",
          description:
            "Signalez si le défaut apparaît après la pluie ou à l’utilisation d’un appareil précis. Ces observations aident à cibler le contrôle de l’installation.",
        },
      ],
      references: [
        {
          name: "Secteurs de la commune · Rapport du PLU",
          href: "https://piece-jointe-carto.developpement-durable.gouv.fr/DEPT019A/Doc_urba/19229_rapport_20211118.pdf#page=147",
        },
        {
          name: "Zonage de la Vézère · Géorisques",
          href: "https://www.georisques.gouv.fr/DICRIM/19229#page=14",
        },
      ],
    },
    coverage: {
      title: "Nos zones d’intervention à Saint-Pantaléon-de-Larche",
      introduction:
        "Je me déplace à Saint-Pantaléon-de-Larche, du bourg aux hameaux de la commune, pour vos dépannages et travaux électriques. Pour alimenter un garage ou éclairer une allée, précisez le hameau ou le secteur ainsi que la distance approximative depuis le tableau.",
      // PLU de Saint-Pantaléon-de-Larche, rapport de présentation, p. 134.
      areas: ["Le bourg", "Bernou", "Le Roc", "Laumeuil", "Audeguil", "Cramier"],
    },
    pricing: {
      title: "Budget indicatif à Saint-Pantaléon-de-Larche",
      explanation: [
        "Pour alimenter une dépendance ou installer un ",
        { service: "eclairage-led-interieur-exterieur", label: "éclairage LED le long d’une allée" },
        ", le prix dépend notamment de la longueur du câble, des passages disponibles et des protections nécessaires. Le devis précise le matériel et les travaux à prévoir pour faire passer les câbles.",
      ],
      rows: [
        {
          intervention: "Alimentation d’un garage ou d’un atelier",
          scope:
            "Liaison entre bâtiments, équipements prévus, protections et nécessité éventuelle d’un tableau divisionnaire.",
        },
        {
          intervention: "Installation d’un point LED",
          scope:
            "Tarif de départ publié pour un point. Une nouvelle ligne extérieure ou plusieurs luminaires se chiffrent selon le projet.",
          estimate: "À partir de 79 € TTC / point",
        },
        {
          intervention: "Recherche d’un défaut sur une liaison extérieure",
          scope:
            "Vérification de la ligne, accessibilité et remplacement éventuel d’éléments dégradés.",
        },
      ],
      source: {
        name: "Robert Services, prix affichés pour Saint-Pantaléon-de-Larche",
        href: "https://robert-services.fr/correze/electricien-saint-pantaleon-de-larche-19600",
        context:
          "Offre tierce TTC consultée le 11 décembre 2026. Le prestataire publie ses prix de départ sur la base d’une heure de main-d’œuvre et affiche le déplacement séparément.",
      },
    },
    process: {
      title: "Du repérage du terrain aux essais",
      steps: [
        {
          icon: "request",
          title: "Indiquez le lieu et l’usage",
          description:
            "Précisez dans votre demande le secteur, le bâtiment et ce que vous souhaitez y alimenter.",
        },
        {
          icon: "phone",
          title: "Définissons les besoins",
          description: [
            "Je vous rappelle pour préciser les équipements à alimenter et les passages de câbles déjà disponibles. Si vous souhaitez aussi ",
            { service: "courant-fort-courant-faible", label: "raccorder l’atelier à votre réseau informatique" },
            ", nous prévoyons cette liaison dès le repérage.",
          ],
        },
        {
          icon: "calendar",
          title: "Organisons le repérage",
          description:
            "Nous prévoyons l’accès au tableau, au terrain et à la dépendance concernés.",
        },
        {
          icon: "tools",
          title: "Faites poser la liaison",
          description:
            "J’installe les protections, le raccordement et les points retenus dans le devis.",
        },
        {
          icon: "check",
          title: "Testez les équipements",
          description:
            "Nous vérifions les commandes et les prises prévues. Vous confirmez que le résultat vous convient.",
        },
      ],
    },
    faq: [
      {
        question: "Un garage indépendant nécessite-t-il son propre tableau ?",
        answer:
          "La réponse dépend des équipements à alimenter, de la distance et de la capacité du tableau existant. Une vérification sur place permet de choisir entre un circuit adapté ou une distribution dans l’annexe.",
      },
      {
        question: "Le devis comprend-il le passage du câble entre les bâtiments ?",
        answer:
          "Le devis distingue le câblage, les protections et les travaux à prévoir pour le passage. Si vous avez déjà une gaine ou si un terrassement est prévu, indiquez-le dès votre demande pour que le périmètre soit clair.",
      },
      {
        question: "Mon terrain est proche de la Vézère. Quelles informations transmettre ?",
        answer:
          "Indiquez l’adresse et l’emplacement envisagé pour le tableau ou le matériel extérieur. Si le plan préfectoral concerne votre parcelle ou qu’un document d’urbanisme vous a été communiqué, gardez-le pour la visite.",
      },
      {
        question: "Combien de temps faut-il prévoir pour une alimentation d’annexe ?",
        answer:
          "Un passage déjà accessible peut raccourcir le chantier. Une liaison à créer ou la reprise du tableau peut nécessiter plusieurs étapes. Je vous communique la durée estimée après le repérage.",
      },
      {
        question: "Pouvez-vous chercher une panne qui se produit quand il pleut ?",
        answer:
          "Décrivez les appareils et les zones touchés, ainsi que les conditions dans lesquelles la coupure apparaît. Ces informations guident la recherche du circuit défaillant. Évitez d’utiliser un équipement sur lequel vous observez un défaut.",
      },
      {
        question: "Quel délai pour une visite au Roc ou à Bernou ?",
        answer: [
          "Précisez le lieu-dit, les conditions d’accès et les travaux souhaités. Le créneau dépend de mes disponibilités et de l’urgence de la situation. Si votre installation est à l’arrêt, appelez-moi pour organiser la ",
          { service: "depannage-electrique-urgence", label: "recherche de la panne et la remise en service" },
          ".",
        ],
      },
    ],
    related: [
      "installations-electriques-neuves-extensions",
      "eclairage-led-interieur-exterieur",
      "courant-fort-courant-faible",
    ],
    nearby: malemort,
    conversion: {
      title: "Un garage, une extension ou une allée à équiper ?",
      description:
        "Indiquez votre secteur à Saint-Pantaléon-de-Larche, l’usage prévu et la distance approximative depuis le tableau. Ces détails permettent de préparer le repérage et le devis.",
    },
  },
};

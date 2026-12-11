import type { ServiceSlug } from "@/app/services/_lib/catalog";
import { conformite } from "./conformite";
import { depannage } from "./depannage";
import { eclairage } from "./eclairage";
import { installationNeuve } from "./installation-neuve";
import { renovation } from "./renovation";
import { reseaux } from "./reseaux";
import type { ServiceLandingContent } from "./types";

export const serviceContent: Record<ServiceSlug, ServiceLandingContent> = {
  "depannage-electrique-urgence": depannage,
  "installations-electriques-neuves-extensions": installationNeuve,
  "renovation-electrique": renovation,
  "mise-en-conformite-electrique": conformite,
  "eclairage-led-interieur-exterieur": eclairage,
  "courant-fort-courant-faible": reseaux,
};

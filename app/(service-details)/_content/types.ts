import type { ServiceSlug } from "@/app/services/_lib/catalog";

export type ServiceIconName =
  | "request"
  | "phone"
  | "calendar"
  | "clock"
  | "bolt"
  | "tools"
  | "clipboard"
  | "shield"
  | "light"
  | "network"
  | "check";

type Topic = { title: string; description: string };
type Step = Topic & { icon: ServiceIconName };
type Question = { question: string; answer: string };
type PriceRow = { intervention: string; scope: string; estimate?: string };

export type ServiceLandingContent = {
  heading: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  heroAlt: string;
  benefits: readonly string[];
  presentation: {
    title: string;
    paragraphs: readonly string[];
    topics: readonly Topic[];
  };
  pricing: {
    title: string;
    explanation: string;
    rows: readonly PriceRow[];
    source?: { name: string; href: string; context: string };
  };
  process: {
    title: string;
    steps: readonly [Step, Step, Step, Step, Step];
  };
  faq: Question[];
  related: readonly ServiceSlug[];
  conversion: Topic;
};

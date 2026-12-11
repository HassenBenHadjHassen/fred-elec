import type { Service, ServiceCopy, ServiceSlug } from "@/app/services/_lib/catalog";

type LandingLink = { slug: string; title: string };

export type LandingSubject = LandingLink &
  Pick<Service, "action"> & {
    heroImage?: string;
    locality?: { name: string; postalCode: string };
  };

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

type Topic = { title: string; description: ServiceCopy };
type Step = Topic & { icon: ServiceIconName };
type Question = { question: string; answer: ServiceCopy };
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
    paragraphs: readonly ServiceCopy[];
    topics: readonly Topic[];
    references?: readonly { name: string; href: string }[];
  };
  coverage?: {
    title: string;
    introduction: ServiceCopy;
    areas: readonly string[];
  };
  pricing: {
    title: string;
    explanation: ServiceCopy;
    rows: readonly PriceRow[];
    source?: { name: string; href: string; context: string };
  };
  process: {
    title: string;
    steps: readonly [Step, Step, Step, Step, Step];
  };
  faq: Question[];
  related: readonly ServiceSlug[];
  nearby?: LandingLink;
  conversion: Topic;
};

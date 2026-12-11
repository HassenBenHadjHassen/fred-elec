import Link from "next/link";
import type { ServiceCopy, ServiceSlug } from "@/app/services/_lib/catalog";

export default function ServiceLink({ service, children }: { service: ServiceSlug; children: string }) {
  return (
    <Link href={`/${service}`} className="contextual-service-link">
      {children}
    </Link>
  );
}

export function ServiceText({ text }: { text: ServiceCopy }) {
  if (typeof text === "string") return text;

  return text.map((part) =>
    typeof part === "string" ? part : (
      <ServiceLink key={part.service} service={part.service}>
        {part.label}
      </ServiceLink>
    ),
  );
}

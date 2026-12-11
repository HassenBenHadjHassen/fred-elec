import { notFound } from "next/navigation";
import { services } from "@/app/services/_lib/catalog";
import ServiceLanding from "../_components/ServiceLanding";
import { serviceMetadata } from "../_components/service-seo";
import { serviceContent } from "../_content";
import { localElectricians } from "../_content/localities";
import { localContent } from "../_content/locals";

type Props = PageProps<"/[serviceSlug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return [...services, ...localElectricians].map(({ slug }) => ({ serviceSlug: slug }));
}

async function getLanding(params: Props["params"]) {
  const { serviceSlug } = await params;
  const local = localElectricians.find(({ slug }) => slug === serviceSlug);
  if (local) return { service: local, content: localContent[local.slug] };

  const service = services.find(({ slug }) => slug === serviceSlug);
  if (!service) notFound();
  return { service, content: serviceContent[service.slug] };
}

export async function generateMetadata({ params }: Props) {
  const { service, content } = await getLanding(params);
  return serviceMetadata(service, content);
}

export default async function ServiceDetailPage({ params }: Props) {
  const { service, content } = await getLanding(params);
  return <ServiceLanding service={service} content={content} />;
}

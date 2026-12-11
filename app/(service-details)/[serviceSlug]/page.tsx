import { notFound } from "next/navigation";
import { services } from "@/app/services/_lib/catalog";
import ServiceLanding from "../_components/ServiceLanding";
import { serviceMetadata } from "../_components/service-seo";
import { serviceContent } from "../_content";

type Props = PageProps<"/[serviceSlug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ serviceSlug: slug }));
}

async function getService(params: Props["params"]) {
  const { serviceSlug } = await params;
  const service = services.find(({ slug }) => slug === serviceSlug);
  if (!service) notFound();
  return { service, content: serviceContent[service.slug] };
}

export async function generateMetadata({ params }: Props) {
  const { service, content } = await getService(params);
  return serviceMetadata(service, content);
}

export default async function ServiceDetailPage({ params }: Props) {
  const { service, content } = await getService(params);
  return <ServiceLanding service={service} content={content} />;
}

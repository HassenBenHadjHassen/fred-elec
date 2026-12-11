import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/_lib/page-metadata";
import { services } from "@/app/services/_lib/catalog";
import styles from "@/app/services/services.module.css";

type Props = PageProps<"/[serviceSlug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ serviceSlug: slug }));
}

async function getService(params: Props["params"]) {
  const { serviceSlug } = await params;
  const service = services.find(({ slug }) => slug === serviceSlug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: Props) {
  const service = await getService(params);
  const title = `${service.title} à Brive-la-Gaillarde | Fred' ELEC`;

  return pageMetadata({
    path: `/${service.slug}`,
    title,
    description: service.summary,
    openGraphTitle: title,
    openGraphDescription: service.summary,
    index: true,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = await getService(params);
  const { action } = service;

  return (
    <main className="section">
      <div className="wrap">
        <Link href="/services" className={`btn-outline ${styles.detailBack}`}>
          <span aria-hidden="true">←</span> Toutes les prestations
        </Link>
        <div className="service-detail-row">
          <div className={`service-visual-frame ${styles.detailImage}`}>
            <Image
              src={service.image.src}
              alt={service.image.alt}
              fill
              preload
              sizes="(max-width: 580px) calc(100vw - 2.5rem), (max-width: 1024px) calc(100vw - 4rem), (max-width: 1200px) 44vw, 515px"
            />
          </div>
          <div className="service-detail-text">
            <span className={`eyebrow${service.highlighted ? " text-yellow" : ""}`}>
              {service.eyebrow}
            </span>
            <h1 className={styles.detailTitle}>{service.title}</h1>
            <p>{service.description}</p>
            <ul className="service-sublist" role="list">
              {service.features.map((feature) => (
                <li className="service-sublist-item" key={feature}>
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className={styles.detailAction}>
              {action.href.startsWith("tel:") ? (
                <a href={action.href} className="btn-primary">
                  {action.label}
                </a>
              ) : (
                <Link href={action.href} className="btn-outline">
                  {action.label}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

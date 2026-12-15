import { notFound } from "next/navigation";
import ServiceDetailPage from "@/features/services/components/ServiceDetailPage";
import {
  getAllServiceSlugs,
  getServicePageData,
} from "@/features/services/data/servicePagesData";

export function generateStaticParams() {
  return getAllServiceSlugs().map((serviceSlug) => ({ serviceSlug }));
}

export async function generateMetadata({ params }) {
  const { serviceSlug } = await params;
  const data = getServicePageData(serviceSlug);

  if (!data) return { title: "Service Not Found | Imazine Us" };

  return {
    title: `${data.hero.title} | Imazine Us`,
    description: data.hero.description,
    alternates: { canonical: `https://imazineus.com/services/${serviceSlug}` },
  };
}

export default async function ServicePage({ params }) {
  const { serviceSlug } = await params;
  const data = getServicePageData(serviceSlug);

  if (!data) notFound();

  return <ServiceDetailPage data={data} />;
}

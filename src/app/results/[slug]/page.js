import { notFound } from "next/navigation";
import ResultHero from "@/features/result/components/ResultHero";
import ResultCaseStudyShowcase from "@/features/result/components/ResultCaseStudyShowcase";
import ResultStudyDetailsSection from "@/features/result/components/ResultStudyDetailsSection";
import ResultGalleryShowcase from "@/features/result/components/ResultGalleryShowcase";
import ResultImpactSection from "@/features/result/components/ResultImpactSection";
import ResultMoreProjectsSection from "@/features/result/components/ResultMoreProjectsSection";
import ResultFooter from "@/features/result/components/ResultFooter";
import StructuredData from "@/features/seo/StructuredData";
import resultsData from "@/features/result/data/resultsData";

export function generateStaticParams() {
  return resultsData.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const result = resultsData.find((item) => item.slug === slug);

  if (!result) return { title: "Result not found | Imazine Us" };

  return {
    title: `${result.brandName} Result | Imazine Us`,
    description: result.description,
  };
}

export default async function ResultPage({ params }) {
  const { slug } = await params;
  const result = resultsData.find((item) => item.slug === slug);

  if (!result) notFound();

  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: result.brandName,
          creator: { "@id": "https://imazineus.com/#business" },
          url: `https://imazineus.com${result.resultHref}`,
        }}
      />
      <ResultHero
        title={result.brandName}
        description={result.heroDescription}
        details={result.details}
      />
      <ResultCaseStudyShowcase {...result.showcase} />
      <ResultStudyDetailsSection {...result.study} />
      <ResultGalleryShowcase {...result.gallery} />
      <ResultImpactSection {...result.impact} />
      <ResultMoreProjectsSection currentSlug={result.slug} />
      <ResultFooter {...result.footer} />
    </>
  );
}

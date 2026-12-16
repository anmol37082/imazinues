import Hero from "../features/home/components/Hero.jsx";
import CreativeAgency from "@/features/home/components/CreativeAgency.jsx";
import CasesDeliver from "@/features/home/components/CasesDeliver.jsx";
import StatsAndFacts from "@/features/home/components/StatsAndFacts.jsx";
// import BottomBlur from "@/features/home/components/BottomBlur.jsx";
import Services from "@/features/home/components/Services.jsx";
import TestimonialShowcase from "@/features/home/components/TestimonialShowcase.jsx";
import LatestWorksSection from "@/features/home/components/LatestWorksSection.jsx";
import ResultsHighlightSection from "@/features/home/components/ResultsHighlightSection.jsx";
import Gallery from "@/features/home/components/Gallery.jsx";
import ReelsShowcase from "@/features/home/components/VideoShowcase.jsx";
import LatestBlogsSection from "@/features/home/components/LatestBlogsSection.jsx";
import StructuredData from "@/features/seo/StructuredData";

export const metadata = {
  title: "Imazine Us | Creative Digital Marketing Agency",
  description:
    "Imazine Us helps brands grow through digital marketing, social media, SEO, branding, content creation, and website development in Zirakpur and Chandigarh.",
};

export default function Home() {
  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Imazine Us | Creative Digital Marketing Agency", url: "https://imazineus.com/", about: { "@id": "https://imazineus.com/#business" } }} />
      <Hero />
      <CreativeAgency />
     
      <StatsAndFacts />
      <Services />
      {/* <BottomBlur /> */}
      <CasesDeliver />
     
      <LatestWorksSection />
      <ResultsHighlightSection />
      <Gallery />
      <ReelsShowcase />
      <TestimonialShowcase />
      <LatestBlogsSection />
    </>
  );
}

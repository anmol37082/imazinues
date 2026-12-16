import WorkHero from "@/features/works/components/WorkHero";
import WorkCaseStudyShowcase from "@/features/works/components/WorkCaseStudyShowcase";
import WorkStudyDetailsSection from "@/features/works/components/WorkStudyDetailsSection";
import WorkGalleryShowcase from "@/features/works/components/WorkGalleryShowcase";
import WorkImpactSection from "@/features/works/components/WorkImpactSection";
import WorkMoreProjectsSection from "@/features/works/components/WorkMoreProjectsSection";
import WorkFooter from "@/features/works/components/WorkFooter";
import StructuredData from "@/features/seo/StructuredData";

export const metadata = { title: "Modern Lifestyle Jewellers Case Study | Imazine Us", description: "Brand identity, photography, and video content for Modern Lifestyle Jewellers by Imazine Us." };

const modernLifestyleBigBanner1 = "/modernlifestyle/mainbanner1.webp";
const modernLifestyleBigBanner2 = "/modernlifestyle/mainbanner2.webp";
const modernLifestyleBanner1 = "/modernlifestyle/gallery10.webp";
const modernLifestyleBanner2 = "/modernlifestyle/gallery2.webp";
const modernLifestyleBanner3 = "/modernlifestyle/gallery3-case.webp";
const modernLifestyleBanner4 = "/modernlifestyle/gallery4.webp";
const modernLifestyleBanner5 = "/modernlifestyle/gallery5.webp";
const modernLifestyleVideo1 = "/modernlifestyle/designcase1.mov";
const modernLifestyleVideo2Webm = "/modernlifestyle/galleryv1.webm";
const modernLifestyleVideo1Fallback = "/modernlifestyle/designcase1.mp4";
const modernLifestyleVideo2 = "/modernlifestyle/designcase2.mov";
const modernLifestyleVideo2Fallback = "/modernlifestyle/designcase2.mp4";

const modernGalleryProps = {
  firstBannerImage: modernLifestyleBigBanner1,
  firstBannerAlt: "Modern lifestyle big banner one",
  firstRow: [
    {
      src: modernLifestyleBanner1,
      alt: "Modern lifestyle banner one",
    },
    {
      src: modernLifestyleBanner2,
      alt: "Modern lifestyle banner two",
    },
  ],
  secondBannerImage: modernLifestyleBigBanner2,
  secondBannerAlt: "Modern lifestyle big banner two",
  cards: [
    {
      src: modernLifestyleBanner3,
      alt: "Modern lifestyle banner three",
    },
    {
      src: modernLifestyleBanner4,
      alt: "Modern lifestyle banner one repeat",
    },
    {
      src: modernLifestyleBanner5,
      alt: "Modern lifestyle banner two repeat",
    },
    {
      src: modernLifestyleVideo2Webm,
      alt: "Modern lifestyle banner three repeat",
    },
  ],
};

export default function ModernLifestyleJewellersPage() {
  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "CreativeWork", name: "Modern Lifestyle Jewellers", creator: { "@id": "https://imazineus.com/#business" }, url: "https://imazineus.com/works/modern-lifestyle-jewellers" }} />
      <WorkHero
        title="Modern Lifestyle Jewellers"
        description="Legacy jewellery reimagined with brand identity, luxury shoots, and cinematic videos for a modern look."
        details={[
          { label: "Company", value: "Modern Lifestyle Jewellers" },
          { label: "Segment", value: "Jewellers" },
          { label: "Year", value: "2025" },
          { label: "Role", value: "Brand Development & Visual Content Production" },
          {
            label: "Expertise",
            value: [
              "Brand Identity Design",
              "Social Media Setup",
              "Product Photography",
              "Model-Based Jewellery Shoots",
              "Creative Video Production",
            ],
          },
        ]}
      />
      <WorkCaseStudyShowcase
        leftImage={modernLifestyleBanner2}
        leftAlt="Modern lifestyle big banner one"
        leftVideo={modernLifestyleVideo1}
        leftVideoFallback={modernLifestyleVideo1Fallback}
        rightImage={modernLifestyleBigBanner2}
        rightAlt="Modern lifestyle big banner two"
        rightVideo={modernLifestyleVideo2}
        rightVideoFallback={modernLifestyleVideo2Fallback}
      />
      <WorkStudyDetailsSection
        researchTitle="Research Methods"
        researchItems={[
          "Jewellery Industry Research",
          "Competitor Analysis",
          "Customer Preference Study",
          "Visual Branding Research",
        ]}
        ideationTitle="Ideation"
        ideationItems={[
          "Brand Identity Concepts",
          "Campaign Visual Planning",
          "Lifestyle Content Strategy",
          "Jewellery Presentation Concepts",
        ]}
        overview="Complete brand transformation from logo creation to full brand setup. The project included designing a modern brand identity, setting up professional social media profiles, conducting a brand photoshoot, product shoot, and producing creative model-based video content to present the jewellery in a premium lifestyle format."
        challenge="The main challenge was to convert a traditional jewellery business into a modern lifestyle brand while maintaining its heritage value. The brand needed a fresh visual identity, premium content, and a strong digital presence to connect with today’s audience."
      />
      <WorkGalleryShowcase {...modernGalleryProps} />
      <WorkImpactSection
        impactParagraph="A consistent and premium brand presence was created through modern logo design, professional photography, product visuals, and cinematic video production, helping the brand stand out visually across digital platforms."
        resultParagraph="The project successfully established a strong modern brand identity and digital presence, positioning Modern Lifestyle Jewellers as a premium jewellery brand with a contemporary lifestyle appeal."
      />
      <WorkMoreProjectsSection currentProjectHref="/works/modern-lifestyle-jewellers" />
      <WorkFooter
        backgroundText="TIMELESS CRAFT, MODERN PRESENCE"
        imageSrc={modernLifestyleBanner2}
        imageAlt="Modern Lifestyle Jewellers campaign image"
        title="A heritage jewellery house reimagined with a contemporary identity and cinematic, lifestyle-led visuals."
      />
    </>
  );
}

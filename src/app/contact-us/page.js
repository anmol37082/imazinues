import ContactHero from "@/features/contact/components/ContactHero";
import ContactInfo from "@/features/contact/components/ContactInfo";
import ContactFAQ from "@/features/contact/components/ContactFAQ";
import StructuredData from "@/features/seo/StructuredData";

export const metadata = {
  title: "Contact Us | Imazine Us",
  description: "Get in touch with Imazine Us for branding, design, social media, SEO, and web projects.",
};

export default function ContactUsPage() {
  return (
    <>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "ContactPage", name: "Contact Imazine Us", url: "https://imazineus.com/contact-us", mainEntity: { "@id": "https://imazineus.com/#business" } }} />
      <ContactHero />
      <ContactInfo />
      <ContactFAQ />
    </>
  );
}

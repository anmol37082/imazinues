import Image from "next/image";
import Services from "@/features/home/components/Services";
import styles from "./page.module.css";
import StructuredData from "@/features/seo/StructuredData";

export const metadata = {
  title: "Services | Imazine Us",
  description:
    "Explore Imazine Us services including advertising, digital marketing, SEO, social media, Google Ads, content creation, website development, branding, print design, and product photography.",
};

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Imazine Us Services", url: "https://imazineus.com/services", about: { "@id": "https://imazineus.com/#business" } }} />
      <section className={styles.hero} aria-label="Services hero image">
        <div className={styles.heroMedia}>
          <Image
            src="/images/mainbanner.webp"
            alt="Services banner"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
        </div>
      </section>

      <Services />
    </div>
  );
}

import BlogHero from "@/features/blog/components/BlogHero";
import BlogGrid from "@/features/blog/components/BlogGrid";
import StructuredData from "@/features/seo/StructuredData";

export const metadata = {
  title: "Blog | Imazine Us",
  description:
    "Explore expert articles on SEO, web development, Google Ads, social media marketing, and digital growth.",
};

export default function BlogPage() {
  return (
    <main>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Blog", name: "Imazine Us Blog", url: "https://imazineus.com/blog", publisher: { "@id": "https://imazineus.com/#business" } }} />
      <BlogHero />
      <BlogGrid />
    </main>
  );
}

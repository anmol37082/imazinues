import { notFound } from "next/navigation";

import { blogs } from "@/features/blog/data/blogs";

import BlogBanner from "@/features/blog/components/BlogBanner";
import BlogContent from "@/features/blog/components/BlogContent";
import BlogFAQ from "@/features/blog/components/BlogFAQ";
import StructuredData from "@/features/seo/StructuredData";

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return { title: "Blog Not Found" };
  }

  return {
    title: blog.title,
    description: blog.description,
    openGraph: {
      title: blog.title,
      description: blog.description,
      images: [blog.image],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      images: [blog.image],
    },
  };
}

export default async function BlogDetailsPage({ params }) {
  const { slug } = await params;
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    notFound();
  }

  return (
    <main>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: blog.title,
          description: blog.description,
          image: blog.image,
          datePublished: new Date(blog.date).toISOString().slice(0, 10),
          author: { "@type": "Organization", name: "Imazine Us" },
          publisher: {
            "@type": "Organization",
            name: "Imazine Us",
            url: "https://imazineus.com",
          },
          mainEntityOfPage: `https://imazineus.com/blog/${blog.slug}`,
        }}
      />
      <BlogBanner blog={blog} />
      <BlogContent content={blog.content} />
      {blog.faq?.length > 0 && (
        <BlogFAQ
          faqs={blog.faq}
          title="Frequently asked questions"
          subtitle="Quick answers to common questions about this topic."
          firstOpen={false}
        />
      )}
    </main>
  );
}

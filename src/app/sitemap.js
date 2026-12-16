import { blogs } from "@/features/blog/data/blogs";
import resultsData from "@/features/result/data/resultsData";
import { getAllLocationParams } from "@/features/services/data/servicePagesData";
import servicesData from "@/features/navigation/data/servicesData";

const siteUrl = "https://imazineus.com";

export const dynamic = "force-static";

const staticRoutes = [
  "",
  "/about-us",
  "/contact-us",
  "/services",
  "/blog",
  "/works/vetraj-pet-hospital",
  "/works/modern-lifestyle-jewellers",
  "/works/binnys-nail-bar",
  "/works/glamour-and-radiance",
  "/works/kiner-kailash-jewellers",
  "/works/pandit-ji-de-pranthe",
];

export default function sitemap() {
  const routes = [
    ...staticRoutes,
    ...servicesData.map((service) => service.href),
    ...blogs
      .filter((blog) => blog.status === "published")
      .map((blog) => `/blog/${blog.slug}`),
    ...getAllLocationParams().map(
      ({ serviceSlug, locationSlug }) =>
        `/services/${serviceSlug}/${locationSlug}`
    ),
    ...resultsData.map((result) => result.resultHref),
  ];

  return [...new Set(routes)].map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route.startsWith("/blog/") ? "monthly" : "weekly",
    priority: route === "" ? 1 : route === "/contact-us" ? 0.8 : 0.7,
  }));
}

import searchEngineOptimizationPageData from "./searchEngineOptimizationPageData";
import locationPages from "./digitalMarketingAgencyPageLocation";

const digitalMarketingAgencyPageData = {
  ...searchEngineOptimizationPageData,
  serviceSlug: "best-digital-marketing-agency",
  locationPages,
  hero: {
    eyebrow: "DIGITAL MARKETING",
    breadcrumb: " / DIGITAL MARKETING AGENCY",
    title: "DIGITAL MARKETING AGENCY",
    description:
      "We bring SEO, social media, paid campaigns, and content together in one digital marketing strategy. Reach the right audience, turn attention into action, and grow with clear, measurable results.",
    serviceColumns: [
      { label: "FOCUS", items: ["Digital Strategy", "Search Marketing", "Social Media", "Content"] },
      { label: "CHANNELS", items: ["Google", "Instagram", "Facebook", "LinkedIn"] },
      { label: "GOALS", items: ["Reach", "Engagement", "Leads", "Growth"] },
    ],
  },
  heroImage: { src: "/services/ICON-CARDS-1.webp", alt: "Digital marketing service" },
  context: {
    label: "STRATEGY",
    title: "A digital strategy with a clear direction",
    overview: "We learn about your audience, offer, and business goals before choosing the right channels and priorities.",
    details: "A connected plan helps your search, social, paid media, and content efforts support one another. We set practical targets and track performance so the strategy can respond to real audience behavior.",
    leftTopImage: "/modernlifestyle/banner1.webp", leftTopAlt: "Digital marketing strategy",
    leftBottomImage: "/modernlifestyle/banner2.webp", leftBottomAlt: "Digital marketing planning",
  },
  concept: {
    label: "CHANNELS",
    title: "The right message across the right channels",
    overview: "We shape useful, consistent brand experiences wherever your customers discover and engage with you.",
    details: "From search visibility and social content to paid campaigns and landing pages, each channel has a role in helping people move from discovery to action.",
    topImage: "/modernlifestyle/banner3.webp", topAlt: "Digital marketing channels",
    bottomImage: "/modernlifestyle/mainbanner1.webp", bottomAlt: "Digital marketing campaign",
  },
  creativeProcess: { ...searchEngineOptimizationPageData.creativeProcess, eyebrow: "DIGITAL PROCESS", title: "Strategy, creative, and performance together", description: "We combine audience insight, compelling content, and channel expertise to build campaigns that are coordinated, measurable, and ready to improve." },
  makingOf: { eyebrow: "PERFORMANCE", title: "Keep improving as your business grows", description: "We review reach, engagement, traffic, and conversions to see where the strategy is delivering value. Regular refinements help focus effort on the channels and content that perform best." },
  innovation: { eyebrow: "DIGITAL GROWTH", title: "Turn online attention into progress", description: "A well-connected digital marketing strategy helps your brand earn visibility, build relationships, and create more opportunities to grow.", src: "/modernlifestyle/mainbanner1.webp", alt: "Digital marketing results" },
  locationSection: { title: "LOCATIONS", locations: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"] },
  credits: { ...searchEngineOptimizationPageData.credits, title: "Digital Marketing Team", subtitle: "Digital strategy, campaigns, content, and performance reporting by Imazine Us." },
};

export default digitalMarketingAgencyPageData;

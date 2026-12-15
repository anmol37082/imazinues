import searchEngineOptimizationPageData from "./searchEngineOptimizationPageData";
import locationPages from "./advertisingAgencyPageLocation";

const advertisingAgencyPageData = {
  ...searchEngineOptimizationPageData,
  serviceSlug: "best-advertising-agency",
  locationPages,
  hero: {
    eyebrow: "ADVERTISING",
    breadcrumb: " / ADVERTISING AGENCY",
    title: "ADVERTISING AGENCY",
    description:
      "We build memorable advertising campaigns that connect your brand with the right people. From creative concepts to channel planning and campaign optimization, every decision is made to move your business forward.",
    serviceColumns: [
      { label: "FOCUS", items: ["Campaign Strategy", "Creative Direction", "Media Planning", "Paid Advertising"] },
      { label: "CHANNELS", items: ["Digital", "Social Media", "Search", "Print"] },
      { label: "GOALS", items: ["Brand Awareness", "Qualified Leads", "Sales Growth"] },
    ],
  },
  heroImage: { src: "/services/ICON-CARDS-3.webp", alt: "Advertising campaign service" },
  context: {
    label: "STRATEGY",
    title: "Advertising built around your audience",
    overview: "We start with your business goals, audience, and market to find the clearest way to make your brand stand out.",
    details: "Our team shapes a practical campaign strategy, develops a creative direction, and selects the channels that fit your audience. Clear reporting helps us understand what is working and improve performance throughout the campaign.",
    leftTopImage: "/modernlifestyle/banner1.webp", leftTopAlt: "Advertising strategy planning",
    leftBottomImage: "/modernlifestyle/banner2.webp", leftBottomAlt: "Advertising campaign creative",
  },
  concept: {
    label: "CREATIVE",
    title: "Creative that earns attention",
    overview: "Strong advertising makes the value of your brand easy to understand and remember.",
    details: "We develop clear messages and compelling creative for the formats and platforms your audience uses, keeping every campaign consistent with your brand.",
    topImage: "/modernlifestyle/banner3.webp", topAlt: "Advertising concept development",
    bottomImage: "/modernlifestyle/mainbanner1.webp", bottomAlt: "Advertising campaign visuals",
  },
  creativeProcess: { ...searchEngineOptimizationPageData.creativeProcess, eyebrow: "CAMPAIGN PROCESS", title: "From first idea to campaign launch", description: "We bring strategy, messaging, design, and channel planning together to create campaigns that are ready to reach the right audience." },
  makingOf: { eyebrow: "OPTIMIZATION", title: "Learn, refine, and grow", description: "We monitor campaign performance, identify opportunities, and refine creative and placements to make your advertising budget work harder over time." },
  innovation: { eyebrow: "ADVERTISING", title: "Make every campaign count", description: "With a clear strategy and consistent optimization, your advertising can build awareness, bring in qualified prospects, and support lasting business growth.", src: "/modernlifestyle/mainbanner1.webp", alt: "Advertising campaign results" },
  locationSection: { title: "LOCATIONS", locations: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"] },
  credits: { ...searchEngineOptimizationPageData.credits, title: "Advertising Team", subtitle: "Campaign strategy, creative development, media planning, and optimization by Imazine Us." },
};

export default advertisingAgencyPageData;

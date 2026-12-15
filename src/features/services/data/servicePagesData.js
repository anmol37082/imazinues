import socialMediaMarketingPageData from "./socialMediaMarketingPageData";
import searchEngineOptimizationPageData from "./searchEngineOptimizationPageData";
import googleAdsCampaignsPageData from "./googleAdsCampaignsPageData";
import contentCreationPageData from "./contentCreationPageData";
import websiteRevampDevelopmentPageData from "./websiteRevampDevelopmentPageData";
import brandGuidelinesPageData from "./brandGuidelinesPageData";
import printDesignPageData from "./printDesignPageData";
import productPhotographyVideographyPageData from "./productPhotographyVideographyPageData";
import advertisingAgencyPageData from "./advertisingAgencyPageData";
import digitalMarketingAgencyPageData from "./digitalMarketingAgencyPageData";

const servicePages = {
  "best-social-media-marketing-agency": socialMediaMarketingPageData,
  "best-search-engine-optimization-agency": searchEngineOptimizationPageData,
  "best-google-ads-campaigns-agency": googleAdsCampaignsPageData,
  "best-content-creation-agency": contentCreationPageData,
  "best-website-revamp-development-agency": websiteRevampDevelopmentPageData,
  "best-brand-guidelines-agency": brandGuidelinesPageData,
  "best-print-design-agency": printDesignPageData,
  "best-product-photography-videography-agency": productPhotographyVideographyPageData,
  "best-advertising-agency": advertisingAgencyPageData,
  "best-digital-marketing-agency": digitalMarketingAgencyPageData,
};

function buildLocationPageData(serviceData, locationData) {
  const serviceName = serviceData.hero?.title || serviceData.serviceSlug;
  const locationName = locationData.label;
  const serviceColumns = serviceData.hero?.serviceColumns || [];
  const heroTitle =
    locationData.hero?.title || `${serviceName} IN ${locationName}`;

  return {
    serviceSlug: serviceData.serviceSlug,
    metadata: {
      title: `${serviceName} in ${locationName} | Imazine Us`,
      description:
        locationData.hero?.description ||
        `${serviceName} for ${locationName}. ${serviceData.hero?.description || ""}`,
    },
    hero: {
      ...(serviceData.hero || {}),
      ...(locationData.hero || {}),
      eyebrow: locationData.hero?.eyebrow || serviceData.hero?.eyebrow || "SERVICE",
      serviceName: locationData.hero?.serviceName || serviceName,
      locationName: locationData.hero?.locationName || locationName,
      title: heroTitle.toUpperCase(),
      description:
        locationData.hero?.description ||
        locationData.heroDescription ||
        `${serviceData.hero?.description || ""} Built specifically for ${locationName}.`,
      serviceColumns: locationData.hero?.serviceColumns || serviceColumns,
    },
    heroImage: locationData.heroImage || serviceData.heroImage,
    video: locationData.video || serviceData.video,
    context: locationData.context || serviceData.context,
    scrollVideo: locationData.scrollVideo || serviceData.scrollVideo,
    concept: locationData.concept || serviceData.concept,
    autoPlayVideo: locationData.autoPlayVideo || serviceData.autoPlayVideo,
    creativeProcess: locationData.creativeProcess || serviceData.creativeProcess,
    makingOf: locationData.makingOf || serviceData.makingOf,
    techSeo: locationData.techSeo || serviceData.techSeo,
    triptych: locationData.triptych || serviceData.triptych,
    innovation: locationData.innovation || serviceData.innovation,
    styling: locationData.styling || serviceData.styling,
    contentFormats: locationData.contentFormats || serviceData.contentFormats,
    autoPlayVideoAlt: locationData.autoPlayVideoAlt || serviceData.autoPlayVideoAlt,
    scrollVideoAlt: locationData.scrollVideoAlt || serviceData.scrollVideoAlt,
    locationSection: locationData.locationSection || serviceData.locationSection,
    credits: locationData.credits || serviceData.credits,
  };
}

export function getLocationPageData(serviceSlug, locationSlug) {
  const serviceData = servicePages[serviceSlug];
  const locationData = serviceData?.locationPages?.[locationSlug];

  if (!serviceData || !locationData) {
    return null;
  }

  return buildLocationPageData(serviceData, locationData);
}

export function getAllLocationParams() {
  return Object.entries(servicePages).flatMap(([serviceSlug, serviceData]) =>
    Object.keys(serviceData.locationPages || {}).map((locationSlug) => ({
      serviceSlug,
      locationSlug,
    }))
  );
}

export function getServicePageData(serviceSlug) {
  return servicePages[serviceSlug] || null;
}

export function getAllServiceSlugs() {
  return Object.keys(servicePages);
}

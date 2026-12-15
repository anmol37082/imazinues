const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const locationPages = Object.fromEntries(
  locations.map((city) => {
    const citySlug = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();
    return [
      citySlug,
      {
        label: city,
        hero: {
          eyebrow: "DIGITAL MARKETING AGENCY",
          title: `DIGITAL MARKETING AGENCY IN ${city.toUpperCase()}`,
          description: `Grow your online presence with a connected digital marketing strategy for your business in ${city}. We bring SEO, social media, paid campaigns, and content together to reach the right audience and turn attention into action.`,
          serviceColumns: [
            { label: "FOCUS", items: ["Digital Strategy", "Search Marketing", "Social Media", "Content"] },
            { label: "CHANNELS", items: ["Google", "Instagram", "Facebook", "LinkedIn"] },
            { label: "GOALS", items: ["Reach", "Engagement", "Leads", "Growth"] },
          ],
        },
        context: {
          label: "STRATEGY",
          title: `A digital plan for your ${city} business`,
          overview: "The right digital strategy connects your goals with the channels your audience uses.",
          details: `We learn about your audience, offer, and priorities before planning digital marketing for your business in ${city}. Search, social, paid media, and content work together within one measurable plan.`,
        },
        concept: {
          label: "CHANNELS",
          title: "Connect with customers across digital channels",
          overview: `We help businesses in ${city} show up with useful, consistent messaging wherever customers discover them.`,
          details: "From search visibility and social content to paid campaigns and landing pages, each channel supports the customer journey from discovery to action.",
        },
        creativeProcess: {
          eyebrow: "DIGITAL PROCESS",
          title: "Strategy, creative, and performance together",
          description: `We combine audience insight, useful content, and channel expertise to build a coordinated digital marketing approach for your ${city} business.`,
        },
        makingOf: {
          eyebrow: "PERFORMANCE",
          title: "Keep improving as your business grows",
          description: `We review reach, engagement, traffic, and conversions to understand how your digital marketing is working in ${city}. Regular refinements help focus on the channels and content that perform best.`,
        },
        innovation: {
          eyebrow: "DIGITAL GROWTH",
          title: `Build your online presence in ${city}`,
          description: "A connected digital marketing strategy helps your brand earn visibility, build customer relationships, and create more opportunities to grow.",
        },
        credits: {
          heading: "CREDITS",
          title: "Digital Marketing Team",
          subtitle: `Digital strategy, campaigns, content, and performance reporting for businesses in ${city}.`,
        },
      },
    ];
  })
);

export default locationPages;

const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const locationPages = Object.fromEntries(
  locations.map((city) => {
    const citySlug = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();
    return [
      citySlug,
      {
        label: city,
        hero: {
          eyebrow: "ADVERTISING AGENCY",
          title: `ADVERTISING AGENCY IN ${city.toUpperCase()}`,
          description: `Reach the right audience with advertising designed for your business in ${city}. We bring campaign strategy, creative development, and channel planning together to build memorable campaigns and support measurable growth.`,
          serviceColumns: [
            { label: "FOCUS", items: ["Campaign Strategy", "Creative Direction", "Media Planning", "Paid Advertising"] },
            { label: "CHANNELS", items: ["Digital", "Social Media", "Search", "Print"] },
            { label: "GOALS", items: ["Brand Awareness", "Qualified Leads", "Sales Growth"] },
          ],
        },
        context: {
          label: "STRATEGY",
          title: `Advertising shaped around ${city}`,
          overview: "Effective campaigns start with a clear understanding of the audience and the business goal.",
          details: `We learn about your customers, market, and offer to plan advertising that makes sense for your business in ${city}. Our team develops a clear campaign direction, chooses relevant channels, and sets practical measures for success.`,
        },
        concept: {
          label: "CREATIVE",
          title: "Make your brand easier to remember",
          overview: `We create clear, engaging campaign ideas for businesses reaching customers in ${city}.`,
          details: "From messaging to visual assets, every part of the campaign is designed to communicate your value and stay consistent with your brand.",
        },
        creativeProcess: {
          eyebrow: "CAMPAIGN PROCESS",
          title: "From campaign idea to launch",
          description: `We bring strategy, creative, and channel planning together for your ${city} business. The result is a coordinated campaign built to reach the right people and make the next step clear.`,
        },
        makingOf: {
          eyebrow: "OPTIMIZATION",
          title: "Improve campaigns with real insights",
          description: `We review campaign performance, learn what resonates with audiences in ${city}, and refine creative and placements to improve results over time.`,
        },
        innovation: {
          eyebrow: "ADVERTISING",
          title: `Help your ${city} business stand out`,
          description: "Thoughtful advertising can build awareness, bring in qualified prospects, and support business growth. We keep campaign goals and performance in view at every stage.",
        },
        credits: {
          heading: "CREDITS",
          title: "Advertising Team",
          subtitle: `Campaign strategy, creative development, media planning, and optimization for businesses in ${city}.`,
        },
      },
    ];
  })
);

export default locationPages;

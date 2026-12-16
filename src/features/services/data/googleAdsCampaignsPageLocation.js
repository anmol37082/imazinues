const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const locationPages = Object.fromEntries(
  locations.map((city) => {
    const locationSlug = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();

    return [
      locationSlug,
      {
        label: city,
        hero: {
          title: `GOOGLE ADS & CAMPAIGNS IN ${city.toUpperCase()}`,
          description: `Your Next Customer Is One Search Away in ${city}.\nWe create results-focused Google Ads campaigns in ${city} to help local businesses reach the right audience, generate quality leads, and make better use of their advertising budgets. From campaign setup to performance tracking, every step is planned around your business goals and ${city}'s target audience.`,
          serviceColumns: [
            {
              label: "FOCUS",
              items: [
                "Google Search Ads",
                "Google Display Ads for Businesses",
                "Remarketing Campaigns",
                "Google Shopping Ads",
                "Performance Max Campaigns",
                "Keyword Research",
                "Audience Targeting",
                "Conversion Tracking",
              ],
            },
            {
              label: "TARGETS",
              items: [
                "Quality Leads",
                "Online Sales Growth",
                "Phone Calls from Potential Customers",
                "Website Traffic",
                "Local Reach",
                "Qualified Enquiries",
                "Better Conversion Rates",
                "Cost-Effective Advertising",
              ],
            },
            {
              label: "TOOLS",
              items: [
                "Keyword Strategy",
                "Ad Copywriting",
                "Audience Research for Markets",
                "Landing Page Optimization",
                "Conversion Tracking Setup",
                "Google Analytics Integration",
                "Bid Strategy and Budget Planning",
                "A/B Testing and Performance Reporting",
              ],
            },
          ],
        },
        context: {
          label: "CAMPAIGN SETUP",
          title: "Build Your Campaign Around What Customers Search For",
          overview: `Every successful Google Ads campaign in ${city} starts with a clear plan. We organize campaign structures, keyword groups, audience targeting, and bidding strategies to help local businesses connect with people searching for their products or services in ${city}.`,
          details: `With the right setup and conversion tracking, we build a strong foundation for measuring results and improving Google Ads campaign performance in ${city} over time.`,
        },
        concept: {
          label: "MESSAGING",
          title: "The Right Message Can Change The Click.",
          overview:
            "Your ad should answer what your customers are looking for. We align headlines, offers, keywords, and landing pages with search intent to create a relevant journey from click to enquiry.",
          details: `For businesses in ${city}, clear and relevant Google Ads messaging helps attract interested users, improve ad relevance, and make every click more meaningful.`,
        },
        creativeProcess: {
          eyebrow: "CREATIVE PROCESS",
          title: "Make Your Ads Impossible to Ignore.",
          description: `We create Google Ads creatives with compelling headlines, clear messaging, and relevant visuals to help your business stand out. Every ad is designed to communicate your offer and encourage your audience to take the next step.\n\nFor Google Ads campaigns targeting ${city}, we test different ad variations to understand which messages resonate best with your local audience and support stronger campaign performance.`,
        },
        makingOf: {
          eyebrow: "OPTIMIZATION",
          title: "We Don't Just Run Ads. We Keep Improving Them",
          description: `We continuously monitor Google Ads campaigns in ${city} by reviewing keywords, adding negative keywords, testing ad copy, and adjusting budgets based on performance data.\n\nRegular optimization helps ${city} businesses reduce irrelevant clicks, improve campaign efficiency, and identify opportunities to achieve better results from their advertising spend.`,
        },
        innovation: {
          eyebrow: "RETARGETING",
          title: "Bring Interested Visitors Back to Your Business",
          description: `Not every visitor converts on their first visit. Remarketing helps businesses in ${city} reconnect with people who have previously visited their websites or interacted with their brands.\n\nWith relevant ads and well-planned audience targeting, we help ${city} businesses keep their brands visible and encourage potential customers to return when they are ready to take action.`,
        },
        credits: {
          heading: "CREDITS",
          title: "Google Ads Team",
          subtitle: `The People Behind Your Paid Growth\nFrom keyword research and ad copywriting to conversion tracking and optimization, the Imazine Us team manages the essential elements of Google Ads campaigns for businesses targeting ${city} and its local audience.`,
          columns: [
            [
              {
                title: "RESEARCH",
                items: [
                  {
                    label: "Keywords",
                    names: [
                      "Search Terms",
                      "Keyword Match Types",
                      "Negative Keywords",
                      "Keyword Research",
                    ],
                  },
                  {
                    label: "Audience",
                    names: ["Audience Segments", "Search Intent", "Remarketing Lists", "Audience Targeting"],
                  },
                ],
              },
              {
                title: "OPTIMIZATION",
                items: [
                  {
                    label: "Bidding",
                    names: [
                      "Budget Management",
                      "Cost Per Acquisition (CPA)",
                      "Return on Ad Spend (ROAS)",
                      "Bid Strategy Optimization",
                    ],
                  },
                  {
                    label: "Testing",
                    names: [
                      "A/B Testing",
                      "Landing Page Testing",
                      "Ad Variations for Audiences",
                      "Ad Performance Testing",
                    ],
                  },
                ],
              },
            ],
            [
              {
                title: "CAMPAIGNS",
                items: [
                  {
                    label: "Campaign Types",
                    names: [
                      "Search Campaigns",
                      "Display Campaigns",
                      "Remarketing Campaigns",
                      "Performance Max Campaigns",
                    ],
                  },
                  {
                    label: "Ad Elements",
                    names: [
                      "Ad Copy",
                      "Ad Assets and Extensions",
                      "Creative Variations",
                      "Call-to-Action Optimization",
                    ],
                  },
                ],
              },
              {
                title: "PERFORMANCE TRACKING",
                items: [
                  {
                    label: "Measure",
                    names: [
                      "Clicks and Impressions",
                      "Leads and Conversions",
                      "Cost Per Conversion",
                      "Conversion Rates",
                    ],
                  },
                  {
                    label: "Improve",
                    names: [
                      "Campaign Performance Reviews",
                      "Conversion Tracking",
                      "Ongoing Optimization for Campaigns",
                      "Data-Driven Campaign Improvements",
                    ],
                  },
                ],
              },
            ],
            [
              {
                title: "REPORTING",
                items: [
                  {
                    label: "Tracking",
                    names: [
                      "Conversion Tracking",
                      "Conversion Attribution",
                      "Event Tracking",
                      "Campaign Performance Metrics",
                    ],
                  },
                  {
                    label: "Insights",
                    names: [
                      "Weekly Performance Reviews",
                      "Campaign Performance Notes",
                      "Actionable Insights",
                      "Recommended Next Steps",
                    ],
                  },
                ],
              },
            ],
          ],
        },
      },
    ];
  })
);

export default locationPages;

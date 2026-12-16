const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const locationPages = Object.fromEntries(
  locations.map((city) => {
    const cityKey = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();
    const intro = `We help businesses in ${city} improve their online visibility with smart SEO strategies. From keyword research to technical optimization, we make your website easier to find and help you reach the right audience in ${city}.`;

    return [
      cityKey,
      {
        label: city,
        hero: {
          title: `Search Engine Optimization Services in ${city}`,
          description: intro,
          serviceColumns: [
            {
              label: "FOCUS",
              items: [
                "Keyword Research",
                "Technical SEO",
                "On-Page SEO",
                "Off-Page SEO",
                "Content SEO",
                "Local SEO",
                "Competitor Analysis",
                "SEO Audits",
                "Internal Linking",
                "Link Building",
              ],
            },
            {
              label: "CHANNELS",
              items: [
                "Google Search",
                "Local Search Results",
                "Website Pages",
                "Product Pages",
                "Blogs",
                "Landing Pages",
                "Google Business Profile",
                "Image Search",
              ],
            },
            {
              label: "GOALS",
              items: [
                "Better Keyword Rankings",
                "Organic Traffic Growth",
                "Local Search Visibility",
                "Qualified Leads",
                "Improved Website Discoverability",
                "Better User Experience",
                "More Relevant Website Visits",
                "Conversion Growth",
              ],
            },
          ],
        },
        context: {
          label: "AUDIT",
          title: "Every Strong Ranking Starts With The Right Audit",
          overview:
            "We review your website's structure, technical health, indexing, and existing content to understand its current SEO performance.",
          details: `Our SEO audit identifies issues, content gaps, and ranking opportunities. For businesses targeting ${city}, this helps us create a clear optimization plan to improve search visibility and reach the right audience.`,
        },
        concept: {
          label: "CONTENT",
          title: "Content That Answers What People Search",
          overview: `We create useful, keyword-focused content for businesses in ${city} that answers what people are searching for. From landing pages to blogs, every page is planned to improve relevance and help visitors find the information they need.`,
          details: `Clear headings, relevant keywords, and helpful information make your content easier to read and understand. We also consider ${city}-focused search intent to align each page with the needs of your target audience.`,
        },
        creativeProcess: {
          eyebrow: "CREATIVE PROCESS",
          title: "Content That Connects and Performs",
          description: `We combine clear writing, relevant visuals, and user-friendly layouts to make your website easier to explore. For businesses in ${city}, every element supports a better page experience and a well-planned SEO strategy.\n\nFrom page structure to visual presentation, we keep the user experience in focus. Our approach to website content in ${city} prioritizes clarity, usefulness, and information that aligns with visitor needs.`,
        },
        makingOf: {
          eyebrow: "SEO ROADMAP",
          title: "A Smarter Path to Organic Growth",
          description: `We improve website content, internal links, and technical performance while tracking results. For businesses targeting ${city}, our SEO roadmap adapts to changing search trends and business needs.\n\nRegular reviews help us identify new opportunities and areas for improvement. Whether your website serves a local audience or targets a wider market, we follow a structured SEO process to support consistent optimization.`,
        },
        techSeo: {
          label: "TECH SEO",
          title: "Strong Foundations, Better Search Performance",
          overview:
            "We work on site speed, indexing, crawlability, and website structure to help search engines understand your pages and access your content more effectively.",
          details: `For businesses in ${city}, we also review technical issues that may affect website search performance. A well-structured website provides a stronger foundation for SEO and helps improve content discoverability.`,
        },
        innovation: {
          eyebrow: "RESULTS",
          title: "Get Discovered by the Right Audience",
          description: `Our focus is on improving search visibility, attracting relevant visitors, and creating more opportunities for enquiries. With a clear SEO strategy, your ${city} business can use its website as a channel to reach potential customers.\n\nWe monitor key performance indicators to understand what is improving and where further work is needed. Our SEO services in ${city} follow an ongoing optimization process focused on meaningful progress rather than overnight promises.`,
        },
        credits: {
          heading: "CREDITS",
          title: "SEO Team",
          subtitle: `From audits and optimization to technical improvements and reporting, our team at Imazine Us works on the details behind your SEO strategy in ${city}.\n\nWe bring research, content, and technical SEO together to support a clear, organized approach to website optimization for businesses targeting ${city} and its surrounding markets.`,
          columns: [
            [
              {
                title: "AUDIT",
                items: [
                  {
                    label: "",
                    names: ["Technical", "Indexing", "Page Speed", "Site Structure"],
                  },
                ],
              },
              {
                title: "CONTENT",
                items: [
                  {
                    label: "",
                    names: ["Contnet", "Headings", "Meta Tags", "Internal Links"],
                  },
                ],
              },
            ],
            [
              {
                title: "GROWTH",
                items: [
                  {
                    label: "",
                    names: ["Link Building", "Internal Linking", "Backlink Strategy", "Website Authority"],
                  },
                ],
              },
              {
                title: "TRACKING",
                items: [
                  {
                    label: "",
                    names: ["Analytics", "Event Tracking", "Performance Dashboards"],
                  },
                ],
              },
            ],
            [
              {
                title: "CONTENT",
                items: [
                  {
                    label: "",
                    names: [
                      "Search Intent",
                      "Search Queries",
                      "Content Topics",
                      "Keyword Priorities",
                      "Pages",
                      "Landing Pages",
                      "Service Pages",
                      "Blog Posts",
                    ],
                  },
                ],
              },
              {
                title: "REPORTING",
                items: [
                  {
                    label: "",
                    names: [
                      "Performance Review",
                      "Organic Traffic",
                      "Keyword Rankings",
                      "Conversions",
                      "Next Steps",
                      "Continuous Improvements",
                      "Performance Testing",
                      "SEO Roadmap",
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

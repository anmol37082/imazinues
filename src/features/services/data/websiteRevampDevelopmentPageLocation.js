const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const locationPages = Object.fromEntries(
  locations.map((city) => {
    const locationSlug = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();

    return [
      locationSlug,
      {
        label: city,
        hero: {
          title: `WEBSITE REVAMP & DEVELOPMENT IN ${city.toUpperCase()}`,
          description: `Make Your Website Work Smarter, Look Better.\nWe transform outdated websites into modern digital experiences for businesses in ${city}. From creative design to smooth functionality, we build websites that reflect your brand, engage visitors, and make every click count. Whether you need a complete website revamp or a brand-new website, we turn your ideas into purposeful digital experiences.`,
          serviceColumns: [
            {
              label: "FOCUS",
              items: [
                "UI/UX Design",
                "Speed & Performance",
                "Mobile-Friendly Design",
                "Easy Navigation",
                "Website Functionality",
                "SEO-Friendly Structure",
              ],
            },
            {
              label: "BUILD",
              items: [
                "Landing Pages",
                "Business Websites",
                "Portfolio Websites",
                "Corporate Websites",
                "E-commerce Websites",
                "Website Revamp & Redesign",
              ],
            },
            {
              label: "OUTCOME",
              items: [
                "Better User Experience",
                "Stronger Brand Identity",
                "Smooth Website Navigation",
                "Improved Online Presence",
                "Clearer Calls to Action",
                "More Opportunities to Connect",
              ],
            },
          ],
        },
        context: {
          label: "STRUCTURE",
          title: "Clear Paths. Better Experiences. Smarter Website Journeys.",
          overview:
            "A well-structured website helps your visitors find their way without confusion.",
          details: `We plan page layouts, navigation, user journeys, and content structure for businesses in ${city} before the design process begins. Every section serves a purpose, making information easier to find and services simpler to explore.\n\nOur website structure planning in ${city} also creates a clear foundation for search engines to understand your website content.`,
        },
        concept: {
          label: "UI/UX DESIGN",
          title: "Turning Creative Thinking into Digital Reality.",
          overview: `Design that grabs attention and makes every interaction feel effortless.\nWe create clean, engaging, and user-friendly website designs for businesses in ${city}. By combining attractive visuals with simple navigation, readable content, and thoughtful layouts, we make websites easier to explore.`,
          details: `Our UI/UX design approach helps ${city} brands deliver a consistent digital experience that keeps visitors moving in the right direction.`,
        },
        creativeProcess: {
          eyebrow: "CREATIVE PROCESS",
          title: "Behind Every Smooth Click Is Smarter Development.",
          description: `Your vision deserves creative thinking and thoughtful execution.\nOur creative website development process in ${city} brings planning, wireframes, UI design, and development together. We refine layouts, establish the visual direction, and align every element with your brand identity. From the first concept to the final design, we turn your ideas into polished websites built around your business goals.`,
        },
        makingOf: {
          eyebrow: "WEBSITE DEVELOPMENT",
          title: "Every great website starts with an idea. We bring it to life.",
          description: `Smart development today creates better digital possibilities tomorrow.\nWe develop websites for businesses in ${city} with responsive layouts, smooth functionality, and a reliable technical foundation. From interactive features to well-organized page structures, we create websites that work seamlessly across different devices. Our website development services in ${city} help build digital platforms that meet your current needs and grow with your business`,
        },
        innovation: {
          eyebrow: "WEBSITE PERFORMANCE",
          title: "A Smoother Website Starts with Smarter Performance.",
          description: `Every second matters when someone lands on your website.\nOur website performance optimization in ${city} focuses on loading speed, responsive performance, and smooth navigation. By improving website efficiency and reducing unnecessary friction, we aim to create a better browsing experience for your visitors. A well-performing website can support user engagement, SEO efforts, and a stronger online presence for your ${city} business.`,
        },
        credits: {
          heading: "WEBSITE LAUNCH",
          title: "The People Behind Your Next Great Website.",
          subtitle:
            "Launching a website is more than publishing pages, it's about preparing them for real visitors.",
          columns: [
            [
              {
                title: "UX",
                items: [
                  {
                    label: "FLOW",
                    names: [
                      "Flow",
                      "User Journeys",
                      "Easy Navigation",
                      "Page Structure",
                      "Content Flow",
                      "User Interaction Planning",
                    ],
                  },
                  {
                    label: "",
                    names: [
                      "Wireframes",
                      "Page Layouts",
                      "Website Templates",
                      "Interactive Prototypes",
                      "Section Planning",
                      "Mobile Layout Planning",
                    ],
                  },
                ],
              },
              {
                title: "UI",
                items: [
                  {
                    label: "Components",
                    names: [
                      "Buttons & Forms",
                      "Cards & Content Blocks",
                      "Interactive Elements",
                      "Navigation Elements",
                      "Reusable UI Components",
                    ],
                  },
                  {
                    label: "Visuals",
                    names: [
                      "Spacing & Alignment",
                      "Typography",
                      "Colours & Contrast",
                      "Visual Hierarchy",
                      "Icons & Visual Elements",
                    ],
                  },
                ],
              },
            ],
            [
              {
                title: "BUILD",
                items: [
                  {
                    label: "Frontend",
                    names: [
                      "Reusable Components",
                      "Responsive Layouts",
                      "Interactive Features",
                      "Interface Implementation",
                      "Cross-Browser Compatibility",
                    ],
                  },
                  {
                    label: "Testing",
                    names: [
                      "Quality Assurance (QA)",
                      "Bug Fixes",
                      "Cross-Device Testing",
                      "Functionality Checks",
                      "Browser Compatibility Checks",
                    ],
                  },
                ],
              },
              {
                title: "LAUNCH",
                items: [
                  {
                    label: "Handoff",
                    names: [
                      "Website Deployment",
                      "Basic SEO Setup",
                      "Analytics & Tracking Setup",
                      "Final Website Checks",
                      "Website Access & Handover",
                    ],
                  },
                  {
                    label: "Support",
                    names: [
                      "Website Updates",
                      "Performance Monitoring",
                      "Technical Assistance",
                      "Bug Resolution",
                      "Post-Launch Improvements",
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

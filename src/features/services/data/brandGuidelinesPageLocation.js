const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const locationPages = Object.fromEntries(
  locations.map((city) => {
    const locationSlug = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();

    return [
      locationSlug,
      {
        label: city,
        hero: {
          title: `BRAND GUIDELINES IN ${city.toUpperCase()}`,
          description: `Make Your Brand Easy to Recognize in ${city}\nWe create practical brand guidelines for businesses in ${city} to keep logos, colours, typography, and brand messaging consistent across every platform. From digital designs to print materials, we give your team a clear direction to represent your brand with confidence.`,
          serviceColumns: [
            {
              label: "ELEMENTS",
              items: [
                "Logo & Visual Identity",
                "Colours & Typography",
                "Brand Voice & Messaging",
                "Brand Positioning & Values",
                "Imagery & Graphic Style",
                "Brand Personality & Tone",
              ],
            },
            {
              label: "USAGE",
              items: [
                "Digital Platforms",
                "Print Materials",
                "Marketing Campaigns",
                "Social Media & Website Designs",
                "Business Presentations & Documents",
                "Packaging & Promotional Materials",
              ],
            },
            {
              label: "BENEFITS",
              items: [
                "Brand Consistency",
                "Better Recognition",
                "Stronger Brand Identity",
                "Clear Brand Communication",
                "Consistent Customer Experience",
                "Professional Brand Presentation",
              ],
            },
          ],
        },
        context: {
          label: "SYSTEM",
          title: "Give Your Brand a Clear and Consistent Foundation",
          overview:
            "A strong brand needs more than good design. It needs clear rules.",
          details: `We build structured brand systems for ${city} businesses that define how their visual identity and communication should look and feel. These guidelines help teams create consistent designs, work more efficiently, and maintain the brand identity as the business grows.`,
        },
        concept: {
          label: "IDENTITY",
          title: "Be Recognized for What Makes You Different",
          overview: `We create easy-to-follow identity guidelines for brands in ${city}, covering visual elements, typography, colours, and design usage. Clear examples and practical instructions help every team member apply the brand identity correctly across different platforms and materials.`,
        },
        creativeProcess: {
          eyebrow: "CREATIVE PROCESS",
          title: "Every Great Brand Starts with a Clear Vision",
          description: `A brand becomes stronger when its identity works everywhere.\nWe turn brand strategy into practical visual systems for businesses in ${city}. From defining design rules to creating reusable layouts, we help teams apply the identity across social media, websites, and marketing materials while keeping every touchpoint connected.`,
        },
        makingOf: {
          eyebrow: "GUIDE",
          title: "Your Brand's Rulebook for Better Design",
          description: `The right guidelines make every brand decision easier.\nWe create a central brand reference for ${city} businesses that teams and external partners can follow. From logo placement to visual styles and messaging, the guide helps everyone work towards the same identity and maintain a consistent brand experience.`,
        },
        innovation: {
          eyebrow: "CONSISTENCY",
          title: "Keep Your Brand Connected Everywhere",
          description: `Your brand should feel familiar wherever people see it.\nWe help businesses in ${city} maintain a consistent look and feel across social media, websites, packaging, and marketing materials. Clear usage rules keep designs connected, strengthen brand recognition, and help audiences identify your business more easily.`,
        },
        credits: {
          heading: "CREDITS",
          title: "The People Behind a More Consistent Brand",
          subtitle: `At Imazine Us, we bring brand strategy, visual design, and practical documentation together to create brand guidelines for businesses in ${city}. Our approach helps teams understand the identity and apply it consistently across everyday creative work.`,
          columns: [
            [
              {
                title: "IDENTITY",
                items: [
                  {
                    label: "Logo",
                    names: [
                      "Master Logo",
                      "Alternate Lockups",
                      "Clear Space",
                      "Logo Placement",
                      "Minimum Logo Size",
                      "Incorrect Logo Usage",
                    ],
                  },
                  {
                    label: "Type",
                    names: [
                      "Primary Font",
                      "Secondary Font",
                      "Text Hierarchy",
                      "Font Weights & Styles",
                      "Font Pairing",
                      "Readability Guidelines",
                    ],
                  },
                ],
              },
              {
                title: "SYSTEM",
                items: [
                  {
                    label: "Color",
                    names: [
                      "Core Palette",
                      "Accent Tones",
                      "Contrast Rules",
                      "Colour Codes for Digital & Print",
                      "Background Colour Usage",
                      "Colour Combinations",
                    ],
                  },
                  {
                    label: "Layout",
                    names: [
                      "Grid Rules",
                      "Spacing",
                      "Templates",
                      "Alignment & Composition",
                      "Visual Hierarchy",
                      "Layout Consistency",
                    ],
                  },
                ],
              },
            ],
            [
              {
                title: "ROLLOUT",
                items: [
                  {
                    label: "Assets",
                    names: [
                      "Brand Deck",
                      "Social Kit",
                      "Guideline PDF",
                      "Logo Files & Variations",
                      "Marketing Collateral",
                      "Digital & Print Assets",
                    ],
                  },
                  {
                    label: "Handoff",
                    names: [
                      "Team Training",
                      "File Delivery",
                      "Usage Notes",
                      "Brand Asset Organisation",
                      "File Formats & Specifications",
                      "Team Usage Guidelines",
                    ],
                  },
                ],
              },
              {
                title: "MAINTENANCE",
                items: [
                  {
                    label: "Updates",
                    names: [
                      "Version Control",
                      "Asset Refresh",
                      "Consistency Checks",
                      "Brand Evolution Updates",
                      "Documentation Updates",
                      "Outdated Asset Replacement",
                    ],
                  },
                  {
                    label: "Support",
                    names: [
                      "Brand QA",
                      "Rollout Help",
                      "Ongoing Review",
                      "Design Usage Guidance",
                      "Brand Compliance Checks",
                      "Feedback & Revision Support",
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

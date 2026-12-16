const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const productPhotographyVideographyPageLocation = Object.fromEntries(
  locations.map((city) => {
    const locationSlug = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();

    return [
      locationSlug,
      {
        label: city,
        hero: {
          title: `PRODUCT PHOTOGRAPHY & VIDEOGRAPHY IN ${city.toUpperCase()}`,
          description: `Turning Products into Picture-Perfect Moments\nWe create high-quality product photos and videos for ${city} brands that highlight every detail, showcase product quality, and bring brand stories to life.`,
          serviceColumns: [
            {
              label: "OUTPUTS",
              items: [
                "Product Photos",
                "Short Videos & Reels",
                "Model Content",
                "Lifestyle Product Shots",
                "Product Demonstration Videos",
                "Detail & Close-Up Shots",
              ],
            },
            {
              label: "USES",
              items: [
                "E-commerce & Product Listings",
                "Social Media",
                "Advertising Campaigns",
                "Website & Landing Pages",
                "Marketplace Listings",
                "Brand Promotions",
              ],
            },
            {
              label: "VALUE",
              items: [
                "Build Customer Trust",
                "Grab Attention",
                "Highlight Product Details",
                "Strengthen Brand Image",
                "Improve Product Presentation",
                "Support Sales",
              ],
            },
          ],
        },
        context: {
          label: "PRODUCT SHOOT",
          title: "Every Shot Planned to Make Your Product Stand Out",
          overview: `We plan every product shoot in ${city} around lighting, angles, composition, and the product's story before the camera starts rolling. This helps create visuals suited to e-commerce listings, social media, and advertising campaigns.`,
          details: "",
        },
        concept: {
          label: "PRODUCT DETAILS",
          title: "Every Detail Deserves the Spotlight",
          overview: `Great product visuals should look appealing while showing customers what makes a product special. We balance creative styling with clear details, textures, colours, and finishes to help audiences in ${city} understand the product at a glance.`,
          details: "",
        },
        creativeProcess: {
          eyebrow: "CREATIVE PROCESS",
          title: "From the First Idea to Content That Captures Attention",
          description:
            "From concept planning and shot selection to post-production, every step is designed around the product and its intended platform. Our product content for " +
            city +
            " brands combines visual appeal with practical use across ads, product pages, and social media.",
        },
        makingOf: {
          eyebrow: "POST-PRODUCTION",
          title: "Polished Visuals That Make Every Frame Count",
          description: `We refine product photos and videos in ${city} through retouching, colour correction, grading, and motion editing. The final content is prepared in suitable formats for websites, marketplaces, advertisements, and social platforms.`,
        },
        innovation: {
          eyebrow: "STORYTELLING",
          title: "Make Your Product Story Impossible to Ignore",
          description: `Strong product visuals bring out lifestyle, context, and brand personality in every frame. We create product content for ${city} businesses that helps customers connect with the product and picture it in their everyday lives.`,
        },
        styling: {
          label: "STYLING",
          title: "The Right Setting Makes Every Product Shine",
          overview: `We focus on backgrounds, props, composition, and product placement to create visuals that match the brand's style in ${city}. Each setup is planned to keep the product in focus and make the final content visually engaging for ${city} brands.`,
          details: "",
        },
        contentFormats: {
          label: "CONTENT FORMATS",
          title: "Your Product, Ready for Every Platform",
          overview: `We prepare product photos and videos in suitable formats for different platforms, helping ${city} brands maintain a consistent look across product listings, social media posts, reels, and digital campaigns.`,
          details: "",
        },
        credits: {
          heading: "CREDITS",
          title: `Photo & Video Team in ${city}`,
          subtitle:
            "Shoot planning, lighting setup, creative direction, photography, videography, editing, and final deliverables handled by Imazine Us.",
          columns: [
            [
              {
                title: "SHOOT",
                items: [
                  {
                    label: "Lighting",
                    names: [
                      "Lighting Setup",
                      "Mood & Atmosphere",
                      "Exposure Control",
                      "Light Positioning",
                    ],
                  },
                  {
                    label: "Styling",
                    names: [
                      "Props",
                      "Backgrounds",
                      "Composition",
                      "Product Placement",
                      "Set Preparation",
                    ],
                  },
                ],
              },
              {
                title: "POST-PRODUCTION",
                items: [
                  {
                    label: "Editing",
                    names: [
                      "Colour Grading",
                      "Photo Retouching",
                      "Video Trimming",
                      "Background Cleanup",
                      "Visual Enhancements",
                    ],
                  },
                  {
                    label: "Exports",
                    names: [
                      "Website Formats",
                      "Social Media Formats",
                      "Marketplace Formats",
                      "Resolution & Size Optimisation",
                      "File Format Checks",
                    ],
                  },
                ],
              },
            ],
            [
              {
                title: "PRODUCT",
                items: [
                  {
                    label: "Photography",
                    names: [
                      "Product Frames",
                      "Detail Shots",
                      "Campaign Stills",
                      "Close-Up Shots",
                      "Lifestyle Images",
                    ],
                  },
                  {
                    label: "Videpgraphy",
                    names: [
                      "Motion Shots",
                      "Cutaways",
                      "Loop Videos",
                      "Product Demonstrations",
                      "Short Promotional Videos",
                    ],
                  },
                ],
              },
              {
                title: "DELIVERABLES",
                items: [
                  {
                    label: "Use Cases",
                    names: [
                      "E-commerce",
                      "Advertisements",
                      "Organic Content",
                      "Website Product Pages",
                      "Social Media Campaigns",
                    ],
                  },
                  {
                    label: "Final Set",
                    names: [
                      "Selected Shots",
                      "Approved Edits",
                      "Final Photo & Video Files",
                      "Organised Delivery Package",
                      "Platform-Ready Assets",
                    ],
                  },
                ],
              },
              {
                title: "QUALITY CONTROL",
                items: [
                  {
                    label: "Final Review",
                    names: [
                      "Image & Video Quality Checks",
                      "Colour Consistency",
                      "Focus & Sharpness",
                      "Brand Alignment",
                      "Final Approval",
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

export default productPhotographyVideographyPageLocation;

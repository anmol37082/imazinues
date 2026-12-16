const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const printDesignPageLocation = Object.fromEntries(
  locations.map((city) => {
    const locationSlug = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();

    return [
      locationSlug,
      {
        label: city,
        hero: {
          title: `PRINT DESIGN IN ${city.toUpperCase()}`,
          description: `Turning Big Ideas into Print That Gets Noticed\nWe create brochures, flyers, posters, catalogues, and print materials for ${city} brands that turn ideas into eye-catching designs people can see, hold, and remember.`,
          serviceColumns: [
            {
              label: "MATERIALS",
              items: [
                "Brochures",
                "Flyers",
                "Posters",
                "Catalogues",
                "Leaflets",
                "Business Cards",
                "Banners & Standees",
                "Company Profiles",
                "Invitation Cards",
                "Product Sheets",
              ],
            },
            {
              label: "USE CASES",
              items: [
                "Events",
                "Retail",
                "Promotions",
                "Exhibitions",
                "Product Launches",
                "Corporate Branding",
                "Trade Shows",
                "In-Store Displays",
                "Marketing Campaigns",
                "Customer Communication",
              ],
            },
            {
              label: "GOALS",
              items: [
                "Grab Attention",
                "Improve Clarity",
                "Encourage Action",
                "Build Brand Recall",
                "Strengthen Brand Identity",
                "Highlight Key Information",
                "Communicate Offers Clearly",
                "Create Visual Consistency",
              ],
            },
          ],
        },
        context: {
          label: "LAYOUT DESIGN",
          title: "Print Designs That Catch The Eye At First Glance",
          overview: `We create clear, balanced layouts for ${city} brands that make every message easy to read and visually appealing. Each design follows the brand identity while keeping important information easy to find.`,
        },
        concept: {
          label: "PRINT MATERIALS",
          title: "Designs That Look Great on Paper, Too",
          overview: `We carefully refine colours, typography, spacing, and visual hierarchy for print designs in ${city}. Paper types, finishes, and printing methods are also considered to help achieve a polished final result.`,
        },
        creativeProcess: {
          eyebrow: "CREATIVE PROCESS",
          title: "Creative Ideas, Designed for Real-World Printing",
          description: `Every print design is planned around the required size, format, printing method, and intended use. This helps ${city} businesses get practical, well-prepared designs that are ready for production.`,
        },
        makingOf: {
          eyebrow: "OUTPUT",
          title: "From Design Files to Print-Ready Results",
          description: `We prepare print-ready files, check layouts, and review technical specifications before delivery. Our process helps ${city} brands move from approved designs to printing with greater clarity and fewer avoidable errors.`,
        },
        innovation: {
          eyebrow: "VISUAL",
          title: "Make Every Printed Piece Part of Your Brand Story",
          description: `Print materials take your brand beyond the screen. From brochures and posters to packaging and event collateral, we help ${city} businesses create consistent visual experiences across physical touchpoints.`,
        },
        credits: {
          heading: "CREDITS",
          title: "PRINT DESIGN TEAM",
          subtitle: `At Imazine Us, we handle layout development, print preparation, brand consistency, and production support to help businesses in ${city} bring their print ideas to life.`,
          columns: [
            [
              {
                title: "COLLATERAL",
                items: [
                  {
                    label: "Print",
                    names: [
                      "Brochures",
                      "Flyers",
                      "Posters",
                      "Catalogues",
                      "Leaflets",
                      "Business Cards",
                      "Banners & Standees",
                      "Company Profiles",
                      "Invitation Cards",
                      "Marketing Flyers",
                    ],
                  },
                  {
                    label: "Packaging",
                    names: [
                      "Labels",
                      "Product Inserts",
                      "Boxes",
                      "Product Sleeves",
                      "Packaging Artwork",
                      "Tags & Stickers",
                      "Packaging Layouts",
                      "Print Specifications",
                    ],
                  },
                ],
              },
              {
                title: "PREPRESS",
                items: [
                  {
                    label: "Files",
                    names: [
                      "Bleed",
                      "Crop Marks",
                      "Export Setup",
                      "Resolution Checks",
                      "Font Embedding",
                      "Image Quality Checks",
                      "File Format Setup",
                      "Print Size Verification",
                    ],
                  },
                  {
                    label: "Color",
                    names: [
                      "Proofing",
                      "CMYK Optimization",
                      "Spot Checks",
                      "Colour Consistency",
                      "Colour Profile Setup",
                      "Contrast Checks",
                      "Print Colour Corrections",
                    ],
                  },
                ],
              },
            ],
            [
              {
                title: "PRODUCTION",
                items: [
                  {
                    label: "Output",
                    names: [
                      "Vendor Files",
                      "Size Versions",
                      "Print-Ready PDFs",
                      "Final Artwork Files",
                      "Multiple Format Exports",
                      "Production Specifications",
                      "Print Layout Versions",
                    ],
                  },
                  {
                    label: "Delivery",
                    names: [
                      "Press Handoff",
                      "Timeline Coordination",
                      "Quality Check",
                      "Printer File Handoff",
                      "Production Follow-Up",
                      "Final File Verification",
                      "Delivery Coordination",
                    ],
                  },
                ],
              },
              {
                title: "FINALIZING",
                items: [
                  {
                    label: "Review",
                    names: [
                      "Accuracy",
                      "Alignment",
                      "Brand Fit",
                      "Spelling & Grammar Checks",
                      "Typography Review",
                      "Image Quality Review",
                      "Layout Consistency",
                      "Technical File Review",
                    ],
                  },
                  {
                    label: "Polish",
                    names: [
                      "Retouching",
                      "Cleanup",
                      "Final Approval",
                      "Colour Corrections",
                      "Spacing Adjustments",
                      "Image Enhancements",
                      "Artwork Refinement",
                      "Final Proof Review",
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

export default printDesignPageLocation;

const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const locationPages = Object.fromEntries(
  locations.map((city) => {
    const locationSlug = city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase();

    return [
      locationSlug,
      {
        label: city,
        hero: {
          title: `CONTENT CREATION SERVICES IN ${city.toUpperCase()}`,
          description: `Good Content Gets Seen, But Great Content Gets Remembered.\nWe create blogs, visuals, videos, and social media content for businesses in ${city} to help brands communicate clearly and stay consistent across platforms. Every piece is designed to reflect the brand voice, connect with the right audience, and support business goals.`,
          serviceColumns: [
            {
              label: "FORMATS",
              items: [
                "Blogs & Articles",
                "Reels & Short-Form Videos",
                "Carousels",
                "Social Media Graphics",
                "Stories",
                "Captions & Copy",
              ],
            },
            {
              label: "PURPOSE",
              items: [
                "Inform & Educate",
                "Engage Your Audience",
                "Build Brand Awareness",
                "Communicate Brand Value",
                "Encourage Enquiries",
                "Support Conversions",
              ],
            },
            {
              label: "OUTPUT",
              items: [
                "Monthly Content Plans",
                "Campaign Creatives",
                "Brand Storytelling",
                "Social Media Content",
                "Content for Multiple Platforms",
                "Creative Copy & Captions",
              ],
            },
          ],
        },
        context: {
          label: "PLANNING",
          title: "Good Content Starts with a Clear Plan.",
          overview: `We plan content around your brand voice and business goals. For businesses in ${city}, we define content pillars, tone, and visual direction to keep every post consistent with the brand identity.`,
          details:
            "This structured approach makes content creation and publishing easier while keeping every piece relevant, recognizable, and connected to your overall marketing strategy.",
        },
        concept: {
          label: "STORYT",
          title: "Because People Remember Stories, Not Just Posts.",
          overview: `We create cohesive content for brands in ${city}, where every visual, caption, and message works together. Each piece is designed to support a wider campaign rather than feel like a one-time post.`,
          details:
            "This approach keeps your messaging clear, your visuals consistent, and your brand story easier for your audience to remember.",
        },
        creativeProcess: {
          eyebrow: "CREATIVE PROCESS",
          title: "From Brainstorm to Brand Moment.",
          description: `We turn ideas into engaging content for businesses in ${city} across multiple formats. A single concept can be adapted into different creative assets, helping brands maintain a consistent presence without starting from scratch every time.`,
        },
        makingOf: {
          eyebrow: "CONTENT PRODUCTION",
          title: "From Raw Ideas to Ready-to-Publish Content.",
          description: `We turn creative ideas into ready-to-use content for ${city} businesses. From planning and writing to visual creation and editing, we organize the process to make content production smoother and publishing more efficient.`,
        },
        innovation: {
          eyebrow: "MULTI-FORMAT CONTENT",
          title: "From Reels to Blogs, Keep Your Story Going.",
          description: `We help ${city} brands make more of every content idea. A well-planned concept can become a reel, carousel, blog, or story sequence while keeping the core message consistent across platforms.`,
        },
        credits: {
          heading: "CREDITS",
          title: "Content Creation Team",
          subtitle: `Ideas Don't Create Themselves. We Do.\nBehind every strong brand story is a creative team. At Imazine Us, we bring ideas, copywriting, visuals, editing, and publishing together to create content for businesses targeting ${city}.`,
          columns: [
            [
              {
                title: "CONTENT",
                items: [
                  {
                    label: "Formats",
                    names: [
                      "Blogs & Articles",
                      "Reels & Short Videos",
                      "Carousels & Graphics",
                      "Social Media Posts",
                      "Stories & Campaign Creatives",
                    ],
                  },
                  {
                    label: "Voice",
                    names: [
                      "Brand Tone Guidelines",
                      "Captions & Headlines",
                      "Creative Hooks",
                      "Content Messaging",
                      "Calls to Action (CTAs)",
                    ],
                  },
                ],
              },
              {
                title: "CONTENT DISTRIBUTION",
                items: [
                  {
                    label: "Social",
                    names: [
                      "Instagram",
                      "Facebook",
                      "LinkedIn",
                      "Short-Form Video Content",
                      "Platform-Specific Content",
                    ],
                  },
                  {
                    label: "Publishing",
                    names: [
                      "Content Scheduling",
                      "Social Media Posting",
                      "Cross-Platform Publishing",
                      "Posting Calendar Management",
                      "Consistent Content Delivery",
                    ],
                  },
                ],
              },
            ],
            [
              {
                title: "CONTENT PLANNING",
                items: [
                  {
                    label: "Calendar",
                    names: [
                      "Monthly Content Plans",
                      "Content Topics & Ideas",
                      "Publishing Deadlines",
                      "Content Scheduling",
                      "Seasonal & Occasion-Based Content",
                    ],
                  },
                  {
                    label: "Story",
                    names: [
                      "Campaign Ideas",
                      "Creative Themes",
                      "Brand Narratives",
                      "Content Pillars",
                      "Audience-Focused Messaging",
                    ],
                  },
                ],
              },
              {
                title: "CONTENT PERFORMANCE",
                items: [
                  {
                    label: "Review",
                    names: [
                      "Engagement",
                      "Reach & Impressions",
                      "Clicks & Interactions",
                      "Audience Response",
                      "Content Performance Insights",
                    ],
                  },
                  {
                    label: "Optimize",
                    names: [
                      "Content Refinement",
                      "Creative Iterations",
                      "Content Quality Checks",
                      "Caption & Hook Improvements",
                      "Performance-Based Content Updates",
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

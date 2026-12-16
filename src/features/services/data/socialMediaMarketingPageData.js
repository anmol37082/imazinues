import locationPages from "./socialMediaMarketingPageLocation";

const socialMediaMarketingPageData = {
  serviceSlug: "best-social-media-marketing-agency",
  hero: {
    eyebrow: "SMM",
    breadcrumb: " / SOCIAL MEDIA MARKETING",
    title: "SOCIAL MEDIA MARKETING",
    description:
      "From content strategy to paid campaigns and community engagement, every action is designed to move your brand forward. Our shoots are designed to create high-impact content that performs on social media.",
    serviceColumns: [
      {
        label: "PLATFORMS",
        items: ["YouTube", "Facebook", "LinkedIn", "Instagram", "Pinterest"],
      },
      {
        label: "FOCUS",
        items: ["Content Strategy", "Paid Advertising", "Community Growth", "Brand Storytelling"],
      },
      {
        label: "FORMATS",
        items: ["Reels", "Stories", "Carousels", "UGC (User Generated Content)"],
      },
      {
        label: "SHOOTS",
        items: ["UGC Videos", "Model Shoots", "Product Shoots", "Brand Story Videos"],
      },
    ],
  },
  heroImage: {
    src: "/services/smm/example.webp",
    mobileSrc: "/services/smm/example-mobile.webp",
    alt: "Social media marketing service visual",
  },
  video: {
    src: "/ceativecontent/GIFanimation1.webm",
    fallbackSrc: "/ceativecontent/GIFanimation1.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Social media marketing showcase video",
  },
  scrollVideo: {
    src: "/services/smm/socialmediavideo1.mp4",
    fallbackSrc: "/ceativecontent/GIFanimation2.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Social media marketing scroll video",
  },
  autoPlayVideo: {
    src: "/modernlifestyle/galleryv1.webm",
    fallbackSrc: "/modernlifestyle/designcase1.mp4",
    poster: "/modernlifestyle/mainbanner1.webp",
    alt: "Social media marketing autoplay video",
  },
  autoPlayVideoAlt: {
    src: "/modernlifestyle/designcase2.mp4",
    fallbackSrc: null,
    poster: "/modernlifestyle/banner2.webp",
    alt: "Social media marketing alternate autoplay video",
  },
  scrollVideoAlt: {
    src: "/glamourandradiance/G&R-10.mp4",
    fallbackSrc: null,
    poster: "/glamourandradiance/G&R-02.webp",
    alt: "Social media marketing alternate scroll video",
  },
  locationSection: {
    title: "LOCATIONS",
    locations: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera bassi" ],
  },
  locationPages,
  context: {
    label: "STRATEGY",
    title: "Every strong brand starts with a clear strategy.",
    overview: "Built for consistency, designed for growth",
    details:
      "We define your brand voice, target audience, and content pillars so every post serves a purpose, whether it's awareness, engagement, or sales. From content planning to performance tracking, everything is aligned with long-term brand growth.",
    leftTopImage: "/services/smm/stetrgy1.webp",
    leftTopAlt: "Social media strategy visual one",
    leftBottomImage: "/services/smm/stetrgy3.webp",
    leftBottomAlt: "Social media strategy visual two",
  },
  concept: {
    label: "CONTENT DIRECTION",
    title: "Content that stops the scroll",
    overview:
      "In today’s fast-moving social feeds, attention matters. At Imazine Us we create content with strong hooks, premium visuals, and a mobile-first approach so every post grabs attention while staying true to your brand identity.",
    details: "The focus is always on clarity, creativity, and impact.",
    topImage: "/modernlifestyle/banner3.webp",
    topAlt: "Content direction visual one",
    bottomImage: "/modernlifestyle/mainbanner1.webp",
    bottomAlt: "Content direction visual two",
  },
  creativeProcess: {
    eyebrow: "CREATIVE PROCESS",
    title: "Ideas That Move, Visuals That Speak",
    description:
      "Our process blends modern design, short-form video storytelling, trend-driven editing, and AI-assisted visuals. The result is content that feels fresh, dynamic, and highly shareable across social platforms. Every idea is crafted to make your brand stand out.",
    src: "/services/smm/creaativeprocess.mp4",
    fallbackSrc: "/footervideo/footervideo1.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Social media marketing creative process video",
  },
  makingOf: {
    eyebrow: "CAMPAIGN EXECUTION",
    title: "Turning content into consistent growth",
    description:
      "We manage the complete social media workflow, from monthly content planning and creative production to scheduling and audience interaction, ensuring your brand stays active, consistent, and visible online. This helps turn content into real engagement and growth.",
  },
  innovation: {
    eyebrow: "PAID SOCIAL GROWTH",
    title: "Turning attention into customers",
    description:
      "Organic reach builds your brand presence, while paid ads boost growth faster. At Imazine Us, we design smart campaigns with strong creatives, the right audience targeting, and continuous optimization to deliver maximum visibility and real results.",
    src: "/modernlifestyle/mainbanner1.webp",
    alt: "Paid growth visual",
  },
  triptych: {
    videos: [
      {
        src: "/ceativecontent/GIFanimation1.webm",
        fallbackSrc: "/ceativecontent/GIFanimation1.mp4",
        poster: "/creativeagency/advideo.webp",
        alt: "Social media triptych visual one",
      },
      {
        src: "/modernlifestyle/galleryv1.webm",
        fallbackSrc: "/modernlifestyle/designcase1.mp4",
        poster: "/modernlifestyle/mainbanner1.webp",
        alt: "Social media triptych visual two",
      },
      {
        src: "/ceativecontent/GIFanimation3.webm",
        fallbackSrc: "/ceativecontent/GIFanimation3.mp4",
        poster: "/creativeagency/photovideoshoot.jpg.webp",
        alt: "Social media triptych visual three",
      },
    ],
  },
  credits: {
    heading: "CREDITS",
    title: "SOCIAL MEDIA MANAGEMENT TEAM",
    subtitle: "Handled completely by Imazine Us",
    columns: [
      [
        {
          title: "CONTENT",
          items: [
            {
              label: "POSTS",
              names: ["Feed Posts", "Stories", "Reels", "Carousels", "Videos"],
            },
            {
              label: "COPY",
              names: ["Hooks", "Captions", "CTAs", "Ad Copy", "Hashtags"],
            },
          ],
        },
      ],
      [
        {
          title: "PERFORMANCE",
          items: [
            {
              label: "REACH",
              names: ["Impressions", "Audience Growth", "Shares"],
            },
            {
              label: "ENGAGEMENT",
              names: ["Likes", "Comments", "Saves", "Profile Visits"],
            },
          ],
        },
        {
          title: "MANAGEMENT",
          items: [
            {
              label: "CALENDAR",
              names: ["Monthly Planning", "Scheduling", "Deadlines"],
            },
            {
              label: "COMMUNITY",
              names: ["Replies", "DM Handling", "Audience Engagement", "Comment Moderation"],
            },
          ],
        },
      ],
      [
        {
          title: "OPTIMIZATION",
          items: [
            {
              label: "TESTING",
              names: ["A/B Testing", "Creative Improvements", "Timing Analysis", "Trend Adaptation"],
            },
            {
              label: "REPORTS",
              names: ["Weekly Updates", "Performance Insights", "Growth Analysis", "Next Month Strategy"],
            },
          ],
        },
      ],
    ],
  },
};

export default socialMediaMarketingPageData;

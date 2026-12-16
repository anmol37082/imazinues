import locationPages from "./contentCreationPageLocation";

const contentCreationPageData = {
  serviceSlug: "best-content-creation-agency",
  hero: {
    eyebrow: "CONTENT",
    breadcrumb: " / CONTENT CREATION",
    title: "CONTENT CREATION",
    description:
      "We create blogs, visuals, videos, and social media content that help brands communicate clearly and stay consistent across platforms. Every piece of content is designed to support the brand voice and connect with the right audience.",
    serviceColumns: [
      {
        label: "FORMATS",
        items: ["Blogs", "Reels", "Carousels"],
      },
      {
        label: "PURPOSE",
        items: ["Inform", "Engage", "Convert"],
      },
      {
        label: "OUTPUT",
        items: ["Monthly Content", "Campaign Assets", "Brand Storytelling"],
      },
    ],
  },
  heroImage: {
    src: "/services/ICON-CARDS-4.webp",
    alt: "Content creation service visual",
  },
  video: {
    src: "/ceativecontent/GIFanimation3.webm",
    fallbackSrc: "/ceativecontent/GIFanimation3.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Content creation showcase video",
  },
  scrollVideo: {
    src: "/ceativecontent/GIFanimation2.webm",
    fallbackSrc: "/ceativecontent/GIFanimation2.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Content creation scroll video",
  },
  autoPlayVideo: {
    src: "/modernlifestyle/galleryv1.webm",
    fallbackSrc: "/modernlifestyle/designcase1.mp4",
    poster: "/modernlifestyle/mainbanner1.webp",
    alt: "Content creation autoplay video",
  },
  autoPlayVideoAlt: {
    src: "/modernlifestyle/designcase2.mp4",
    fallbackSrc: null,
    poster: "/modernlifestyle/banner2.webp",
    alt: "Content creation alternate autoplay video",
  },
  scrollVideoAlt: {
    src: "/glamourandradiance/G&R-10.mp4",
    fallbackSrc: null,
    poster: "/glamourandradiance/G&R-02.webp",
    alt: "Content creation alternate scroll video",
  },
  locationSection: {
    title: "LOCATIONS",
    locations: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"],
  },
  locationPages,
  context: {
    label: "PLANNING",
    title: "Good content starts with clear thinking.",
    overview:
      "Content is built around the brand voice. We define pillars, tone, and visual direction first so every piece of content stays recognizable and aligned with the brand identity.",
    details:
      "This planning makes publishing easier and keeps the output aligned with brand goals instead of feeling random or disconnected.",
    leftTopImage: "/modernlifestyle/banner1.webp",
    leftTopAlt: "Content planning visual one",
    leftBottomImage: "/modernlifestyle/banner2.webp",
    leftBottomAlt: "Content planning visual two",
  },
  concept: {
    label: "STORY",
    title: "Because people remember stories, not just posts.",
    overview:
      "We create assets that feel cohesive everywhere. Each piece of content is designed to fit within a wider campaign rather than existing as a one-off post.",
    details:
      "This approach keeps the visuals strong, messaging clear, and the overall brand presence more memorable.",
    topImage: "/modernlifestyle/banner3.webp",
    topAlt: "Content story visual one",
    bottomImage: "/modernlifestyle/mainbanner1.webp",
    bottomAlt: "Content story visual two",
  },
  creativeProcess: {
    eyebrow: "CREATIVE PROCESS",
    title: "One strong idea. Multiple creative outputs.",
    description:
      "Content is built to work across formats. A single idea is adapted and edited into multiple formats so the brand can continue publishing without constantly starting from scratch.",
    src: "/footervideo/footervideo.mp4",
    fallbackSrc: "/footervideo/footervideo1.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Content creation creative process video",
  },
  makingOf: {
    eyebrow: "PRODUCTION",
    title: "From raw ideas to ready-to-publish content.",
    description:
      "From ideas to ready-to-post assets. We organize production, edit the outputs, and package everything according to platform requirements so publishing becomes simple and efficient.",
  },
  innovation: {
    eyebrow: "MULTI-FORMAT",
    title: "One idea. Many ways to tell it.",
    description:
      "One idea can turn into many content versions. A well-planned concept can become a reel, a carousel, a blog, and a story sequence while maintaining the same core message.",
    src: "/modernlifestyle/mainbanner1.webp",
    alt: "Multi-format content visual",
  },
  triptych: {
    videos: [
      {
        src: "/ceativecontent/GIFanimation3.webm",
        fallbackSrc: "/ceativecontent/GIFanimation3.mp4",
        poster: "/creativeagency/advideo.webp",
        alt: "Content triptych visual one",
      },
      {
        src: "/modernlifestyle/galleryv1.webm",
        fallbackSrc: "/modernlifestyle/designcase1.mp4",
        poster: "/modernlifestyle/mainbanner1.webp",
        alt: "Content triptych visual two",
      },
      {
        src: "/ceativecontent/GIFanimation1.webm",
        fallbackSrc: "/ceativecontent/GIFanimation1.mp4",
        poster: "/creativeagency/photovideoshoot.jpg.webp",
        alt: "Content triptych visual three",
      },
    ],
  },
  credits: {
    heading: "CREDITS",
    title: "Content Creation Team",
    subtitle:
      "Behind every great brand story is a strong creative team. Ideas, copy, visuals, editing, and publishing handled by ImazineUs.",
    columns: [
      [
        {
          title: "CONTENT",
          items: [
            {
              label: "FORMATS",
              names: ["Blogs", "Reels", "Carousels"],
            },
            {
              label: "VOICE",
              names: ["Tone Guide", "Captions", "Hooks"],
            },
          ],
        },
        {
          title: "PLANNING",
          items: [
            {
              label: "CALENDAR",
              names: ["Monthly Plan", "Topics", "Deadlines"],
            },
            {
              label: "STORY",
              names: ["Campaign Ideas", "Themes", "Narratives"],
            },
          ],
        },
      ],
      [
        {
          title: "DISTRIBUTION",
          items: [
            {
              label: "SOCIAL",
              names: ["Instagram", "LinkedIn", "Short-Form Content"],
            },
            {
              label: "PUBLISHING",
              names: ["Scheduling", "Posting", "Cross-Posting"],
            },
          ],
        },
        {
          title: "MEASUREMENT",
          items: [
            {
              label: "REVIEW",
              names: ["Engagement", "Reach", "Clicks"],
            },
            {
              label: "OPTIMIZE",
              names: ["Refinement", "Iteration", "Content QA"],
            },
          ],
        },
      ],
    ],
  },
};

export default contentCreationPageData;


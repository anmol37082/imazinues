import locationPages from "./brandGuidelinesPageLocation";

const brandGuidelinesPageData = {
  serviceSlug: "best-brand-guidelines-agency",
  hero: {
    eyebrow: "BRAND",
    breadcrumb: " / BRAND GUIDELINES",
    title: "BRAND GUIDELINES",
    description:
      "We create clear brand rules for logos, colors, typography, and tone so every team member keeps the identity consistent across every platform and campaign.",
    serviceColumns: [
      {
        label: "ELEMENTS",
        items: ["Logo", "Colors", "Typography"],
      },
      {
        label: "USAGE",
        items: ["Digital", "Print", "Marketing"],
      },
      {
        label: "BENEFIT",
        items: ["Consistency", "Recognition", "Trust"],
      },
    ],
  },
  heroImage: {
    src: "/creativeagency/BrandGuidelines.webp",
    alt: "Brand guidelines service visual",
  },
  video: {
    src: "/ceativecontent/GIFanimation1.webm",
    fallbackSrc: "/ceativecontent/GIFanimation1.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Brand guidelines showcase video",
  },
  scrollVideo: {
    src: "/ceativecontent/GIFanimation2.webm",
    fallbackSrc: "/ceativecontent/GIFanimation2.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Brand guidelines scroll video",
  },
  autoPlayVideo: {
    src: "/modernlifestyle/galleryv1.webm",
    fallbackSrc: "/modernlifestyle/designcase1.mp4",
    poster: "/modernlifestyle/mainbanner1.webp",
    alt: "Brand guidelines autoplay video",
  },
  autoPlayVideoAlt: {
    src: "/modernlifestyle/designcase2.mp4",
    fallbackSrc: null,
    poster: "/modernlifestyle/banner2.webp",
    alt: "Brand guidelines alternate autoplay video",
  },
  scrollVideoAlt: {
    src: "/glamourandradiance/G&R-10.mp4",
    fallbackSrc: null,
    poster: "/glamourandradiance/G&R-02.webp",
    alt: "Brand guidelines alternate scroll video",
  },
  locationSection: {
    title: "LOCATIONS",
    locations: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"],
  },
  locationPages,
  context: {
    label: "SYSTEM",
    title: "The foundation that keeps your brand consistent",
    overview:
      "A strong brand is not just about design, it is about clarity and structure.",
    details:
      "We define how the brand behaves visually and verbally so every asset feels aligned across teams. This system helps teams create faster while protecting the identity as the brand grows.",
    leftTopImage: "/modernlifestyle/banner1.webp",
    leftTopAlt: "Brand system visual one",
    leftBottomImage: "/modernlifestyle/banner2.webp",
    leftBottomAlt: "Brand system visual two",
  },
  concept: {
    label: "IDENTITY",
    title: "Clear rules that turn design into a recognizable brand",
    overview:
      "Consistency builds recognition, and recognition builds trust.",
    details:
      "The guide is designed to stay simple, practical, and easy to follow. Clear examples and structured layouts make implementation faster for every team member.",
    topImage: "/modernlifestyle/banner3.webp",
    topAlt: "Brand identity visual one",
    bottomImage: "/modernlifestyle/mainbanner1.webp",
    bottomAlt: "Brand identity visual two",
  },
  creativeProcess: {
    eyebrow: "CREATIVE PROCESS",
    title: "From brand thinking to real-world application",
    description:
      "A brand becomes powerful when its rules are easy to apply everywhere. We transform the brand strategy into visual systems that teams can use daily. This makes it easier to maintain consistency across social media, websites, and marketing assets.",
    src: "/footervideo/footervideo.mp4",
    fallbackSrc: "/footervideo/footervideo1.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Brand guidelines creative process video",
  },
  makingOf: {
    eyebrow: "GUIDE",
    title: "One brand guide for every design decision",
    description:
      "A clear reference system helps teams stay aligned even as the brand scales. From internal teams to external partners, the same guidelines guide every asset. This ensures every visual and message reflects the same brand identity.",
  },
  innovation: {
    eyebrow: "CONSISTENCY",
    title: "When every touchpoint looks and feels like one brand",
    description:
      "Consistency is what turns design into identity. This system keeps social media, packaging, websites, and marketing materials visually connected. The result is a brand that feels unified wherever people experience it.",
    src: "/modernlifestyle/mainbanner1.webp",
    alt: "Brand consistency visual",
  },
  triptych: {
    videos: [
      {
        src: "/ceativecontent/GIFanimation1.webm",
        fallbackSrc: "/ceativecontent/GIFanimation1.mp4",
        poster: "/creativeagency/advideo.webp",
        alt: "Brand triptych visual one",
      },
      {
        src: "/modernlifestyle/galleryv1.webm",
        fallbackSrc: "/modernlifestyle/designcase1.mp4",
        poster: "/modernlifestyle/mainbanner1.webp",
        alt: "Brand triptych visual two",
      },
      {
        src: "/ceativecontent/GIFanimation3.webm",
        fallbackSrc: "/ceativecontent/GIFanimation3.mp4",
        poster: "/creativeagency/photovideoshoot.jpg.webp",
        alt: "Brand triptych visual three",
      },
    ],
  },
  credits: {
    heading: "CREDITS",
    title: "Brand Guidelines Team",
    subtitle: "Identity systems, brand frameworks, and rollout support handled by Imazine Us.",
    columns: [
      [
        {
          title: "IDENTITY",
          items: [
            {
              label: "LOGO",
              names: ["Master logo", "Alternate lockups", "Clear space"],
            },
            {
              label: "TYPE",
              names: ["Primary font", "Secondary font", "Hierarchy"],
            },
          ],
        },
        {
          title: "ROLLOUT",
          items: [
            {
              label: "ASSETS",
              names: ["Brand deck", "Social kit", "Guideline PDF"],
            },
            {
              label: "HANDOFF",
              names: ["Team training", "File delivery", "Usage notes"],
            },
          ],
        },
      ],
      [
        {
          title: "SYSTEM",
          items: [
            {
              label: "COLOR",
              names: ["Core palette", "Accent tones", "Contrast rules"],
            },
            {
              label: "LAYOUT",
              names: ["Grid rules", "Spacing", "Templates"],
            },
          ],
        },
        {
          title: "MAINTENANCE",
          items: [
            {
              label: "UPDATES",
              names: ["Version control", "Asset refresh", "Consistency checks"],
            },
            {
              label: "SUPPORT",
              names: ["Brand QA", "Rollout help", "Ongoing review"],
            },
          ],
        },
      ],
    ],
  },
};

export default brandGuidelinesPageData;

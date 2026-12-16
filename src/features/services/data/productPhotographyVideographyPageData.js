import locationPages from "./productPhotographyVideographyPageLocation";

const productPhotographyVideographyPageData = {
  serviceSlug: "best-product-photography-videography-agency",
  hero: {
    eyebrow: "PHOTO",
    breadcrumb: " / PRODUCT PHOTOGRAPHY & VIDEOGRAPHY",
    title: "PRODUCT PHOTOGRAPHY & VIDEOGRAPHY",
    description:
      "We create premium product visuals and motion content that highlight detail, quality, and brand personality in a way that attracts attention and builds trust.",
    serviceColumns: [
      {
        label: "OUTPUTS",
        items: ["Product photos", "Short videos", "Model content"],
      },
      {
        label: "USE",
        items: ["E-commerce", "Social media", "Ads"],
      },
      {
        label: "VALUE",
        items: ["Trust", "Attention", "Sales"],
      },
    ],
  },
  heroImage: {
    src: "/services/ICON-CARDS-8.webp",
    alt: "Product photography and videography service visual",
  },
  video: {
    src: "/ceativecontent/GIFanimation2.webm",
    fallbackSrc: "/ceativecontent/GIFanimation2.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Product photography showcase video",
  },
  scrollVideo: {
    src: "/ceativecontent/GIFanimation3.webm",
    fallbackSrc: "/ceativecontent/GIFanimation3.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Product photography scroll video",
  },
  autoPlayVideo: {
    src: "/modernlifestyle/galleryv1.webm",
    fallbackSrc: "/modernlifestyle/designcase1.mp4",
    poster: "/modernlifestyle/mainbanner1.webp",
    alt: "Product photography autoplay video",
  },
  autoPlayVideoAlt: {
    src: "/modernlifestyle/designcase2.mp4",
    fallbackSrc: null,
    poster: "/modernlifestyle/banner2.webp",
    alt: "Product photography alternate autoplay video",
  },
  scrollVideoAlt: {
    src: "/glamourandradiance/G&R-10.mp4",
    fallbackSrc: null,
    poster: "/glamourandradiance/G&R-02.webp",
    alt: "Product photography alternate scroll video",
  },
  locationSection: {
    title: "LOCATIONS",
    locations: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"],
  },
  locationPages,
  context: {
    label: "SHOOT",
    title: "Where Lighting, Angles, and Story Come Together",
    overview:
      "Every shoot is planned around the product story, lighting setup, framing, and final platform use before the camera starts rolling.",
    details:
      "This preparation helps create content that works perfectly across e-commerce listings, social media feeds, and ad campaigns.",
    leftTopImage: "/modernlifestyle/banner1.webp",
    leftTopAlt: "Product shoot visual one",
    leftBottomImage: "/modernlifestyle/banner2.webp",
    leftBottomAlt: "Product shoot visual two",
  },
  concept: {
    label: "DETAIL",
    title: "Beautiful visuals with clear product story",
    overview:
      "Great product visuals should feel cinematic but still explain the product instantly.",
    details:
      "We balance aesthetic appeal with clarity so customers can quickly understand quality, texture, and value.",
    topImage: "/modernlifestyle/banner3.webp",
    topAlt: "Product detail visual one",
    bottomImage: "/modernlifestyle/mainbanner1.webp",
    bottomAlt: "Product detail visual two",
  },
  creativeProcess: {
    eyebrow: "CREATIVE PROCESS",
    title: "Designed to Capture Attention and Drive Sales",
    description:
      "From concept planning to post-production, every step is aligned with how the content will perform in ads, product pages, and social media. This approach keeps the visuals premium while maintaining strong conversion value.",
    src: "/footervideo/footervideo.mp4",
    fallbackSrc: "/footervideo/footervideo1.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Product photography creative process video",
  },
  makingOf: {
    eyebrow: "POST",
    title: "Polished Edits That Make Every Frame Count",
    description:
      "After the shoot, visuals are refined through color grading, retouching, and motion editing so they feel polished and brand-ready. The final assets are exported in formats optimized for websites, marketplaces, ads, and social platforms.",
  },
  innovation: {
    eyebrow: "STORYTELLING",
    title: "Because Every Product Has a Story to Tell",
    description:
      "Strong product visuals communicate lifestyle, context, and brand emotion in a single frame. This helps customers connect faster and imagine the product in their everyday life.",
    src: "/modernlifestyle/mainbanner1.webp",
    alt: "Product storytelling visual",
  },
  triptych: {
    videos: [
      {
        src: "/ceativecontent/GIFanimation2.webm",
        fallbackSrc: "/ceativecontent/GIFanimation2.mp4",
        poster: "/creativeagency/advideo.webp",
        alt: "Product triptych visual one",
      },
      {
        src: "/modernlifestyle/galleryv1.webm",
        fallbackSrc: "/modernlifestyle/designcase1.mp4",
        poster: "/modernlifestyle/mainbanner1.webp",
        alt: "Product triptych visual two",
      },
      {
        src: "/ceativecontent/GIFanimation3.webm",
        fallbackSrc: "/ceativecontent/GIFanimation3.mp4",
        poster: "/creativeagency/photovideoshoot.jpg.webp",
        alt: "Product triptych visual three",
      },
    ],
  },
  credits: {
    heading: "CREDITS",
    title: "Photo & Video Team",
    subtitle:
      "Shoot planning, lighting setup, creative direction, editing, and final deliverables handled by Imazine Us.",
    columns: [
      [
        {
          title: "SHOOT",
          items: [
            {
              label: "LIGHTING",
              names: ["Setup", "Mood", "Exposure"],
            },
            {
              label: "STYLING",
              names: ["Props", "Background", "Composition"],
            },
          ],
        },
        {
          title: "CAPTURE",
          items: [
            {
              label: "PHOTO",
              names: ["Product frames", "Detail shots", "Campaign stills"],
            },
            {
              label: "VIDEO",
              names: ["Motion shots", "Cutaways", "Loop videos"],
            },
          ],
        },
      ],
      [
        {
          title: "POST",
          items: [
            {
              label: "EDITING",
              names: ["Color grading", "Retouching", "Motion trim"],
            },
            {
              label: "EXPORTS",
              names: ["Web", "Social", "Marketplace"],
            },
          ],
        },
        {
          title: "DELIVERABLES",
          items: [
            {
              label: "USE CASES",
              names: ["E-commerce", "Advertisements", "Organic content"],
            },
            {
              label: "FINAL SET",
              names: ["Selected picks", "Approved edits", "Delivery package"],
            },
          ],
        },
      ],
    ],
  },
};

export default productPhotographyVideographyPageData;


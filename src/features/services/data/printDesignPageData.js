import locationPages from "./printDesignPageLocation";

const printDesignPageData = {
  serviceSlug: "best-print-design-agency",
  hero: {
    eyebrow: "PRINT",
    breadcrumb: " / PRINT DESIGN",
    title: "PRINT DESIGN",
    description:
      "We design brochures, flyers, posters, catalogues, and print collateral that turn brand ideas into physical experiences people can see, hold, and remember.",
    serviceColumns: [
      {
        label: "MATERIALS",
        items: ["Brochures", "Flyers", "Posters", "Catalogues", "Leaflets"],
      },
      {
        label: "USE CASE",
        items: ["Events", "Retail", "Promotions", "Exhibitions"],
      },
      {
        label: "GOAL",
        items: ["Attention", "Clarity", "Action", "Brand Recall"],
      },
    ],
  },
  heroImage: {
    src: "/services/ICON-CARDS-7.webp",
    alt: "Print design service visual",
  },
  video: {
    src: "/ceativecontent/GIFanimation3.webm",
    fallbackSrc: "/ceativecontent/GIFanimation3.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Print design showcase video",
  },
  scrollVideo: {
    src: "/ceativecontent/GIFanimation1.webm",
    fallbackSrc: "/ceativecontent/GIFanimation1.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Print design scroll video",
  },
  autoPlayVideo: {
    src: "/modernlifestyle/galleryv1.webm",
    fallbackSrc: "/modernlifestyle/designcase1.mp4",
    poster: "/modernlifestyle/mainbanner1.webp",
    alt: "Print design autoplay video",
  },
  autoPlayVideoAlt: {
    src: "/modernlifestyle/designcase2.mp4",
    fallbackSrc: null,
    poster: "/modernlifestyle/banner2.webp",
    alt: "Print design alternate autoplay video",
  },
  scrollVideoAlt: {
    src: "/glamourandradiance/G&R-10.mp4",
    fallbackSrc: null,
    poster: "/glamourandradiance/G&R-02.webp",
    alt: "Print design alternate scroll video",
  },
  locationSection: {
    title: "LOCATIONS",
    locations: ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"],
  },
  locationPages,
  context: {
    label: "LAYOUT",
    title: "Print designs that capture attention in seconds",
    overview:
      "We structure layouts so the message stays clear, readable, and visually strong while still feeling premium and aligned with the brand identity.",
    details:
      "That balance helps the printed piece work effectively, whether it is displayed at an event, placed in a store, or handed directly to customers.",
    leftTopImage: "/modernlifestyle/banner1.webp",
    leftTopAlt: "Print layout visual one",
    leftBottomImage: "/modernlifestyle/banner2.webp",
    leftBottomAlt: "Print layout visual two",
  },
  concept: {
    label: "MATERIAL",
    title: "Designs that look as good on paper as on screen",
    overview:
      "Colours, spacing, typography, and visual hierarchy are refined carefully so the final print output stays crisp and professional.",
    details:
      "We also consider paper types, finishes, and printing methods so the final product feels premium and durable.",
    topImage: "/modernlifestyle/banner3.webp",
    topAlt: "Print material visual one",
    bottomImage: "/modernlifestyle/mainbanner1.webp",
    bottomAlt: "Print material visual two",
  },
  creativeProcess: {
    eyebrow: "CREATIVE PROCESS",
    title: "Print designs built with production in mind",
    description:
      "Every layout is created while considering printing requirements, formats, and real-world usability. This approach keeps the final design practical, polished, and ready for production without quality loss.",
    src: "/footervideo/footervideo.mp4",
    fallbackSrc: "/footervideo/footervideo1.mp4",
    poster: "/creativeagency/advideo.webp",
    alt: "Print design creative process video",
  },
  makingOf: {
    eyebrow: "OUTPUT",
    title: "Ready for print, distribution, and display",
    description:
      "We prepare production-ready files, finalize layouts, and review technical specifications so the printing process stays smooth and efficient. The result is a print asset that looks sharp, professional, and effective in physical environments.",
  },
  innovation: {
    eyebrow: "VISUAL",
    title: "When paper becomes part of the brand experience",
    description:
      "Print materials extend the brand beyond screens into real-world touchpoints. From brochures and posters to event collateral, every design strengthens brand recall and builds a stronger connection with the audience.",
    src: "/modernlifestyle/mainbanner1.webp",
    alt: "Print visual",
  },
  triptych: {
    videos: [
      {
        src: "/ceativecontent/GIFanimation3.webm",
        fallbackSrc: "/ceativecontent/GIFanimation3.mp4",
        poster: "/creativeagency/advideo.webp",
        alt: "Print triptych visual one",
      },
      {
        src: "/modernlifestyle/galleryv1.webm",
        fallbackSrc: "/modernlifestyle/designcase1.mp4",
        poster: "/modernlifestyle/mainbanner1.webp",
        alt: "Print triptych visual two",
      },
      {
        src: "/ceativecontent/GIFanimation1.webm",
        fallbackSrc: "/ceativecontent/GIFanimation1.mp4",
        poster: "/creativeagency/photovideoshoot.jpg.webp",
        alt: "Print triptych visual three",
      },
    ],
  },
  credits: {
    heading: "CREDITS",
    title: "Print Design Team",
    subtitle:
      "Layout development, print preparation, brand consistency, and final production support are handled by Imazine Us.",
    columns: [
      [
        {
          title: "COLLATERAL",
          items: [
            {
              label: "PRINT",
              names: ["Brochures", "Flyers", "Posters", "Catalogues"],
            },
            {
              label: "PACKAGING",
              names: ["Labels", "Product inserts", "Boxes"],
            },
          ],
        },
        {
          title: "PRODUCTION",
          items: [
            {
              label: "OUTPUT",
              names: ["Vendor files", "Size versions", "Print-ready PDFs"],
            },
            {
              label: "DELIVERY",
              names: ["Press handoff", "Timeline coordination", "Quality check"],
            },
          ],
        },
      ],
      [
        {
          title: "PREPRESS",
          items: [
            {
              label: "FILES",
              names: ["Bleed", "Crop marks", "Export setup"],
            },
            {
              label: "COLOR",
              names: ["Proofing", "CMYK optimization", "Spot checks"],
            },
          ],
        },
        {
          title: "FINALIZING",
          items: [
            {
              label: "REVIEW",
              names: ["Accuracy", "Alignment", "Brand fit"],
            },
            {
              label: "POLISH",
              names: ["Retouching", "Cleanup", "Final approval"],
            },
          ],
        },
      ],
    ],
  },
};

export default printDesignPageData;

const locations = ["Chandigarh", "Mohali", "Panchkula", "Zirakpur", "Dera Bassi"];

const socialMediaMarketingPageLocation = Object.fromEntries(
  locations.map((city) => {
    return [
      city === "Dera Bassi" ? "dera-bassi" : city.toLowerCase(),
      {
        label: city,
        hero: {
          title: `SOCIAL MEDIA MARKETING IN ${city.toUpperCase()}`,
          description: `Your Brand. Your Voice. Your Social Presence.\nImazine US helps ${city} businesses turn social media into a consistent brand presence with strategic planning, creative content, social media management, and paid campaigns across the platforms their audiences use.`,
          serviceColumns: [
            { label: "PLATFORMS", items: ["YouTube", "Facebook", "LinkedIn", "Instagram", "Pinterest", "Google Business Profile"] },
            { label: "SERVICES", items: ["Paid Campaigns", "Content Creation", "Content Planning", "Creative Production", "Social Media Management"] },
            { label: "CONTENT", items: ["Reels", "Stories", "Graphics", "Captions", "Product Content", "Short-Form Videos", "Campaign Creatives", "Promotional Content", "Educational Content"] },
            { label: "FOCUS", items: ["Engagement", "Audience Reach", "Brand Awareness", "Brand Communication", "Consistent Presence", "Qualified Enquiries", "Content Performance"] },
          ],
        },
        context: {
          label: "A SOCIAL MEDIA PLAN THAT STARTS WITH YOUR BRAND",
          title: "Posting every day is not the strategy.",
          overview: "Knowing what to say, where to say it, and who you are saying it to is.\nAt Imazine US, we understand your business, audience, and goals before shaping your social media direction for " + city + ".",
          details: "We build platform-specific content, a consistent brand voice, and a realistic publishing calendar, then use regular performance reviews to understand what connects with your audience and refine the strategy.",
        },
        concept: {
          label: "CONTENT CREATION",
          title: "Make your brand worth the scroll.",
          overview: "Your audience is scrolling fast. Your content needs to make them pause.\nFrom polished brand graphics to short-form videos, every creative feels recognisable, relevant, and aligned with your brand.",
          details: "Our team creates reels, graphics, stories, captions, branded posts, and campaign creatives that clearly communicate your offering and encourage engagement.",
        },
        creativeProcess: {
          eyebrow: "OUR CREATIVE PROCESS",
          title: "Behind every good post is a process.",
          description: "Imazine US brings planning, design, copywriting, and short-form video together to create content made for the way people consume social media.\nFrom Instagram and Facebook to Pinterest, YouTube Shorts, LinkedIn, and Google Business Profile, we adapt the content to the platform while keeping your brand communication consistent.",
        },
        makingOf: {
          eyebrow: "SOCIAL MEDIA MANAGEMENT",
          title: "You Focus on Your Business. We Keep Your Socials Moving.",
          description: "Consistency matters when you're building a brand online.\nFrom monthly content calendars and creative production to scheduling and community responses, our " + city + " social media management service keeps your channels active and your communication consistent.\nWe manage your selected platforms with planned content, regular publishing, and a clear social media direction.",
        },
        innovation: {
          eyebrow: "PAID SOCIAL CAMPAIGNS",
          title: "More reach, more relevant audiences",
          description: "When a campaign needs additional reach, Imazine US can pair strong creative with audience targeting and ongoing optimisation.\nWe monitor campaign performance and user results to understand what resonates and use those insights to guide the next steps for your " + city + " business.",
        },
        credits: {
          heading: "What we do",
          title: `Your ${city} Social Media Team`,
          subtitle: "We bring strategy, content, creativity, and campaign support together to build a consistent social media presence for your brand.",
          columns: [
            [{ title: "Content Creation", items: [{ label: "", names: ["Social Media Posts", "Reels & Stories", "Captions & Hashtags", "Branded Graphics", "Campaign Creatives"] }] }],
            [{ title: "Management", items: [{ label: "", names: ["Content Calendars", "Content Scheduling", "Community Engagement", "Paid Campaigns", "Campaign Insights"] }] }],
          ],
        },
      },
    ];
  })
);

export default socialMediaMarketingPageLocation;

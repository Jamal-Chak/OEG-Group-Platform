export type Business = {
  name: string;
  category: string;
  route: string;
  theme: "engine" | "capital" | "studio";
  summary: string;
  description: string;
  focus: string[];
  purpose: string;
};

export const businesses: Business[] = [
  {
    name: "TwineEngine",
    category: "Software engineering & digital solutions",
    route: "/businesses/twineengine",
    theme: "engine",
    summary:
      "Software engineering, IT consulting and digital solutions for organizations ready to move forward.",
    description:
      "TwineEngine is the group's software engineering and digital solutions brand, focused on helping businesses build useful technology and improve the way work gets done.",
    focus: [
      "Custom software development",
      "Website development",
      "Web applications",
      "Mobile applications",
      "Business process automation",
      "IT consulting",
      "Digital transformation",
      "Technology solutions for businesses",
    ],
    purpose:
      "Bring practical engineering and digital thinking to business challenges, from improving operations to creating new digital products.",
  },
  {
    name: "TwineCapital",
    category: "Financial technology",
    route: "/businesses/twinecapital",
    theme: "capital",
    summary:
      "Fintech, accounting software and financial intelligence designed to bring greater clarity to business.",
    description:
      "TwineCapital is the group's financial technology and accounting software initiative, exploring more connected and intelligent ways to manage business finances.",
    focus: [
      "Accounting and financial management",
      "Financial intelligence",
      "Financial reporting",
      "Business financial workflows",
      "Small-business financial operations",
      "Multi-entity financial management",
    ],
    purpose:
      "Explore a more intelligent financial operating system that brings useful financial tools and insight closer together.",
  },
  {
    name: "OEG Creative Studio",
    category: "Advertising & Creative Studio",
    route: "/businesses/creative-studio",
    theme: "studio",
    summary:
      "Where business gets creative. High-impact advertising, promotional campaigns, social media content and brand storytelling.",
    description:
      "OEG Creative Studio is the group's advertising and creative studio division, bringing vivid imagination, bold visual campaigns, and sharp commercial storytelling to modern businesses.",
    focus: [
      "Creative advertising & campaign design",
      "Promotional videos & reels",
      "Product advertising & visual content",
      "Social media content creation",
      "Brand identity & collateral design",
      "Digital marketing creative assets",
      "Creative direction & storytelling",
      "Commercial brand campaigns",
    ],
    purpose:
      "Bridge serious business capability with expressive, high-converting creative work — giving brands the bold ideas and polished content they need to stand out.",
  },
];

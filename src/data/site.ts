export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/share/18hTgkmJuE/",
  },
] as const;

export const SOFTWARES = [
  { label: "Figma", abbr: "Fi" },
  { label: "Canva", abbr: "Ca" },
  { label: "CapCut", abbr: "Cc" },
  { label: "Lightroom", abbr: "Lr" },
  { label: "Motion.so", abbr: "Mo" },
  { label: "ChatGPT", abbr: "Gp" },
  { label: "Claude", abbr: "Cl" },
] as const;

export const CONTACT = {
  title: "Contact",
  description: "Hiring for a role, or have a project in mind? Send me a few details and I’ll get back to you.",
  phone: "+639496208191",
  phoneDisplay: "+63 949 620 8191",
  phoneHref: "tel:+639496208191",
  email: "genedalida07@gmail.com",
  emailHref: "https://mail.google.com/mail/?view=cm&fs=1&to=genedalida07%40gmail.com",
  location: "Batangas, Philippines",
} as const;

export const HERO = {
  eyebrow: "Visual Designer & Content Creator",
  location: "Batangas, Philippines",
  headline: ["I design and run", "social content for brands."] as const,
  description:
    "I plan it, design it, edit it, and publish it: social campaigns, short-form video, menus, and email. I currently manage content for three brands in the Philippines.",
  availability: "Open to full-time and freelance work",
} as const;

// ---------------------------------------------------------------------------
// Experience — edit roles, dates, and highlights here.
// `caseStudy` links an entry to /projects/<slug>.
// ---------------------------------------------------------------------------

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: readonly string[];
  caseStudy?: string;
}

export const EXPERIENCE: readonly ExperienceEntry[] = [
  {
    company: "SolarWorks PH",
    role: "Social Media Manager & Content Creator",
    period: "2026 — Present",
    summary:
      "Run the brand's social presence end to end — content planning, campaign creative, warranty and product education, customer testimonials, and short-form video.",
    highlights: ["Content strategy", "Campaign design", "Reels & testimonials", "Creative direction"],
    caseStudy: "solarworks-ph",
  },
  {
    company: "Rendezvous Cafe",
    role: "Social Media Manager & Content Creator",
    period: "2026 — Present",
    summary:
      "Own the café's visual voice across product launches, a numbered signature drink series, seasonal campaigns, menu films, and a mobile ordering concept.",
    highlights: ["Product campaigns", "Seasonal promotions", "Menu films", "App concept"],
    caseStudy: "rendezvous-cafe",
  },
  {
    company: "Fifth Ave Dogs",
    role: "Social Media & Content Creator",
    period: "2026 — Present",
    summary:
      "Create menu boards, food reels, and promotional content that carry a bold, New York-inspired brand personality.",
    highlights: ["Menu design", "Food video", "Promotional content"],
    caseStudy: "fifth-ave-dogs",
  },
  {
    company: "Independent",
    role: "Freelance Visual Designer",
    period: "Ongoing",
    location: "Batangas, Philippines",
    summary:
      "Partner with small businesses on social content, email design, and visual identity — from first concept to final export.",
    highlights: ["Visual design", "Email design", "Brand identity"],
  },
];

// ---------------------------------------------------------------------------
// Résumé (/resume). Experience, skills, and tools are shared with the home page.
// ---------------------------------------------------------------------------

export const RESUME_SUMMARY =
  "Visual designer and content creator who runs social media end to end: content planning, campaign design, short-form video, and publishing. Currently managing content for a solar installer, a café, and a food brand.";

export interface EducationEntry {
  credential: string;
  school: string;
  period: string;
}

/** Add school or training here. The résumé section is hidden while empty. */
export const EDUCATION: readonly EducationEntry[] = [];

// ---------------------------------------------------------------------------
// Skills. `category` links a card to its tab in "Work by category";
// null links to the case studies instead.
// ---------------------------------------------------------------------------

export const SKILLS = [
  {
    title: "Social Media Management",
    description:
      "Content planning, publishing, and consistent brand communication across Facebook and Instagram.",
    category: null,
  },
  {
    title: "Campaign Design",
    description:
      "Product, seasonal, and educational posts with a clear message and a consistent brand look.",
    category: "social",
  },
  {
    title: "Video & Reels",
    description:
      "Reels, menu films, customer testimonials, and cinematic edits, in vertical and landscape formats.",
    category: "video",
  },
  {
    title: "Menu Design",
    description: "Menu boards organised so customers can find items, add-ons, and prices quickly.",
    category: "menu",
  },
  {
    title: "Email Design",
    description: "Launch announcements, promotions, and welcome emails that match the brand.",
    category: "email",
  },
  {
    title: "UI Design in Figma",
    description: "Mobile screens and ordering flows with attention to hierarchy and usability.",
    category: "app",
  },
] as const;

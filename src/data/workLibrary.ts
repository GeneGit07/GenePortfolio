import { RATIO, type SocialAsset } from "./gallery";
import { socialProjects } from "./social";
import { emailDesigns } from "./emailDesigns";

// ---------------------------------------------------------------------------
// Work by category. Regroups the case-study assets by discipline, so visitors
// can check one skill at a time. Add work in social.ts / emailDesigns.ts and it
// appears here automatically.
// ---------------------------------------------------------------------------

export type WorkCategoryId = "social" | "video" | "menu" | "email" | "app";

export interface WorkCategory {
  id: WorkCategoryId;
  label: string;
  description: string;
  assets: SocialAsset[];
  /** Case studies that contain this kind of work. */
  projects: { slug: string; title: string }[];
}

const MENU_SECTION_ID = "menu-design";

function categoryOf(sectionId: string, asset: SocialAsset): WorkCategoryId {
  if (asset.kind === "video") return "video";
  if (asset.kind === "screen") return "app";
  return sectionId === MENU_SECTION_ID ? "menu" : "social";
}

/** Alternate between brands so the first row shows range, not one client. */
function interleave<T>(groups: T[][]): T[] {
  const longest = Math.max(0, ...groups.map((group) => group.length));
  return Array.from({ length: longest }, (_, i) =>
    groups.flatMap((group) => (i < group.length ? [group[i]] : [])),
  ).flat();
}

function fromCaseStudies(id: WorkCategoryId): Pick<WorkCategory, "assets" | "projects"> {
  const groups = socialProjects.map((project) => ({
    project,
    assets: project.sections.flatMap((section) =>
      section.assets
        .filter((asset) => categoryOf(section.id, asset) === id)
        .map((asset) => ({
          ...asset,
          caption: `${project.title} — ${asset.caption ?? section.title}`,
        })),
    ),
  }));

  return {
    assets: interleave(groups.map((group) => group.assets)),
    projects: groups
      .filter((group) => group.assets.length > 0)
      .map(({ project }) => ({ slug: project.slug, title: project.title })),
  };
}

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: "social",
    label: "Social campaigns",
    description: "Product, seasonal, educational, and testimonial posts for Facebook and Instagram.",
    ...fromCaseStudies("social"),
  },
  {
    id: "video",
    label: "Video & reels",
    description: "Vertical reels, menu films, explainers, and customer testimonials.",
    ...fromCaseStudies("video"),
  },
  {
    id: "menu",
    label: "Menu design",
    description: "Menu boards that make the range, add-ons, and prices easy to read.",
    ...fromCaseStudies("menu"),
  },
  {
    id: "email",
    label: "Email design",
    description: "Launch, promotional, and welcome emails.",
    assets: emailDesigns.map((design) => ({
      src: design.src,
      alt: design.alt,
      kind: "campaign",
      caption: `${design.brand} — ${design.title}`,
      concept: "concept" in design && design.concept,
      ratio: RATIO.poster,
    })),
    projects: [],
  },
  {
    id: "app",
    label: "App design",
    description: "A mobile ordering concept designed in Figma, from browsing the menu to order confirmation.",
    ...fromCaseStudies("app"),
  },
];

/** Fired by a skill card to open its category in the gallery. */
export const CATEGORY_EVENT = "portfolio:category";

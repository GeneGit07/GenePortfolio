export const NAV_ITEMS = [
  { id: "work", label: "Case studies" },
  { id: "gallery", label: "Categories" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const RESUME_HREF = "/resume";

export type NavItem = (typeof NAV_ITEMS)[number];

/** Home-page section anchor used by "Back to work" links on case pages. */
export const WORK_ANCHOR = "/#work";

// Legacy Tailwind padding helper. Layouts use the `.page-shell` class from
// globals.css, which applies the shared `--container-gutter`.
export const PAGE_PADDING_X = "px-6 sm:px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-64";

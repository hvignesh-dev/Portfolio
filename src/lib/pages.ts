import { projects } from "@/lib/data";

/**
 * Pages besides the home page. The footer and the sitemap list them.
 * /projects is left out, and answers "not found", while there are no projects.
 */
export const pages = [
  ...(projects.length > 0 ? [{ label: "All projects", href: "/projects" }] : []),
  { label: "About me", href: "/about" },
  { label: "Contact", href: "/contact" },
];

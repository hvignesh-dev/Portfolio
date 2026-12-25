/**
 * Who the site is about and where it lives.
 *
 * Every page, the menu, the footer and all SEO tags read from here.
 * Leave a value as "" to hide it: the site never shows an empty link.
 */
export const site = {
  name: "H Vignesh",
  shortName: "Vignesh",
  role: "Software Developer",
  description:
    "Portfolio of H Vignesh, a software developer building modern, scalable web applications with React, Next.js and TypeScript.",
  /** Shown on the contact page. Contact form messages go here too. */
  email: "vigneshdevadiga012@gmail.com",
  social: {
    github: "https://github.com/hvignesh-dev",
    linkedin: "https://www.linkedin.com/in/h-vignesh012",
  },
};

export type NavItem = { id: string; label: string; href: string };

/** Menu links. They are real links, so they work from every page. */
export const navItems: NavItem[] = [
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export type SocialLink = {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
};

/** Only the links that are filled in above. */
export function getSocialLinks(): SocialLink[] {
  const links: SocialLink[] = [
    { id: "github", label: "GitHub", href: site.social.github },
    { id: "linkedin", label: "LinkedIn", href: site.social.linkedin },
    { id: "email", label: "Email", href: site.email && `mailto:${site.email}` },
  ];
  return links.filter((link) => link.href !== "");
}

/**
 * The public address of the site, without a trailing slash.
 * Set NEXT_PUBLIC_SITE_URL on the host. On Vercel, the production domain is
 * used when it isn't set.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

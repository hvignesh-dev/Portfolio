import type { Metadata } from "next";
import { skills } from "@/lib/data";
import { getSiteUrl, site } from "@/lib/site";
import type { Project } from "@/types";

interface PageSeo {
  /** Page name. The site name is added after it. Omit on the home page. */
  title?: string;
  description?: string;
  path: string;
}

/**
 * Title, description, canonical address and share tags for one page.
 *
 * Next.js replaces the whole `openGraph` object when a page sets its own, so
 * each page builds the full set here instead of inheriting part of it.
 */
export function pageMetadata({
  title,
  description = site.description,
  path,
}: PageSeo): Metadata {
  const fullTitle = title
    ? `${title} | ${site.name}`
    : `${site.name} | ${site.role}`;
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${site.name}, ${site.role}`,
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

// ─── Structured data (schema.org) ──────────────────────────────────

const personId = () => `${getSiteUrl()}/#person`;
const websiteId = () => `${getSiteUrl()}/#website`;

function person() {
  const profiles = Object.values(site.social).filter((href) => href !== "");
  return {
    "@type": "Person",
    "@id": personId(),
    name: site.name,
    url: getSiteUrl(),
    jobTitle: site.role,
    description: site.description,
    ...(site.email && { email: site.email }),
    ...(profiles.length > 0 && { sameAs: profiles }),
    ...(skills.length > 0 && { knowsAbout: skills.map((s) => s.name) }),
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId(),
        url: getSiteUrl(),
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId() },
      },
      person(),
    ],
  };
}

export function profileJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${getSiteUrl()}/about`,
    isPartOf: { "@id": websiteId() },
    mainEntity: person(),
  };
}

export function projectsJsonLd(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `${getSiteUrl()}/projects`,
    name: `Projects by ${site.name}`,
    isPartOf: { "@id": websiteId() },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          keywords: project.technologies.join(", "),
          creator: { "@id": personId() },
          ...((project.liveUrl || project.githubUrl) && {
            url: project.liveUrl || project.githubUrl,
          }),
        },
      })),
    },
  };
}

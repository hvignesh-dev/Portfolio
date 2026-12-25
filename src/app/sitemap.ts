import type { MetadataRoute } from "next";
import { pages } from "@/lib/pages";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  return [{ url }, ...pages.map((page) => ({ url: `${url}${page.href}` }))];
}

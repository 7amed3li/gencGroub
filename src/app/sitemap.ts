import type { MetadataRoute } from "next";
import { CONTENT_LAST_UPDATED, SITE_URL } from "@/lib/seo";
import { LOCALES, localePath } from "@/lib/i18n";
import { AUTOMOTIVE_SERVICE_PAGES } from "@/content/automotiveServicePages";

/**
 * Every page in every language gets its own indexable locale URL, with
 * hreflang alternates. Automotive service detail pages are Turkish-only
 * content, so only their /tr URL is listed. Unverified concept project
 * pages stay out (noindex) until real project data is provided.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; lastModified?: string }[] = [
    { path: "/", priority: 1 },
    { path: "/automotive", priority: 0.9 },
    { path: "/automotive/services", priority: 0.8 },
    { path: "/construction", priority: 0.8 },
    { path: "/construction/projects", priority: 0.8 },
    {
      path: "/construction/projects/zeytinburnu-seyitnizam-g33",
      priority: 0.85,
      lastModified: "2026-12-07",
    },
    { path: "/case-study", priority: 0.5 },
    { path: "/about", priority: 0.5 },
    { path: "/contact", priority: 0.7 },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const { path, priority, lastModified } of routes) {
    const languages: Record<string, string> = {};
    for (const l of LOCALES) languages[l] = `${SITE_URL}${localePath(l, path)}`;
    languages["x-default"] = `${SITE_URL}${localePath("tr", path)}`;
    for (const l of LOCALES) {
      entries.push({
        url: `${SITE_URL}${localePath(l, path)}`,
        lastModified: new Date(lastModified ?? CONTENT_LAST_UPDATED),
        changeFrequency: "monthly" as const,
        priority,
        alternates: { languages },
      });
    }
  }

  for (const p of AUTOMOTIVE_SERVICE_PAGES) {
    const path = `/automotive/services/${p.slug}`;
    entries.push({
      url: `${SITE_URL}${localePath("tr", path)}`,
      lastModified: new Date(CONTENT_LAST_UPDATED),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          tr: `${SITE_URL}${localePath("tr", path)}`,
          "x-default": `${SITE_URL}${localePath("tr", path)}`,
        },
      },
    });
  }

  return entries;
}

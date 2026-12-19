import type { MetadataRoute } from "next";
import { siteContent } from "@/content/data";
import { getSiteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const projectRoutes: MetadataRoute.Sitemap = siteContent.projects.map((project) => ({
    url: `${siteUrl}/projects/${project.slug}`,
    lastModified: new Date("2026-01-15"),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-01-15"),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}

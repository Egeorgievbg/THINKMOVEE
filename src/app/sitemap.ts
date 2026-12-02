import type { MetadataRoute } from "next";
import { BLOG_ARTICLES, SITE_CONFIG, TRAINERS } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/programi", priority: 0.9, changeFrequency: "monthly" as const },
    {
      path: "/programi/shah-za-deca/nachinaeshti",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/programi/razvitie",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/programi/turnirna-podgotovka",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/programi/shah-za-vazrastni",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    { path: "/online", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/tseni", priority: 0.85, changeFrequency: "monthly" as const },
    {
      path: "/lokatsii/pleven",
      priority: 0.85,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/probna-otsenka",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
  ];

  const trainerRoutes = TRAINERS.map((t) => ({
    url: `${base}/trenyori/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = BLOG_ARTICLES.map((a) => ({
    url: `${base}/blog/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...trainerRoutes,
    ...blogRoutes,
  ];
}

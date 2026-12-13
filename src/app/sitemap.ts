import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { site } from "@/content/site";
import { legalLinks } from "@/content/legal/links";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/sexual-health`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/weight-loss`, changeFrequency: "weekly", priority: 0.9 },
    ...legalLinks.map((d) => ({ url: `${site.url}${d.href}`, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}

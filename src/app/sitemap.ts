import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/sexual-health`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/weight-loss`, changeFrequency: "weekly", priority: 0.9 },
  ];
}

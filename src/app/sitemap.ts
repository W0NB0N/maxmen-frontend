import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/`, changeFrequency: "weekly", priority: 1 }];
}

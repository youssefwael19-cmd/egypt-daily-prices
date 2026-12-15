import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/routes";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE.url}${route.path}`,
    changeFrequency: route.path.startsWith("/weather") ? "hourly" : "daily",
    priority: route.priority,
  }));
}

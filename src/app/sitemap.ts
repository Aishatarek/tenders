import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];
  return [{ url: `${SITE_URL}${ROUTES.tenders}`, changeFrequency: "daily", priority: 1 }];
}

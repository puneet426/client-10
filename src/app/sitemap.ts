import type { MetadataRoute } from "next";
import { ACTIVE, LOCALITIES } from "@/data/listings";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/properties`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...LOCALITIES.map((l) => ({
      url: `${SITE_URL}/properties?locality=${encodeURIComponent(l.name)}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...ACTIVE.map((l) => ({
      url: `${SITE_URL}/properties/${l.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: l.image ? [`${SITE_URL}${l.image}`] : undefined,
    })),
  ];
}

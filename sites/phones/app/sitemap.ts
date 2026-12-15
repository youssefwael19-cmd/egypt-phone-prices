import type { MetadataRoute } from "next";
import { categories, phones } from "@/lib/data";
import { guides } from "@/data/guides";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const fixed = ["/", "/mobiles/", "/appliances/", "/guides/", "/about/"];

  return [
    ...fixed.map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: "daily" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...phones.map((phone) => ({
      url: `${SITE_URL}/mobiles/${phone.slug}/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...categories.map((category) => ({
      url: `${SITE_URL}/appliances/${category.slug}/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...guides.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

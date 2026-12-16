import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { site, SITE_UPDATED } from "@/lib/site";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: SITE_UPDATED,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/areas", 0.7),
    ...areas.map((a) => page(`/areas/${a.slug}`, a.slug === "mukundapur" ? 0.9 : 0.7)),
    page("/guides", 0.6),
    ...guides.map((g) => page(`/guides/${g.slug}`, 0.6)),
    page("/about", 0.6),
    page("/contact", 0.8),
    page("/privacy", 0.2, "yearly"),
  ];
}

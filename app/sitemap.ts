import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { services } from "@/lib/services";
import { vacatures } from "@/lib/vacatures";
import { cases } from "@/lib/cases";

type Freq = "weekly" | "monthly";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: Freq = "monthly") => ({
    url: `${siteUrl}${path}`,
    priority,
    changeFrequency,
    lastModified: new Date(),
  });
  return [
    page("", 1, "weekly"),
    page("/vacatures", 0.9, "weekly"),
    ...vacatures.map((v) => page(`/vacatures/${v.slug}`, 0.8, "weekly")),
    ...services.map((s) => page(`/diensten/${s.slug}`, 0.8)),
    page("/werkwijze", 0.7),
    page("/team", 0.7),
    ...cases.map((c) => page(`/clan-stories/${c.slug}`, 0.6)),
    page("/contact", 0.6),
    page("/privacy", 0.2),
  ];
}

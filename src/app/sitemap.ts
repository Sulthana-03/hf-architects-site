import type { MetadataRoute } from "next";
import { listedProjects } from "@/data/projects";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    entry("/", 1, "weekly"),
    entry("/about", 0.8),
    entry("/services", 0.9),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.7)),
    entry("/projects", 0.9, "weekly"),
    ...listedProjects.map((p) => entry(`/projects/${p.slug}`, 0.8)),
    entry("/contact", 0.8),
  ];
}

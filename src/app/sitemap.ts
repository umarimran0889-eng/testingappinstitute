import type { MetadataRoute } from "next";
import { courses, SITE_URL } from "@/lib/courses";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/programmes", "/about", "/outcomes", "/apply", "/contact", "/faq", "/privacy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...courses.map((c) => ({ url: `${SITE_URL}/programmes/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}

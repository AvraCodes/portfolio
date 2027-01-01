import type { MetadataRoute } from "next";
import { cases } from "@/content/cases";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...Object.keys(cases).map((slug) => `/work/${slug}`)].map((path) => ({ url: site.url + path, changeFrequency: "monthly" }));
}

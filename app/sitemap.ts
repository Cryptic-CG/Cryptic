import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { work } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/demos", ...work.map((w) => `/demos/${w.slug}`), "/projects/zeus", "/about", "/contact"];
  return pages.map((path) => ({ url: `${site.url}${path}` }));
}

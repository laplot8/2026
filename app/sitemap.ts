import type { MetadataRoute } from "next";
import { publicRoutes, site, deployment } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return !deployment.indexable ? [] : publicRoutes.map(path => ({ url: new URL(path, site.url).href }));
}

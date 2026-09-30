import type { MetadataRoute } from "next";
import { site, deployment } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // Allow crawling so preview noindex headers/meta can actually be read.
    sitemap: deployment.indexable ? `${site.url}/sitemap.xml` : undefined,
    host: site.url,
  };
}

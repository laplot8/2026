import type { Metadata } from "next";
import { deploymentConfig } from "@/config/deployment.mjs";
export { publicRoutes } from "./routes";
export const deployment = deploymentConfig();
export const site = {
  name: "For Kiran",
  title: "Kiran Ali | For Kiran",
  description: "Meet Kiran Ali through a creative dedication to Her kindness, ambition, grace and warmth, from a December beginning to the chapters ahead.",
  url: deployment.url,
};
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title, description, alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path, siteName: site.name, locale: "en_US", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Kiran Ali. For Kiran. Thirteen stars beneath a December sky." }] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

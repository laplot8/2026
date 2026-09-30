import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "For Kiran", short_name: "For Kiran", description: "A story beneath a December sky.", start_url: "/", display: "browser", background_color: "#080e1b", theme_color: "#080e1b", icons: [{ src: "/icon", sizes: "512x512", type: "image/png", purpose: "any" }, { src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] };
}

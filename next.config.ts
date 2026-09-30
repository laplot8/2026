import type { NextConfig } from "next";
import { deploymentConfig } from "./config/deployment.mjs";
const deployment = deploymentConfig();
const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  compress: true,
  async headers() {
    return [{ source: "/:path*", headers: [
      ...(!deployment.indexable ? [{ key: "X-Robots-Tag", value: "noindex, follow" }] : []),
      { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
};
export default nextConfig;

import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { Footer } from "@/components/Footer";
import { site, deployment } from "@/lib/site";
import "./globals.css";
const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["400"] });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | For Kiran" },
  description: site.description,
  applicationName: site.name,
  robots: { index: deployment.indexable, follow: true, googleBot: { index: deployment.indexable, follow: true, "max-image-preview": "large" } },
  verification: deployment.googleVerification ? { google: deployment.googleVerification } : undefined,
  referrer: "strict-origin-when-cross-origin",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#080e1b" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${display.variable} ${body.variable}`}><body>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {children}<Footer />
    {deployment.analytics && <SiteAnalytics canonicalOrigin={site.url} />}
  </body></html>;
}

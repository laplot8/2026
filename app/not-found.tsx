import Link from "next/link";
import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };
export default function NotFound() {
  return <LegalPage title="A page unwritten." intro="This star isn’t part of the constellation."><Link className="visit-link" href="/">Return to Kiran ↗</Link></LegalPage>;
}


"use client";
/* A document navigation can recover even when the client router has failed. */
/* eslint-disable @next/next/no-html-link-for-pages */
import { LegalPage } from "@/components/legal/LegalPage";
export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <LegalPage title="A moment interrupted." intro="Something interrupted this page. You can try again or return to the beginning.">
    <div className="recovery-actions"><button className="visit-link" type="button" onClick={() => retry()}>Try again</button><a className="text-link" href="/">Return to Kiran ↗</a></div>
  </LegalPage>;
}


"use client";
import { useSyncExternalStore } from "react";
import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { publicRoutes } from "@/lib/routes";

const subscribe = () => () => {};
function browserAllowsAnalytics() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return nav.doNotTrack !== "1" && !nav.globalPrivacyControl;
}
export function sanitizePageView(event: BeforeSendEvent, canonicalOrigin: string): BeforeSendEvent | null {
  if (event.type !== "pageview") return null;
  try {
    const url = new URL(event.url);
    if (!(publicRoutes as readonly string[]).includes(url.pathname)) return null;
    // Only public route paths: drop query strings, fragments and generated deployment hosts.
    return { ...event, url: new URL(url.pathname, canonicalOrigin).href };
  } catch { return null; }
}
export function SiteAnalytics({ canonicalOrigin }: { canonicalOrigin: string }) {
  const allowed = useSyncExternalStore(subscribe, browserAllowsAnalytics, () => false);
  if (!allowed) return null;
  return <Analytics mode="production" debug={false} beforeSend={event => sanitizePageView(event, canonicalOrigin)} />;
}

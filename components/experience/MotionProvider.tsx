"use client";
import { createContext, useContext, useState, useSyncExternalStore, type CSSProperties } from "react";
import { deviceQuality, motion, type Quality } from "@/lib/motion";

const MotionContext = createContext({ reduced: true, quality: "still" as Quality, ready: false, systemReduced: true, toggle: () => {} });
const queries = ["(prefers-reduced-motion: reduce)", "(max-width: 600px)", "(pointer: coarse)"];
function subscribe(listener: () => void) {
  const media = queries.map(query => matchMedia(query));
  media.forEach(query => query.addEventListener("change", listener));
  return () => media.forEach(query => query.removeEventListener("change", listener));
}
function snapshot() {
  return `${matchMedia(queries[0]).matches ? "reduce" : "full"}:${deviceQuality()}`;
}
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const environment = useSyncExternalStore(subscribe, snapshot, () => "reduce:still");
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [quiet, setQuiet] = useState(false);
  const [system, quality] = environment.split(":") as [string, Quality];
  const reduced = quiet || system === "reduce";
  // Preferences live only in this mounted experience; never in browser storage.
  return <MotionContext.Provider value={{ reduced, quality, ready, systemReduced: system === "reduce", toggle: () => setQuiet(value => !value) }}>
    <div id="experience" data-motion={reduced ? "reduced" : "full"} data-quality={quality} style={{ "--motion-micro": `${motion.micro}ms`, "--motion-section": `${motion.section}ms`, "--motion-signature": `${quality === "mobile" ? motion.entryMobile : motion.entry}ms` } as CSSProperties}>{children}</div>
  </MotionContext.Provider>;
}
export function useMotion() { return useContext(MotionContext); }
export function MotionControl({ className = "" }: { className?: string }) {
  const { reduced, ready, toggle, systemReduced } = useMotion();
  if (!ready) return null;
  return <button type="button" className={`motion-control ${className}`} onClick={toggle} disabled={systemReduced} title={systemReduced ? "Reduced motion follows your device preference." : undefined} aria-pressed={reduced} aria-label={`Motion: ${reduced ? "Reduced" : "Full"}. Reduce decorative motion`}>
    <span className="motion-symbol" aria-hidden="true">◌</span> Motion: {reduced ? "Reduced" : "Full"}
  </button>;
}

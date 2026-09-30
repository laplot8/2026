"use client";
import { useEffect, useRef } from "react";
import { useMotion } from "./MotionProvider";
export function StarField() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { reduced, quality } = useMotion();
  useEffect(() => {
    if (reduced || quality === "still" || quality === "mobile") return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = () => {
      if (cancelled) return;
      import("@/lib/star-field").then(({ startStarField }) => {
        if (!cancelled && canvas.current) stop = startStarField(canvas.current, quality);
      }).catch(() => { /* The server-rendered sky is the complete fallback. */ });
    };
    // Let local fonts and useful content paint before starting a decorative renderer.
    void document.fonts.ready.then(() => {
      if (cancelled) return;
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(load, { timeout: 1500 });
      else timer = setTimeout(load, 350);
    });
    return () => {
      cancelled = true; clearTimeout(timer);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      stop?.();
    };
  }, [reduced, quality]);
  return <canvas ref={canvas} className="star-canvas" aria-hidden="true" />;
}

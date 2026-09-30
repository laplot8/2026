"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "@/lib/motion";
import { useMotion } from "./MotionProvider";

export function EntryLink() {
  const { reduced, quality } = useMotion();
  const [entering, setEntering] = useState(false);
  const cancel = useRef<(() => void) | null>(null);
  useEffect(() => () => cancel.current?.(), [reduced, quality]);
  return <>
    <a className="visit-link liquid-glass" href="#beginning" data-entering={entering || undefined} onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const target = document.getElementById("beginning");
      const opening = document.getElementById("top");
      if (!target || !opening || reduced || quality === "still") return;
      event.preventDefault();
      if (entering) return;
      const duration = quality === "mobile" ? motion.entryMobile : motion.entry;
      setEntering(true);
      opening.dataset.departing = "true";
      let frame = 0, done = false;
      const start = performance.now(), from = scrollY;
      const destination = target.getBoundingClientRect().top + scrollY;
      const clear = () => {
        cancelAnimationFrame(frame);
        delete opening.dataset.departing;
        setEntering(false);
        window.removeEventListener("wheel", interrupt);
        window.removeEventListener("resize", interrupt);
        window.removeEventListener("touchstart", interrupt);
        window.removeEventListener("keydown", key);
        document.removeEventListener("visibilitychange", interrupt);
      };
      const finish = () => {
        if (done) return;
        done = true; clear();
        // Native history semantics and focus: the story is never fetched or mounted here.
        history.pushState(null, "", "#beginning");
        target.focus({ preventScroll: true });
      };
      const interrupt = () => { if (!done) { done = true; clear(); } };
      const key = (e: KeyboardEvent) => { if (["Escape", "ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", "Tab", " "].includes(e.key)) interrupt(); };
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const travel = Math.max(0, (p - .22) / .78);
        const eased = travel < .5 ? 4 * travel ** 3 : 1 - (-2 * travel + 2) ** 3 / 2;
        window.scrollTo({ top: from + (destination - from) * eased, behavior: "instant" });
        if (p < 1) frame = requestAnimationFrame(step); else finish();
      };
      window.addEventListener("wheel", interrupt, { passive: true });
      window.addEventListener("resize", interrupt, { passive: true });
      window.addEventListener("touchstart", interrupt, { passive: true });
      window.addEventListener("keydown", key);
      document.addEventListener("visibilitychange", interrupt);
      cancel.current = interrupt;
      frame = requestAnimationFrame(step);
    }}>Visit Kiran <span aria-hidden="true">↗</span></a>
  </>;
}

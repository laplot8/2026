"use client";
import { useEffect } from "react";
import { clamp } from "@/lib/motion";
import { useMotion } from "./MotionProvider";

// One observer and one event-driven frame for atmospheric progress, never a permanent scroll loop.
export function SceneObserver() {
  const { reduced, quality } = useMotion();
  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("#experience [data-scene]"));
    const experience = document.getElementById("experience")!;
    const active = new Set<HTMLElement>();
    let frame = 0;
    const update = () => {
      frame = 0;
      if (document.hidden) return;
      for (const scene of active) {
        const rect = scene.getBoundingClientRect();
        const progress = clamp((innerHeight - rect.top) / (innerHeight + rect.height));
        scene.style.setProperty("--scene-progress", String(progress));
      }
    };
    const queue = () => { if (active.size && !frame) frame = requestAnimationFrame(update); };
    const visibility = () => { experience.dataset.suspended = String(document.hidden); queue(); };
    visibility();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const scene = entry.target as HTMLElement;
        scene.dataset.inView = String(entry.isIntersecting);
        if (entry.isIntersecting) { active.add(scene); scene.dataset.seen = "true"; }
        else active.delete(scene);
      }
      queue();
    });
    scenes.forEach(scene => observer.observe(scene));
    if (!reduced && quality !== "still") {
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", queue, { passive: true });
      document.addEventListener("visibilitychange", visibility);
    }
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue);
      document.removeEventListener("visibilitychange", visibility);
      delete experience.dataset.suspended;
      scenes.forEach(scene => { delete scene.dataset.inView; scene.style.removeProperty("--scene-progress"); });
    };
  }, [reduced, quality]);
  return null;
}

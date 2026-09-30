"use client";
import { useEffect, useRef } from "react";
import { clamp } from "@/lib/motion";
import { useMotion } from "./MotionProvider";
const points = [[218,72],[201,143],[214,213],[196,289],[210,379],[291,169],[368,112],[448,74],[284,270],[351,315],[405,349],[460,417],[264,223]];
const scattered = [[94,154],[445,241],[312,66],[512,325],[132,386],[405,401],[205,295],[558,125],[333,217],[167,99],[82,275],[464,57],[276,432]];
const edges = [[0,1],[1,2],[2,3],[3,4],[2,12],[12,5],[5,6],[6,7],[12,8],[8,9],[9,10],[10,11]];
function pathFor(positions: number[][]) { return edges.map(([a,b]) => `M${positions[a][0]},${positions[a][1]}L${positions[b][0]},${positions[b][1]}`).join(" "); }
export function Constellation() {
  const root = useRef<HTMLDivElement>(null);
  const { reduced, quality } = useMotion();
  useEffect(() => {
    const element = root.current;
    if (!element || reduced || quality === "still") return;
    const circles = element.querySelectorAll<SVGCircleElement>(".constellation-star");
    const path = element.querySelector<SVGPathElement>(".constellation-lines")!;
    let active = false, frame = 0;
    const render = () => {
      frame = 0;
      if (!active || document.hidden) return;
      const rect = element.getBoundingClientRect();
      const p = clamp((innerHeight * .7 - rect.top) / (rect.height - innerHeight * .15));
      const morph = clamp((p - .06) / .5);
      const eased = morph * morph * (3 - 2 * morph);
      const positions = points.map(([x,y], i) => [scattered[i][0] + (x - scattered[i][0]) * eased, scattered[i][1] + (y - scattered[i][1]) * eased]);
      circles.forEach((circle, i) => circle.setAttribute("transform", `translate(${positions[i][0] - points[i][0]} ${positions[i][1] - points[i][1]})`));
      path.setAttribute("d", pathFor(positions));
      path.style.opacity = String(clamp((p - .24) / .3));
      const fade = clamp((p - .7) / .18);
      element.style.setProperty("--constellation-fade", String(1 - fade));
      element.style.setProperty("--name-opacity", String(clamp((p - .74) / .16)));
      element.dataset.enhanced = "true";
    };
    const queue = () => { if (active && !frame) frame = requestAnimationFrame(render); };
    const observer = new IntersectionObserver(([entry]) => { active = entry.isIntersecting; queue(); });
    observer.observe(element);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue, { passive: true });
    document.addEventListener("visibilitychange", queue);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue);
      document.removeEventListener("visibilitychange", queue);
      circles.forEach(circle => circle.removeAttribute("transform"));
      path.setAttribute("d", pathFor(points)); path.style.removeProperty("opacity");
      element.style.removeProperty("--constellation-fade"); element.style.removeProperty("--name-opacity");
      delete element.dataset.enhanced;
    };
  }, [reduced, quality]);
  return <div ref={root} className="constellation-scene">
    <div className="constellation-stage">
      <p className="chapter-label constellation-caption">Thirteen points of light.</p>
      <svg viewBox="0 0 640 480" className="constellation-art" aria-hidden="true" focusable="false">
        <path className="constellation-lines" d={pathFor(points)} fill="none" stroke="currentColor" strokeWidth=".65" />
        {points.map(([x,y], i) => <circle key={i} className="constellation-star" cx={x} cy={y} r={i === 12 ? 3.5 : i%3 === 0 ? 2.6 : 1.8} fill="currentColor" />)}
      </svg>
      <p className="constellation-name">Kiran<span>.</span></p>
      <span className="constellation-note" aria-hidden="true">A pattern all Her own.</span>
    </div>
  </div>;
}

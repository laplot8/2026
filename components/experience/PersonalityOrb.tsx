"use client";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { useMotion } from "./MotionProvider";
const qualities = ["Kindness", "Grace", "Ambition", "Strength"];
export function PersonalityOrb({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState(0);
  const orb = useRef<HTMLDivElement>(null);
  const { reduced, quality, ready } = useMotion();
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || quality === "still" || quality === "mobile" || event.pointerType !== "mouse") return;
    const r = event.currentTarget.getBoundingClientRect();
    orb.current?.style.setProperty("--orb-x", `${(event.clientX - r.left) / r.width * 10 - 5}deg`);
    orb.current?.style.setProperty("--orb-y", `${5 - (event.clientY - r.top) / r.height * 10}deg`);
  };
  return <div className="essence-composition" data-selected={selected}>
    <div className="orb-column">
      <div className="orb-stage" onPointerMove={move} onPointerLeave={() => { orb.current?.style.setProperty("--orb-x", "0deg"); orb.current?.style.setProperty("--orb-y", "0deg"); }}>
        <div className="orb-orbit" aria-hidden="true" />
        <div ref={orb} className="glass-orb" style={{ "--orb-tone": ["#c4a771", "#b1a8c6", "#91afbb", "#aaa28a"][selected] } as CSSProperties} aria-hidden="true">
          <div className="orb-core" /><div className="orb-caustic" /><div className="orb-rim" />
        </div>
        <span className="orb-coordinate" aria-hidden="true">A quiet kind of light</span>
      </div>
      {ready && <div className="orb-controls" role="group" aria-label="Explore Kiran’s qualities">
        {qualities.map((title, i) => <button type="button" key={title} className="liquid-glass" aria-pressed={selected === i} aria-controls={`quality-${i}`} onClick={() => setSelected(i)}>{title}</button>)}
      </div>}
    </div>
    <div className="qualities">{children}</div>
  </div>;
}

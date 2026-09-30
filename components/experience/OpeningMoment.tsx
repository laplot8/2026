"use client";
import { Countdown } from "@/components/Countdown";
import { useTime } from "./TimeProvider";
import { useMotion } from "./MotionProvider";
export function OpeningMoment() {
  const { phase, birthday } = useTime();
  const { reduced, quality } = useMotion();
  const arrived = phase === "BIRTHDAY_LOCKED" || phase === "UNLOCKED";
  return <div className="opening-moment" data-phase={phase ?? "PENDING"} data-celebrate={birthday && !reduced && quality !== "still" || undefined}>
    {!arrived ? <>
      <div className="countdown-atmosphere"><Countdown /></div>
      <p className="opening-line">Something beautiful<br />is getting closer.</p>
    </> : <div className="birthday-composition">
      <p className="birthday-eyebrow">The moment is here.</p>
      <h2 className="birthday-title">Happy Birthday,<br /><span>Kiran.</span></h2>
      {phase === "BIRTHDAY_LOCKED" ? <div className="birthday-next"><p>A private chapter opens in</p><Countdown secondary /></div>
        : <a className="birthday-next text-link" href="#private-chapter">The next chapter is open <span aria-hidden="true">↓</span></a>}
    </div>}
  </div>;
}


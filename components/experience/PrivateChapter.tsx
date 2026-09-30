"use client";
import { Countdown } from "@/components/Countdown";
import { useTime } from "./TimeProvider";
import { useMotion } from "./MotionProvider";
export function PrivateChapter() {
  const { phase, unlocked } = useTime();
  const { reduced, quality } = useMotion();
  const open = phase === "UNLOCKED";
  return <section id="private-chapter" className="private-chapter" data-scene data-phase={phase ?? "PENDING"} data-unlocking={unlocked && !reduced && quality !== "still" || undefined} aria-labelledby="private-title">
    <div className="private-door liquid-glass">
      <p className="chapter-label">Beyond the story</p>
      <div className="chapter-seal" aria-hidden="true">
        <svg viewBox="0 0 48 56" fill="none" focusable="false"><path className="lock-shackle" d="M14 25V16a10 10 0 0 1 20 0v9" /><rect x="8" y="25" width="32" height="25" rx="7" /><circle cx="24" cy="36" r="2" /><path d="M24 38v5" /></svg>
      </div>
      <p className="private-state">{open ? "Time lock released" : "Sealed for now"}</p>
      <h2 id="private-title">{open ? "The next chapter is open." : "A private chapter."}</h2>
      {phase === "BIRTHDAY_LOCKED" ? <><p className="private-copy">A little longer. This space opens in</p><Countdown secondary /></>
        : open ? <><p className="private-copy">The waiting is over.<br />Private sign-in is not connected yet.</p>
          <button className="private-entry visit-link liquid-glass" type="button" aria-disabled="true" aria-describedby="private-availability">Enter private chapter <span aria-hidden="true">↗</span></button>
          <p id="private-availability" className="small private-availability">Login is not available yet. No credentials are collected.</p></>
        : <p className="private-copy">This space opens one hour<br />after the moment arrives.</p>}
      <noscript><p className="small">JavaScript is needed to check the time lock. Private sign-in is not connected yet.</p></noscript>
    </div>
  </section>;
}


"use client";
import { useState } from "react";
import { remainingTime, TARGET_TIME, UNLOCK_TIME } from "@/lib/countdown";
import { useTime } from "@/components/experience/TimeProvider";
export function Countdown({ secondary = false }: { secondary?: boolean }) {
  const { now } = useTime();
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  const time = now === null ? null : remainingTime(pausedAt ?? now, secondary ? UNLOCK_TIME : TARGET_TIME);
  const paused = pausedAt !== null;
  return <div className={secondary ? "secondary-clock" : "countdown-wrap"}>
    <div role="timer" aria-live="off" aria-label={paused ? "Countdown paused" : secondary ? "Time until the private chapter opens" : "Countdown to a special moment"}>
      {secondary ? <span className="secondary-digits">{time ? [time.hours,time.minutes,time.seconds].map(value => String(value).padStart(2,"0")).join(" : ") : "— : — : —"}<span className="sr-only"> hours, minutes, seconds</span></span>
        : <dl className="countdown-grid">{(["days","hours","minutes","seconds"] as const).map(unit => <div key={unit} className="countdown-unit"><dt>{unit}</dt><dd>{time ? String(time[unit]).padStart(2,"0") : "—"}</dd></div>)}</dl>}
    </div>
    {time && <button className="timer-control" type="button" aria-pressed={paused} onClick={() => setPausedAt(paused ? null : now)}>{paused ? "Resume countdown" : "Pause countdown"}</button>}
    {!time && <p className="timer-fallback small">The live countdown needs JavaScript.<br />The whole story is ready to read.</p>}
  </div>;
}


"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { TARGET_TIME, UNLOCK_TIME, previewTimestamp, timePhase, type TimePhase } from "@/lib/countdown";
type Clock = { now: number | null; phase: TimePhase | null; birthday: boolean; unlocked: boolean; preview: boolean; announcement: string };
const initial: Clock = { now: null, phase: null, birthday: false, unlocked: false, preview: false, announcement: "" };
const TimeContext = createContext<Clock>(initial);
function inView(id: string) {
  const rect = document.getElementById(id)?.getBoundingClientRect();
  return !!rect && rect.bottom > 0 && rect.top < innerHeight;
}
export function TimeProvider({ children }: { children: React.ReactNode }) {
  const [clock, setClock] = useState<Clock>(initial);
  useEffect(() => {
    let offset = 0, preview = false;
    if (process.env.NODE_ENV === "development") {
      const simulated = previewTimestamp(new URLSearchParams(location.search).get("preview"));
      if (simulated !== null) { offset = simulated - Date.now(); preview = true; }
    }
    let previous: number | null = null;
    let birthdayUntil: number | null = null;
    let unlockUntil: number | null = null;
    let announcement = "";
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      clearTimeout(timer);
      const now = Date.now() + offset;
      const phase = timePhase(now);
      if (previous === null) {
        if (now >= TARGET_TIME && now < TARGET_TIME + 86400000 && !document.hidden && inView("top")) birthdayUntil = now + 3000;
        if (now >= UNLOCK_TIME && now < UNLOCK_TIME + 86400000 && !document.hidden && inView("private-chapter")) unlockUntil = now + 2000;
      } else if (timePhase(previous) !== phase) {
        announcement = phase === "BIRTHDAY_LOCKED" ? "The moment is here. Happy Birthday, Kiran. A private chapter is still waiting."
          : phase === "UNLOCKED" ? "The next chapter is open. The time lock has ended. Login is not connected yet." : "";
        const continuous = now - previous >= 0 && now - previous <= 2000 && !document.hidden;
        if (previous < TARGET_TIME && now >= TARGET_TIME && continuous && inView("top")) birthdayUntil = now + 3000;
        if (previous < UNLOCK_TIME && now >= UNLOCK_TIME && continuous && inView("private-chapter")) unlockUntil = now + 2000;
      }
      previous = now;
      const isBirthday = birthdayUntil !== null && now < birthdayUntil;
      const isUnlocked = unlockUntil !== null && now < unlockUntil;
      setClock({ now, phase, birthday: isBirthday, unlocked: isUnlocked, preview, announcement });
      if (!document.hidden && (now < UNLOCK_TIME || isBirthday || isUnlocked)) timer = setTimeout(tick, 1000 - now % 1000);
    };
    const visibility = () => { clearTimeout(timer); if (!document.hidden) tick(); };
    timer = setTimeout(tick, 0);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pageshow", visibility);
    return () => { clearTimeout(timer); document.removeEventListener("visibilitychange", visibility); window.removeEventListener("pageshow", visibility); };
  }, []);
  return <TimeContext.Provider value={clock}>
    {children}
    <p className="sr-only" role="status" aria-atomic="true">{clock.announcement}</p>
    {process.env.NODE_ENV === "development" && clock.preview && <aside className="time-preview-note">Development clock · simulated time · reload to restart this preview</aside>}
  </TimeContext.Provider>;
}
export function useTime() { return useContext(TimeContext); }


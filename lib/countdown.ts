// Absolute Karachi boundaries. Neither refresh nor an inactive tab restarts the hour.
export const TARGET_TIME = Date.parse("2026-12-13T00:00:00+05:00");
export const UNLOCK_TIME = TARGET_TIME + 60 * 60 * 1000;
export type TimePhase = "PRE_EVENT" | "BIRTHDAY_LOCKED" | "UNLOCKED";
export function timePhase(now: number): TimePhase {
  return now < TARGET_TIME ? "PRE_EVENT" : now < UNLOCK_TIME ? "BIRTHDAY_LOCKED" : "UNLOCKED";
}
export function remainingTime(now: number, target = TARGET_TIME) {
  const seconds = Math.max(0, Math.ceil((target - now) / 1000));
  return { days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60, complete: seconds === 0 };
}
// Only called inside a compile-time development guard. Never an authorization mechanism.
export function previewTimestamp(preset: string | null): number | null {
  switch (preset) {
    case "before": return TARGET_TIME - 86400000;
    case "birthday": return TARGET_TIME;
    case "half-hour": return TARGET_TIME + 1800000;
    case "11-am": return TARGET_TIME + 11 * 60 * 60 * 1000; // 11:00 AM
    case "2-30-pm": return TARGET_TIME + 14.5 * 60 * 60 * 1000; // 2:30 PM
    case "10-pm": return TARGET_TIME + 22 * 60 * 60 * 1000; // 10:00 PM
    case "unlocked": return UNLOCK_TIME + 1000;
    case "birthday-transition": return TARGET_TIME - 5000;
    case "unlock-transition": return UNLOCK_TIME - 5000;
    default: return null;
  }
}


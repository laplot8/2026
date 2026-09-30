export type Quality = "still" | "mobile" | "standard" | "full";
export const motion = {
  micro: 180,
  section: 700,
  entry: 1450,
  entryMobile: 950,
  reduced: 0,
  ease: "cubic-bezier(.22,.68,.18,1)",
} as const;
export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function deviceQuality(): Quality {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData || (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)) return "still";
  if (matchMedia("(max-width: 600px), (pointer: coarse)").matches) return "mobile";
  return (nav.deviceMemory ?? 4) >= 8 && nav.hardwareConcurrency >= 8 ? "full" : "standard";
}

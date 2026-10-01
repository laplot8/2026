import { test as base, expect } from "@playwright/test";
// Ordinary journeys remain reproducible after the real birthday has passed.
// Boundary tests explicitly replace this fixed Date with their advancing clocks.
export const test = base.extend({
  page: async ({ page }, providePage) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 8 });
      Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => 8 });
    });
    await page.clock.setFixedTime(new Date("2026-09-30T12:00:00Z"));
    await providePage(page);
  },
});
export { expect };


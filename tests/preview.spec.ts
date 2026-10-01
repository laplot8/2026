import { test, expect } from "@playwright/test";
test("development presets use one simulated clock and preserve SSR content", async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 8 });
    Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => 8 });
  });
  for (const [preset,phase] of [["before","PRE_EVENT"],["birthday","BIRTHDAY_LOCKED"],["half-hour","BIRTHDAY_LOCKED"],["unlocked","UNLOCKED"],["11-am","BIRTHDAY_LOCKED"],["2-30-pm","BIRTHDAY_LOCKED"],["10-pm","BIRTHDAY_LOCKED"]]) {
    await page.clock.setFixedTime(Date.parse("2026-09-29T12:00:00Z"));
    await page.goto("/?preview="+preset);
    await expect(page.locator(".time-preview-note")).toBeVisible();
    await expect(page.locator(".opening-moment")).toHaveAttribute("data-phase",phase);
    await expect(page.locator("#private-chapter")).toHaveAttribute("data-phase",phase);
    await expect(page.locator("#kiran h1")).toHaveText("Kiran Ali");
    if(preset==="half-hour") await expect(page.locator(".secondary-digits").first()).toContainText("00 : 30 : 00");
  }
  await page.goto("/?preview=invalid");
  await expect(page.locator(".opening-moment")).toHaveAttribute("data-phase","PRE_EVENT");
  await expect(page.locator(".time-preview-note")).toHaveCount(0);
});
test("development transition previews cross real boundaries without manual UI states", async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 8 });
    Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => 8 });
  });
  await page.clock.install({time:new Date("2026-09-29T12:00:00Z")});
  await page.goto("/?preview=birthday-transition");
  await expect(page.locator(".opening-moment")).toHaveAttribute("data-phase","PRE_EVENT");
  await page.clock.runFor(5000);
  await expect(page.locator(".opening-moment")).toHaveAttribute("data-celebrate","true");
  await page.goto("/?preview=unlock-transition#private-chapter");
  await page.locator("#private-chapter").scrollIntoViewIfNeeded();
  await page.clock.runFor(5000);
  await expect(page.locator("#private-chapter")).toHaveAttribute("data-phase","UNLOCKED");
  await expect(page.locator("#private-chapter")).toHaveAttribute("data-unlocking","true");
});


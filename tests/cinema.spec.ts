import { test, expect } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";

test("signature entry, interrupt, chapter menu, keyboard, and route cleanup", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("#experience")).toHaveAttribute("data-motion", "full");
  await expect(page.locator(".story-nav")).not.toHaveAttribute("data-visible", "true");
  await expect(page.locator("#dreamer")).toBeAttached();
  await page.getByRole("link", { name: "Visit Kiran" }).click();
  await expect(page.locator("#top")).toHaveAttribute("data-departing", "true");
  await page.keyboard.press("Escape");
  await expect(page.locator("#top")).not.toHaveAttribute("data-departing", "true");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.getByRole("link", { name: "Visit Kiran" }).click();
  await expect(page).toHaveURL(/#beginning$/);
  await expect(page.locator("#beginning")).toBeFocused();
  await page.getByRole("button", { name: "Open chapter menu" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open chapter menu" })).toBeFocused();
  await page.getByRole("button", { name: "Open chapter menu" }).click();
  await page.getByRole("navigation", { name: "Story chapters" }).getByRole("link", { name: /Kiran/ }).click();
  await expect(page).toHaveURL(/#kiran$/);
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(page.locator("#kiran")).toBeFocused();
  await page.getByRole("button", { name: "Open chapter menu" }).click();
  await page.getByRole("link", { name: "Privacy & storage" }).click();
  await expect(page).toHaveURL(/\/cookies$/);
  await expect(page.locator(".star-canvas")).toHaveCount(0);
  await expect(page.locator(".story-nav")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).not.toBe("hidden");
  expect(errors).toEqual([]);
});

test("thirteen-star choreography connects then gives way to Kiran", async ({ page }) => {
  await page.goto("/");
  const scene = page.locator(".constellation-scene");
  await expect(page.locator(".constellation-star")).toHaveCount(13);
  await page.evaluate(() => {
    const r = document.querySelector(".constellation-scene")!.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top - innerHeight * .6, behavior: "instant" });
  });
  await expect(scene).toHaveAttribute("data-enhanced", "true");
  const initial = await page.locator(".constellation-star").first().getAttribute("transform");
  await page.evaluate(() => {
    const r = document.querySelector(".constellation-scene")!.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + innerHeight * .4, behavior: "instant" });
  });
  await expect.poll(() => page.locator(".constellation-name").evaluate(el => Number(getComputedStyle(el).opacity))).toBeGreaterThan(.9);
  expect(await page.locator(".constellation-star").first().getAttribute("transform")).not.toBe(initial);
  await expect.poll(() => page.locator(".constellation-art").evaluate(el => Number(getComputedStyle(el).opacity))).toBeLessThan(.1);
});

for (const [width,height] of [[320,568],[360,800],[375,812],[390,844],[412,915],[430,932]]) {
  test(`mobile art direction and touch controls at ${width}x${height}`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: {width,height}, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 8 });
      Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => 8 });
    });
    await page.clock.setFixedTime(new Date("2026-09-30T12:00:00Z"));
    await page.goto("http://127.0.0.1:3100/");
    await expect(page.locator("#experience")).toHaveAttribute("data-quality", "mobile");
    await expect(page.locator(".star-canvas")).not.toHaveAttribute("data-rendered", "true");
    await expect.poll(() => page.locator(".star-plane").first().evaluate(el => getComputedStyle(el).animationPlayState)).toBe("running");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const cta = await page.getByRole("link", {name:"Visit Kiran"}).boundingBox();
    expect(cta!.y + cta!.height).toBeLessThan(height);
    await page.getByRole("link", {name:"Visit Kiran"}).tap();
    await expect(page).toHaveURL(/#beginning$/);
    await page.evaluate(() => document.getElementById("essence")!.scrollIntoView({ behavior: "instant" }));
    await expect.poll(() => page.locator(".star-plane").first().evaluate(el => getComputedStyle(el).animationPlayState)).toBe("paused");
    await page.getByRole("button", {name:"Strength",exact:true}).tap();
    await expect(page.getByRole("button", {name:"Strength",exact:true})).toHaveAttribute("aria-pressed","true");
    await expect(page.locator("#quality-3")).toBeVisible();
    await page.getByRole("button", {name:"Open chapter menu"}).tap();
    await expect(page.getByRole("dialog")).toBeVisible();
    const sheet = await page.getByRole("dialog").boundingBox();
    expect(sheet!.x).toBeGreaterThanOrEqual(0);
    expect(sheet!.width).toBeLessThanOrEqual(width);
    await page.getByRole("button", {name:"Close chapter menu"}).tap();
    await context.close();
  });
}

test("requested desktop and tablet compositions remain bounded", async ({ page }, testInfo) => {
  for (const [width,height] of [[768,1024],[820,1180],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080]]) {
    await page.setViewportSize({width,height});
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect((await page.locator(".opening").boundingBox())!.height).toBeGreaterThanOrEqual(height);
    await expect(page.getByRole("link", {name:"Visit Kiran"})).toBeInViewport();
  }
  await page.setViewportSize({width:1440,height:900});
  await page.goto("/");
  await page.screenshot({path:testInfo.outputPath("opening-desktop.png")});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.screenshot({path:testInfo.outputPath("story-desktop.png"),fullPage:true});
  for (const id of ["december-sky","kiran","essence","harder-to-describe","dreamer","finale"]) {
    await page.locator("#"+id).screenshot({path:testInfo.outputPath(id+".png")});
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.screenshot({path:testInfo.outputPath("opening-mobile.png")});
  await page.screenshot({path:testInfo.outputPath("story-mobile.png"),fullPage:true});
});

test("system and manual reduced motion stop decorative work", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", {name:"Reduce decorative motion"}).click();
  await expect(page.locator("#experience")).toHaveAttribute("data-motion","reduced");
  await expect(page.locator(".star-canvas")).not.toHaveAttribute("data-rendered","true");
  await page.getByRole("link", {name:"Visit Kiran"}).click();
  await expect(page).toHaveURL(/#beginning$/);
  await expect(page.locator(".entry-meteor")).not.toBeVisible();
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator("#experience")).toHaveAttribute("data-motion","reduced");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  await expect(page.locator(".constellation-scene")).not.toHaveAttribute("data-enhanced","true");
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0,0]);
});

test("constrained devices and missing canvas preserve a composed fallback", async ({ browser }) => {
  for (const scenario of ["constrained","canvas-unavailable"]) {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.clock.setFixedTime(new Date("2026-09-30T12:00:00Z"));
    await page.addInitScript(mode => {
      if (mode === "constrained") Object.defineProperty(navigator,"hardwareConcurrency",{value:1});
      else {
        HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext;
      }
    }, scenario);
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("http://127.0.0.1:3100/");
    if (scenario === "constrained") await expect(page.locator("#experience")).toHaveAttribute("data-quality","still");
    await expect(page.locator(".opening > .sky-art")).toBeVisible();
    await page.getByRole("link", {name:"Visit Kiran"}).click();
    await expect(page).toHaveURL(/#beginning$/);
    await expect(page.locator("#kiran h1")).toHaveText("Kiran Ali");
    await expect(page.locator(".star-canvas")).not.toHaveAttribute("data-rendered","true");
    expect(errors).toEqual([]);
    await context.close();
  }
});

test("delayed enhancement leaves every chapter and anchor usable", async ({ page }) => {
  // Hold JavaScript, rather than removing the meaningful HTML or relying on hydration.
  await page.route("**/_next/**/*.js", route => route.abort());
  await page.goto("/");
  await expect(page.locator("#kiran h1")).toHaveText("Kiran Ali");
  await expect(page.locator("#quality-3")).toBeVisible();
  await expect(page.locator(".constellation-star")).toHaveCount(13);
  await page.getByRole("link", {name:"Visit Kiran"}).click();
  await expect(page).toHaveURL(/#beginning$/);
  await expect(page.locator("#finale")).toBeVisible();
});

test("opening chapter menu does not scroll page to top", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Visit Kiran" }).click();
  await expect(page).toHaveURL(/#beginning$/);
  await page.evaluate(() => document.getElementById("essence")!.scrollIntoView({ behavior: "instant" }));
  const initialY = await page.evaluate(() => window.scrollY);
  expect(initialY).toBeGreaterThan(500);
  await page.getByRole("button", { name: "Open chapter menu" }).click({ force: true });
  await expect(page.getByRole("dialog")).toBeVisible();
  const openedY = await page.evaluate(() => window.scrollY);
  expect(Math.abs(openedY - initialY)).toBeLessThan(100);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  const closedY = await page.evaluate(() => window.scrollY);
  expect(Math.abs(closedY - initialY)).toBeLessThan(100);
});



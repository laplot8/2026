import { expect, test } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";
import { remainingTime, TARGET_TIME } from "../lib/countdown";
const routes = ["/", "/privacy", "/cookies", "/accessibility", "/sources", "/site-notice"];
const chapters = ["beginning", "december-sky", "in-her-own-way", "kiran", "essence", "harder-to-describe", "dreamer", "finale"];

test("countdown boundaries use Karachi midnight and never go negative", () => {
  expect(TARGET_TIME).toBe(Date.parse("2026-12-12T19:00:00Z"));
  expect(remainingTime(TARGET_TIME - 86400000)).toMatchObject({ days: 1, hours: 0, seconds: 0, complete: false });
  expect(remainingTime(TARGET_TIME - 1)).toMatchObject({ days: 0, seconds: 1, complete: false });
  for (const now of [TARGET_TIME, TARGET_TIME + 1, TARGET_TIME + 86400000]) {
    expect(remainingTime(now)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0, complete: true });
  }
});

test("initial HTML contains every chapter for humans and bots", async ({ request }) => {
  for (const userAgent of ["Foundation browser audit", "Googlebot"]) {
    const response = await request.get("/", { headers: { "User-Agent": userAgent } });
    expect(response.status()).toBe(200);
    const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    for (const id of chapters) expect(html).toContain(`id="${id}"`);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain("Kiran Ali</h1>");
    expect(html).toContain("Kiran Ali was born on 13 December 2009.");
    expect(html).toContain("Who is Kiran Ali?");
    expect(html).toContain("Kiran Ali is the person at the heart of For Kiran");
    expect(html).toContain("Princess. Queen. Goddess.");
    expect(html).toContain("Three poetic ways to describe Her");
    expect(html).toContain("So much of Her story");
    expect(html.match(/Geminids/g)).toHaveLength(1);
    expect(html).not.toContain("The world, looking up.");
    expect(html).not.toContain('id="that-day"');
    expect(html).not.toContain("2026-12-13");
    expect(html).not.toContain("December 13, 2026");
    expect(response.headers()["set-cookie"]).toBeUndefined();
  }
});

test("metadata, schema, crawl routes, images, and missing route", async ({ page, request }) => {
  let origin = "";
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBeTruthy();
    const url = new URL(canonical!);
    origin = url.origin;
    expect(url.pathname).toBe(route);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index, follow/);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical!);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  }
  await page.goto("/");
  expect(await page.title()).toBe("Kiran Ali | For Kiran");
  const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
  expect(schema["@graph"].map((item: Record<string, string>) => item["@type"])).toEqual(["WebSite", "WebPage", "Person"]);
  expect(schema["@graph"][2].birthDate).toBeUndefined();
  expect(schema["@graph"][2].name).toBe("Kiran Ali");
  expect(JSON.stringify(schema)).not.toMatch(/FAQPage|Princess|Goddess|birthPlace|jobTitle/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /kindness, ambition, grace and warmth/);
  expect(schema["@graph"][1].mainEntity["@id"]).toBe(schema["@graph"][2]["@id"]);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const route of routes) expect(sitemap).toContain(new URL(route, origin).href);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toContain(origin + "/sitemap.xml");
  for (const route of ["/opengraph-image", "/icon", "/icon.svg", "/manifest.webmanifest"]) expect((await request.get(route)).status()).toBe(200);
  expect((await request.get("/unwritten-page")).status()).toBe(404);
});

test("the entire story and navigation work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce", viewport: { width: 320, height: 740 } });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3100/");
  await page.getByRole("link", { name: "Visit Kiran" }).click();
  await expect(page).toHaveURL(/#beginning$/);
  for (const id of chapters) await expect(page.locator("#" + id)).toBeVisible();
  await expect(page.getByText("The whole story is ready to read.", { exact: false })).toBeVisible();
  await page.getByRole("link", { name: "Privacy", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Privacy");
  await context.close();
});

test("responsive layout has no overflow or clipped countdown", async ({ page }) => {
  for (const width of [320,360,375,390,412,430,480,768,820,1024,1280,1366,1440,1920,2560]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const opening = await page.locator(".opening").boundingBox();
    expect(opening!.height).toBeGreaterThanOrEqual(900);
    const beginning = await page.locator("#beginning").boundingBox();
    expect(beginning!.y).toBeGreaterThanOrEqual(900);
    for (const number of await page.locator(".countdown-unit dd").all()) {
      expect(await number.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
  }
});

test("countdown hydrates, pauses, resumes, and completes accessibly", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await page.clock.install({ time: new Date("2026-12-12T18:59:55Z") });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Pause countdown" })).toBeVisible();
  await page.getByRole("button", { name: "Pause countdown" }).click();
  const snapshot = await page.getByRole("timer").innerText();
  await page.clock.fastForward(2000);
  expect(await page.getByRole("timer").innerText()).toBe(snapshot);
  await page.getByRole("button", { name: "Resume countdown" }).click();
  await page.clock.fastForward(4000);
  await expect(page.getByRole("status")).toContainText("The moment is here.");
  await expect(page.locator(".countdown-grid")).toHaveCount(0);
  await expect(page.getByRole("timer")).toHaveCount(2);
  expect(errors).toEqual([]);
});

test("keyboard, reduced motion, privacy, and accessibility", async ({ page, context }, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const external: string[] = [];
  page.on("request", request => { if (!request.url().startsWith("http://127.0.0.1:3100")) external.push(request.url()); });
  for (const route of routes) {
    await page.goto(route);
    expect((await new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze()).violations).toEqual([]);
  }
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0,0]);
  expect(external).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath("desktop.png"), fullPage: true });
  await page.setViewportSize({ width: 320, height: 740 });
  await page.screenshot({ path: testInfo.outputPath("mobile.png"), fullPage: true });
  expect((await new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze()).violations).toEqual([]);
});

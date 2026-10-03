import { test, expect } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";
import { deploymentConfig } from "../config/deployment.mjs";

const config = deploymentConfig({ ...process.env, NODE_ENV: "production" });
const existingRoutes = ["/", "/privacy", "/cookies", "/accessibility", "/sources", "/site-notice"];
const headings = [
  "Who is Kiran Ali?", "When was Kiran Ali born?", "Her Personality", "Her Inner Beauty",
  "What She Enjoys", "Her Creative Side", "The Calm She Brings", "What Makes Her Different",
  "In the Language of For Kiran", "About For Kiran",
];
const description = "Learn about Kiran Ali, Her personality, inner beauty, interests, birthday, and the story behind For Kiran.";

test("profile is a direct server-rendered page with environment-aware SEO and bot parity", async ({ request, page }) => {
  const documents: string[] = [];
  for (const userAgent of ["Profile browser audit", "Googlebot"]) {
    const response = await request.get("/kiran-ali", { headers: { "User-Agent": userAgent }, maxRedirects: 0 });
    expect(response.status()).toBe(200);
    expect(response.headers().location).toBeUndefined();
    expect(response.headers()["x-robots-tag"]?.includes("noindex") ?? false).toBe(!config.indexable);
    expect(response.headers()["set-cookie"]).toBeUndefined();
    const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    for (const heading of headings) expect(html).toContain(heading);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain('dateTime="2009-12-13"');
    expect(html).toContain("13 December 2009");
    expect(html).toContain("Drawing and writing");
    expect(html).toContain("Music, art and books");
    documents.push(html);
  }
  expect(documents[1]).toBe(documents[0]);
  await page.goto("/kiran-ali");
  expect(await page.title()).toBe("Kiran Ali | About Her | For Kiran");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", config.url + "/kiran-ali");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", config.url + "/kiran-ali");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", `${config.indexable ? "index" : "noindex"}, follow`);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
  expect(await page.locator("main").innerText()).not.toMatch(/\b(?:she|her|herself|you)\b/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.includes(config.url + "/kiran-ali")).toBe(config.indexable);
  expect(sitemap).not.toContain("<lastmod>");
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).not.toContain("Disallow: /kiran-ali");
});

test("existing pages never link to profile and the shared footer stays identical", async ({ page, request }) => {
  let footer = "";
  for (const route of existingRoutes) {
    const html = await (await request.get(route)).text();
    expect(html).not.toMatch(/<a\b[^>]*href="(?:https?:\/\/[^/]+)?\/kiran-ali(?:[?#][^"]*)?"/);
    await page.goto(route);
    await expect(page.locator('a[href*="/kiran-ali"]')).toHaveCount(0);
    const currentFooter = await page.locator("footer").innerHTML();
    if (!footer) footer = currentFooter;
    expect(currentFooter).toBe(footer);
  }
  await page.goto("/kiran-ali");
  expect(await page.locator("footer").innerHTML()).toBe(footer);
  await expect(page.getByRole("link", { name: "Experience For Kiran" })).toHaveAttribute("href", "/");
  await expect(page.locator('footer a[href*="/kiran-ali"]')).toHaveCount(0);
});

test("profile stays readable and its return navigation works without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 568 } });
  try {
    const page = await context.newPage();
    await page.goto("http://127.0.0.1:3100/kiran-ali");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Kiran Ali");
    for (const heading of headings) await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
    await page.getByRole("link", { name: "Experience For Kiran" }).click();
    await expect(page).toHaveURL("http://127.0.0.1:3100/");
    await expect(page.getByRole("link", { name: "Visit Kiran" })).toBeVisible();
  } finally { await context.close(); }
});

const sizes = [[320,568],[360,800],[375,812],[390,844],[412,915],[430,932],[768,1024],[820,1180],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[568,320]];
for (const [width, height] of sizes) {
  test(`profile reflows at ${width}×${height} without runtime errors`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    page.on("requestfailed", request => errors.push(request.url() + ": " + request.failure()?.errorText));
    await page.setViewportSize({ width, height });
    await page.goto("/kiran-ali");
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const element of await page.locator("main h1, main h2, main p, main a").all()) {
      expect(await element.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("canvas, #experience, .chapter-nav")).toHaveCount(0);
    await page.screenshot({ path: info.outputPath(`profile-${width}.png`), fullPage: true });
    expect(errors).toEqual([]);
  });
}

test("profile supports keyboard, contrast, reduced motion, forced colors and enlarged text", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/kiran-ali");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  const cta = page.getByRole("link", { name: "Experience For Kiran" });
  await cta.focus();
  expect(await cta.evaluate(el => getComputedStyle(el).outlineWidth)).toBe("2px");
  expect((await cta.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze()).violations).toEqual([]);
  await page.addStyleTag({ content: "html { font-size: 200%; }" });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await expect(cta).toBeVisible();
  expect(await cta.evaluate(el => getComputedStyle(el).outlineStyle)).toBe("solid");
});

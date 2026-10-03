import { test, expect } from "./fixtures";
import { deploymentConfig } from "../config/deployment.mjs";
const config=deploymentConfig({...process.env,NODE_ENV:"production"});

test("built environment controls indexing, canonical and verification", async ({page,request}) => {
  for (const route of ["/","/privacy","/cookies","/accessibility","/sources","/site-notice","/kiran-ali"]) {
    const response=await page.goto(route);
    const header=response?.headers()["x-robots-tag"];
    expect(header?.includes("noindex") ?? false).toBe(!config.indexable);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content",`${config.indexable?"index":"noindex"}, follow`);
    const canonical=await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).href).toBe(new URL(route,config.url).href);
    await expect(page.locator('meta[name="google-site-verification"]')).toHaveCount(config.googleVerification?1:0);
  }
  const sitemap=await (await request.get("/sitemap.xml")).text();
  expect((sitemap.match(/<loc>/g)||[]).length).toBe(config.indexable?7:0);
  expect(sitemap.includes(config.url+"/kiran-ali")).toBe(config.indexable);
  const robots=await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots.includes("Sitemap:")).toBe(config.indexable);
});

test("analytics bootstrap is production-only and page URLs are minimized", async ({page,context}) => {
  let requests=0;
  // Test the shipped integration without sending any visitor data to Vercel.
  await page.route("**/_vercel/insights/script.js", route=>{requests++; return route.fulfill({contentType:"application/javascript",body:"/* provider script intentionally stubbed in CI */"});});
  await page.goto("/?preview=unlocked&private=do-not-send#kiran");
  await expect(page.locator("#experience")).toHaveAttribute("data-motion","full");
  if(config.analytics) {
    await expect.poll(()=>requests).toBe(1);
    const result=await page.evaluate(()=>{
      const entries=window.vaq?.filter(([name])=>name==="beforeSend");
      const fn=entries?.at(-1)?.[1] as ((event:{type:string;url:string})=>unknown);
      return [fn({type:"pageview",url:location.href}),fn({type:"pageview",url:location.origin+"/private-name"}),fn({type:"event",url:location.href})];
    });
    expect(result).toEqual([{type:"pageview",url:config.url+"/"},null,null]);
    const profileEvent = await page.evaluate(() => {
      const entries = window.vaq?.filter(([name]) => name === "beforeSend");
      const fn = entries?.at(-1)?.[1] as ((event: {type: string; url: string}) => unknown);
      return fn({type: "pageview", url: location.origin + "/kiran-ali?private=do-not-send#calm-title"});
    });
    expect(profileEvent).toEqual({type: "pageview", url: config.url+"/kiran-ali"});
  } else {
    await page.waitForTimeout(250);
    expect(requests).toBe(0);
    await expect(page.locator('script[src*="insights"]')).toHaveCount(0);
  }
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(()=>[localStorage.length,sessionStorage.length])).toEqual([0,0]);
  await expect(page.locator(".time-preview-note")).toHaveCount(0);
  await expect(page.locator(".opening-moment")).toHaveAttribute("data-phase","PRE_EVENT");
});

test("privacy signals prevent analytics loading even when enabled", async ({page}) => {
  let requests=0;
  await page.route("**/_vercel/insights/script.js",route=>{requests++;return route.fulfill({contentType:"application/javascript",body:""});});
  await page.addInitScript(()=>Object.defineProperty(navigator,"globalPrivacyControl",{value:true}));
  await page.goto("/");
  await expect(page.locator("#experience")).toHaveAttribute("data-motion","full");
  await page.waitForTimeout(250);
  expect(requests).toBe(0);
  await expect(page.locator('script[src*="insights"]')).toHaveCount(0);
});

import { test, expect } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";

test("landscape opening, orientation changes and utility reflow", async ({ page }, info) => {
  for (const [width, height] of [[568,320],[667,375],[844,390],[932,430]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("button", {name:"Pause countdown"})).toBeVisible();
    const invitation = await page.getByRole("link", {name:"Visit Kiran"}).boundingBox();
    expect(invitation!.y + invitation!.height).toBeLessThanOrEqual(height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({path:info.outputPath(`landscape-${width}.png`)});
  }
  await page.getByRole("link", {name:"Visit Kiran"}).click();
  await page.setViewportSize({width:390,height:844});
  await expect(page.locator("#top")).not.toHaveAttribute("data-departing","true");
  await page.setViewportSize({width:320,height:568});
  for (const route of ["/privacy","/cookies","/accessibility","/sources","/site-notice"]) {
    await page.goto(route);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.getByRole("link",{name:"← For Kiran"})).toBeInViewport();
    await page.screenshot({path:info.outputPath(route.slice(1)+".png"),fullPage:true});
  }
});

test("keyboard focus stays in the sheet and text enlargement remains usable", async ({page}) => {
  await page.goto("/#beginning");
  const trigger=page.getByRole("button",{name:"Open chapter menu"});
  await trigger.focus(); await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  for (const key of ["Tab","Tab","Tab","Tab","Tab","Tab","Tab","Tab","Tab","Shift+Tab","Shift+Tab"]) {
    await page.keyboard.press(key);
    expect(await page.evaluate(() => !!document.activeElement?.closest("dialog"))).toBe(true);
  }
  await page.keyboard.press("Escape"); await expect(trigger).toBeFocused();
  await page.setViewportSize({width:640,height:480});
  await page.addStyleTag({content:"html { font-size: 200%; }"});
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await trigger.click();
  await expect(page.getByRole("button",{name:"Close chapter menu"})).toBeInViewport();
  await page.getByRole("button",{name:"Close chapter menu"}).click();
  await page.emulateMedia({forcedColors:"active",reducedMotion:"reduce"});
  await expect(page.locator("#kiran h1")).toHaveText("Kiran Ali");
});

test("stars stop offscreen, storage can be blocked and hydration stays stable", async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window,"localStorage",{get(){throw Error("Storage blocked");}});
    Object.defineProperty(window,"sessionStorage",{get(){throw Error("Storage blocked");}});
    const state = window as typeof window & {draws:number; shifts:number};
    state.draws=0; state.shifts=0;
    const original=CanvasRenderingContext2D.prototype.clearRect;
    CanvasRenderingContext2D.prototype.clearRect=function(...args) {state.draws++;return original.apply(this,args);};
    new PerformanceObserver(list => list.getEntries().forEach(entry => {
      const shift=entry as PerformanceEntry & {hadRecentInput:boolean;value:number};
      if(!shift.hadRecentInput) state.shifts+=shift.value;
    })).observe({type:"layout-shift",buffered:true});
  });
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto("/");
  await expect(page.locator(".star-canvas")).toHaveAttribute("data-rendered","true");
  expect(await page.evaluate(()=>document.querySelector("canvas")!.width/innerWidth)).toBeLessThanOrEqual(1.5);
  await page.evaluate(()=>document.getElementById("essence")!.scrollIntoView({behavior:"instant"}));
  await expect.poll(()=>page.locator("#experience").getAttribute("data-motion")).toBe("full");
  await page.waitForTimeout(150);
  const draws=await page.evaluate(()=>(window as typeof window & {draws:number}).draws);
  await page.waitForTimeout(300);
  expect(await page.evaluate(()=>(window as typeof window & {draws:number}).draws)).toBe(draws);
  expect(await page.evaluate(()=>(window as typeof window & {shifts:number}).shifts)).toBeLessThan(.1);
  expect(errors).toEqual([]);
});

test("icons, security headers, error recovery and 404 are coherent", async ({page,request}) => {
  const response=await request.get("/");
  expect(response.headers()["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(response.headers()["x-powered-by"]).toBeUndefined();
  await page.goto("/");
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("sizes","180x180");
  const icon=await request.get("/apple-icon");
  expect(icon.headers()["content-type"]).toContain("image/png");
  expect((await icon.body()).readUInt32BE(16)).toBe(180);
  await page.goto("/this-star-does-not-exist");
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content",/noindex/);
  await expect(page.getByRole("link",{name:"Return to Kiran"})).toBeVisible();
  expect((await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze()).violations).toEqual([]);
  // Exercise the actual boundary without adding a public test route.
  await page.addInitScript(() => Object.defineProperty(navigator,"deviceMemory",{configurable:true,get(){throw Error("Simulated environment failure");}}));
  await page.goto("/");
  await expect(page.getByRole("heading",{name:"A moment interrupted."})).toBeVisible();
  await page.evaluate(()=>Object.defineProperty(navigator,"deviceMemory",{configurable:true,value:4}));
  await page.getByRole("button",{name:"Try again"}).click();
  await expect(page.getByRole("link",{name:"Visit Kiran"})).toBeVisible();
});

test("final mobile chapters remain composed with motion reduced", async ({page},info) => {
  await page.emulateMedia({reducedMotion:"reduce"});
  for(const [width,height] of [[320,568],[390,844],[820,1180]]) {
    await page.setViewportSize({width,height});
    await page.goto("/");
    await page.locator("body").click({position:{x:2,y:2}});
    for(const id of ["beginning","december-sky","in-her-own-way","kiran","essence","harder-to-describe","dreamer","finale"]) {
      const section=page.locator("#"+id);
      await section.scrollIntoViewIfNeeded();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await section.screenshot({path:info.outputPath(`${width}-${id}.png`)});
    }
  }
});


import { test, expect } from "./fixtures";
import AxeBuilder from "@axe-core/playwright";
import { TARGET_TIME as T, UNLOCK_TIME, remainingTime, timePhase } from "../lib/countdown";

const cases = [
  [-1000,"PRE_EVENT"],[0,"BIRTHDAY_LOCKED"],[1000,"BIRTHDAY_LOCKED"],
  [1800000,"BIRTHDAY_LOCKED"],[3599000,"BIRTHDAY_LOCKED"],
  [3600000,"UNLOCKED"],[3601000,"UNLOCKED"],
] as const;
test("absolute event and unlock boundaries", () => {
  expect(UNLOCK_TIME).toBe(Date.parse("2026-12-12T20:00:00Z"));
  for(const [offset,phase] of cases) {
    expect(timePhase(T+offset)).toBe(phase);
    expect(remainingTime(T+offset,UNLOCK_TIME).complete).toBe(offset>=3600000);
  }
  expect(remainingTime(T,UNLOCK_TIME)).toMatchObject({hours:1,minutes:0,seconds:0});
  expect(remainingTime(T+1800000,UNLOCK_TIME)).toMatchObject({hours:0,minutes:30,seconds:0});
  expect(remainingTime(T+3599000,UNLOCK_TIME).seconds).toBe(1);
});

test("every boundary renders correctly after arrival and refresh; production ignores preview", async ({page}) => {
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});
  for(const [offset,phase] of cases) {
    await page.clock.setFixedTime(T+offset);
    for(const load of ["first","refresh"]) {
      if(load==="first") await page.goto("/?preview=unlocked&state=unlocked&previewTime=2099-01-01");
      else await page.reload();
      await expect(page.locator(".opening-moment")).toHaveAttribute("data-phase",phase);
      await expect(page.locator("#private-chapter")).toHaveAttribute("data-phase",phase);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator(".time-preview-note")).toHaveCount(0);
      await expect(page.locator("[data-celebrate],[data-unlocking]")).toHaveCount(0);
      if(phase==="PRE_EVENT") {
        await expect(page.locator(".countdown-grid")).toBeVisible();
        await expect(page.locator("#private-chapter [role=timer]")).toHaveCount(0);
      } else await expect(page.getByRole("heading",{name:"Happy Birthday, Kiran."})).toBeVisible();
      await expect(page.locator(".private-entry")).toHaveCount(phase==="UNLOCKED"?1:0);
      if(phase==="UNLOCKED") {
        await expect(page.locator(".private-entry")).toHaveAttribute("aria-disabled","true");
        await page.locator(".private-entry").focus(); await page.keyboard.press("Enter");
        expect(page.url()).toContain("preview=unlocked");
        await expect(page.locator("input")).toHaveCount(0);
      } else if(phase==="BIRTHDAY_LOCKED") {
        const time=remainingTime(T+offset,UNLOCK_TIME);
        const digits=[time.hours,time.minutes,time.seconds].map(n=>String(n).padStart(2,"0")).join(" : ");
        for(const timer of await page.locator(".secondary-digits").all()) await expect(timer).toContainText(digits);
      }
    }
  }
  expect(errors).toEqual([]);
});

test("live boundaries happen once even with paused readout; suspension catches up", async ({page}) => {
  // Freeze between explicit advances: browser action latency must not shift exact assertions.
  await page.clock.install({time:T-60000});
  await page.goto("/");
  // Let hydration initialize the shared zero-delay clock before freezing it.
  await expect(page.getByRole("button",{name:"Pause countdown",exact:true})).toBeVisible();
  await page.clock.pauseAt(T-1000);
  await page.getByRole("button",{name:"Pause countdown",exact:true}).click();
  await page.clock.runFor(1000);
  await expect(page.locator(".opening-moment")).toHaveAttribute("data-phase","BIRTHDAY_LOCKED");
  await expect(page.locator(".opening-moment")).toHaveAttribute("data-celebrate","true");
  await expect(page.getByRole("status")).toContainText("Happy Birthday");
  await page.clock.runFor(4000);
  await expect(page.locator(".opening-moment")).not.toHaveAttribute("data-celebrate","true");
  await page.getByRole("button",{name:"Reduce decorative motion"}).click();
  await page.getByRole("button",{name:"Reduce decorative motion"}).click();
  await expect(page.locator(".opening-moment")).not.toHaveAttribute("data-celebrate","true");
  await page.clock.fastForward(1796000);
  await expect(page.locator(".secondary-digits").first()).toContainText("00 : 30 : 00");
  // A suspended page skips stale animation but always corrects the absolute state.
  await page.clock.setSystemTime(UNLOCK_TIME+1000);
  await page.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));
  await expect(page.locator("#private-chapter")).toHaveAttribute("data-phase","UNLOCKED");
  await expect(page.locator("#private-chapter")).not.toHaveAttribute("data-unlocking","true");
  await expect(page.getByRole("status")).toContainText("time lock has ended");
});

test("unlock animation is visible-only and reduced motion remains intentional", async ({page}) => {
  await page.clock.install({time:UNLOCK_TIME-1000});
  await page.goto("/#private-chapter");
  await page.locator("#private-chapter").scrollIntoViewIfNeeded();
  await page.clock.runFor(1000);
  await expect(page.locator("#private-chapter")).toHaveAttribute("data-unlocking","true");
  await expect(page.locator(".private-entry")).toBeVisible();
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator("#private-chapter")).not.toHaveAttribute("data-unlocking","true");
  expect(await page.locator(".chapter-seal").evaluate(el=>getComputedStyle(el).animationName)).toBe("none");
});

test("birthday and access layouts at all requested sizes and accessibility", async ({page},info) => {
  test.setTimeout(90000);
  await page.emulateMedia({reducedMotion:"reduce"});
  const sizes=[[320,568],[360,800],[375,812],[390,844],[412,915],[430,932],[768,1024],[820,1180],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[568,320],[844,390]];
  for(const offset of [1800000,3601000]) {
    await page.clock.setFixedTime(T+offset);
    for(const [width,height] of sizes) {
      await page.setViewportSize({width,height}); await page.goto("/");
      await expect(page.getByRole("heading",{name:"Happy Birthday, Kiran."})).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      const cta=await page.getByRole("link",{name:"Visit Kiran"}).boundingBox();
      expect(cta!.y+cta!.height).toBeLessThanOrEqual(height);
      if([320,390,1440,568].includes(width)) {
        await page.screenshot({path:info.outputPath(`hero-${offset}-${width}.png`)});
        await page.locator("#private-chapter").screenshot({path:info.outputPath(`door-${offset}-${width}.png`)});
      }
    }
    await page.setViewportSize({width:320,height:568});
    await page.goto("/");
    expect((await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze()).violations).toEqual([]);
  }
});


test("signature sky is finite, adapts to phones and respects reduced motion", async ({page},testInfo) => {
  await page.clock.install({time:T-1000});
  for(const [width,height] of [[1440,900],[320,568]]) {
    await page.setViewportSize({width,height});
    await page.clock.setFixedTime(T-1000);
    await page.goto("/");
    await expect(page.locator("#experience")).toHaveAttribute("data-motion","full");
    await page.clock.setFixedTime(T);
    await page.clock.runFor(1000);
    await expect(page.locator(".birthday-sky")).toBeVisible();
    const effects=await page.locator(".birthday-sky").evaluate(el=>({
      meteors:[...el.querySelectorAll(".birthday-meteor")].filter(e=>getComputedStyle(e).display!=="none").length,
      sparks:[...el.querySelectorAll(".birthday-spark")].filter(e=>getComputedStyle(e).display!=="none").length,
      finite:el.getAnimations({subtree:true}).every(a=>a.effect?.getTiming().iterations===1),
    }));
    expect(effects).toEqual({meteors:width<768?2:3,sparks:width<768?7:9,finite:true});
    // Sample the peak deterministically without letting screenshots race the short effect.
    await page.locator(".birthday-sky").evaluate(el=>el.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=850;}));
    await page.screenshot({path:testInfo.outputPath(`birthday-peak-${width}.png`)});
    await page.clock.setFixedTime(T+4000);
    await page.clock.runFor(1000);
    await expect(page.locator(".birthday-sky")).not.toBeVisible();
    expect(await page.locator(".birthday-sky").evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0);
    await expect(page.getByRole("heading",{name:"Happy Birthday, Kiran."})).toBeVisible();
  }
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.clock.setFixedTime(T-1000); await page.goto("/");
  await page.clock.setFixedTime(T); await page.clock.runFor(1000);
  await expect(page.locator(".birthday-sky")).not.toBeVisible();
  await expect(page.getByRole("heading",{name:"Happy Birthday, Kiran."})).toBeVisible();
  await expect(page.locator("#top > .entry-meteor")).toHaveCount(1);
  await expect(page.locator(".opening-content .entry-meteor")).toHaveCount(0);
});

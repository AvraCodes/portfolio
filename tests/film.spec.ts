import { expect, test } from "@playwright/test";

test("the film loads only when opened, plays the right cut and gives the page back", async ({ page, isMobile }) => {
  const asked: string[] = [];
  page.on("request", (request) => { if (request.url().includes("/film/")) asked.push(new URL(request.url()).pathname); });
  await page.addInitScript(() => localStorage.setItem("intro", "seen"));
  await page.goto("/", { waitUntil: "networkidle" });
  expect(asked).toEqual([]);

  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  const link = page.getByRole("link", { name: "Film" });
  await link.click();
  const player = page.getByRole("dialog", { name: "Film" }), video = page.locator(".film-player video");
  await expect(player).toBeVisible();
  await expect(video).toHaveAttribute("src", isMobile ? "/film/tall.mp4" : "/film/wide.mp4");
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0.2);
  expect(await video.evaluate((el: HTMLVideoElement) => Math.round(el.duration))).toBe(18);

  await page.keyboard.press("Escape");
  await expect(player).toBeHidden();
  expect(await video.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  await expect(isMobile ? page.getByRole("button", { name: "Menu" }) : link).toBeFocused();

  // At the end it closes by itself.
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await link.click();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0.1);
  await video.evaluate((el: HTMLVideoElement) => { el.currentTime = el.duration - 0.2; });
  await expect(player).toBeHidden();
});

test("the site stays quiet under the film, and its sound returns afterwards", async ({ page, isMobile }) => {
  await page.addInitScript(() => {
    localStorage.setItem("intro", "seen");
    const made: AudioContext[] = [], Real = window.AudioContext;
    window.AudioContext = class extends Real { constructor() { super(); made.push(this); } };
    Object.assign(window, { made });
  });
  const states = () => page.evaluate(() => (window as unknown as { made: AudioContext[] }).made.map(({ state }) => state));
  await page.goto("/", { waitUntil: "networkidle" });
  if (isMobile) await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("button", { name: "Sound" }).filter({ visible: true }).last().click(); // the phone menu has its own
  await expect.poll(states).toEqual(["running"]);
  await page.getByRole("link", { name: "Film" }).click();
  await expect.poll(states).toEqual(["suspended"]);
  await page.keyboard.press("m");
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange"))); // back from another tab
  await page.waitForTimeout(300);
  expect(await states()).toEqual(["suspended"]);
  await page.keyboard.press("Escape");
  await expect.poll(states).toEqual(["running"]);
});

test("the film starts on a double-click, loads again after an error and closes on Back", async ({ page, isMobile }) => {
  await page.addInitScript(() => localStorage.setItem("intro", "seen"));
  await page.goto("/work/coco", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: /close/i }).click();
  await expect(page).toHaveURL(/#work-coco$/);
  await expect(async () => { // the nav is there at the top of the page; an unfinished jump would undo the scroll
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(200);
    expect(await page.evaluate(() => scrollY)).toBe(0);
  }).toPass();
  const menu = async () => { if (isMobile) await page.getByRole("button", { name: "Menu" }).click(); };
  const link = page.getByRole("link", { name: "Film" }), video = page.locator(".film-player video");
  await page.route("**/film/*.mp4", (route) => route.abort());
  await menu();
  await link.click();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => !!el.error)).toBe(true);
  await page.keyboard.press("Escape");
  await page.unroute("**/film/*.mp4");
  await menu();
  await link.dblclick();
  await expect.poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0.3);
  await page.goBack();
  await expect(page.getByRole("dialog", { name: "Film" })).toBeHidden();
});

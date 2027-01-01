import { expect, test, type Page } from "@playwright/test";

const watchAudio = async (page: Page) => {
  await page.addInitScript(() => {
    const made: AudioContext[] = [];
    const Real = window.AudioContext;
    window.AudioContext = class extends Real { constructor() { super(); made.push(this); } };
    Object.assign(window, { made });
  });
  return () => page.evaluate(() => (window as unknown as { made: AudioContext[] }).made.map(({ state }) => state));
};

test("sound stays off and unloaded until asked for, then plays and is remembered", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const states = await watchAudio(page);
  await page.goto("/#about");
  const sound = page.getByRole("button", { name: "Sound" });
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await page.mouse.click(5, 300);
  expect(await states()).toEqual([]);

  const width = () => sound.evaluate((el) => el.clientWidth), off = await width();
  await sound.evaluate((el: HTMLElement) => el.click());
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  expect(await width()).toBe(off); // the nav must not shift
  await expect.poll(states).toEqual(["running"]);

  await page.reload();
  await expect(sound).toHaveAttribute("aria-pressed", "true");
  await page.mouse.click(5, 300); // browsers want a gesture first
  await expect.poll(states).toEqual(["running"]);
  await sound.evaluate((el: HTMLElement) => el.click());
  await expect.poll(states).toEqual(["suspended"]);
  expect(errors).toEqual([]);
});

test("Back does not bring the sound back after it was turned off", async ({ page }) => {
  const states = await watchAudio(page);
  const sound = page.getByRole("button", { name: "Sound" });
  await page.goto("/work/coco");
  await sound.click();
  await expect.poll(states).toEqual(["running"]);
  // What a page kept for the Back button sees after sound went off on the next page. CI's browser does not keep pages.
  await page.evaluate(() => {
    localStorage.setItem("sound", "off");
    dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
  });
  await expect(sound).toHaveAttribute("aria-pressed", "false");
  await expect.poll(states).toEqual(["suspended"]);
});

test("a swipe or Esc first does not stop remembered sound from starting", async ({ page, isMobile }) => {
  await watchAudio(page);
  await page.addInitScript(() => localStorage.setItem("sound", "on"));
  await page.goto("/#about");
  // Playwright's own evaluate and expect(locator) count as a visitor's click, so this reads the page without them.
  const client = await page.context().newCDPSession(page);
  const read = async (expression: string) => (await client.send("Runtime.evaluate", { expression, returnByValue: true })).result.value;
  const states = () => read("made.map(({ state }) => state).join()");
  await expect.poll(() => read("document.querySelector('.nav-sound').ariaPressed")).toBe("true");
  expect(await read("navigator.userActivation.hasBeenActive")).toBe(false);
  if (isMobile) {
    const before = await read("scrollY");
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", y?: number) =>
      client.send("Input.dispatchTouchEvent", { type, touchPoints: y ? [{ x: 5, y }] : [] });
    await touch("touchStart", 600);
    for (const y of [560, 500, 420, 340]) await touch("touchMove", y);
    await touch("touchEnd");
    await expect.poll(() => read("scrollY")).toBeGreaterThan(before + 50);
  } else await page.keyboard.press("Escape");
  expect(await states()).toBe("");
  if (isMobile) await page.touchscreen.tap(5, 300);
  else await page.keyboard.press("a");
  await expect.poll(states).toBe("running");
});

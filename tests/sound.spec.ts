import { expect, test } from "@playwright/test";

test("sound stays off and unloaded until asked for, then plays and is remembered", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    const made: AudioContext[] = [];
    const Real = window.AudioContext;
    window.AudioContext = class extends Real { constructor() { super(); made.push(this); } };
    Object.assign(window, { made });
  });
  const states = () => page.evaluate(() => (window as unknown as { made: AudioContext[] }).made.map(({ state }) => state));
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

import { expect, test } from "@playwright/test";
import { cases } from "../src/content/cases";
import { projects } from "../src/content/projects";

test("a card opens its case, and Esc returns to that card", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await page.goto("/#work-coco");
  await page.waitForSelector(".work-active");
  await page.getByRole("link", { name: "View case for coco" }).click();
  await expect(page).toHaveURL(/\/work\/coco$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("coco");
  await expect(page.locator(".case-media canvas")).toBeVisible();
  await page.mouse.wheel(0, 900);
  await expect(page.getByRole("button", { name: /motion/i })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/#work-coco$/);
  await expect(page.locator("#work-coco + article")).toBeInViewport();
  expect(errors).toEqual([]);
});

test("switching coco's stages off shows the recorded mistakes", async ({ page }) => {
  await page.goto("/work/coco");
  const classifier = page.getByRole("switch", { name: "Classifier" }), skeptic = page.getByRole("switch", { name: "Skeptic" });
  const state = (name: string) => page.locator(`.inbox [data-state="${name}"]`);
  await expect(state("missed")).toHaveCount(0);
  await expect(state("alarm")).toHaveCount(0);
  await skeptic.click();
  await expect(state("alarm")).toHaveCount(2);
  await classifier.press("Space");
  await expect(state("missed")).toHaveCount(3);
  await expect(page.getByText("13 missed, 0 false alarms")).toBeVisible();
  await skeptic.click(); // needs the classifier, so it brings that back too
  await expect(classifier).toBeChecked();
  await expect(state("caught")).toHaveCount(5);
  await expect(page.locator(".inbox-list a")).toHaveCount(0); // the scam addresses must never be links
});

test("a case reads in full without scripts, and fits every width", async ({ browser, baseURL }) => {
  for (const width of [320, 390, 844, 1024, 1440]) {
    const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width, height: 800 } });
    const page = await context.newPage();
    await page.goto("/work/coco");
    for (const text of ["The goal", "The challenge", "The result", "46/46"]) await expect(page.getByText(text, { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: /close/i })).toHaveAttribute("href", "/#work-coco");
    const wide = await page.locator("html").evaluate((el) => [...el.querySelectorAll(".case h1, .case h2, .case dd, .case dt, .inbox-says")].filter((x) => x.getBoundingClientRect().right > el.clientWidth + 1).map((x) => x.textContent));
    expect(wide, `${width}px`).toEqual([]);
    await context.close();
  }
});

test("every case can be read without scripts", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false }), page = await context.newPage();
  for (const [slug, { goal, challenge, result }] of Object.entries(cases)) {
    await page.goto(`/work/${slug}`);
    for (const text of [goal, challenge, result]) await expect(page.getByText(text), slug).toBeVisible();
  }
  await context.close();
});

test("no case page slides sideways", async ({ page }) => {
  for (const { slug } of projects) {
    await page.goto(`/work/${slug}`);
    for (const width of [320, 390, 844, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${slug} at ${width}px`).toBeLessThanOrEqual(width);
    }
  }
});

test("the empty part of the nav lets clicks through to the page", async ({ page }) => {
  await page.goto("/work/coco");
  const through = await page.locator(".nav").evaluate((nav) => {
    const box = nav.getBoundingClientRect(), first = [...nav.children].find((child) => child.getBoundingClientRect().width)!.getBoundingClientRect();
    return !nav.contains(document.elementFromPoint((box.left + first.left) / 2, box.top + box.height / 2));
  });
  expect(through).toBe(true);
});

test("a page without chapters always shows its nav", async ({ page }) => {
  await page.goto("/work/skynet");
  await page.evaluate(() => { document.documentElement.dataset.chrome = "hidden"; }); // as left behind by the home page
  await expect(page.locator("html")).not.toHaveAttribute("data-chrome");
});

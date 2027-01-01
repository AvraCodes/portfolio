import { expect, test } from "@playwright/test";
import { projects } from "../src/content/projects";

test("every project opens, stacks and can be reached with the keyboard", async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await page.goto("/#work");
  await page.waitForSelector(".work-active");
  const cards = page.locator(".work-card"), anchors = page.locator(".work-target");
  await expect(cards).toHaveCount(projects.length);
  if (!isMobile) {
    await page.locator(".work-index a").first().click();
    await expect.poll(() => anchors.first().evaluate((el) => Math.round(el.getBoundingClientRect().top))).toBe(0);
  }
  for (const [i, { slug, name }] of projects.entries()) {
    await anchors.nth(i).evaluate((el) => el.scrollIntoView());
    await expect(cards.nth(i)).toHaveAttribute("data-open", "");
    await expect(cards.nth(i).locator("canvas")).toBeVisible();
    await expect(cards.nth(i).getByRole("link", { name: `View case for ${name}` })).toHaveAttribute("href", `/work/${slug}`);
    const response = await page.request.get(`/work/${slug}`, { maxRedirects: 0 });
    expect(response.status(), slug).toBe(200);
  }
  // A card that is covered by the next one must come back into view when it gets the focus.
  await cards.last().getByRole("link").focus();
  await page.keyboard.press("Shift+Tab");
  const previous = cards.nth(projects.length - 2).getByRole("link");
  await expect(previous).toBeFocused();
  await expect(previous).toBeInViewport();

  await page.getByRole("button", { name: /motion/i }).evaluate((el: HTMLElement) => el.click());
  await expect(page.locator(".work-scene canvas")).toHaveCount(0);
  await expect(cards.first()).toHaveCSS("position", "relative");
  expect(errors).toEqual([]);
});

test("projects show their pictures and links without animation", async ({ browser, baseURL }, info) => {
  for (const mode of [{ javaScriptEnabled: false }, { reducedMotion: "reduce" as const }]) {
    const context = await browser.newContext({ baseURL, viewport: info.project.use.viewport, ...mode });
    const page = await context.newPage();
    await page.goto("/#work");
    for (const { slug } of projects) {
      const card = page.locator(`[data-project="${slug}"]`);
      await card.evaluate((el) => el.scrollIntoView());
      await expect(card.locator(".work-link")).toBeVisible();
      await expect.poll(() => card.locator("img").evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    await page.locator(".work-link").last().click();
    await expect(page.locator("main h1")).toHaveText("Alvyn");
    await page.locator("main a").click();
    await expect(page.locator("#work-alvyn + article")).toBeInViewport();
    await context.close();
  }
});

test("project cards fit every width", async ({ page, isMobile }) => {
  await page.goto("/#work");
  await page.waitForSelector(".work-active");
  for (const width of isMobile ? [360, 390, 430] : [768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = () => page.evaluate(() => [
      document.documentElement.scrollWidth - innerWidth,
      ...[...document.querySelectorAll(".work-info")].map((el) => el.scrollWidth - el.clientWidth),
    ].filter((px) => px > 0));
    await expect.poll(overflow, { message: `${width}px` }).toEqual([]);
  }
});

test("a picture opens its project even while text is selected", async ({ page }) => {
  await page.goto("/#work-coco");
  await page.waitForSelector(".work-active");
  const card = page.locator('[data-project="coco"]');
  await expect(card).toHaveAttribute("data-open", "");
  await card.locator(".work-blurb").evaluate((el) => getSelection()!.selectAllChildren(el));
  await card.locator(".work-blurb").click({ trial: true });
  await card.locator(".work-blurb").dispatchEvent("click");
  await expect(page).toHaveURL(/#work-coco$/);
  await card.locator(".work-frame").dispatchEvent("click");
  await expect(page).toHaveURL(/\/work\/coco$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);

  // Back home at the same scroll position, the clock has to read the page again.
  await page.locator("main a").click();
  await expect(page.locator(".work-active")).toBeVisible();
  await expect(page.locator(".hud-foot").last()).toContainText("WORK", { ignoreCase: true });
});

test("short screens scroll through the cards, and print shows everything", async ({ page }) => {
  for (const size of [{ width: 844, height: 390 }, { width: 375, height: 553 }]) {
    await page.setViewportSize(size);
    await page.goto("/#work");
    await page.waitForSelector(".work-active");
    await expect(page.locator(".work-card").first()).toHaveCSS("position", "relative");
    await page.locator(".work-target").nth(1).evaluate((el) => el.scrollIntoView());
    await expect(page.locator(".work-panel").first()).toHaveCSS("transform", /none|matrix\(1, 0, 0, 1, 0, 0\)/);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.emulateMedia({ media: "print" });
  for (const part of [".work-blurb", ".work-link", ".work-line span"])
    await expect(page.locator(".work-card").last().locator(part).first()).toHaveCSS("opacity", "1");
  await expect(page.locator(".work-card").last().locator(".work-line span").first()).toHaveCSS("transform", "none");
});

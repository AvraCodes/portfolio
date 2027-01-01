import { expect, test } from "@playwright/test";

test("home loads cleanly and never scrolls sideways", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  page.on("pageerror", (error) => problems.push(String(error)));
  page.on("requestfailed", (request) => problems.push(`${request.url()} ${request.failure()?.errorText}`));
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/avra paul/i);
  const overflow = await page.evaluate(() => {
    window.scrollTo(500, 0);
    return window.scrollX;
  });
  expect(overflow).toBe(0);
  expect(problems).toEqual([]);
});

test("content is there with reduced motion and without JavaScript", async ({ browser, baseURL }) => {
  for (const options of [{ reducedMotion: "reduce" as const }, { javaScriptEnabled: false }]) {
    const context = await browser.newContext({ baseURL, ...options });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await context.close();
  }
});

test("old links and the résumé still resolve", async ({ request }) => {
  for (const path of ["/projects", "/about", "/contact", "/blogs/any", "/work/job-queue", "/work/geodisha", "/work/alvyn", "/work/brewweb", "/work/skynet", "/assets/resume/old.pdf", "/avra-paul-resume.pdf", "/robots.txt", "/sitemap.xml"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test("motion follows the system setting until the visitor chooses", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-motion", "off");
  await page.getByRole("button", { name: /motion/i }).click();
  await expect(root).toHaveAttribute("data-motion", "on");
  await page.reload();
  await expect(root).toHaveAttribute("data-motion", "on");
  await context.close();
});

test("scrolling the hero plays its scenes", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-motion", "on");
  await expect(root).not.toHaveAttribute("data-scene");
  await expect(page.getByRole("link", { name: "See the work" })).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await expect(root).toHaveAttribute("data-scene", "role");
  // Gone from view means gone from the tab order too.
  await expect(page.getByRole("link", { name: "See the work" })).toBeHidden();
  await expect(page.getByText("I keep score.")).toBeVisible();
});

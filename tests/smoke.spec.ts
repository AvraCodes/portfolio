import { brotliCompressSync } from "node:zlib";
import { expect, test, type Response } from "@playwright/test";

const returning = () => localStorage.setItem("intro", "seen");

test("home loads cleanly and never scrolls sideways", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => message.type() === "error" && problems.push(message.text()));
  page.on("pageerror", (error) => problems.push(String(error)));
  page.on("requestfailed", (request) => problems.push(`${request.url()} ${request.failure()?.errorText}`));
  await page.addInitScript(returning);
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
    for (const text of ["I build AI agents and data tools, then try hard to break them.", "Proof is the job.", "avrapaul17@gmail.com"]) await expect(page.getByText(text).filter({ visible: true }).last()).toBeVisible();
    await context.close();
  }
});

test("old links land where they should, and files still resolve", async ({ page, request }) => {
  const moved = { "/projects": "/#work", "/about": "/#about", "/contact": "/#contact", "/blogs/any": "/", "/work/job-queue": "/#work", "/work/geodisha": "/#work", "/assets/resume/old.pdf": "/avra-paul-resume.pdf" };
  for (const [from, to] of Object.entries(moved)) expect((await request.get(from, { maxRedirects: 0 })).headers().location, from).toBe(to);
  for (const path of ["/avra-paul-resume.pdf", "/robots.txt", "/sitemap.xml"]) expect((await request.get(path)).status(), path).toBe(200);
  const order = ["alvyn", "zoya", "adrian", "comment-category-prediction", "coco", "skynet", "sidestep", "brewweb"]; // the owner's choice
  await page.goto("/");
  expect(await page.locator(".work-target").evaluateAll((cards) => cards.map(({ id }) => id.replace("work-", "")))).toEqual(order);
});

test("the security policy lets nothing in from other sites", async ({ request }) => {
  for (const path of ["/", "/work/coco"]) {
    const policy = (await request.get(path)).headers()["content-security-policy"];
    for (const rule of ["default-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'self'"]) expect(policy, path).toContain(rule);
    expect(policy.match(/https?:\/\/\S+/g), path).toEqual(["https://vercel.com"]);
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
  await page.addInitScript(returning);
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-motion", "on");
  await expect(root).not.toHaveAttribute("data-scene");
  await expect(page.getByRole("link", { name: "See the work" })).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: document.getElementById("identity")!.offsetHeight - innerHeight, behavior: "instant" }));
  await expect(root).toHaveAttribute("data-scene", "role");
  // Gone from view means gone from the tab order too.
  await expect(page.getByRole("link", { name: "See the work" })).toBeHidden();
  await expect(page.getByText("I keep score.")).toBeVisible();
});

test("the intro plays once, opens onto the page by itself and never returns", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  await expect(page.getByRole("button", { name: "Skip intro" })).toBeVisible();
  await expect(root).not.toHaveAttribute("data-intro", { timeout: 12_000 });
  await page.reload();
  await expect(root).toHaveAttribute("data-motion", "on");
  await expect(root).not.toHaveAttribute("data-intro");
});

test("any key skips the intro, and a link to a section never shows it", async ({ page, browser, baseURL }) => {
  await page.goto("/");
  const skip = page.getByRole("button", { name: "Skip intro" });
  await expect(skip).toBeVisible();
  await expect(async () => {
    await page.keyboard.press("Escape");
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", { timeout: 1500 });
  }).toPass({ timeout: 5000 }); // well before the 7 s it takes on its own
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  const other = await (await browser.newContext({ baseURL })).newPage();
  await other.goto("/#identity");
  await expect(other.getByRole("button", { name: "Skip intro" })).toBeHidden();
  await other.context().close();
});

test("the page still appears if the scripts never load", async ({ page }) => {
  await page.route("**/*.js", (route) => route.abort());
  await page.goto("/");
  const skip = page.getByRole("button", { name: "Skip intro" });
  await expect(skip).toBeVisible();
  // Jump to the end of the 10 second CSS fallback.
  await page.evaluate(() => document.querySelector(".intro")!.getAnimations().forEach((animation) => animation.finish()));
  await expect(skip).toBeHidden();
  await expect(page.locator(".intro-hello")).toBeHidden();
  await page.getByRole("link", { name: "See the work" }).click({ trial: true });
});

test("the phone menu opens, traps focus and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "phones only");
  await page.addInitScript(returning);
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).tap();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu.getByRole("link", { name: "Contact" })).toBeVisible();
  for (let i = 0; i < 12; i++) await page.keyboard.press("Tab");
  expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest("dialog"))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await page.getByRole("button", { name: "Menu" }).tap();
  await menu.getByRole("link", { name: "Work" }).tap();
  await expect(menu).toBeHidden();
});

test("the email address copies, and says so", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.addInitScript(returning);
  await page.goto("/");
  await page.getByRole("button", { name: /Copy email address/ }).click();
  await expect(page.getByRole("status").filter({ hasText: "Email address copied" })).toBeAttached();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("avrapaul17@gmail.com");
});

test("text that animates in ends up as plain, visible text", async ({ page }) => {
  await page.addInitScript(returning);
  await page.goto("/");
  const title = page.getByRole("heading", { name: "Bring the hard part" });
  await title.scrollIntoViewIfNeeded();
  await expect(title).toHaveCSS("opacity", "1");
  await expect(title.locator("div")).toHaveCount(0);
});

test("starting further down or printing leaves nothing blank", async ({ page }) => {
  await page.addInitScript(returning);
  await page.goto("/#contact");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
  const mark = page.locator(".about mark").first();
  await mark.scrollIntoViewIfNeeded();
  await expect(mark).toHaveCSS("background-size", "100% 100%");

  await page.goto("about:blank");
  await page.goto("/");
  const title = page.getByRole("heading", { name: "Bring the hard part" });
  await expect(title).toHaveCSS("opacity", "0");
  await page.emulateMedia({ media: "print" });
  await expect(title).toHaveCSS("opacity", "1");
});

test("a phone without JavaScript can still navigate", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 360, height: 640 } });
  const page = await context.newPage();
  await page.goto("/");
  for (const name of ["Work", "Services", "About", "Contact"]) await expect(page.getByRole("navigation").getByRole("link", { name })).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
  await context.close();
});

const BUDGET = 185; // KB, brotli: about 115 for Next.js and React, 70 for ours

test("the first load stays within its JavaScript budget", async ({ page }) => {
  const sizes: Promise<number>[] = [];
  const weigh = (response: Response) => {
    if (response.url().includes("/_next/") && response.url().includes(".js")) sizes.push(response.body().then((body) => brotliCompressSync(body).length));
  };
  page.on("response", weigh);
  await page.goto("/", { waitUntil: "networkidle" });
  page.off("response", weigh); // a late script must not outlive the test
  const total = (await Promise.all(sizes)).reduce((a, b) => a + b, 0) / 1024;
  console.log(`first load: ${total.toFixed(1)} KB of JavaScript`);
  expect(total).toBeGreaterThan(50); // otherwise nothing was measured
  expect(total).toBeLessThan(BUDGET);
});

test("a wrong address gets a real 404 page, and shared links carry a picture", async ({ page }) => {
  await page.addInitScript(returning);
  expect((await page.goto("/nothing-here"))!.status()).toBe(404);
  await page.getByRole("link", { name: "Back to the start" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/avra paul/i);
  const image = await page.locator('meta[property="og:image"]').getAttribute("content");
  const response = await page.request.get(new URL(image!).pathname);
  expect(response.headers()["content-type"]).toContain("image/");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
});

test("the bars get a dark fade over scrolling sections, and none over the hero", async ({ page, isMobile }) => {
  await page.addInitScript(returning);
  await page.goto("/");
  const fade = () => page.evaluate(() => [getComputedStyle(document.body, "::before").opacity, getComputedStyle(document.body, "::after").opacity].join());
  expect(await fade()).toBe("0,0");
  const card = await page.locator(".work-card").nth(1).evaluate((el) => el.getBoundingClientRect().top + scrollY);
  await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), card);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.chrome)).toBe("hidden");
  await page.evaluate((y) => scrollTo({ top: y - 200, behavior: "instant" }), card); // up brings the bars back
  await expect.poll(fade).toBe("1,1");

  if (!isMobile) return;
  await page.getByRole("button", { name: "Menu" }).click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await menu.getByRole("button", { name: /Sound/ }).click();
  await expect(menu.getByRole("button", { name: /Sound/ })).toHaveAttribute("aria-pressed", "true");
});

test("scrolling restyles only what moves, not the whole page", async ({ page, browser }) => {
  await page.addInitScript(returning);
  await page.goto("/");
  const top = await page.locator("#about").evaluate((el) => el.getBoundingClientRect().top + scrollY);
  await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), top);
  await page.waitForTimeout(1500); // the sections passed on the way settle first
  const cdp = await browser.newBrowserCDPSession();
  const passes: number[] = [];
  cdp.on("Tracing.dataCollected", ({ value }) => {
    for (const event of value as unknown as { name: string; args: { elementCount?: number } }[]) if (event.name === "UpdateLayoutTree") passes.push(event.args.elementCount ?? 0);
  });
  await cdp.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories: ["devtools.timeline"] } });
  const frames = await page.evaluate((from) => new Promise<number>((resolve) => {
    let n = 0;
    const step = () => { scrollTo({ top: from + ++n * 8, behavior: "instant" }); if (n < 30) requestAnimationFrame(step); else resolve(n); };
    requestAnimationFrame(step);
  }), top);
  const done = new Promise((resolve) => cdp.once("Tracing.tracingComplete", resolve));
  await cdp.send("Tracing.end");
  await done;
  const restyled = passes.reduce((a, b) => a + b, 0) / frames;
  expect(restyled).toBeGreaterThan(0); // otherwise nothing was measured
  expect(restyled).toBeLessThan(300); // the page has about 1,400 elements
});

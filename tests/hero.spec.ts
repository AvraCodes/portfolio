import { expect, test } from "@playwright/test";
import { tools } from "../src/content/tools";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("intro", "seen"));
});

test("the name holds still under the pointer while the tools take turns around it", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const hero = page.locator("#identity");
  await expect(hero.locator(".tool")).toHaveCount(tools.length);
  await expect(hero.locator(".tool:not([hidden])")).toHaveCount(11);

  const name = hero.locator(".difference .hero-name");
  const letters = () => name.locator(".letter").evaluateAll((all) => all.map((el) => { const { x, y } = el.getBoundingClientRect(); return [x, y]; }));
  const before = await letters(), box = (await name.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  for (let i = 0; i < 6; i++) {
    await page.evaluate(() => new Promise(requestAnimationFrame));
    expect(await letters()).toEqual(before);
  }
});

test("scrolling up at the top spins the tools faster, the harder the faster, and it settles", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  /** Degrees the ring turns in the 300 ms after this much upward scrolling, read from one card's place on it. */
  const turn = (amount: number) => page.evaluate(async (deltaY) => {
    const frame = () => new Promise(requestAnimationFrame);
    const card = () => [...document.querySelectorAll<HTMLElement>(".tool:not([hidden])")].map((el) => [el, new DOMMatrix(el.style.transform)] as const);
    if (deltaY) dispatchEvent(new WheelEvent("wheel", { deltaY: -deltaY }));
    let moved = 0, before = new Map(card());
    for (const start = performance.now(); performance.now() - start < 300;) {
      await frame();
      const now = new Map(card());
      const steps = [...now].flatMap(([el, at]) => { const was = before.get(el); return was ? [Math.hypot(at.e - was.e, at.m43 - was.m43)] : []; });
      moved += steps.reduce((a, b) => a + b, 0) / steps.length;
      before = now;
    }
    return moved;
  }, amount);
  const idle = await turn(0), gentle = await turn(100);
  await page.waitForTimeout(1500);
  const hard = await turn(400);
  expect(gentle).toBeGreaterThan(idle * 1.5);
  expect(hard).toBeGreaterThan(gentle * 1.5);
  await page.waitForTimeout(2000);
  expect(await turn(0)).toBeLessThan(gentle);
});

test("tools fade out before they reach the nav", async ({ page }) => {
  for (const [width, height] of [[1440, 900], [844, 390], [390, 844], [320, 640]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/", { waitUntil: "networkidle" });
    const clashes = await page.evaluate(async () => {
      const found = new Set<string>();
      for (const start = performance.now(); performance.now() - start < 1500;) {
        await new Promise(requestAnimationFrame);
        dispatchEvent(new WheelEvent("wheel", { deltaY: -40 })); // a faster turn, to see every position
        for (const tool of document.querySelectorAll<HTMLElement>(".tool:not([hidden])")) {
          if (Number(tool.style.opacity) < 0.05) continue;
          const a = tool.getBoundingClientRect();
          for (const item of document.querySelectorAll(".nav a, .nav button, .hero-offers li")) {
            const b = item.getBoundingClientRect();
            if (b.width && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top) found.add(item.textContent!);
          }
        }
      }
      return [...found];
    });
    expect(clashes, `${width} x ${height}`).toEqual([]);
  }
});

test("the nav fits on one line at every width", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  for (const width of [320, 340, 360, 375, 390, 430, 600, 761, 768, 800, 820, 1024]) {
    await page.setViewportSize({ width, height: 800 });
    const wrong = await page.evaluate(() => {
      const nav = document.querySelector(".nav")!, { left, right } = nav.getBoundingClientRect();
      return [...nav.querySelectorAll("a, button")].flatMap((el) => {
        const box = el.getBoundingClientRect();
        return box.width && !el.closest("dialog") && (box.height > (el.matches(".nav-resume") ? 36 : 30) || box.left < left - 1 || box.right > right + 1) ? [`${el.textContent} ${Math.round(box.width)} x ${Math.round(box.height)}`] : [];
      });
    });
    expect(wrong, `${width}px`).toEqual([]);
  }
});

test("the keyboard never lands on hero buttons that the work covers", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => scrollTo({ top: document.querySelector(".work-header")!.getBoundingClientRect().top + scrollY, behavior: "instant" }));
  await expect.poll(() => page.locator(".hero-rest").evaluate((el) => getComputedStyle(el).visibility)).toBe("hidden");
});

test("the crosshair becomes a cross while the mouse is pressed", async ({ page, isMobile }) => {
  test.skip(isMobile, "The custom cursor is for a mouse only.");
  await page.goto("/work/coco", { waitUntil: "networkidle" });
  const rotation = () => page.locator(".cursor-cross").evaluate((el) => getComputedStyle(el, "::before").rotate);
  await page.mouse.move(110, 180);
  await page.mouse.down();
  await expect.poll(rotation).toBe("45deg");
  await page.mouse.up();
  await expect.poll(rotation).toBe("none");
});

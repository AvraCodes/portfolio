import { expect, test } from "@playwright/test";

test("the divider follows a drag and the arrow keys, and picking a taken site swaps the sides", async ({ page }) => {
  await page.goto("/work/brewweb");
  const stage = page.locator(".split-stage"), divider = page.getByRole("slider", { name: "Divider" });
  await stage.scrollIntoViewIfNeeded();
  const box = (await stage.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.2, box.y + 60, { steps: 4 });
  await page.mouse.up();
  await expect(divider).toHaveValue("20");
  await divider.press("ArrowRight");
  await expect(divider).toHaveValue("21");
  await page.getByRole("group", { name: "Left side" }).getByRole("button", { name: "GeoDisha" }).click();
  await expect(page.getByRole("group", { name: "Right side" }).getByRole("button", { name: "Noir Cafe" })).toHaveAttribute("aria-pressed", "true");
});

test("the window snaps to the nearest captured width and says what changed", async ({ page, isMobile }) => {
  await page.goto("/work/brewweb");
  const pane = page.locator(".resize-window"), screen = page.getByRole("group", { name: "Screen" });
  await screen.scrollIntoViewIfNeeded();
  await screen.getByRole("button", { name: "Phone" }).click();
  const width = () => page.locator(".resize").evaluate((el) => getComputedStyle(el).getPropertyValue("--resize-px"));
  await expect.poll(width).toBe("390");
  await expect(page.getByRole("img", { name: "The GeoDisha home page on a phone" })).toBeVisible();
  await expect(page.getByText("The globe takes the screen.")).toBeVisible();
  await page.locator(".resize-stage").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(2500); // the opening move and the change of width
  const stage = (await page.locator(".resize-stage").boundingBox())!;
  let box = (await pane.boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); // a click alone changes nothing
  await expect(screen.getByRole("button", { name: "Phone" })).toHaveAttribute("aria-pressed", "true");
  const pull = async (from: number, to: number) => {
    await page.mouse.move(from, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(to, box.y + box.height / 2, { steps: 5 });
    await page.mouse.up();
  };
  // From the grip outwards; a phone has no room there, so drag across the picture.
  await (isMobile ? pull(box.x + 4, stage.x + stage.width - 2) : pull(box.x + box.width - 3, stage.x + stage.width + 60));
  await expect(screen.getByRole("button", { name: "Desktop" })).toHaveAttribute("aria-pressed", "true");
  await expect.poll(width).toBe("1440");

  if (isMobile) return;
  await screen.getByRole("button", { name: "Phone" }).click();
  await expect.poll(width).toBe("390");
  await pane.scrollIntoViewIfNeeded(); // the click may have scrolled the page
  box = (await pane.boundingBox())!;
  await pull(box.x + 3, stage.x + 2);
  await expect(screen.getByRole("button", { name: "Desktop" })).toHaveAttribute("aria-pressed", "true");
});

test("swiping up or down over a figure scrolls the page and leaves the figure alone", async ({ page, isMobile }) => {
  test.skip(!isMobile, "touch only");
  await page.goto("/work/brewweb");
  const client = await page.context().newCDPSession(page);
  const swipe = async (x: number, y: number, dx: number, dy: number) => {
    await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 8; i++) await client.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + (dx * i) / 8, y: y + (dy * i) / 8 }] });
    await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  };
  for (const [stage, at] of [[".split-stage", 0.85], [".resize-window", 0.1]] as const) {
    await page.locator(stage).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(2600); // the opening move
    const box = (await page.locator(stage).boundingBox())!, before = await page.evaluate(() => scrollY);
    await swipe(box.x + box.width * at, box.y + box.height / 2, 12, -160);
    await expect.poll(() => page.evaluate(() => scrollY), { message: stage }).toBeGreaterThan(before + 60);
  }
  const divider = page.getByRole("slider", { name: "Divider" });
  await expect(divider).toHaveValue("50");
  await expect(page.getByRole("button", { name: "Desktop" })).toHaveAttribute("aria-pressed", "true");

  await page.locator(".split-stage").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await page.waitForTimeout(300);
  const box = (await page.locator(".split-stage").boundingBox())!;
  await swipe(box.x + box.width / 2, box.y + box.height / 2, box.width * 0.3, 10);
  await expect.poll(async () => Number(await divider.inputValue())).toBeGreaterThan(70);
});

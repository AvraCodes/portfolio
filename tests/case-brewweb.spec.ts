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

test("the window snaps to the nearest captured width and says what changed", async ({ page }) => {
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
  const stage = (await page.locator(".resize-stage").boundingBox())!, box = (await pane.boundingBox())!;
  await page.mouse.move(box.x + box.width - 3, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(stage.x + stage.width - 2, box.y + box.height / 2, { steps: 5 });
  await page.mouse.up();
  await expect(screen.getByRole("button", { name: "Desktop" })).toHaveAttribute("aria-pressed", "true");
  await expect.poll(width).toBe("1440");
});

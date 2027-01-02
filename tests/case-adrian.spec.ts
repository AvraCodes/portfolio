import { expect, test } from "@playwright/test";

test("fixing the shop climbs from the recorded 22 to 100 by the project's weights", async ({ page }) => {
  await page.goto("/work/adrian");
  const toy = page.locator(".shop"), score = toy.locator(".shop-score b");
  await expect(toy.locator(".shop-pages section button")).toHaveCount(14);
  await expect(score).toHaveText("22");
  const fix = (name: string) => toy.getByRole("button", { name }).click();
  await fix("A consent box is pre-ticked");
  await expect(score).toHaveText("37"); // critical: 15
  await fix("Trackers load before consent");
  await expect(score).toHaveText("41"); // high, for review: half of 8
  await fix("Privacy notice is in English only");
  await expect(score).toHaveText("42"); // 41.5 rounds to the even number
  await fix("Privacy notice is missing or hard to find");
  await expect(score).toHaveText("42"); // a tip is free
  await fix("A consent box is pre-ticked"); // a second press puts the fault back
  await expect(score).toHaveText("26");
  await expect(toy.locator(".shop-says")).toContainText("The fault is back: A consent box is pre-ticked");
  await toy.getByRole("button", { name: "Fix all" }).click();
  await expect(score).toHaveText("100");
  await expect(toy.getByRole("button", { name: "Fix all" })).toBeDisabled();
  await expect(toy.getByRole("button", { name: "Fix all" })).toBeFocused(); // a spent button keeps the keyboard's place
  await toy.getByRole("button", { name: "Start again" }).click();
  await expect(score).toHaveText("22");
});

test("in the sideways list, one press fixes a half-hidden card and Tab shows it whole", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work/adrian", { waitUntil: "networkidle" });
  const cards = page.locator(".shop-pages section button"), card = page.locator(".shop-pages section").nth(1).getByRole("button").first();
  await card.evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 300, behavior: "instant" }));
  const box = (await card.boundingBox())!;
  expect(box.x + box.width).toBeGreaterThan(390); // it only peeks in
  await page.mouse.click(380, box.y + 20);
  await expect(card).toHaveAttribute("aria-pressed", "true");

  await cards.nth(2).focus();
  await page.keyboard.press("Tab");
  await expect(card).toBeFocused();
  await expect.poll(async () => { const { x, width } = (await card.boundingBox())!; return x >= 0 && x + width <= 390; }).toBe(true);
});

import { expect, test } from "@playwright/test";

test("without Sidestep the side buttons go nowhere, and the other three still work", async ({ page }) => {
  await page.goto("/work/sidestep");
  const toy = page.locator(".sidestep"), out = toy.locator(".sidestep-out"), mouse = toy.getByRole("group", { name: "Mouse buttons" });
  await expect(out).toContainText("⌘[");
  await expect(toy.locator("code")).toHaveText("01 08 00 00 00 00 00");
  await expect(async () => { // the page may not be ready for the first press
    const toggle = toy.getByRole("switch", { name: "Sidestep" });
    if (await toggle.isChecked()) await toggle.click();
    await expect(out).toContainText("Nothing", { timeout: 1000 });
  }).toPass();
  await expect(out).toContainText("Nothing");
  await mouse.getByRole("button", { name: "Forward" }).press("Enter");
  await expect(toy.locator("code")).toHaveText("01 10 00 00 00 00 00");
  await expect(out).toContainText("drops the Forward bit");
  await mouse.getByRole("button", { name: "Middle" }).click();
  await expect(out).toContainText("Middle click");
});

test("the bounce filter sends too many presses when short and too few when long", async ({ page }) => {
  await page.goto("/work/sidestep");
  const slider = page.getByRole("slider", { name: "Ignore presses for" }), says = page.locator(".bounce-says");
  await expect(says).toHaveText("3 clicks, 3 sent");
  await expect(async () => {
    await slider.press("Home");
    await expect(says).toHaveText("3 clicks, 5 sent", { timeout: 1000 });
  }).toPass();
  await slider.press("End");
  await expect(says).toHaveText("3 clicks, 2 sent");
  await expect(page.locator(".bounce-chart b")).toHaveCount(2);
});

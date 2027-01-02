import { expect, test } from "@playwright/test";

test("Zoya asks sooner when messages are longer, and always asks sixteen questions", async ({ page }) => {
  await page.goto("/work/zoya");
  const says = page.locator(".pace-says"), slider = page.getByRole("slider", { name: "Words per message" });
  const asked = page.locator('.pace-chart :is([data-kind="mood"], [data-kind="worry"])');
  await expect(says).toHaveText("First question at message 22"); // 25 words each: the 20th message reaches 500
  await expect(asked).toHaveCount(16);
  await expect(async () => { // the page may not be ready for the first press
    await slider.press("End");
    await expect(says).toHaveText("First question at message 9", { timeout: 1000 });
  }).toPass();
  await expect(asked).toHaveCount(16);
  await expect(page.locator(".case-facts a")).toHaveCount(0); // the code is private
  await expect(page.locator(".flow li", { hasText: "Safety check" }).getByText("Placeholder")).toHaveCount(2);
});

test("the thresholds can turn a close second into the winner", async ({ page }) => {
  await page.goto("/work/comment-category-prediction");
  const toy = page.locator(".decide"), says = toy.locator(".decide-says");
  await expect(says).toHaveText("Offensive"); // 38 / 0.82 beats 42 / 0.96
  await expect(async () => {
    const toggle = toy.getByRole("switch", { name: "Thresholds" });
    if (await toggle.isChecked()) await toggle.click();
    await expect(says).toHaveText("Normal", { timeout: 1000 });
  }).toPass();
  await toy.getByRole("slider", { name: "Threat" }).press("End");
  await expect(says).toHaveText("Threat");
  await expect(toy.getByRole("slider", { name: "Normal" })).toHaveValue("0");
  await toy.getByRole("slider", { name: "Threat" }).press("Home"); // the other three are all at zero and share the rest
  await expect(toy.getByRole("slider", { name: "Normal" })).toHaveValue("33");
  for (const name of ["Threat", "Hate", "Normal", "Offensive"]) await toy.getByRole("slider", { name }).press("Home"); // in this order rounding leaves a tiny rest
  await expect(toy.getByRole("slider", { name: "Normal" })).toHaveValue("33");
});

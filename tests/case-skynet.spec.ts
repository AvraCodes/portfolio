import { expect, test } from "@playwright/test";

test("the rules refuse bad moves, and the right roles can fly the flight to Closed", async ({ page }) => {
  await page.goto("/work/skynet");
  await expect(page.getByRole("link", { name: "Live demo" })).toHaveAttribute("href", "https://airman-two.vercel.app");
  const toy = page.locator(".skynet"), says = toy.locator(".skynet-says");
  const as = (role: string) => toy.getByRole("button", { name: role, exact: true }).click();
  const act = (action: string) => toy.getByRole("button", { name: action }).click();

  await act("Release flight");
  await expect(says).toContainText("grounded");
  await expect(toy.getByText("Refused").first()).toBeVisible();
  await act("Resolve defect");
  await expect(says).toHaveText("Dispatcher can’t do this. It takes: Maintenance.");

  await as("Maintenance");
  await act("Return to service");
  await expect(says).toContainText("one open defect"); // resolving comes first
  await act("Resolve defect");
  await as("Dispatcher");
  await act("Release flight");
  await expect(says).toContainText("grounded"); // a fixed aircraft is not back in service by itself
  await as("Maintenance");
  await act("Return to service");

  await as("Dispatcher");
  for (const action of ["Release flight", "Mark airborne", "Mark landed"]) await act(action);
  await act("Close flight");
  await expect(says).toContainText("training approved first");
  await as("Instructor");
  await act("Submit training");
  await as("Chief instructor");
  await act("Approve training");
  await act("Close flight");
  await expect(says).toHaveText("Closed in 8 steps, with 5 refused.");
  // The flaps stop on the real status.
  await expect.poll(() => toy.locator(".skynet-flaps i").evaluateAll((cells) => cells.map((cell) => cell.getAttribute("data-now")).join("").trim())).toBe("CLOSED");

  await toy.getByRole("button", { name: "Start again" }).click();
  await expect(page.getByText("Flight status: Scheduled")).toBeAttached();
});

test("the board and its buttons fit on one screen", async ({ page }) => {
  for (const [width, height] of [[1440, 900], [1366, 650], [390, 844], [844, 390]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/work/skynet");
    const room = await page.locator(".skynet").evaluate((el) => {
      const top = el.querySelector(".skynet-flaps")!.getBoundingClientRect().top, bottom = el.querySelector(".skynet-actions")!.getBoundingClientRect().bottom;
      return innerHeight - 90 - (bottom - top); // the bar at the top covers about 90 px
    });
    expect(room, `${width} x ${height}`).toBeGreaterThan(0);
  }
});

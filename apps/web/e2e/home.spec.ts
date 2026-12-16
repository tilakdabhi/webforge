import { expect, test } from "@playwright/test";

test("home page shows every workflow stage", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Every stage");
  await expect(page.getByText("Security", { exact: true })).toBeVisible();
  await expect(page.getByText("Handover", { exact: true })).toBeVisible();
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
});

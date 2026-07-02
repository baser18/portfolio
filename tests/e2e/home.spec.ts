import { test, expect } from "@playwright/test";

test.describe("Portfolio", () => {
  test("home page loads with a main heading and title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Basiru Andrew/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("primary navigation goes to the projects page", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Projects" })
      .click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Projects" }),
    ).toBeVisible();
  });

  test("skip-to-content link is available to keyboard users", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();
  });
});

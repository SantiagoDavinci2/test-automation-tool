import { test, expect } from "@playwright/test";

test.describe("Dashboard", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("should display the app title", async ({ page }) => {
    await expect(page.getByText("Test Automation Tool")).toBeVisible();
  });

  test("should show metrics cards", async ({ page }) => {
    await expect(page.getByText("Total Tests")).toBeVisible();
    await expect(page.getByText("Passing")).toBeVisible();
    await expect(page.getByText("Failing")).toBeVisible();
    await expect(page.getByText("Pass Rate")).toBeVisible();
  });

  test("should open new suite form when clicking '+ New Suite'", async ({ page }) => {
    await page.getByRole("button", { name: "+ New Suite" }).click();
    await expect(page.getByPlaceholder("Suite name *")).toBeVisible();
    await expect(page.getByPlaceholder("Description (optional)")).toBeVisible();
  });

  test("should close form when clicking Cancel", async ({ page }) => {
    await page.getByRole("button", { name: "+ New Suite" }).click();
    await page.getByRole("button", { name: "Cancel" }).click();
    await expect(page.getByPlaceholder("Suite name *")).not.toBeVisible();
  });

  test("should create a new test suite", async ({ page }) => {
    await page.getByRole("button", { name: "+ New Suite" }).click();
    await page.getByPlaceholder("Suite name *").fill("My E2E Suite");
    await page.getByPlaceholder("Description (optional)").fill("Created via Playwright");
    await page.getByRole("button", { name: "Create" }).click();

    await expect(page.getByText("My E2E Suite")).toBeVisible();
  });
});

test.describe("Accessibility", () => {
  test("should have correct page title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Test Automation Tool/);
  });

  test("should be keyboard navigable", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused).toBeVisible();
  });
});

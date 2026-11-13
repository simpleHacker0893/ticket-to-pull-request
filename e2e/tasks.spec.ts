import { expect, test } from "@playwright/test";

test("a new task appears in the list with its priority", async ({ page }) => {
  const title = `Write release notes ${Date.now()}`;
  await page.goto("/");

  await page.getByLabel("New task").fill(title);
  await page.getByLabel("Priority").selectOption("high");
  await page.getByRole("button", { name: "Add task" }).click();

  const row = page.getByRole("listitem").filter({ hasText: title });
  await expect(row).toBeVisible();
  await expect(row).toContainText("high");
});

test("ticking a task marks it done", async ({ page }) => {
  await page.goto("/");
  const first = page.getByRole("listitem").first();
  const box = first.getByRole("checkbox");
  const before = await box.isChecked();
  await box.click();
  await expect(box).toBeChecked({ checked: !before });
});

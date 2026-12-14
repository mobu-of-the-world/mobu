import { expect, test, type Page } from "@playwright/test";

let errors: string[];

test.beforeEach(async ({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.route(
    /^https:\/\/(unpkg\.com\/ress\/|fonts\.bunny\.net\/)/,
    (route) => route.fulfill({ contentType: "text/css", body: "" }),
  );
  await page.route(
    "https://github.com/*.png",
    (route) => route.fulfill({ path: "public/images/default-profile-icon.png" }),
  );
});

test.afterEach(() => {
  expect(errors).toEqual([]);
});

async function addUser(page: Page, name: string) {
  const username = page.getByPlaceholder("Username");
  await username.fill(name);
  await username.press("Enter");
}

test("loads the page and persists registered users", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByPlaceholder("Username")).toBeVisible();
  await expect(page.getByRole("button", { name: "Shuffle" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Start/Pause" })).toBeDisabled();

  await addUser(page, "Alice");
  await addUser(page, "Bob");
  await expect(page.getByText("Alice", { exact: true })).toBeVisible();
  await expect(page.getByText("Bob", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Shuffle" })).toBeEnabled();

  await page.reload();
  await expect(page.getByText("Alice", { exact: true })).toBeVisible();
  await expect(page.getByText("Bob", { exact: true })).toBeVisible();
});

test("starts and resets a session", async ({ page, context }) => {
  await context.grantPermissions(["notifications"]);
  await page.goto("/");
  await addUser(page, "Alice");
  await addUser(page, "Bob");

  const interval = page.getByRole("spinbutton");
  await expect(page.getByText("(iteration: 0)")).toBeVisible();
  await page.getByRole("button", { name: "Start/Pause" }).click();
  await expect(page.getByText("(iteration: 1)")).toBeVisible();
  await expect(interval).toBeDisabled();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(page.getByText("(iteration: 0)")).toBeVisible();
  await expect(interval).toBeEnabled();
});

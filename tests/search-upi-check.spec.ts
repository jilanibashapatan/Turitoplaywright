import { expect, test } from "@playwright/test";

test("search for upi check tutors", async ({ page }) => {
  await page.goto("https://dev.turito.ai/");

  const cookieConsent = page.getByRole("dialog", { name: "Cookie consent" });
  if (await cookieConsent.isVisible()) {
    await cookieConsent.getByRole("button", { name: "Reject All" }).click();
  }

  const findTutorsSearch = page.getByRole("textbox").first();
  await findTutorsSearch.fill("upi check");
  await expect(findTutorsSearch).toHaveValue("upi check");

  await page.getByRole("button", { name: "Find Tutors" }).click();

  await expect(page).toHaveURL(/\/search\?query=upi%20check/);
  await expect(page.getByText("Showing tutors for upi check")).toBeVisible();
  await expect(page.getByRole("heading", { name: "1 tutors found" })).toBeVisible();
});

import { expect, test } from "@playwright/test";

test.describe("extract emails", () => {
    test("extracts addresses, removes duplicates and reports an empty result", async ({ page }) => {
        await page.goto("/extract-emails");
        await expect(page.getByRole("heading", { name: "Extract Emails", exact: true })).toBeVisible();

        const input = page.getByLabel("Text", { exact: true });
        await input.fill("Mail a@b.com, A@B.com and c@d.org.");
        await page.getByRole("button", { name: "Extract emails" }).click();
        await expect(page.getByLabel("Extracted email addresses")).toHaveValue("a@b.com\nc@d.org");
        await expect(page.getByText("2 addresses (3 matches, 1 duplicate removed)")).toBeVisible();

        await input.fill("nothing here");
        await page.getByRole("button", { name: "Extract emails" }).click();
        await expect(page.getByText("No email addresses found in that text.")).toBeVisible();
    });

    test("keeps duplicates when the option is cleared", async ({ page }) => {
        await page.goto("/extract-emails");
        await page.getByLabel("Remove duplicates").click();
        await page.getByLabel("Text", { exact: true }).fill("a@b.com a@b.com");
        await page.getByRole("button", { name: "Extract emails" }).click();
        await expect(page.getByLabel("Extracted email addresses")).toHaveValue("a@b.com\na@b.com");
    });

    test("shows a validation error for empty input", async ({ page }) => {
        await page.goto("/extract-emails");
        await page.getByRole("button", { name: "Extract emails" }).click();
        await expect(page.locator('p[role="alert"]')).toHaveText("Paste some text to extract email addresses from.");
    });
});

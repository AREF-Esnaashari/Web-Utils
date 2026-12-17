import { expect, test } from "@playwright/test";

test.describe("ascii table", () => {
    test("browses ASCII categories, looks up codes, reports out-of-range errors, and downloads CSV", async ({ page }) => {
        await page.goto("/ascii-table");
        await expect(page.getByRole("heading", { name: "ASCII Table", exact: true })).toBeVisible();
        await expect(page.getByText("Showing 128 of 128 characters")).toBeVisible();

        const search = page.getByLabel("Character, code, or name", { exact: true });
        await search.fill("0x41");
        await expect(page.getByText("Uppercase A").first()).toBeVisible();
        await expect(page.getByText("Dec 65")).toBeVisible();

        await search.fill("200");
        await expect(page.locator('p[role="alert"]')).toContainText("0 to 127");

        await page.getByRole("button", { name: "Clear search", exact: true }).click();
        await page.getByRole("button", { name: /Digits \(10\)/i }).click();
        await expect(page.getByText("Showing 10 of 128 characters")).toBeVisible();

        const downloadPromise = page.waitForEvent("download");
        await page.getByRole("button", { name: "Download CSV", exact: true }).click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBe("ascii-table.csv");
    });
});

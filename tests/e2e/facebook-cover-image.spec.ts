import { expect, test } from "@playwright/test";

test.describe("facebook cover image", () => {
    test("renders live preview, updates preset and text, and downloads PNG", async ({ page }) => {
        await page.goto("/facebook-cover-image");
        await expect(page.getByRole("heading", { name: "Facebook Cover Image", exact: true })).toBeVisible();

        const canvas = page.locator("canvas");
        await expect(canvas).toBeVisible();
        await expect(canvas).toHaveAttribute("width", "851");
        await expect(canvas).toHaveAttribute("height", "315");

        await page.getByLabel("Headline", { exact: true }).fill("Web Utils Studio");
        await page.getByLabel("Subtitle", { exact: true }).fill("Local-first browser tools");

        await page.getByLabel("Cover preset", { exact: true }).click();
        await page.getByRole("option", { name: /Group Cover/i }).click();
        await expect(canvas).toHaveAttribute("width", "1640");
        await expect(canvas).toHaveAttribute("height", "856");

        await page.getByRole("button", { name: "Hide safe-zone guides" }).click();
        await expect(page.getByRole("button", { name: "Show safe-zone guides" })).toBeVisible();

        const downloadPromise = page.waitForEvent("download");
        await page.getByRole("button", { name: "Download PNG" }).click();
        const download = await downloadPromise;
        expect(download.suggestedFilename()).toBe("facebook-cover-group-1640x856.png");
    });

    test("shows an actionable error when an empty file is uploaded", async ({ page }) => {
        await page.goto("/facebook-cover-image");
        const fileInput = page.locator('input[type="file"]');
        await fileInput.setInputFiles({
            name: "empty.png",
            mimeType: "image/png",
            buffer: Buffer.alloc(0),
        });
        await expect(page.locator('p[role="alert"]')).toContainText("empty");
    });
});

import { expect, test } from "@playwright/test";

test.describe("code to image", () => {
    test("renders live split workspace preview, validates options and empty input, and downloads PNG and SVG", async ({
        page,
    }) => {
        await page.goto("/code-to-image");
        await expect(page.getByRole("heading", { name: "Code To Image", exact: true })).toBeAttached();
        await expect(page.getByText("Source", { exact: true })).toBeVisible();
        await expect(page.getByText("Preview", { exact: true })).toBeVisible();

        const canvas = page.getByLabel("Rendered code image preview");
        await expect(canvas).toBeVisible();

        await page.getByLabel("Syntax theme", { exact: true }).click();
        await page.getByRole("option", { name: "Dracula", exact: true }).click();

        await page.getByLabel("Backdrop Sunset", { exact: true }).click();

        await page.getByLabel("Highlight lines", { exact: true }).fill("6-2");
        await expect(page.locator('p[role="alert"]')).toContainText("reversed");

        await page.getByLabel("Highlight lines", { exact: true }).fill("1");
        await expect(page.locator('p[role="alert"]')).toHaveCount(0);

        const pngDownloadPromise = page.waitForEvent("download");
        await page.getByRole("button", { name: "Download PNG", exact: true }).click();
        const pngDownload = await pngDownloadPromise;
        expect(pngDownload.suggestedFilename()).toBe("greeting-ts.png");

        await page.getByLabel("Export format", { exact: true }).click();
        await page.getByRole("option", { name: /SVG/i }).click();

        const svgDownloadPromise = page.waitForEvent("download");
        await page.getByRole("button", { name: "Download SVG", exact: true }).click();
        const svgDownload = await svgDownloadPromise;
        expect(svgDownload.suggestedFilename()).toBe("greeting-ts.svg");

        await page.getByRole("button", { name: "Clear", exact: true }).click();
        await page.getByRole("button", { name: "Download SVG", exact: true }).click();
        await expect(page.locator('p[role="alert"]')).toContainText("Enter or paste some code");

        await page.getByRole("button", { name: "Reset", exact: true }).click();
        await expect(canvas).toBeVisible();
    });
});

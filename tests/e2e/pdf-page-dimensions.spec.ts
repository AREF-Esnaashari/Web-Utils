import { expect, test } from "@playwright/test";
import { PDFDocument } from "pdf-lib";

async function mixedPdf(): Promise<Buffer> {
    const doc = await PDFDocument.create();
    doc.addPage([595.28, 841.89]);
    doc.addPage([612, 792]);
    return Buffer.from(await doc.save());
}

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test("shows page boxes, copies the report and downloads the CSV", async ({ page }) => {
    await page.goto("/pdf-page-dimensions");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("PDF Page Dimensions");

    await page.locator('input[type="file"]').setInputFiles({
        name: "mixed.pdf",
        mimeType: "application/pdf",
        buffer: await mixedPdf(),
    });
    await page.getByRole("button", { name: "Show page dimensions" }).click();

    const table = page.getByRole("table", { name: "Page dimensions" });
    await expect(table).toBeVisible();
    await expect(table.getByRole("row")).toHaveCount(3);
    await expect(table).toContainText("A4");
    await expect(table).toContainText("Letter");
    await expect(table).toContainText("595.28 × 841.89");
    await expect(table).toContainText("210 × 297");

    await page.getByRole("button", { name: "Copy report" }).click();
    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboard).toContain("Width (mm)");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download CSV" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("mixed-page-dimensions.csv");
});

test("shows an actionable error for a malformed PDF", async ({ page }) => {
    await page.goto("/pdf-page-dimensions");
    await page.locator('input[type="file"]').setInputFiles({
        name: "broken.pdf",
        mimeType: "application/pdf",
        buffer: Buffer.from("%PDF-1.4 not a real PDF"),
    });
    await page.getByRole("button", { name: "Show page dimensions" }).click();
    await expect(page.locator('p[role="alert"]')).toContainText("Could not read this PDF");
    await expect(page.getByRole("table")).toHaveCount(0);
});

import { expect, test } from "@playwright/test";

test.describe("gitignore generator", () => {
    test("builds gitignore output from templates and custom patterns, validates empty state, and downloads", async ({ page }) => {
        await page.goto("/gitignore-generator");
        await expect(page.getByRole("heading", { name: "Gitignore Generator", exact: true })).toBeVisible();

        const output = page.getByLabel("Generated .gitignore content", { exact: true });
        await expect(output).toHaveValue(/node_modules\//);
        await expect(output).toHaveValue(/\.DS_Store/);

        await page.getByRole("button", { name: "Clear all", exact: true }).click();
        await page.getByRole("button", { name: "Generate .gitignore", exact: true }).click();
        await expect(page.locator('p[role="alert"]')).toHaveText(
            "Select at least one template or add custom ignore patterns.",
        );

        await page.getByRole("button", { name: "Python + Django", exact: true }).click();
        await expect(output).toHaveValue(/__pycache__\//);
        await expect(output).toHaveValue(/db\.sqlite3/);

        await page.getByLabel("Custom ignore patterns (one per line)", { exact: true }).fill("secrets.local/");
        await expect(output).toHaveValue(/secrets\.local\//);

        const downloadPromise = page.waitForEvent("download");
        await page.getByRole("button", { name: "Download .gitignore", exact: true }).click();
        const download = await downloadPromise;
        expect([".gitignore", "gitignore.txt"]).toContain(download.suggestedFilename());
    });
});

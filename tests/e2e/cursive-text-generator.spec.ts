import { expect, test } from "@playwright/test";

test.describe("cursive text generator", () => {
    test("renders live cursive previews, updates options, and validates empty input", async ({ page }) => {
        await page.goto("/cursive-text-generator");
        await expect(page.getByRole("heading", { name: "Cursive Text Generator", exact: true })).toBeVisible();

        const input = page.getByLabel("Text", { exact: true });
        const output = page.getByLabel("Cursive text output", { exact: true });
        await expect(output).toHaveValue("ℋℯ𝓁𝓁ℴ, 𝒲ℯ𝒷 𝒰𝓉𝒾𝓁𝓈! 2026");

        await page.getByRole("button", { name: "Clear", exact: true }).click();
        await expect(input).toHaveValue("");
        await page.getByRole("button", { name: "Convert to cursive", exact: true }).click();
        await expect(page.locator('p[role="alert"]')).toHaveText("Enter some text to convert to cursive.");

        await input.fill("Wave 42");
        await expect(output).toHaveValue("𝒲𝒶𝓋ℯ 42");

        await page.getByLabel("Cursive style", { exact: true }).click();
        await page.getByRole("option", { name: "Bold Cursive", exact: true }).click();
        await expect(output).toHaveValue("𝓦𝓪𝓿𝓮 42");

        await page.getByLabel("Digits", { exact: true }).click();
        await page.getByRole("option", { name: /Bold digits/i }).click();
        await expect(output).toHaveValue("𝓦𝓪𝓿𝓮 𝟰𝟮");
    });
});

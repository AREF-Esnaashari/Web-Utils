import { expect, test } from "@playwright/test";

test.describe("html entity encoder", () => {
    test("encodes HTML and Unicode across formats and validates empty input", async ({ page }) => {
        await page.goto("/html-entity-encoder");
        await expect(page.getByRole("heading", { name: "HTML Entity Encoder", exact: true })).toBeVisible();

        const input = page.getByLabel("Text or HTML", { exact: true });
        const output = page.getByLabel("Encoded HTML output", { exact: true });
        await expect(output).toHaveValue(
            "&lt;div class=&quot;card&quot;&gt;Hello &amp; &copy; 2026 &mdash; &quot;Web Utils&quot; &#128640;&lt;/div&gt;",
        );

        await page.getByRole("button", { name: "Clear", exact: true }).click();
        await expect(input).toHaveValue("");
        await page.getByRole("button", { name: "Encode HTML entities", exact: true }).click();
        await expect(page.locator('p[role="alert"]')).toHaveText("Enter some text or HTML to encode.");

        await input.fill('&amp; <a title="hi">🚀</a>');
        await expect(output).toHaveValue(
            "&amp;amp; &lt;a title=&quot;hi&quot;&gt;&#128640;&lt;/a&gt;",
        );

        await page.getByLabel("Preserve existing entities", { exact: true }).click();
        await expect(output).toHaveValue(
            "&amp; &lt;a title=&quot;hi&quot;&gt;&#128640;&lt;/a&gt;",
        );

        await page.getByLabel("Entity format", { exact: true }).click();
        await page.getByRole("option", { name: /Hexadecimal/i }).click();
        await expect(output).toHaveValue(
            "&amp; &#x3C;a title=&#x22;hi&#x22;&#x3E;&#x1F680;&#x3C;/a&#x3E;",
        );
    });
});
